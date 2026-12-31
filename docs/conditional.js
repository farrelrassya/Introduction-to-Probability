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
  root.innerHTML=`<div class="inputs">${controls}</div><div class="out"><div class="view"></div><div class="insight" role="status"></div></div>`
  const view=$('.view',root), insight=$('.insight',root)
  function update(action,target){
    const values={}
    for(const el of $$('input,select',root)){
      if(el.type==='radio'&&!el.checked) continue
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
    insight.innerHTML=note
    if(action&&target&&view.contains(target)===false&&!target.isConnected){
      const replacement=$$('button',view).find(b=>b.dataset.act===action)
      if(replacement)replacement.focus({preventScroll:true})
    }
  }
  root.addEventListener('input',e=>update('',e.target))
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]')
    if(b)update(b.dataset.act,b)
  })
  update('')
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
      `Tiga baris pertama berisi 30 pagi mendung. ${sky?'Setelah disaring, penyebutnya <b>'+n+'</b>. Dari jumlah itu, '+wet+' hari berakhir hujan.':'Semua hari masuk, jadi (18 + 2)/100 = 20%.'}`]
  })
}
const familyLabels=['PP','PL','LP','LL']
function familyWeights(mode){
  // Counts are compared within a scenario. Each row may represent several equally likely records.
  return [[1,1,0,0],[1,1,1,0],[2,1,1,0],[7,4,4,0]][mode]
}
labs.family=root=>{
  setup(root,pick('family','Cara mendapatkan petunjuk',['Kakak P','Ada P','Anak acak P','P musim dingin'],1),({family})=>{
    const counts=familyWeights(family),total=sum(counts)
    const note=['Kakak harus perempuan. Coret kedua keluarga yang dimulai dengan L.','Satu keluarga dihitung sekali jika setidaknya ada satu anak perempuan.','Pilih keluarga secara merata, lalu satu anak secara acak. PP punya dua cara untuk memperlihatkan anak perempuan.','Minimal satu anak harus perempuan yang lahir saat musim dingin. Pada PP ada 4 + 4 − 1 pasangan musim yang cocok. Pada PL dan LP masing-masing ada 4.'][family]
    const cards=counts.map((v,i)=>`<div class="familyTile ${!v?'muted':i===0?'target':''}"><b>${familyLabels[i]}</b><span>${v} cara</span></div>`).join('')
    return [`<div class="families">${cards}</div><small>P = perempuan · L = laki-laki · Kakak ditulis di kiri</small>`+metrics(['Kasus PP / lolos',counts[0]+' / '+total],['Peluang PP',pct(counts[0]/total),ratio(counts[0],total)]),note]
  })
}
labs.pebble2=root=>{
  setup(root,pick('given','Bukti',['Tanpa bukti','B terjadi','B tidak terjadi'],1)+range('weight','Bobot nomor 5',1,6,1),({given,weight})=>{
    let denom=0,num=0
    const nodes=seq(9,j=>{
      const i=j+1,b=[5,6,8,9].includes(i),a=i<=5
      const take=given===0||b===(given===1),w=i===5?weight:1
      if(take){denom+=w;if(a)num+=w}
      return `<span class="${b?'inB':''} ${!take?'dim':a?'keep':''}">${i}${w>1?'<sup>×'+w+'</sup>':''}</span>`
    }).join('')
    return [`<div class="peb2">${nodes}</div><small>Garis putus-putus = B · Hijau = anggota A yang masih mungkin</small>`+metric(['P(A)','P(A | B)','P(A | Bᶜ)'][given],num+' / '+denom+' ≈ '+pct(num/denom)),
      `A = {1, 2, 3, 4, 5} dan B = {5, 6, 8, 9}. Bobot awal semua kerikil ${weight+8}. Bukti menyisakan ${denom} bagian. Bagi setiap bobot yang tersisa dengan ${denom} agar totalnya kembali satu.`]
  })
}
labs.cards=root=>{
  setup(root,pick('cards','Informasi yang diberikan',['Pertama hati','Kedua merah'])+pick('replace','Setelah kartu pertama diambil',['Simpan','Kembalikan']),({cards,replace})=>{
    const joint=13*(25+replace),total=(cards?26:13)*(51+replace)
    return [`<div class="playing"><span class="playingCard">♥<small>Hati</small></span><b>∩</b><span class="playingCard">♥ ♦<small>Merah</small></span></div>`+
      metric(cards?'P(hati pertama | merah kedua)':'P(merah kedua | hati pertama)',ratio(joint,total),pct(joint/total))+readout(`${number(joint)} dari ${number(total)} pasangan`),
      `Untuk kedua syarat sekaligus ada 13 × ${25+replace} urutan. Penyebutnya ${cards?'26 kartu merah untuk posisi kedua':'13 hati untuk posisi pertama'} × ${51+replace} kemungkinan untuk posisi lain. ${replace?'Setelah dikembalikan dan dikocok ulang, hasil kedua independen dari yang pertama.':''}`]
  })
}
function tests(prior,sense,spec){
  const diseased=prior*100,healthy=10000-diseased
  const tp=prior*sense,fp=(100-prior)*(100-spec)
  return {tp,fp,fn:diseased-tp,tn:healthy-fp,post:tp+fp?tp/(tp+fp):null}
}
labs.screen=root=>{
  setup(root,range('prior','Peluang awal',0,100,1,'%')+range('sens','Sensitivitas',0,100,95,'%')+range('spec','Spesifisitas',0,100,95,'%')+button('base','Kembali ke contoh Fred',''),(v,act)=>{
    if(act)for(const [key,x] of Object.entries({prior:1,sens:95,spec:95})){
      v[key]=x
      const el=$('input[name='+key+']',root)
      el.value=x;$('output',el.parentElement).textContent=x+'%'
    }
    const {prior,sens,spec}=v,{tp,fp,fn,tn,post}=tests(prior,sens,spec)
    return [grid(['Dari 10.000','Positif','Negatif'],[['Dengan D',number(tp),number(fn)],['Tanpa D',number(fp),number(tn)],['Total',number(tp+fp),number(fn+tn)]],2)+metric('P(D | positif)',stat(post),post===null?'Tidak ada hasil positif':number(tp)+' / '+number(tp+fp)),
    post===null?'Peluang bukti nol, jadi pecahannya tidak terdefinisi. Geser parameter sampai ada hasil positif.':`Dari ${number(tp+fp)} hasil positif, <b>${number(tp)} positif benar</b> dan ${number(fp)} positif palsu. Tingkat positif palsu sebesar 100% − ${spec}% = ${100-spec}%.`]
  })
}
function coin(h,t,prior=.5){
  const fair=.5**(h+t),biased=.75**h*.25**t
  const posterior=bayes(prior,fair,biased)
  return {fair,biased,posterior,predict:.5*posterior+.75*(1-posterior)}
}
labs.mystery=root=>{
  setup(root,range('prior','Prior koin fair',0,100,50,'%')+range('h','Heads beruntun',0,8,3),({prior,h})=>{
    const x=coin(h,0,prior/100)
    return [readout(h?'H'.repeat(h):'Belum dilempar')+meter('P(bukti | fair)',x.fair)+meter('P(bukti | bias)',x.biased,true)+metric('P(fair | bukti)',pct(x.posterior)),
    `Kalikan masing-masing likelihood dengan prior yang sesuai. Jalur fair berbobot ${number(x.fair*prior/100)}, jalur bias ${number(x.biased*(1-prior/100))}. Bagi bobot pertama dengan jumlah keduanya.`]
  })
}
labs.unique=root=>{
  setup(root,range('suspects','Jumlah tersangka',2,201,101)+range('inn','P(ciri | tidak bersalah)',1,40,1,'%')+range('guilty','P(ciri | pelaku)',45,99,80,'%'),({suspects,inn,guilty})=>{
    const a=inn/guilty,b=(100-guilty)/(100-inn)
    return [meter('Satu kecocokan diketahui',1/(1+(suspects-1)*a))+meter('Terbukti satu-satunya',1/(1+(suspects-1)*a*b),true),`Model cerita menganggap ada satu pelaku dan prior tiap orang sama. Setiap pesaing berbobot ${number(a)} relatif terhadap orang yang cocok. Sesudah semua pesaing diperiksa dan tidak cocok, kalikan lagi dengan ${number(b)}.`]
  })
}
labs.predict=root=>{
  setup(root,range('h','Heads yang terlihat',0,8,3)+range('t','Tails yang terlihat',0,8,0),({h,t})=>{
    const x=coin(h,t)
    return [compare(['P(koin fair | bukti)',x.posterior],['P(H berikutnya | bukti)',x.predict])+meter('Jalur fair',x.posterior*.5)+meter('Jalur bias',(1-x.posterior)*.75,true),
      `Ambil rata-rata peluang heads kedua koin dengan bobot terbaru. ${pct(x.posterior)} × ½ + ${pct(1-x.posterior)} × ¾ ≈ <b>${pct(x.predict)}</b>.`]
  })
}
function panelChance(n,s){
  return bayes(.5,s+(1-s)*.8**n,s+(1-s)*.2**n)
}
labs.panel=root=>{
  setup(root,range('judges','Jumlah penilai',1,50,3)+range('error','Peluang gangguan bersama',0,25,5,'%'),({judges,error})=>{
    const s=error/100,values=seq(51,i=>panelChance(i,s)),p=values[judges]
    return [metric('P(bersalah | semua setuju menghukum)',p===1?'&gt;99,99%':pct(p))+landscape(values,'Peluang setelah keputusan bulat menurut banyak penilai',[[judges,p]])+'<small>Jumlah penilai · 0 menunjukkan prior</small>',
      `Dalam model fiktif ini priornya 50%. Gangguan memaksa semua memilih hukuman. Tanpa gangguan, suara independen dengan peluang 80% jika bersalah dan 20% jika tidak. ${s?'Saat jumlah penilai membesar, persetujuan bulat makin didominasi gangguan itu.':'Tanpa gangguan bersama, suara bulat makin mendukung hipotesis bersalah.'}`]
  })
}
labs.pairs=root=>{
  setup(root,pick('events','Kejadian yang dibandingkan',['A dan B','A dan C','B dan C','A, B, dan C'],3),({events})=>{
    const rows=['HH','HT','TH','TT'],which=[[0,1],[0,2],[1,2],[0,1,2]][events]
    const flags=rows.map(r=>[r[0]==='H',r[1]==='H',r[0]===r[1]])
    const ok=flags.map(a=>which.every(i=>a[i]))
    return [grid(['Urutan','A','B','C','Lolos'],flags.map((a,i)=>[rows[i],...a.map(x=>x?'✓':'·'),ok[i]?'Ya':'—']))+metrics(['P(irisan)',ratio(ok.filter(Boolean).length,4)],['Hasil kali','1/'+2**which.length]),
    events===3?'Hanya HH memenuhi ketiganya. Semua pasangan independen, tetapi ketiganya tidak independen bersama.':'Tepat satu dari empat urutan memenuhi kedua syarat. Peluang irisannya sama dengan ½ × ½. Coba pilih ketiganya.']
  })
}
labs.hidden=root=>{
  setup(root,pick('coin','Apa yang diketahui?',['Belum tahu','Fair','Bias']),({coin})=>{
    const p=[.625,.5,.75][coin],hh=[13/32,.25,9/16][coin]
    return [compare(['P(H₂)',p],['P(H₂ | H₁)',hh/p])+meter('P(H₁ dan H₂)',hh)+meter('P(H₁) × P(H₂)',p*p,true),
      coin?'Jenis koin sudah pasti. Lemparan pertama tidak memberi informasi tentang lemparan kedua.':'Heads pertama membuat koin bias lebih masuk akal. Dua hasil jadi bergantung karena lo memakai koin tersembunyi yang sama.']
  })
}
labs.cry=root=>{
  setup(root,range('h','Peluang lapar',5,95,50,'%',5)+range('t','Peluang lelah',5,95,50,'%',5),({h,t})=>{
    const c=1-(1-h/100)*(1-t/100),joint=h*t/10000/c
    return [metric('P(menangis)',pct(c))+meter('P(lapar dan lelah | menangis)',joint)+meter('Hasil kali peluang bersyarat',joint/c,true),
    `Dalam model ini, lapar dan lelah awalnya independen. Di antara yang menangis, peluang lelah ${pct(t/100/c)}. Kalau diketahui juga lapar, peluang lelah kembali ke ${t}% karena lapar sendiri sudah menjelaskan tangisan.`]
  })
}

