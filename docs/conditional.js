'use strict'
const $=(s,node=document)=>node.querySelector(s)
const $$=(s,node=document)=>[...node.querySelectorAll(s)]
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const sum=a=>a.reduce((s,x)=>s+x,0)
const number=x=>x.toLocaleString('id-ID',{maximumFractionDigits:5})
// A tiny nonzero chance should not look impossible or certain after rounding.
const pct=(p,d=2)=>
  p>0&&100*p<.5*10**(-d)?'&lt;0,'+'0'.repeat(d-1)+'1%':
  p<1&&p>1-.005*10**(-d)?'&gt;99,'+'9'.repeat(d)+'%':
  (100*p).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d})+'%'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const randomInt=n=>Math.floor(Math.random()*n)
const labs={}
function range(key,label,min,max,val,unit='',step=1){
  return `<label class="slider"><span>${label} <output data-unit="${unit}">${val}${unit}</output></span><input name="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}"></label>`
}
function choose(key,label,options,val){
  return `<fieldset><legend>${label}</legend><div class="select">${options.map(([x,txt])=>`<label><input type="radio" name="${key}" value="${x}" ${x===val?'checked':''}><span>${txt}</span></label>`).join('')}</div></fieldset>`
}
const button=(action,t,kind='go')=>`<button class="${kind}" data-act="${action}">${t}</button>`
const metric=(title,val,more='')=>`<div class="metric"><span>${title}</span><strong>${val}</strong>${more?`<small>${more}</small>`:''}</div>`
const metrics=(...items)=>`<div class="metrics">${items.map(item=>metric(...item)).join('')}</div>`
const meter=(label,p,alt=false)=>`<div class="meter"><span>${label}</span><b>${pct(p)}</b><div><i class="${alt?'clay':''}" style="width:${Math.min(100,100*p)}%"></i></div></div>`
const python=(text)=>`<details class="source"><summary>Lihat kode Python</summary><pre><code>${esc(text)}</code></pre></details>`
function setup(root,controls,draw) {
  const steps=typeof walkthroughs==='undefined'?null:walkthroughs[root.dataset.lab]
  const key=root.dataset.lab
  root.innerHTML=`<div class="inputs">${controls}</div><div class="out"><div class="view"></div><div class="insight" role="status"></div></div>`
  const view=$('.view',root), insight=$('.insight',root),inputs=$('.inputs',root)
  let step=0,guide,tip,lead,next,count,free,peek,lastNote
  const guided=()=>root.classList.contains('guided')
  function refreshPeek(){
    if(!peek||guided())return
    const metrics=$$('.metric',view).map(m=>$('span',m).textContent+' = '+$('strong',m).textContent)
    const bars=$$('.meter',view).map(m=>$('span',m).textContent+' = '+$('b',m).textContent)
    const msg=metrics.length?metrics.slice(0,2).join(' · '):bars.join(' · ')
    peek.textContent=key==='overlap'?$('b',insight)?.textContent||'':key==='pepys'?'Menang di tiap permainan · '+$$('.meter b',view).map(el=>el.textContent).join(' / '):msg
  }
  function update(action='',target=null){
    const values={}
    for(const el of $$('input,select',inputs)){
      if(el.type==='radio'&&!el.checked)continue
      values[el.name]=el.type==='text'?el.value:Number(el.value)
      if(el.type==='range'){
        const out=$('output',el.parentElement)
        out.textContent=el.value+out.dataset.unit
      }
    }
    const open=$('details[open]',view)
    const [display,note]=draw(values,action,target)
    view.innerHTML=display
    if(open&&$('details',view))$('details',view).open=true
    lastNote=note
    insight.innerHTML=guided()&&steps[step][4]||note
    refreshPeek()
    if(action&&target&&!target.isConnected){
      const replacement=$$('button',view).find(b=>b.dataset.act===action)
      if(replacement)replacement.focus({preventScroll:true})
    }
  }
  function showExample(){
    const [params,title,clue,label]=steps[step]
    root.classList.remove('explored')
    if(tryButton)tryButton.textContent=trialName()
    for(const input of $$('input',inputs)){
      if(!Object.hasOwn(params,input.name))continue
      const setting=String(params[input.name])
      if(input.type==='radio')input.checked=input.value===setting
      else input.value=setting
    }
    count.textContent=`Contoh · ${step+1} dari ${steps.length}`
    lead.textContent=title
    tip.textContent=clue
    next.textContent=step===steps.length-1?'Atur sendiri →':label+' →'
    free.textContent=step===steps.length-1?'↻ Ulangi contoh':'Atur sendiri'
    if(step>0&&(key==='stars'||key==='coins')){
      // A reader can also move pieces. Restore the illustrated arrangement before advancing.
      for(let i=0;i<step;i++)update(steps[i][0].act)
    }
    update(params.act||'')
  }
  function reset(){
    const fresh=root.cloneNode(false)
    fresh.className='workspace'
    root.replaceWith(fresh)
    labs[key](fresh)
    $('.advance',fresh)?.focus({preventScroll:true})
    align(fresh)
  }
  function align(el){
    if(el.getBoundingClientRect().top < -10) el.scrollIntoView({block:'start',behavior:'instant'})
  }
  function unlock(){
    root.classList.remove('guided')
    insight.innerHTML=lastNote
    refreshPeek()
    $('input:not(:disabled):not([type=radio]), input:checked, button:not(.restart):not(:disabled)',inputs)?.focus({preventScroll:true})
    align(root)
  }
  root.addEventListener('input',e=>update('',e.target))
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]')
    if(!b||b.disabled)return
    update(b.dataset.act,b)
    // Inspecting a point, tile or card does not end a worked example.
    if(guided()){
      insight.innerHTML=lastNote
      root.classList.add('explored')
    }
  })
  if(!steps){update();return}
  root.classList.add('guided','hasExample')
  guide=document.createElement('div')
  guide.className='walkthrough'
  guide.innerHTML='<div aria-live="polite" aria-atomic="true"><span class="exampleNo"></span><h3></h3><p></p></div><div class="walkActions"><button type="button" class="advance go"></button><button type="button" class="manual"></button></div>'
  // Reserve the tallest explanation in this example at the current screen width.
  // Layout-only placeholders are hidden from reading and keyboard navigation.
  const messages=guide.firstElementChild
  messages.classList.add('sampleText')
  for(const [,heading,tipText] of steps){
    const spacer=document.createElement('div')
    spacer.className='reserveText'
    spacer.setAttribute('aria-hidden','true')
    spacer.dataset.heading=heading
    spacer.dataset.tip=tipText
    messages.append(spacer)
  }
  root.prepend(guide)
  count=$('.exampleNo',guide)
  lead=$('h3',guide)
  tip=$('p',guide)
  next=$('.advance',guide)
  free=$('.manual',guide)
  const resetBtn=document.createElement('button')
  resetBtn.className='restart'
  resetBtn.textContent='↻ Ulangi contoh'
  resetBtn.onclick=reset
  inputs.append(resetBtn)
  if($('input[type=range]',inputs)){
    peek=document.createElement('div')
    peek.className='peek'
    peek.setAttribute('aria-hidden','true')
    inputs.prepend(peek)
  }
  let tryButton
  function trialName(){
    if(key==='walk')return 'Main sampai selesai'
    const t=steps[step][0].t
    return 'Jalankan satu keluarga · '+t+' menit'
  }
  if(key==='walk'||key==='extinct'){
    tryButton=document.createElement('button')
    tryButton.className='btnTry'
    tryButton.onclick=()=>{
      if(key==='walk')update('restart')
      update(key==='walk'?'finish':'family')
      insight.innerHTML=lastNote
      tryButton.textContent=key==='walk'?'Main lagi dari awal':'Undi keluarga lain'
      align(root)
    }
    $('.out',root).append(tryButton)
  }
  next.onclick=()=>{
    if(step===steps.length-1)return unlock()
    step++
    showExample()
    align(root)
  }
  free.onclick=()=>step===steps.length-1?reset():unlock()
  showExample()
}

// Small shared patterns for two-way tables, probability ratios and visual comparisons.
const pick=(key,label,names,idx=0)=>choose(key,label,names.map((text,i)=>[i,text]),idx)
const batch=()=>choose('n','Jumlah percobaan',[[100,'100'],[1000,'1.000'],[10000,'10.000'],[100000,'100.000']],10000)
const grid=(headers,rows,active=-1)=>`<div class="tab"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr class="${i===active?'marked':''}"><th scope="row">${r[0]}</th>${r.slice(1).map(c=>'<td>'+c+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`
const gcd=(a,b)=>b?gcd(b,a%b):a
function ratio(a,b){
  if(!b)return 'Tidak terdefinisi'
  const d=gcd(a,b)
  return b===d?String(a/d):`${a/d}/${b/d}`
}
function bayes(prior,a,b){
  const yes=prior*a,no=(1-prior)*b
  return yes+no?yes/(yes+no):null
}
const stat=p=>p===null?'Tidak terdefinisi':pct(p)
const readout=t=>`<div class="readout">${t}</div>`
const compare=(a,b)=>metrics([a[0],stat(a[1])],[b[0],stat(b[1])])
function landscape(values,alt,points=[],lines=[]){
  const x=i=>47+i*303/(values.length-1),y=p=>151-132*p
  const curve=(arr,extra='')=>`<polyline points="${arr.map((p,i)=>x(i)+','+y(p)).join(' ')}" ${extra}/>`
  return `<svg class="chart" viewBox="0 0 376 187" role="img" aria-label="${alt}">
  ${[0,.5,1].map(p=>`<path d="M47 ${y(p)}h303"/><text x="40" text-anchor="end" y="${y(p)+4}">${p*100}%</text>`).join('')}
  ${curve(values)}${lines.map(l=>curve(l,'class="second"')).join('')}
  ${[0,Math.floor((values.length-1)/2),values.length-1].map(i=>`<text x="${x(i)}" y="172" text-anchor="middle">${i}</text>`).join('')}
  ${points.map(([i,p],j)=>`<path class="guide" d="M${x(i)} ${y(p)}V151"/><circle cx="${x(i)}" cy="${y(p)}" r="5.8" class="${j?'orange':''}"/>`).join('')}</svg>`
}
labs.sky=root=>{
  setup(root,pick('sky','Pagi yang diketahui',['Semua','Mendung','Tidak mendung'],1),({sky})=>{
    const [wet,n]=[[20,100],[18,30],[2,70]][sky]
    const cells=seq(100,i=>{
      const take=sky===0||(sky===1?i<30:i>=30)
      const rain=i<18||i===30||i===31
      return '<i class="'+(!take?'excluded':rain?'rain':'dry')+'"></i>'
    }).join('')
    return [`<div class="diary" aria-hidden="true">${cells}</div><small>Hijau berarti hujan · Krem berarti kering · Abu-abu disisihkan</small>`+metrics(['Hujan',wet+' / '+n],['Peluang',pct(wet/n)]),
      `Tiga baris teratas menunjukkan 30 hari yang paginya mendung. ${sky?'Dari <b>'+n+' hari</b> yang sesuai dengan pilihanmu, '+wet+' hari berakhir hujan.':'Kalau semua hari dihitung, ada 18 + 2 hari hujan dari 100 hari, yaitu 20%.'}`]
  })
}
const familyLabels=['PP','PL','LP','LL']
function familyWeights(mode){
  // Counts are compared within a scenario. Each row may represent several equally likely records.
  return [[1,1,0,0],[1,1,1,0],[2,1,1,0],[7,4,4,0]][mode]
}
labs.family=root=>{
  setup(root,pick('family','Cara mendapatkan petunjuk',['Kakaknya perempuan','Minimal satu perempuan','Anak yang ditemui perempuan','Tantangan · lahir musim dingin'],1),({family})=>{
    const counts=familyWeights(family),total=sum(counts)
    const note=['Kakak harus perempuan. Sisihkan LP dan LL karena kakaknya laki-laki.','Satu keluarga dihitung sekali jika setidaknya ada satu anak perempuan.','Pilih keluarga secara merata, lalu satu anak secara acak. Dalam keluarga PP, siapa pun yang terpilih pasti perempuan.','Anggap empat musim sama mungkin untuk tiap anak dan saling bebas dari jenis kelamin serta musim kelahiran saudaranya. Petunjuknya ada anak perempuan yang lahir di musim dingin. Untuk PP, kalau kakak lahir saat musim dingin, adik bisa lahir di 4 musim. Jika adik yang lahir saat musim dingin, kakak bisa lahir di 4 musim. Kurangi satu karena kedua anak lahir saat musim dingin terhitung dua kali. Jadi ada 7 cara dari PP, ditambah 4 dari PL dan 4 dari LP, totalnya 15.'][family]
    const cards=counts.map((v,i)=>`<div class="familyTile ${!v?'muted':i===0?'target':''}"><b>${familyLabels[i]}</b><span>${v} cara</span></div>`).join('')
    return [`<div class="families">${cards}</div><small>P = perempuan · L = laki-laki · Kakak ditulis di kiri</small>`+metrics(['Hasil dengan dua anak perempuan',counts[0]+' / '+total],['Peluang dua perempuan',pct(counts[0]/total),ratio(counts[0],total)]),note]
  })
}
labs.pebble2=root=>{
  setup(root,pick('given','Bukti',['Tanpa bukti','B terjadi','B tidak terjadi'],1)+range('weight','Tiket untuk nomor 5',1,6,1),({given,weight})=>{
    let denom=0,num=0
    const nodes=seq(9,j=>{
      const i=j+1,b=[5,6,8,9].includes(i),a=i<=5
      const take=given===0||b===(given===1),w=i===5?weight:1
      if(take){denom+=w;if(a)num+=w}
      return `<span class="${b?'inB':''} ${!take?'dim':a?'keep':''}">${i}${w>1?'<sup>×'+w+'</sup>':''}</span>`
    }).join('')
    return [`<div class="peb2">${nodes}</div><small>Garis putus-putus = B · Hijau = anggota A yang masih mungkin</small>`+metric(['P(A)','P(A | B)','P(A | Bᶜ)'][given],num+' / '+denom+' ≈ '+pct(num/denom)),
      `Awalnya ada ${weight+8} tiket. ${['Kita menghitung semua nomor.','Hanya nomor 5, 6, 8, dan 9 yang masuk B.','Kita sisihkan nomor 5, 6, 8, dan 9.'][given]} Dari ${denom} tiket yang masih mungkin terambil, <b>${num}</b> mewakili nomor di A. Jadi peluangnya ${num}/${denom}.`]
  })
}
labs.cards=root=>{
  setup(root,pick('cards','Informasi yang diberikan',['Kartu pertama hati','Kartu kedua merah'])+pick('replace','Setelah kartu pertama diambil',['Simpan','Kembalikan']),({cards,replace})=>{
    const joint=13*(25+replace),total=(cards?26:13)*(51+replace)
    return [`<div class="playing"><span class="playingCard">♥<small>Hati</small></span><b>∩</b><span class="playingCard">♥ ♦<small>Merah</small></span></div>`+
      metric(cards?'Peluang pertama hati jika kedua merah':'Peluang kedua merah jika pertama hati',ratio(joint,total),pct(joint/total))+readout(`${number(joint)} dari ${number(total)} pasangan`),
      `${cards?'Ada 26 pilihan kartu merah untuk posisi kedua':'Ada 13 pilihan kartu hati untuk posisi pertama'}. Untuk tiap pilihan, posisi lainnya bisa diisi ${51+replace} kartu. Dari ${number(total)} urutan itu, ada 13 × ${25+replace} yang diawali kartu hati dan diikuti kartu merah. ${replace?'Kita mengembalikan kartu pertama sehingga seluruh 52 kartu tersedia lagi.':''}`]
  })
}
function tests(prior,sense,spec){
  const diseased=prior*100,healthy=10000-diseased
  const tp=prior*sense,fp=(100-prior)*(100-spec)
  return {tp,fp,fn:diseased-tp,tn:healthy-fp,post:tp+fp?tp/(tp+fp):null}
}
labs.screen=root=>{
  setup(root,range('prior','Orang yang punya D',0,100,1,'%')+range('sens','Positif jika punya D',0,100,95,'%')+range('spec','Negatif jika tanpa D',0,100,95,'%')+button('base','Kembali ke contoh Fred',''),(v,act)=>{
    if(act)for(const [key,x] of Object.entries({prior:1,sens:95,spec:95})){
      v[key]=x
      const el=$('input[name='+key+']',root)
      el.value=x;$('output',el.parentElement).textContent=x+'%'
    }
    const {prior,sens,spec}=v,{tp,fp,fn,tn,post}=tests(prior,sens,spec)
    return [grid(['Dari 10.000','Positif','Negatif'],[['Dengan D',number(tp),number(fn)],['Tanpa D',number(fp),number(tn)],['Total',number(tp+fp),number(fn+tn)]],2)+metric('Punya D di antara yang positif',stat(post),post===null?'Tidak ada hasil positif':number(tp)+' / '+number(tp+fp)),
    post===null?'Tidak ada hasil positif untuk dibandingkan. Ubah salah satu pengaturan sampai setidaknya satu orang mendapat hasil positif.':`Dari ${number(tp+fp)} hasil positif, <b>${number(tp)} orang punya D</b> dan ${number(fp)} tidak. Di antara orang tanpa D, yang mendapat hasil positif sebesar 100% − ${spec}% = ${100-spec}%.`]
  })
}
function coin(h,t,prior=.5){
  const fair=.5**(h+t),biased=.75**h*.25**t
  const posterior=bayes(prior,fair,biased)
  return {fair,biased,posterior,predict:.5*posterior+.75*(1-posterior)}
}
labs.mystery=root=>{
  setup(root,range('prior','Peluang awal koin biasa',0,100,50,'%')+range('h','Jumlah H berturut-turut',0,8,3),({prior,h})=>{
    const x=coin(h,0,prior/100)
    if(!h)return [readout('Belum dilempar')+metric('Peluang koin biasa',pct(x.posterior)),
      'Belum ada bukti baru. Peluang koin biasa masih sama dengan peluang awal. Geser jumlah H ke 1 untuk melihat apa yang berubah.']
    // A common multiple gives whole expected counts for both kinds of coin.
    const a=prior/gcd(prior,100),b=(100-prior)/gcd(prior,100)
    const u=a*2**h,v=b*3**h,trial=4**h,pattern='H'.repeat(h)
    const start=a===b?'masing-masing koin dipakai '+number(trial)+' kali':
      'koin biasa dipakai '+number(a*trial)+' kali dan koin berat sebelah '+number(b*trial)+' kali'
    const note=`Bayangkan ${start}. Tiap percobaan berisi ${h} lemparan. Rata-rata ada ${number(u)} hasil ${pattern} dari koin biasa dan ${number(v)} dari koin berat sebelah. Jadi <b>${number(u)} dari ${number(u+v)}</b> hasil ${pattern} berasal dari koin biasa.`
    return [readout(pattern)+meter('Peluang '+pattern+' pada koin biasa',x.fair)+meter('Pada koin berat sebelah',x.biased,true)+metric('Peluang koin biasa setelah melihat '+pattern,pct(x.posterior),number(u)+' dari '+number(u+v)),note]
  })
}