function reportModel(r,negative){
  const a=negative?(1-r)*.05:r+(1-r)*.95
  const b=negative?(1-r)*.95:r+(1-r)*.05
  return {a,b,step:bayes(19/118,a,b),direct:bayes(.01,.95*a,.05*b)}
}
labs.reports=root=>{
  setup(root,range('r','Peluang disalin',0,100,0,'%',5)+pick('negative','Laporan kedua',['Positif','Negatif']),({r,negative})=>{
    const {a,b,step,direct}=reportModel(r/100,negative)
    return [grid(['Setelah positif pertama','Dengan D','Tanpa D'],[['P(laporan kedua)',pct(a),pct(b)]])+compare(['Bertahap',step],['Sekaligus',direct]),
      step===null?'Salinan hasil positif tidak mungkin negatif. Tidak ada kasus yang sesuai. Turunkan peluang disalin untuk melihat perhitungan.':
      'Setelah positif pertama, peluang D sebesar 19/118 ≈ 16,10%. '+(negative?'Hasil negatif memastikan tes kedua baru. Pengali 1/19 menetralkan pengali 19 dari laporan pertama.':r===100?'Salinan pasti sama di kedua kelompok, jadi peluang tidak berubah.':`Pengali odds berikutnya adalah ${number(a)} / ${number(b)} ≈ ${number(a/b)}. Coba naikkan peluang disalin hingga 100%.${r===0?' Dua tes positif independen bersyarat memberi hasil 361/460.':''}`)]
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
  let car=randomInt(3)+1,choice,opened,other,final,wins=0,played=0
  function show(focus=false){
    const caption=!choice?'Pilih satu pintu':!final?'Bertahan atau pindah?':car===final?'Lo dapat mobil!':'Lo dapat kambing'
    const doors=[1,2,3].map(i=>{
      const open=final||opened===i,selected=i===(final||choice)
      const prize=car===i?'Mobil':'Kambing'
      const status=open?prize:choice===i?'Pilihan lo':choice?'Tersisa':'Pintu '+i
      const aria='Pintu '+i+(open?', '+prize:'')+(selected?', pilihan lo':'')
      return `<button class="door ${open?'open':''} ${selected?'mine':''}" data-pick="${i}" aria-label="${aria}" ${choice?'disabled':''}><span class="panelDoor">${open?prizeArt(i===car):'<b>'+i+'</b><i></i>'}</span><small>${status}${final&&selected?' · pilihan lo':''}</small></button>`
    }).join('')
    const controls=!choice?'':!final?button('stay','Tetap di '+choice,'')+button('swap','Pindah ke '+other):button('again','Main lagi ↻')
    const text=!choice?'Ada satu mobil dan dua kambing.':!final?`Monty membuka pintu ${opened}. Ada kambing.`:
      `Mobil di pintu ${car}. ${choice===car?'Bertahan menang karena pilihan awal benar.':'Pilihan awal meleset, pindah menang.'}`
    root.innerHTML=`<div class="score"><b>Monty Hall</b><span>Menang ${wins} / ${played}</span></div><div class="gameText" role="status"><strong>${caption}</strong><div>${text}</div></div><div class="doors">${doors}</div><div class="doorActions">${controls||'<span>Klik pintu untuk mulai</span>'}</div>`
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
      played++
      if(final===car)wins++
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
  setup(root,range('b','P(buka 2 jika bebas)',0,100,50,'%',5)+pick('observed','Pintu yang dibuka',['Pintu 2','Pintu 3']),({b,observed})=>{
    const door=2+observed,{k,stay,swap}=hostOdds(b/100,door)
    return [grid(['Mobil di','P(buka '+door+' | mobil)','Bobot bersama'],[1,2,3].map(i=>{
      const p=i===1?k:i===door?0:1
      return [i,pct(p),pct(p/3)]
    }))+compare(['Tetap di 1',stay],['Pindah ke '+(5-door),swap]),
      `Bagi 1/3 dengan (${number(k)} + 1)/3 untuk mendapat peluang menang kalau pindah, yaitu <b>${pct(swap)}</b>. Ini khusus saat pintu ${door} dibuka. Di seluruh putaran, selalu pindah tetap menang dengan peluang 2/3.`]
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
labs.extinct=root=>{
  const x=extinction(100)
  setup(root,range('t','Menit ke',0,100,2),({t})=>{
    const exact=t?x[t]-x[t-1]:0
    return [compare(['Sudah punah',x[t]],['Punah tepat saat ini',exact])+landscape(x,'Peluang punah paling lambat pada menit yang dipilih',[[t,x[t]]])+'<small>Menit sejak mulai · peluang kumulatif</small>',
      t?`Di menit sebelumnya peluang sudah punah ${pct(x[t-1])}. Tambahan peluang pada menit ini adalah selisih kedua nilai, yaitu ${pct(exact)}. Peluang masih hidup setelah ${t} menit sebesar ${pct(1-x[t])}.`:'Kolam masih berisi satu ameba. Coba menit 1, lalu menit 2. Yang dihitung adalah punah paling lambat saat itu.']
  })
}
// Use the reciprocal when q/p exceeds one to avoid very large powers.
function ruin(i,N,p){
  if(i===0||i===N)return i/N
  if(p===0||p===1)return p
  if(p===.5)return i/N
  const r=p>.5?(1-p)/p:p/(1-p)
  return (p>.5?1:r**(N-i))*(1-r**i)/(1-r**N)
}
labs.walk=root=>{
  setup(root,range('tokens','Token awal A',0,200,100)+range('win','P(A menang satu ronde)',0,100,49,'%')+button('step','Undi satu langkah',''),({tokens,win},action)=>{
    const p=win/100,x=seq(201,i=>ruin(i,200,p)),v=x[tokens]
    const boundary=tokens===0||tokens===200
    let note=boundary?'Permainan sudah berakhir. Geser posisi awal untuk mencoba lagi.':`Dari posisi ini, peluang akhir A adalah ${number(p)} × ${pct(x[tokens+1])} + ${number(1-p)} × ${pct(x[tokens-1])} ≈ ${pct(v)}. Kedua angka persen adalah peluang menang dari posisi tetangga.`
    if(action&&!boundary){
      const next=tokens+(Math.random()<p?1:-1),el=$('input[name=tokens]',root)
      el.value=next;$('output',el.parentElement).textContent=next
      note=`A ${next>tokens?'menang':'kalah'} satu ronde. Jumlah token berubah dari ${tokens} ke ${next}. ${next===0||next===200?'Permainan selesai. Geser posisi awal untuk mencoba lagi.':'Coba undi langkah berikutnya.'}`
      tokens=next
    }
    const display=q=>q===1&&win>0&&win<100?'&gt;99,99%':q===0&&win>0&&win<100?'&lt;0,01%':pct(q)
    return [metric('P(A mendapat semua token)',tokens===0||tokens===200?pct(x[tokens]):display(x[tokens]),'A punya '+tokens+' · B punya '+(200-tokens))+landscape(x,'Peluang A menang menurut posisi awal',[[tokens,x[tokens]]])+'<small>Token A · 0 berarti kalah, 200 berarti menang</small>',note]
  })
}
labs.reverse=root=>{
  setup(root,range('good','Total barang bagus',9,1000,900),({good})=>[
    meter('P(bertanda | bagus) · 9 / '+number(good),9/good)+meter('P(bagus | bertanda) · 9 / 10',.9,true),
    `Ada ${number(good-9)} barang bagus tanpa tanda. Mereka masuk penyebut pertama. Penyebut kedua tetap 10 karena kelompok bertanda tidak berubah.`])
}
labs.omission=root=>{
  setup(root,pick('subset','Syarat yang dipakai',['M','M dan A','M tanpa A'],1),({subset})=>{
    const counts=[[20,80],[10,8],[10,72]], [a,b]=counts[subset]
    return [grid(['Kasus M','G','Bukan G','Total'],[['Semua',20,80,100],['Ada A',10,8,18],['Tanpa A',10,72,82]],subset)+metric(['P(G | M)','P(G | M,A)','P(G | M,Aᶜ)'][subset],pct(a/(a+b)),a+' / '+(a+b)),
      `Baris terpilih memuat ${a+b} kasus. ${a} di antaranya memenuhi G. Angka 1/10.000 berasal dari kelompok A yang juga mencakup orang di luar tabel.`]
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
    const H=mix?heart:90,N=mix?heart:10,[h,n]=simpson(H/100,N/100)
    return [metrics(['Hibbert · hijau',pct(h),H+'% jantung'],['Nick · jingga',pct(n),N+'% jantung'])+
    landscape(curves.map(r=>r[0]),'Keberhasilan menurut porsi jantung bagi Hibbert dan Nick',[[H,h],[N,n]],[curves.map(r=>r[1])])+'<small>Porsi kasus jantung (%) · sumbu tegak menunjukkan keberhasilan</small>',
    mix?`Bandingkan dua titik di posisi mendatar yang sama. Hibbert unggul ${number((h-n)*100)} poin persentase. Geser ke ujung kiri untuk plester saja atau ujung kanan untuk jantung saja.`:'Nick unggul 3 poin persentase pada gabungan. Perhatikan posisi dua titik di sumbu mendatar. Pilih <b>Samakan porsi</b> agar keduanya punya komposisi kasus yang sama.']
  })
}
labs.days=root=>{
  setup(root,pick('day','Bukti terbaru',['Senin · HHH','Selasa · H','Selasa · T']),({day})=>{
    const v=[8/35,16/97,16/43][day],formula=['8/35','16/97','16/43'][day]
    return [meter('Awal · P(fair)',.5)+meter('Senin · P(fair | HHH)',8/35,true)+(day?meter(day===1?'Selasa · P(fair | HHHH)':'Selasa · P(fair | HHHT)',v):'')+metric('Peluang koin fair saat ini',formula,pct(v)),
      ['Hari Senin, HHH lebih mungkin pada koin bias. Sekarang peluang heads berikutnya 97/140. Coba kedua hasil Selasa.','Heads lebih mungkin pada koin bias. Bagi bobot fair (8/35) × ½ dengan peluang heads 97/140.','Tails lebih mungkin pada koin fair. Kali ini bobot fair (8/35) × ½ dibagi peluang tails 43/140.'][day]]
  })
}
labs.mastery=root=>{
  const prompts=[
    ['2.1','conditioning','Menyebut siapa yang masih masuk penyebut sesudah ada bukti.'],
    ['2.2','conditional-probability','Menjelaskan mengapa cara petunjuk diperoleh berpengaruh.'],
    ['2.3','bayes','Menghitung posterior dari prior dan likelihood.'],
    ['2.4','evidence','Memprediksi hasil baru dengan membawa bukti lama.'],
    ['2.5','independence','Membedakan independensi berpasangan dan bersama.'],
    ['2.6','updating','Mendeteksi laporan yang menghitung bukti dua kali.'],
    ['2.7.1','monty-hall','Menjelaskan pengaruh aturan Monty.'],
    ['2.7.2','first-step','Menulis persamaan dari langkah pertama beserta batasnya.'],
    ['2.8','paradoxes','Menelusuri pembalikan tren lewat bobot kelompok.'],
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
    `Di sampel baru berisi ${number(n)} keluarga ini, ada ${number(pp)} keluarga PP. Saat syarat diperluas, ${number(either-older)} keluarga LP ikut masuk. Perhatikan perubahan penyebut.`]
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
    `Jumlah kemenangan selalu ${number(games)}. Target teori untuk bertahan 1/3 dan untuk pindah 2/3. Selisih absolut proporsi pindah dari 2/3 pada sampel ini sekitar ${number(100*Math.abs((games-stay)/games-2/3))} poin persentase.`]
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
function init(){
  const chapters=$('#chapters')
  if(chapters){
    const media=matchMedia('(max-width: 920px)')
    chapters.open=!media.matches
    media.addEventListener('change',()=>chapters.open=!media.matches)
  }
  for(const question of $$('.question')){
    const answers=$$('button',question)
    const feedback=$('p',question)
    answers.forEach((b,i)=>b.onclick=()=>{
      answers.forEach(option=>option.setAttribute('aria-pressed',option===b))
      const right=i===Number(question.dataset.answer)
      question.classList.toggle('miss',!right)
      $('b',feedback).textContent=right?'Tepat.':'Coba lagi.'
      feedback.hidden=false
    })
  }
  progress()
  window.addEventListener('pageshow',progress)
  window.addEventListener('storage',progress)
  for(const el of $$('[data-lab]'))labs[el.dataset.lab](el)
}
if(typeof document!=='undefined')init()