labs.unique=root=>{
  setup(root,range('suspects','Jumlah tersangka',2,201,101)+range('inn','Kecocokan jika tak bersalah',1,40,1,'%')+range('guilty','Kecocokan jika pelaku',45,99,80,'%'),({suspects,inn,guilty})=>{
    const a=inn/guilty,b=(100-guilty)/(100-inn)
    return [meter('Baru satu orang yang diperiksa',1/(1+(suspects-1)*a))+meter('Semua diperiksa, hanya dia yang cocok',1/(1+(suspects-1)*a*b),true),`Anggap hanya ada satu pelaku. Awalnya masing-masing dari ${suspects} orang punya peluang yang sama. Pada hitungan pertama, kita belum tahu apakah ${suspects-1} orang lain juga punya ciri itu. Pada hitungan kedua, kita sudah tahu bahwa tidak satu pun dari mereka memilikinya.`]
  })
}
labs.predict=root=>{
  setup(root,range('h','Jumlah sisi H',0,8,3)+range('t','Jumlah sisi T',0,8,0),({h,t})=>{
    const x=coin(h,t)
    return [compare(['Koinnya biasa',x.posterior],['H berikutnya',x.predict])+meter('Bagian H dari koin biasa',x.posterior*.5)+meter('Bagian H dari koin berat sebelah',(1-x.posterior)*.75,true),
      `Kalikan peluang tiap koin dengan peluang H pada koin itu, lalu jumlahkan. ${pct(x.posterior)} × ½ + ${pct(1-x.posterior)} × ¾ ≈ <b>${pct(x.predict)}</b>.`]
  })
}
function panelChance(n,s){
  return bayes(.5,s+(1-s)*.8**n,s+(1-s)*.2**n)
}
labs.panel=root=>{
  setup(root,range('judges','Jumlah penilai',1,50,3)+range('error','Peluang gangguan bersama',0,25,5,'%'),({judges,error})=>{
    const s=error/100,values=seq(51,i=>panelChance(i,s)),p=values[judges]
    return [metric('Peluang bersalah jika suara bulat',p===1?'&gt;99,99%':pct(p))+landscape(values,'Peluang setelah keputusan bulat menurut banyak penilai',[[judges,p]])+'<small>Mendatar = jumlah penilai · Titik 0 = peluang sebelum ada suara</small>',
      `Sebelum pemungutan suara, peluang bersalah kita anggap 50%. Tanpa gangguan, tiap penilai memutuskan sendiri. Peluang memilih “bersalah” sebesar 80% kalau terdakwa bersalah dan 20% kalau tidak. ${s?'Kalau terjadi gangguan, semua penilai memilih “bersalah”. Coba bandingkan 3 penilai dengan 20.':'Tanpa gangguan, setiap tambahan suara “bersalah” menaikkan peluang terdakwa bersalah.'}`]
  })
}
labs.pairs=root=>{
  setup(root,pick('events','Kejadian yang dibandingkan',['A dan B','A dan C','B dan C','A, B, dan C'],0),({events})=>{
    const rows=['HH','HT','TH','TT'],which=[[0,1],[0,2],[1,2],[0,1,2]][events]
    const flags=rows.map(r=>[r[0]==='H',r[1]==='H',r[0]===r[1]])
    const ok=flags.map(a=>which.every(i=>a[i]))
    return [grid(['Urutan','A','B','C','Lolos'],flags.map((a,i)=>[rows[i],...a.map(x=>x?'✓':'·'),ok[i]?'Ya':'—']))+metrics(['Lolos semua syarat',ratio(ok.filter(Boolean).length,4)],['Hasil kali','1/'+2**which.length]),
    events===3?'Hanya HH yang memenuhi ketiganya. Peluangnya ¼. Hasil kali tiga peluangnya hanya ⅛, jadi ketiganya tidak saling bebas.':'Tepat satu dari empat urutan memenuhi kedua syarat. Peluang irisannya sama dengan ½ × ½. Coba pilih ketiganya.']
  })
}
labs.hidden=root=>{
  setup(root,pick('coin','Apa yang diketahui?',['Belum tahu','Biasa','Berat sebelah']),({coin})=>{
    const p=[.625,.5,.75][coin],hh=[13/32,.25,9/16][coin]
    return [compare(['Peluang H kedua',p],['Jika H pertama sudah muncul',hh/p])+meter('P(H₁ dan H₂)',hh)+meter('P(H₁) × P(H₂)',p*p,true),
      coin?'Jenis koin sudah pasti. Lemparan pertama tidak memberi informasi tentang lemparan kedua.':'H pada lemparan pertama membuat koin berat sebelah lebih mungkin terpilih. Dua hasil jadi bergantung karena kamu memakai koin tersembunyi yang sama.']
  })
}
labs.cry=root=>{
  setup(root,range('h','Peluang lapar',5,95,50,'%',5)+range('t','Peluang lelah',5,95,50,'%',5),({h,t})=>{
    const c=1-(1-h/100)*(1-t/100),joint=h*t/10000/c
    return [metric('Peluang menangis',pct(c))+meter('Lapar dan lelah di antara yang menangis',joint)+meter('Nilainya seandainya lapar dan lelah tetap saling bebas di antara yang menangis',joint/c,true),
    `Sebelum kita mendengar tangisan, lapar dan lelah saling bebas. Di antara yang menangis, peluang lelah ${pct(t/100/c)}. Kalau diketahui juga lapar, peluang lelah kembali ke ${t}% karena lapar sendiri sudah menjelaskan tangisan.`]
  })
}

function reportModel(r,negative){
  const a=negative?(1-r)*.05:r+(1-r)*.95
  const b=negative?(1-r)*.95:r+(1-r)*.05
  return {a,b,step:bayes(19/118,a,b),direct:bayes(.01,.95*a,.05*b)}
}
labs.reports=root=>{
  setup(root,range('r','Peluang laporan disalin',0,100,0,'%',5)+pick('negative','Laporan kedua',['Positif','Negatif']),({r,negative})=>{
    const {a,b,step,direct}=reportModel(r/100,negative)
    const how=step===null?'':`<details class="whyEqual"><summary>Kenapa dua cara hitungnya sama?</summary>
      <p>Sesudah hasil positif pertama, bayangkan 95 orang dengan D dan 495 tanpa D. Untuk laporan kedua, pakai bagian yang sesuai di tiap kelompok.</p>
      ${grid(['Peluang laporan kedua','Dengan D','Tanpa D'],[[negative?'Negatif':'Positif',pct(a),pct(b)]])}
      <p><b>Bertahap</b> · Mulai dari 95/590. Ambil ${pct(a)} dari 95 dan ${pct(b)} dari 495. Di antara orang dengan kedua hasil tadi, yang punya D sebesar ${stat(step)}.</p>
      <p><b>Sekaligus</b> · Dari awal, peluang dua laporan ini pada kelompok D adalah 95% × ${pct(a)}. Pada kelompok tanpa D, 5% × ${pct(b)}. Setelah memperhitungkan porsi awal 1% dan 99%, hasilnya ${stat(direct)}. Dua cara mengelompokkan hitungan yang sama memberi hasil sama.</p></details>`
    return [compare(['Setelah laporan 1',19/118],['Setelah laporan 2',step])+readout('Positif → '+(negative?'Negatif':'Positif'))+how,
      step===null?'Salinan hasil positif tidak mungkin negatif. Tidak ada kasus yang sesuai. Turunkan peluang disalin untuk melihat perhitungan.':
      'Setelah positif pertama, peluang D sebesar 19/118 ≈ 16,10%. '+(negative?'Hasil negatif memastikan tes kedua baru. Pengali 1/19 membatalkan pengali 19 dari laporan pertama. Kita kembali ke 1%.':r===100?'Salinan pasti sama di kedua kelompok, jadi peluang tidak berubah.':`Pengali odds berikutnya adalah ${number(a)} / ${number(b)} ≈ ${number(a/b)}. Coba naikkan peluang disalin hingga 100%.${r===0?' Kalau pasti tes baru, dua hasil positif memberi peluang 361/460.':''}`)]
  })
}
// Monty never opens the player's door or the car.
function monty(car,choice,roll){
  const allowed=[1,2,3].filter(x=>x!==car&&x!==choice)
  const opened=allowed.length===1?allowed[0]:allowed[roll<.5?0:1]
  return {opened,other:6-opened-choice}
}
const prizeArt=isCar=>`<svg class="prize" viewBox="0 0 100 88" aria-hidden="true" fill="#fff9e8" stroke="#213d35" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${isCar?
  '<path d="M19 48l9-21q2-5 9-5h26q7 0 9 5l9 21" fill="#e6a645"/><path d="M27 45l8-17h30l8 17Z" fill="#d7e8dc"/><rect x="15" y="55" width="15" height="21" rx="4" fill="#335249"/><rect x="70" y="55" width="15" height="21" rx="4" fill="#335249"/><rect x="11" y="44" width="78" height="23" rx="9" fill="#ea9644"/><circle cx="24" cy="55" r="6"/><circle cx="76" cy="55" r="6"/><path d="M40 56h20M42 61h16M11 39h7m64 0h7"/>':
  '<path d="M34 35Q18 21 27 6q3 14 18 20M66 35Q82 21 73 6q-3 14-18 20" fill="#cc9d65"/><path d="M40 35Q29 20 7 29q6 19 27 14M60 35Q71 20 93 29q-6 19-27 14"/><path d="M39 62l5 19 6-5 5 5 6-19"/><path d="M30 37c0-23 40-23 40 0l-6 24q-14 17-28 0Z"/><path d="M38 42h4m16 0h4M46 55l4 3 4-3m-4 3v5" stroke-width="4"/>'}</svg>`
labs.doors=root=>{
  root.classList.add('game')
  let car=randomInt(3)+1,choice,opened,other,final,wins=[0,0],played=[0,0]
  function show(focus=false){
    const caption=!choice?'Pilih satu pintu':!final?'Bertahan atau pindah?':car===final?'Kamu dapat mobil!':'Kamu dapat kambing'
    const doors=[1,2,3].map(i=>{
      const open=final||opened===i,selected=i===(final||choice)
      const prize=car===i?'Mobil':'Kambing'
      const status=open?prize:choice===i?'Pilihanmu':choice?'Tersisa':'Pintu '+i
      const aria='Pintu '+i+(open?', '+prize:'')+(selected?', pilihanmu':'')
      return `<button class="door ${open?'open':''} ${selected?'mine':''}" data-pick="${i}" aria-label="${aria}" ${choice?'disabled':''}><span class="panelDoor">${open?prizeArt(i===car):'<b>'+i+'</b><i></i>'}</span><small>${status}${final&&selected?' · pilihanmu':''}</small></button>`
    }).join('')
    const controls=!choice?'':!final?button('stay','Tetap di '+choice,'')+button('swap','Pindah ke '+other):button('again','Main lagi ↻')
    const text=!choice?'Satu mobil, dua kambing. Cari mobilnya.':!final?`Monty membuka pintu ${opened}. Ada kambing.`:
      `Mobil di pintu ${car}. ${choice===car?'Bertahan menang karena pilihan awal benar.':'Pilihan awal meleset, pindah menang.'}`
    root.innerHTML=`<div class="score"><b>Monty Hall</b><span class="scores"><span>Bertahan ${wins[0]}/${played[0]}</span><span>Pindah ${wins[1]}/${played[1]}</span></span></div><div class="gameText" role="status"><strong>${caption}</strong><div>${text}</div></div><div class="doors">${doors}</div><div class="doorActions">${controls||'<span>Pilih satu pintu untuk mulai</span>'}</div>${final?'<div class="scoreNote">Pilihan awalmu benar dengan peluang ⅓, jadi bertahan menang dengan peluang ⅓. Kalau pilihan awalmu meleset, Monty pasti menyisakan mobil di pintu yang lain. Karena itu pindah menang dengan peluang ⅔. Dua pintu itu tidak 50:50, karena Monty tidak pernah membuka pintu mobil. Hasil satu putaran bisa berbeda. Skor di atas berarti menang / putaran.<a href="'+(document.body.dataset.section==='2.10'?'':'lab-02.html')+'#monty-sim">Bandingkan di ribuan putaran →</a></div>':''}`
    if(focus)$('button:not(:disabled)',root).focus({preventScroll:true})
  }
  root.addEventListener('click',e=>{
    const el=e.target.closest('button')
    if(!el||el.disabled)return
    const action=el.dataset.act
    if(!choice&&el.dataset.pick){
      choice=Number(el.dataset.pick)
      const m=monty(car,choice,Math.random())
      opened=m.opened;other=m.other
    }else if(!final&&(action==='stay'||action==='swap')){
      final=action==='stay'?choice:other
      const strategy=action==='stay'?0:1
      played[strategy]++
      if(final===car)wins[strategy]++
    }else if(action==='again'){
      car=randomInt(3)+1
      choice=opened=other=final=undefined
    }
    show(e.detail===0)
  })
  show()
}
function hostOdds(b,door){
  const k=door===2?b:1-b
  return {k,stay:k/(1+k),swap:1/(1+k)}
}
labs.host=root=>{
  setup(root,range('b','Buka 2 jika bebas memilih',0,100,50,'%',5)+pick('observed','Pintu yang dibuka',['Pintu 2','Pintu 3']),({b,observed})=>{
    const door=2+observed,{k,stay,swap}=hostOdds(b/100,door)
    return [grid(['Mobil di','Monty buka '+door,'Peluang keduanya'],[1,2,3].map(i=>{
      const p=i===1?k:i===door?0:1
      return [i,pct(p),pct(p/3)]
    }))+compare(['Tetap di 1',stay],['Pindah ke '+(5-door),swap]),
      `Perhatikan kolom terakhir. Mobil bisa ada di pintu 1 atau ${5-door}. Kalau kita pindah, kita menang hanya saat mobil di pintu ${5-door}. Bagi peluang baris itu dengan jumlah kedua baris. Hasilnya <b>${pct(swap)}</b>, dan angka ini hanya untuk putaran saat Monty membuka pintu ${door}.`]
  })
}

function extinction(n){
  const x=[0]
  for(let t=0;t<n;t++){
    const p=x[t]
    x.push((1+p+p*p)/3)
  }
  return x
}

// Use the reciprocal when q/p exceeds one to avoid very large powers.
function ruin(i,N,p){
  if(i===0||i===N)return i/N
  if(p===0||p===1)return p
  if(p===.5)return i/N
  const r=p>.5?(1-p)/p:p/(1-p)
  return (p>.5?1:r**(N-i))*(1-r**i)/(1-r**N)
}
// A single simulated lineage, separate from the exact cumulative chance.
function familyPath(minutes,random=Math.random){
  const counts=[1]
  while(counts.length<=minutes){
    const parents=counts[counts.length-1]
    let children=0
    for(let j=0;j<parents;j++)children+=Math.floor(random()*3)
    counts.push(children)
    if(children===0)break
  }
  return counts
}
function trail(values,limit,alt,end=values.length-1){
  const last=values.length-1
  const x=i=>35+285*i/Math.max(1,last)
  const y=v=>95-80*v/limit
  return `<svg class="trace" viewBox="0 0 346 126" role="img" aria-label="${alt}">
    <path d="M35 15H320M35 95H320" stroke="#b7cec2" fill="none"/>
    <text x="29" y="19" text-anchor="end">${limit}</text><text x="29" y="99" text-anchor="end">0</text>
    <text x="35" y="116" text-anchor="middle">0</text>
    ${last?'<text x="320" y="116" text-anchor="middle">'+number(end)+'</text>':''}
    <polyline points="${values.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1)).join(' ')}" fill="none" stroke="#00695b" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="35" cy="${y(values[0])}" r="3.5" fill="#00695b"/>
    <circle cx="${x(last)}" cy="${y(values[last])}" r="4.5" fill="#ac4822"/></svg>`
}
function boboDots(n){
  return `<div class="organisms" aria-hidden="true">${seq(Math.min(n,15),i=>'<i style="transform:rotate('+(i*37)+'deg)"></i>').join('')+(n>15?' +'+(n-15):n?'':'∅')}</div>`
}
labs.extinct=root=>{
  const x=extinction(100)
  setup(root,range('t','Batas waktu',0,100,2,' menit')+button('family','Jalankan satu keluarga Bobo'),({t},act)=>{
    const exact=t?x[t]-x[t-1]:0
    let path='',note=t?`Sampai menit sebelumnya, ${pct(x[t-1])} sudah punah. Tambah ${pct(exact)} yang punah tepat sekarang. Peluang masih hidup di menit ${t} sebesar ${pct(1-x[t])}.`:'Kolam masih berisi satu ameba. Coba menit 1, lalu menit 2.'
    if(act==='family'){
      const v=familyPath(t),last=v[v.length-1],elapsed=v.length-1
      const label=last?'Menit '+elapsed+' · masih ada '+number(last)+' ameba':'Punah di menit '+elapsed+' dari '+t
      path=readout(label)+boboDots(last)+trail(v,Math.max(...v),'Banyak ameba sepanjang waktu. '+label)+'<small>Mendatar = menit · Tegak = jumlah ameba di satu percobaan</small>'
      note=`${last?'Keluarga ini masih hidup di batas waktu.':'Begitu jumlah ameba nol, keluarga ini punah dan tidak bisa kembali.'} Ini satu hasil acak. Persentase teori menggabungkan semua kemungkinan, jadi angkanya tetap saat kamu mengundi lagi.`
    }else{
      path=boboDots(1)+'<small>Awal · satu ameba</small>'+landscape(x,'Peluang sudah punah menurut waktu',[[t,x[t]]])+'<small>Mendatar = menit · Tegak = peluang sudah punah</small>'
    }
    return [compare(['Punah sampai menit '+t,x[t]],['Punah tepat menit '+t,exact])+path,note]
  })
}
// Stop at a boundary or keep the path available for another batch.
function runWalk(start,p,rounds=100000,random=Math.random){
  let pos=start
  const path=[pos]
  while(pos>0&&pos<200&&path.length<=rounds){
    pos+=random()<p?1:-1
    path.push(pos)
  }
  return path
}
labs.walk=root=>{
  let played=[],start=100
  setup(root,range('tokens','Token awal A',0,200,100)+range('win','Peluang A menang satu ronde',0,100,49,'%')+button('step','Undi satu langkah','')+button('finish','Main sampai selesai')+button('restart','Kembali ke awal',''),({tokens,win},action)=>{
    const p=win/100,x=seq(201,i=>ruin(i,200,p))
    const label=i=>i>0&&i<200&&p>0&&p<1&&x[i]===1?'&gt;99,99%':i>0&&i<200&&p>0&&p<1&&x[i]===0?'&lt;0,01%':pct(x[i])
    if(!action||action==='restart'){start=tokens;played=[start]}
    if(action==='step'||action==='finish'){
      const path=runWalk(played[played.length-1],p,action==='step'?1:100000)
      played=played.concat(path.slice(1))
    }
    const current=played[played.length-1],done=current===0||current===200,round=played.length-1
    $('[data-act=step]',root).disabled=done
    const finish=$('[data-act=finish]',root)
    finish.disabled=done
    finish.textContent=round>=100000&&!done?'Lanjutkan permainan':'Main sampai selesai'
    const result=done?(current?'A menang':'B menang'):'Permainan berjalan'
    const note=done?`${result}. ${round?'Ini hasil satu permainan. Peluang di atas berlaku saat permainan dimulai. Coba ulangi dari posisi yang sama.':'Permainan sudah di batas. Geser jumlah awal token A ke antara 1 dan 199.'}`:
      round?`A ${played[round-1]<current?'menang':'kalah'} di ronde terakhir. ${played[round-1]} → ${current} token. Peluang A dari posisi baru sebesar ${label(current)}. ${round>=100000?'Lanjutkan untuk memainkan ronde berikutnya.':''}`:
      `A perlu mencapai 200 sebelum menyentuh 0. Menang satu ronde menambah satu token. Kalah mengurangi satu. Peluang di atas adalah peluang A menang seluruh permainan.`
    let graph=landscape(x,'Peluang A menang menurut jumlah token awal',[[start,x[start]]])+'<small>Mendatar = token awal A · Tegak = peluang akhir</small>'
    if(round){
      // Limit the number of SVG vertices on slow devices. Always retain both endpoints.
      const stride=Math.max(1,Math.ceil(round/2000))
      const samples=played.filter((_,j)=>j%stride===0||j===round)
      graph=`<strong>${result} · ${number(round)} ronde</strong>`+readout(`A punya ${current} · B punya ${200-current}`)+trail(samples,200,`A mulai dengan ${start} dan berakhir dengan ${current} token setelah ${round} ronde`,round)+'<small>Mendatar = ronde · Tegak = token A'+(stride>1?' · disampel tiap '+stride+' ronde':'')+'</small>'
    }
    return [metric('Peluang A menang dari awal',label(start),'Mulai dengan '+start+' dari 200 token')+graph,note]
  })
}

labs.reverse=root=>{
  setup(root,range('good','Total barang yang lolos',9,1000,900),({good})=>[
    meter('P(berstiker | lolos) · 9 / '+number(good),9/good)+meter('P(lolos | berstiker) · 9 / 10',.9,true),
    `Ada ${number(good-9)} barang lolos tanpa stiker. Jadi 9 dibagi ${number(good)} kalau memilih dari barang yang lolos. Kalau memilih dari barang berstiker, 9 tetap dibagi 10.`])
}
labs.omission=root=>{
  setup(root,pick('subset','Syarat yang dipakai',['Semua kasus pembunuhan (M)','Ada riwayat kekerasan (M dan A)','Tanpa riwayat kekerasan (M tanpa A)'],1),({subset})=>{
    const counts=[[20,80],[10,8],[10,72]], [a,b]=counts[subset]
    return [grid(['Kasus M','G','Bukan G','Total'],[['Semua',20,80,100],['Ada A',10,8,18],['Tanpa A',10,72,82]],subset)+metric('Suami pelakunya',pct(a/(a+b)),a+' dari '+(a+b)+' kasus · '+['P(G | M)','P(G | M,A)','P(G | M,Aᶜ)'][subset]),
      `Dari ${a+b} kasus di baris ini, suami adalah pelakunya dalam ${a} kasus. Angka 1 dari 10.000 di teks dihitung dari semua pasangan dengan riwayat A, termasuk yang istrinya tidak dibunuh. Pasangan seperti itu tidak ada di tabel ini.`]
  })
}
function simpson(h,n){
  return [h*7/9+(1-h),n*.2+(1-n)*.9]
}
labs.simpson=root=>{
  const curves=seq(101,i=>simpson(i/100,i/100))
  const slider=range('heart','Porsi jantung bersama',0,100,50,'%')
  setup(root,pick('mix','Komposisi kasus',['Data asli','Samakan porsi'])+slider,({mix,heart})=>{
    const el=$('input[name=heart]',root)
    el.disabled=!mix
    if(el.parentElement)el.parentElement.hidden=!mix
    const H=mix?heart:90,N=mix?heart:10,[h,n]=simpson(H/100,N/100)
    return [metrics(['Hibbert · hijau',pct(h),H+'% jantung'],['Nick · jingga',pct(n),N+'% jantung'])+
    landscape(curves.map(r=>r[0]),'Keberhasilan menurut porsi jantung bagi Hibbert dan Nick',[[H,h],[N,n]],[curves.map(r=>r[1])])+'<small>Porsi kasus jantung (%) · sumbu tegak menunjukkan keberhasilan</small>',
    mix?`Bandingkan dua titik di posisi mendatar yang sama. Hibbert unggul ${((h-n)*100).toLocaleString('id-ID',{maximumFractionDigits:1})} poin persentase. Geser ke ujung kiri untuk plester saja atau ujung kanan untuk jantung saja.`:'Nick unggul 3 poin persentase pada gabungan. Perhatikan posisi dua titik di sumbu mendatar. Pilih <b>Samakan porsi</b> agar keduanya punya komposisi kasus yang sama.']
  })
}
labs.days=root=>{
  setup(root,pick('day','Bukti terbaru',['Senin · HHH','Selasa · H','Selasa · T']),({day})=>{
    const v=[8/35,16/97,16/43][day],formula=['8/35','16/97','16/43'][day]
    return [meter('Koin biasa · sebelum dilempar',.5)+meter('Senin · setelah HHH',8/35,true)+(day?meter(day===1?'Selasa · setelah HHHH':'Selasa · setelah HHHT',v):'')+metric('Peluang koin biasa saat ini',formula,pct(v)),
      ['Di antara 35 hasil HHH, rata-rata 8 berasal dari koin biasa. Coba tambahkan satu H, lalu bandingkan dengan satu T.','Dari 140 percobaan yang lolos Senin, rata-rata 32 memakai koin biasa dan 108 koin berat sebelah. H muncul lagi pada 16 dan 81 percobaan. Jadi 16 dari 97 memakai koin biasa.','Dari 140 percobaan yang lolos Senin, rata-rata 32 memakai koin biasa dan 108 koin berat sebelah. T muncul pada 16 dan 27 percobaan. Jadi 16 dari 43 memakai koin biasa.'][day]]
  })
}
labs.mastery=root=>{
  const prompts=[
    ['2.1','conditioning','Menentukan hari mana yang dihitung setelah tahu paginya mendung.'],
    ['2.2','conditional-probability','Menjelaskan kenapa dua petunjuk tentang anak perempuan bisa memberi jawaban berbeda.'],
    ['2.3','bayes','Menghitung peluang Fred punya D setelah tesnya positif.'],
    ['2.4','evidence','Memperkirakan hasil lemparan keempat setelah tiga H.'],
    ['2.5','independence','Membedakan independensi berpasangan dan bersama.'],
    ['2.6','updating','Menjelaskan kapan laporan kedua memberi informasi baru.'],
    ['2.7.1','monty-hall','Menjelaskan pengaruh aturan Monty.'],
    ['2.7.2','first-step','Menghitung peluang menang dari jumlah token setelah satu ronde.'],
    ['2.8','paradoxes','Menjelaskan kenapa peringkat dua dokter bisa berbalik saat pasien digabung.'],
    ['2.10','lab-02','Menguji dua strategi pada sampel yang sama.']
  ]
  root.innerHTML=`<div class="checks">${prompts.map(([num,file,title])=>`<div><label><input type="checkbox" name="${num}" ${read('skill.'+num)==='1'?'checked':''}>${title}</label><a href="${file}.html">§${num} ↗</a></div>`).join('')}<p role="status"></p></div>`
  const count=()=>{$('p',root).textContent=$$('input:checked',root).length+' dari '+prompts.length+' konsep dikuasai'}
  root.onchange=e=>{save('skill.'+e.target.name,e.target.checked?'1':'0');count()}
  count()
}

function familyTrial(n){
  let pp=0,older=0,either=0
  for(let i=0;i<n;i++){
    const a=randomInt(2)===0,b=randomInt(2)===0
    if(a&&b)pp++
    if(a)older++
    if(a||b)either++
  }
  return {pp,older,either}
}
labs['family-sim']=root=>{
  setup(root,batch()+button('run','Undi keluarga'),({n})=>{
    const {pp,older,either}=familyTrial(n)
    const row=(label,k,expected)=>[label,number(pp)+' / '+number(k),stat(k?pp/k:null),expected]
    return [grid(['Syarat','PP / lolos','Hasil','Teori'],[row('Kakak P',older,'½'),row('Ada P',either,'⅓')])+python(`import numpy as np
rng = np.random.default_rng(2026)
n = ${n}
kakak, adik = rng.integers(1, 3, size=(2, n))
pp = (kakak == 1) & (adik == 1)
ada_p = (kakak == 1) | (adik == 1)
for syarat in [kakak == 1, ada_p]:
    print(pp[syarat].mean() if syarat.any() else None)`),
    `Dari ${number(n)} keluarga, ${number(pp)} punya dua anak perempuan. Kalau syaratnya minimal satu anak perempuan, kita ikut menghitung ${number(either-older)} keluarga dengan kakak laki-laki dan adik perempuan. ${n<10000?"Hasil sampel kecil bisa jauh dari teori. Coba ulangi dengan 10.000 keluarga.":"Coba ulangi untuk melihat seberapa banyak persentasenya berubah."}`]
  })
}
function stayWins(n){
  let stay=0
  for(let i=0;i<n;i++)if(randomInt(3)===0)stay++
  return stay
}
labs['monty-sim']=root=>{
  setup(root,batch().replaceAll('name="n"','name="games"')+button('run','Mainkan kedua strategi'),({games})=>{
    const stay=stayWins(games)
    return [meter('Bertahan · '+number(stay)+' menang',stay/games)+meter('Pindah · '+number(games-stay)+' menang',(games-stay)/games,true)+python(`import numpy as np
rng = np.random.default_rng(2027)
n = ${games}
mobil = rng.integers(1, 4, size=n)
bertahan = mobil == 1
pindah = ~bertahan
print(bertahan.mean(), pindah.mean())
assert bertahan.sum() + pindah.sum() == n`),
    `Percobaan baru bisa memberi hasil berbeda, terutama saat sampelnya kecil. Jumlah kemenangan selalu ${number(games)}. Peluang menurut teori 1/3 untuk bertahan dan 2/3 untuk pindah. Selisih absolut proporsi pindah dari 2/3 pada sampel ini sekitar ${(100*Math.abs((games-stay)/games-2/3)).toLocaleString('id-ID',{maximumFractionDigits:2})} poin persentase.`]
  })
}
const keyPrefix='farrel.probability.c02.v1.'
const memory={}
function read(k){
  try{return localStorage.getItem(keyPrefix+k)??memory[k]}catch{return memory[k]}
}
function save(k,v){
  memory[k]=v
  try{localStorage.setItem(keyPrefix+k,v)}catch{}
}
function progress(){
  const entries=$$('[data-progress]')
  const done=entries.filter(a=>read('done.'+a.dataset.progress)==='1')
  entries.forEach(a=>{
    $('i',a).textContent=done.includes(a)?'✓':''
    if(done.includes(a))$('i',a).setAttribute('aria-label','Selesai')
    else $('i',a).removeAttribute('aria-label')
  })
  $$('progress').forEach(p=>p.value=done.length)
  $$('.progressText').forEach(p=>p.textContent=done.length+' dari '+entries.length+' halaman selesai')
  const resume=$('#resume')
  if(resume){
    const next=entries.find(a=>!done.includes(a))
    resume.href=next?.href||'recap-02.html'
    resume.innerHTML=(!done.length?'Mulai belajar':next?'Lanjut ke §'+next.dataset.progress:'Ulangi rangkuman')+' <span>→</span>'
  }
  const end=$('#finish')
  if(end){
    const id='done.'+document.body.dataset.section
    const finished=read(id)==='1'
    end.textContent=finished?'✓ Selesai · Batalkan':'Tandai selesai'
    end.setAttribute('aria-pressed',finished)
    end.onclick=()=>{save(id,finished?'0':'1');progress()}
  }
}
function connectQuiz(question){
  const answers=$$('.options button',question)
  const feedback=$('p',question), key=Number(question.dataset.answer)
  const hint=document.createElement('p')
  hint.className='nudge'
  hint.hidden=true
  hint.setAttribute('role','status')
  const reveal=document.createElement('button')
  reveal.className='moreAnswer'
  reveal.textContent='Lihat pembahasan'
  reveal.hidden=true
  question.append(hint,reveal)
  const wrong=new Set()
  function show(right){
    reveal.hidden=hint.hidden=true
    feedback.hidden=false
    $('b',feedback).textContent=right?'Tepat.':'Jawaban '+ 'ABC'[key]+'.'
  }
  reveal.onclick=()=>show(false)
  answers.forEach((b,i)=>b.onclick=()=>{
    answers.forEach(option=>option.setAttribute('aria-pressed',option===b))
    const right=i===key
    if(!right)wrong.add(i)
    question.classList.toggle('miss',!right)
    if(right||wrong.size>=2)return show(right)
    feedback.hidden=true
    hint.textContent='Petunjuk · '+question.dataset.hint
    hint.hidden=reveal.hidden=false
  })
}

function init(){
  const chapters=$('#chapters')
  if(chapters){
    const media=matchMedia('(max-width: 920px)')
    chapters.open=!media.matches
    media.addEventListener('change',()=>chapters.open=!media.matches)
  }
  for(const question of $$('.question'))connectQuiz(question)
  progress()
  window.addEventListener('pageshow',progress)
  window.addEventListener('storage',progress)
  for(const el of $$('[data-lab]'))labs[el.dataset.lab](el)
}
if(typeof document!=='undefined')init()
