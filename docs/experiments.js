'use strict'
const $=(s,node=document)=>node.querySelector(s)
const $$=(s,node=document)=>[...node.querySelectorAll(s)]
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const sum=a=>a.reduce((s,x)=>s+x,0)
const times=a=>a.reduce((s,x)=>s*x,1)
const f=n=>times(seq(n,i=>i+1))
const C=(n,k)=>k>n||k<0?0:Math.round(times(seq(Math.min(k,n-k),i=>(n-i)/(i+1))))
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
const yesNo=(k,l,v)=>choose(k,l,[[1,'Ya'],[0,'Tidak']],v)
const button=(action,t,kind='go')=>`<button class="${kind}" data-act="${action}">${t}</button>`
const metric=(title,val,more='')=>`<div class="metric"><span>${title}</span><strong>${val}</strong>${more?`<small>${more}</small>`:''}</div>`
const metrics=(...items)=>`<div class="metrics">${items.map(item=>metric(...item)).join('')}</div>`
const meter=(label,p,alt=false)=>`<div class="meter"><span>${label}</span><b>${pct(p)}</b><div><i class="${alt?'clay':''}" style="width:${Math.min(100,100*p)}%"></i></div></div>`
const python=(text)=>`<details class="source"><summary>Lihat kode Python</summary><pre><code>${esc(text)}</code></pre></details>`
const trials=()=>choose('n','Jumlah percobaan',[[100,'100'],[1000,'1.000'],[10000,'10.000']],1000)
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
  const arranged=['coins','stars','captain','count'].includes(key)
  const ownTitle='Ini pilihanmu sendiri',ownTip='Layar sekarang mengikuti pilihanmu, jadi bisa berbeda dari contoh. Tombol di bawah melanjutkan dengan susunan yang sudah disiapkan.'
  const lastTip='Layar sekarang mengikuti pilihanmu. Pilih “Atur sendiri” untuk lanjut mencoba, atau “Ulangi contoh” untuk kembali ke awal.'
  let sample=''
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
  // A reader can rearrange these examples. The guide then says so, and the
  // button names the next example instead of a move that may already be done.
  function caption(own=false){
    const [,title,clue,label]=steps[step],last=step===steps.length-1
    lead.textContent=own?ownTitle:title
    tip.textContent=own?last?lastTip:ownTip:clue
    next.textContent=last?'Atur sendiri →':own?'Contoh berikutnya →':label+' →'
  }
  function showExample(){
    const [params]=steps[step]
    root.classList.remove('explored')
    if(tryButton)tryButton.textContent=trialName()
    for(const input of $$('input',inputs)){
      if(!Object.hasOwn(params,input.name))continue
      const setting=String(params[input.name])
      if(input.type==='radio')input.checked=input.value===setting
      else input.value=setting
    }
    count.textContent=`Contoh · ${step+1} dari ${steps.length}`
    caption()
    free.textContent=step===steps.length-1?'↻ Ulangi contoh':'Atur sendiri'
    if(step>0&&(key==='stars'||key==='coins')){
      // A reader can also move pieces. Restore the illustrated arrangement before advancing.
      for(let i=0;i<step;i++)update(steps[i][0].act)
    }
    update(params.act||'')
    sample=view.innerHTML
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
      const own=view.innerHTML!==sample
      if(arranged)caption(own)
      insight.innerHTML=arranged&&!own&&steps[step][4]||lastNote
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
  for(const [,heading,tipText] of arranged?[...steps,[0,ownTitle,ownTip],[0,ownTitle,lastTip]]:steps){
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

function die(n,second=false){
  const positions=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][n-1]
  return `<svg viewBox="0 0 70 70" class="die ${second?'orange':''}" role="img" aria-label="Dadu ${n}"><rect width="70" height="70" rx="15" fill="currentColor"/>${positions.map(i=>`<circle cx="${16+i%3*19}" cy="${16+Math.floor(i/3)*19}" r="5.4" fill="#fffcf0"/>`).join('')}</svg>`
}
labs.roll=root=>{
  let n=0,hist=Array(11).fill(0)
  root.innerHTML=`<div class="minihead"><b>Dua dadu seimbang</b><span id="total"></span></div><div class="pair"></div><div class="hist"></div><div class="legend"><span>Garis tipis = peluang</span><span>Batang = hasil lemparanmu</span></div><div class="btns">${button('one','Lempar sekali')}${button('many','+100 kali','')}${button('clear','Ulang','')}</div><p class="noteRoll"></p>`
  function show(a,b){
    $('#total',root).textContent='Lemparan ke-'+number(n)
    $('.pair',root).innerHTML=`${die(a)}<span>+</span>${die(b,true)}<span>=</span><strong>${a+b}</strong>`
    const peak=Math.max(.2,...hist.map(x=>n?x/n:0))
    $('.hist',root).innerHTML=hist.map((x,i)=>{
      const p=(6-Math.abs(i-5))/36
      return `<div title="Jumlah ${i+2} · ${x} kali · eksak ${pct(p)}"><div class="stick"><i style="height:${n?100*x/n/peak:0}%"></i><b style="bottom:${100*p/peak}%"></b></div><small>${i+2}</small></div>`
    }).join('')
    if(!n)$('#total',root).textContent='Contoh, belum dilempar'
    let info=$('.legend',root)
    info.setAttribute('role','status')
    info.innerHTML=`<span style="flex:1 0 100%">Garis = peluang · Batang = persentase dari lemparanmu</span><span style="flex:1 0 100%">${n?`7 muncul ${number(hist[5])}× (${pct(hist[5]/n,0)}) · 12 muncul ${number(hist[10])}× (${pct(hist[10]/n,0)})`:'Batang masih kosong'}</span>`
    $('.noteRoll',root).textContent=!n?'3 + 4 = 7 hanya contoh cara menjumlahkan. Tekan “Lempar sekali” untuk melempar kedua dadu.':n===1?'Satu lemparan baru mengisi satu batang. Tambah 100 lemparan supaya totalnya 101, lalu bandingkan 7 dengan 12.':'Jumlah 12 hanya bisa dari 6 + 6. Jumlah 7 bisa dari 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2, atau 6 + 1. Itu sebabnya 7 biasanya lebih sering muncul.'
  }
  root.onclick=e=>{
    const choice=e.target.closest('button')?.dataset.act
    if(!choice)return
    if(choice==='clear'){hist.fill(0);n=0;show(3,4);return}
    let a,b
    for(let i=0;i<(choice==='one'?1:100);i++){
      a=1+randomInt(6);b=1+randomInt(6);n++;hist[a+b-2]++
    }
    show(a,b)
  }
  show(3,4)
}
labs.weather=root=>{
  let results=[]
  setup(root,range('p','Prakiraan hujan',0,100,30,'% ',5)+choose('days','Tambah berapa hari?',[[10,'10'],[50,'50'],[100,'100']],50)+button('test','Undi hari baru')+button('clear','Mulai ulang',''),({p,days},act)=>{
    if(!act||act==='clear')results=[]
    if(act==='test')results.push(...seq(days,()=>Number(Math.random()*100<p)))
    const n=results.length,rain=sum(results)
    const grid=seq(days,i=>{
      const yes=n?results[n-days+i]:i<Math.round(days*p/100)
      return `<span class="weatherDay ${yes?'wet':''}">${yes?'☂':'☀'}</span>`
    }).join('')
    return [metrics(['Peluang tiap hari',p+'%'],['Hujan sejauh ini',n?pct(rain/n,1):'—'])+`<div class="grid10 ${n?'':'pale'}" aria-hidden="true">${grid}</div><small>${n?'Gambar '+days+' hari terakhir · '+sum(results.slice(-days))+' hari hujan':'Ilustrasi rata-rata, dibulatkan ke hari terdekat'}</small>`,
    n?`Hujan pada <b>${number(rain)} dari ${number(n)} hari</b>. Undi lagi dengan prakiraan yang sama supaya catatannya bertambah. Satu hari saja belum cukup untuk menilai prakiraan.`:`Rata-rata yang diharapkan adalah ${days} × ${p}% = <b>${number(days*p/100)} hari hujan</b> per ${days} hari. Ini perkiraan, cuacanya belum diundi.`]
  })
}
const inA=i=>i<=5
const inB=i=>[5,6,8,9].includes(i)
const sets=[
  ['A',a=>a,'Di dalam garis utuh.'],['B',(_,b)=>b,'Di dalam garis putus-putus.'],
  ['A atau B (∪)',(a,b)=>a||b,'Gabungan (union) berisi semua kerikil yang masuk paling sedikit satu kelompok.'],
  ['A dan B (∩)',(a,b)=>a&&b,'Irisan (intersection) hanya berisi kerikil yang masuk kedua kelompok.'],
  ['Di luar A (Aᶜ)',a=>!a,'Komplemen (complement) berisi kerikil di luar A.'],
  ['Di luar keduanya (A ∪ B)ᶜ',(a,b)=>!a&&!b,'Kerikil di sini tidak masuk A dan juga tidak masuk B. Bisa juga ditulis Aᶜ ∩ Bᶜ.'],
  ['Di luar irisan (A ∩ B)ᶜ',(a,b)=>!a||!b,'Kerikil di sini tidak masuk A, tidak masuk B, atau tidak masuk keduanya. Bisa juga ditulis Aᶜ ∪ Bᶜ.'],
  ['Tepat satu',(a,b)=>a!==b,'Ambil semua yang masuk A atau B, lalu keluarkan yang masuk keduanya.']
]
function pebbleBoard(selected,weight,active){
  return `<div class="stones">
  <svg viewBox="0 0 300 300" aria-hidden="true"><path d="M20 20H280V96H190V190H20Z" fill="#e8f4ee" stroke="#007965" stroke-width="3" stroke-linejoin="round"/><path d="M110 110H280V280H110Z" fill="#bf5e2710" stroke="#ad4923" stroke-dasharray="6 5" stroke-width="3"/></svg>
  ${seq(9,j=>`<button aria-label="Kerikil ${j+1}" class="stone ${selected.includes(j+1)?'on':''} ${active===j+1?'active':''}" data-act="s${j+1}" ${weight&&j===4?'style="transform:scale('+Math.min(1.35,1+0.12*(weight-1))+')"':''}>${j+1}</button>`).join('')}</div>`
}
function pebbleLab(root,weighted){
  let active=5
  setup(root,(weighted?range('w','Tiket untuk kerikil 5',1,9,2):'')+choose('set','Pilih kejadian',sets.slice(0,weighted?4:8).map(([s],i)=>[i,s]),weighted?0:2),
    ({w=1,set},act)=>{
      if(act)active=+act.slice(1)
      const [,accept,note]=sets[set]
      const label=['A','B','A ∪ B','A ∩ B','Aᶜ','(A ∪ B)ᶜ','(A ∩ B)ᶜ','Tepat satu'][set]
      const selected=seq(9,i=>i+1).filter(i=>accept(inA(i),inB(i)))
      const mass=selected.length+(selected.includes(5)?w-1:0)
      const inSet=inA(active)?(inB(active)?'A dan B':'A saja'):(inB(active)?'B saja':'di luar A dan B')
      return [pebbleBoard(selected,w,active)+`<div class="readout">${label} = {${selected.join(', ')}}</div>`+metrics(['Peluang',mass+' / '+(8+w),pct(mass/(8+w))],['Kerikil '+active,inSet,selected.includes(active)?'Terpilih':'Di luar kejadian']),
       weighted?`Kerikil ${active} punya ${active===5?w:1} tiket dari ${w+8}. <b>P(A) = ${w+4}/${8+w}</b> dan <b>P(B) = ${w+3}/${8+w}</b>. Nomor 5 termasuk keduanya.`:note+' Hijau tua menandai kerikil yang sesuai. Semua kerikil punya peluang yang sama untuk terambil.']
    })
}
labs.pebbles=root=>pebbleLab(root,false)
labs.mass=root=>pebbleLab(root,true)
labs.coins=root=>{
  let flips=[...'HHHTHHTTHT']
  setup(root,button('random','Lempar semua')+button('tails','Semua T',''),(_,act)=>{
    if(act==='random')flips=seq(10,()=>randomInt(2)?'H':'T')
    if(act==='tails')flips=Array(10).fill('T')
    if(act.startsWith('f')){let i=+act.slice(1);flips[i]=flips[i]==='H'?'T':'H'}
    let n=flips.filter(x=>x==='H').length
    const starts=seq(9,i=>i+1).filter(j=>flips[j-1]+flips[j]==='HH')
    return [`<div class="coinrow">${flips.map((x,i)=>`<button class="coin ${x==='H'?'heads':''}" aria-label="Posisi ${i+1}, ${x}" data-act="f${i}">${x}</button>`).join('')}</div>`+metrics(['Jumlah H',n],['Pasangan HH',starts.length]),`Minimal satu H? <b>${n?'Ya':'Tidak'}</b>. Semua H? <b>${n===10?'Ya':'Tidak'}</b>. ${starts.length?'HH mulai di posisi '+starts.join(', ')+'.':'Tidak ada dua H berturut-turut.'}`]
  })
}
labs.dice=root=>{
  setup(root,range('s','Target jumlah',2,12,7)+button('eleven','Coba 11','')+button('twelve','Coba 12',''),({s},act)=>{
    if(act){s=act==='eleven'?11:12; $('input',root).value=s;$('output',root).textContent=s}
    const head=seq(6,i=>die(i+1,true)).join('')
    const pairs=[]
    let cells=seq(6,i=>die(i+1)+seq(6,j=>{
      const hit=i+j+2===s
      if(hit)pairs.push('('+(i+1)+', '+(j+1)+')')
      return `<span class="${hit?'hit':''}">${i+j+2}</span>`
    }).join('')).join('')
    return [`<div class="dicegrid" aria-hidden="true"><b>+</b>${head+cells}</div>`+metrics(['Jumlah '+s,pairs.length+' / 36'],['Peluang',pct(pairs.length/36)]),`<b>${pairs.join(' · ')}</b>. Masing-masing pasangan berurutan punya peluang 1/36.`]
  })
}
labs.tree=root=>{
  setup(root,choose('swap','Mulai dari',[[0,'Cone'],[1,'Rasa']],0)+yesNo('block','Waffle cokelat habis?',0),({swap,block})=>{
    const cones=['Cake','Waffle'],flavors=['Cokelat','Vanila','Stroberi']
    const [first,last]=swap?[flavors,cones]:[cones,flavors]
    const leaf=46, height=leaf*6
    let svg='',idx=0,n=[]
    const text=(x,y,t)=>`<text x="${x}" y="${y+5}" fill="currentColor" font-size="15">${t}</text>`
    first.forEach((a,i)=>{
      let num=0
      const y=(i+.5)*height/first.length
      svg+=`<path d="M15 138 L90 ${y}"/>`+text(100,y,a)
      last.forEach(b=>{
        const cy=leaf*(idx+++.5),omit=block&&[a,b].includes('Waffle')&&[a,b].includes('Cokelat')
        if(!omit)num++
        svg+=`<g ${omit?'opacity=".45" style="text-decoration:line-through"':''}><path d="M175 ${y} L253 ${cy}" ${omit?'stroke-dasharray="4 4"':''}/><circle cx="253" cy="${cy}" r="5" fill="${omit?'#ae411f':'#00695b'}"/>${text(266,cy,b)}</g>`
      })
      n.push(num)
    })
    return [`<svg viewBox="0 0 350 ${height}" class="tree" role="img" aria-label="Cabang yang tersedia untuk tiap pilihan pertama berjumlah ${n.join(', ')}"><circle cx="15" cy="138" r="7" fill="#ad4923"/>${svg}</svg>`+metric('Pesanan tersedia',n.join(' + ')+' = '+sum(n)),block?'Ada cabang dengan pilihan lebih sedikit. Jumlahkan ujung yang masih tersedia.':`Setiap pilihan pertama menyisakan ${n[0]} pilihan. Jadi ada <b>${n.length} × ${n[0]} = 6</b> pesanan.`]
  })
}
// Each unordered record is represented by its sorted labels.
function records(n,k,order,repeat){
  const groups=new Map()
  function walk(prefix){
    if(prefix.length===k){
      const key=order?prefix:[...prefix].sort().join('')
      if(!groups.has(key))groups.set(key,[])
      groups.get(key).push(prefix||'∅')
      return
    }
    for(let i=0;i<n;i++){
      const letter='ABCDEFGH'[i]
      if(repeat||!prefix.includes(letter))walk(prefix+letter)
    }
  }
  walk('')
  return groups
}
function countLab(root,all){
  let picked, page=0
  setup(root,range('n','Pilihan awal (n)',1,6,3)+range('k','Berapa kali memilih (k)',1,4,2)+(all?yesNo('order','Urutan penting?',1):'')+yesNo('repeat','Boleh memilih lagi yang sama?',all?0:1),({n,k,order=1,repeat},act)=>{
    const groups=records(n,k,order,repeat),keys=[...groups.keys()]
    const total=repeat?n**k:k>n?0:f(n)/f(n-k)
    if(!act){picked=keys[0];page=0}
    if(act.startsWith('pick'))picked=act.slice(4)
    if(act==='prev'||act==='next'){
      page+=act==='prev'?-1:1
      picked=keys[page*12]
    }
    const desc=order?(repeat?`${n}<sup>${k}</sup>`:k>n?'':`${n}! / ${n-k}!`):(repeat?`C(${n+k-1}, ${k})`:`C(${n}, ${k})`)
    let picks=keys.slice(page*12,page*12+12).map(x=>`<button data-act="pick${x}" aria-pressed="${x===picked}">${x}</button>`).join('')
    const rows=groups.get(picked)
    const paged=keys.length>12?`<div class="pages"><button aria-label="Sebelumnya" data-act="prev" ${page?'':'disabled'}>←</button>${page+1} / ${Math.ceil(keys.length/12)}<button aria-label="Berikutnya" data-act="next" ${(page+1)*12<keys.length?'':'disabled'}>→</button></div>`:''
    const how=!total?'':order?repeat?'Setiap langkah punya '+n+' pilihan.':'Setiap kali kita memilih, pilihan yang tersisa berkurang satu.':repeat?'Bayangkan '+k+' benda berjajar. Untuk membaginya ke '+n+' jenis, sisipkan '+(n-1)+' pemisah. Jadi ada '+k+' + '+(n-1)+' = '+(n+k-1)+' tempat. Pilih '+k+' untuk benda.':'C('+n+', '+k+') dibaca “pilih '+k+' dari '+n+' tanpa memperhatikan urutan”.'
    return [metric('Banyak hasil berbeda',total?number(groups.size):'0 hasil (k &gt; n)',total?desc+' = '+number(groups.size):'')+`<div class="picks">${picks}</div>`+paged+(rows?`<div class="readout">Urutan untuk ${picked} · ${rows.join(' · ')}</div><small>${how}</small>`:''),
      rows?`Dari ${number(total)} urutan pengambilan, ${rows.length} menghasilkan <b>${picked}</b>. Kalau tiap pengambilan acak dan merata, semua urutan itu sama mungkin. ${!order&&repeat&&k>1&&n>1?'Coba bandingkan hasil yang hurufnya sama semua dengan yang hurufnya berbeda. Berapa urutan yang menghasilkan masing-masing pilihan?':'Setiap hasil di daftar ini berasal dari urutan yang sama banyaknya.'}`:'Ada '+n+' label dan kamu perlu '+k+' pengambilan. Tanpa pengembalian, kantong sudah kosong setelah '+n+' kali. Kecilkan k atau aktifkan pengembalian.']
  })
}
labs.orders=root=>countLab(root,false)
labs.count=root=>countLab(root,true)
labs.letters=root=>{
  setup(root,'<label>Kata (maks. 12 huruf A–Z)<input type="text" autocomplete="off" name="word" maxlength="12" value="STATISTICS"></label>'+button('LALALAAA','LALALAAA','')+button('STATISTICS','STATISTICS',''),({word},act)=>{
    if(act){word=act;$('input',root).value=act}
    word=word.toUpperCase()
    if(!/^[A-Z]{1,12}$/.test(word))return ['<p>Masukkan 1–12 huruf A sampai Z.</p>','Spasi, angka, dan tanda baca tidak dihitung.']
    const freq=[...new Set(word)].map(x=>[x,[...word].filter(c=>c===x).length])
    const denom=times(freq.map(([,v])=>f(v)))
    return [`<div class="tiles">${freq.map(([x,v])=>`<span>${x} × ${v}</span>`).join('')}</div>`+metric('Susunan berbeda',number(f(word.length)/denom)),`<b>${word.length}! / (${freq.map(([,v])=>v+'!').join(' × ')})</b>. Setiap susunan muncul ${number(denom)} kali jika tiap huruf diberi label.`]
  })
}
function pepys(r,p){
  return 1-sum(seq(r,j=>C(6*r,j)*p**j*(1-p)**(6*r-j)))
}
labs.pepys=root=>{
  setup(root,range('six','Bobot angka 6 dari 60',0,60,10)+button('fair','Pakai dadu seimbang',''),({six},act)=>{
    if(act){six=10;$('input',root).value=six;$('output',root).textContent=six}
    const p=six/60,values=[1,2,3].map(r=>pepys(r,p))
    const best=values.indexOf(Math.max(...values))
    return [values.map((v,i)=>meter(`≥ ${i+1} angka enam dari ${(i+1)*6} dadu`,v,i===best)).join(''),
    `P(enam) = ${six}/60 ≈ ${pct(p)}. ${!p||p===1?'Ketiganya seri.':`Peluang tertinggi ada di permainan ${best+1}.`} Coba bandingkan bobot 10 dan 30.`]
  })
}
labs.stars=root=>{
  let bins
  setup(root,range('n','Kotak (n)',2,5,4)+range('k','Benda identik (k)',0,9,7)+button('reset','Pindahkan semua ke kiri',''),({n,k},act)=>{
    if(!act)bins=n===4&&k===7?[1,2,3,1]:seq(n,i=>Math.floor(k/n)+(i<k%n?1:0))
    else if(act==='reset')bins=seq(n,i=>i?0:k)
    else {
      let from=+act.slice(1),to=from+(act[0]==='l'?-1:1)
      if(bins[from]&&to>=0&&to<n){bins[from]--;bins[to]++}
    }
    const pile=bins.map((v,i)=>`<div><span class="beads">${'●'.repeat(v)||'∅'}</span><b>${v}</b><div><button data-act="l${i}" aria-label="Geser dari kotak ${i+1} ke kiri" ${!i||!v?'disabled':''}>←</button><button data-act="r${i}" aria-label="Geser dari kotak ${i+1} ke kanan" ${i===n-1||!v?'disabled':''}>→</button></div></div>`).join('')
    return [`<div class="bins">${pile}</div><div class="stars" aria-label="Isi kotak ${bins.join(', ')}">${bins.map(x=>'★'.repeat(x)).join('<i>|</i>')}</div>`+metric('Semua pembagian',`C(${k+n-1}, ${k}) = ${C(k+n-1,k)}`),
      `Pola saat ini <b>(${bins.join(', ')})</b>. Pilih ${k} posisi bintang di antara ${k+n-1} tempat. ${n-1} pemisah mengisi sisanya.`]
  })
}
labs.captain=root=>{
  let captain=0
  setup(root,range('n','Anggota klub (n)',1,12,7)+range('k','Ukuran tim (k)',1,7,3),({n,k},act)=>{
    const input=$('input[name=k]',root)
    input.max=n
    k=Math.min(n,k)
    input.value=k
    $('output',input.parentElement).textContent=k
    captain=act?+act.slice(1):Math.min(captain,k-1)
    const names=seq(n,i=>i<k?`<button aria-label="Jadikan ${'ABCDEFGHIJKL'[i]} kapten" aria-pressed="${i===captain}" data-act="c${i}">${i===captain?'★ ':''}${'ABCDEFGHIJKL'[i]}</button>`:`<span>${'ABCDEFGHIJKL'[i]}</span>`).join('')
    return [`<div class="team">${names}</div><small>Klik nama di dalam tim untuk mengganti kapten.</small>`+metrics(['Kapten dulu',`${n} × ${C(n-1,k-1)}`,'= '+number(k*C(n,k))],['Tim dulu',`${C(n,k)} × ${k}`,'= '+number(k*C(n,k))]),
     `Kedua jalur menghasilkan <b>${number(k*C(n,k))} tim dengan kapten</b>. Tanpa kapten, memilih ${k} orang sama dengan mencoret ${n-k} orang. Ada ${C(n,k)} pilihan.`]
  })
}
labs.vander=root=>{
  setup(root,range('m','Siswa kelas 11',1,7,4)+range('n','Siswa kelas 12',1,7,5)+range('k','Anggota panitia',1,7,3),({m,n,k})=>{
    const total=C(m+n,k)
    const row=seq(k+1,j=>C(m,j)*C(n,k-j))
    return ['<small>Kelas 11 + kelas 12 · pilihan · banyak panitia</small>'+row.map((v,j)=>`<div class="split"><span>${j} + ${k-j}</span><span>${C(m,j)} × ${C(n,k-j)}</span><b>${v}</b></div>`).join('')+metric('Banyak panitia',`${sum(row)} = C(${m+n}, ${k})`),
      total?'Kolom kiri menunjukkan jumlah siswa kelas 11 + kelas 12. Kalikan banyak pilihan di tiap baris, lalu jumlahkan hasil di kanan.':'Jumlah kursi melebihi jumlah siswa. Semua kasus bernilai nol.']
  })
}
labs.overlap=root=>{
  setup(root,range('both','Suka teh dan kopi',10,50,20,'%'),({both})=>{
    const cells=seq(100,i=>i<60-both?'a':i<60?'ab':i<110-both?'b':'none')
    const grid=`<div class="grid10 areas" aria-hidden="true">${cells.map(x=>`<i class="${x}"></i>`).join('')}</div>`
    return [grid+`<div class="legend areas">${['Teh saja','Keduanya','Kopi saja','Di luar'].map((x,i)=>`<span><i class="${['a','ab','b','none'][i]}"></i>${x} ${[60-both,both,50-both,both-10][i]}%</span>`).join('')}</div>`,
    `<b>P(A ∪ B) = 60% + 50% − ${both}% = ${110-both}%.</b> Yang suka keduanya minimal 10%, supaya gabungannya tidak lebih dari 100%. Maksimalnya 50%, yaitu saat semua penggemar kopi juga suka teh.`]
  })
}
function shuffle(n){
  const deck=seq(n,i=>i+1)
  for(let i=n-1;i>0;i--){
    const j=randomInt(i+1)
    ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  return deck
}
function matchChance(n){
  let term=1,p=0
  for(let r=1;r<=n;r++){term/=r;p+=r%2?term:-term}
  return p
}
labs.matching=root=>{
  let deck,shown,observed
  setup(root,choose('size','Jumlah kartu',[[3,'3'],[5,'5'],[8,'8'],[52,'52']],5)+button('deal','Kocok ulang','')+button('flip','Buka satu kartu')+'<div class="flipResult" role="status"></div>'+button('open','Buka semua','')+trials()+button('sim','Simulasikan dek','')+'<div class="deckResult" role="status"></div>',({size,n},act,target)=>{
    if(!act&&target?.name==='n')observed=null
    else if(!act||act==='deal'){deck=shuffle(size);shown=0;observed=null}
    else if(act==='flip')shown=Math.min(size,shown+1)
    else if(act==='open')shown=size
    else if(act==='sim'){
      let wins=0
      for(let i=0;i<n;i++)if(shuffle(size).some((card,j)=>card===j+1))wins++
      observed=wins
    }
    $('[data-act=flip]',root).disabled=shown===size
    $('[data-act=open]',root).disabled=shown===size
    const matches=deck.slice(0,shown).filter((v,i)=>v===i+1)
    const cards=deck.map((v,i)=>{
      const face=i<shown
      return `<span class="card"><b class="${!face?'back':v===i+1?'win':''}">${face?v:'?'}</b>${i+1}</span>`
    }).join('')
    const flipInfo=$('.flipResult',root)
    if(flipInfo){
      const last=deck[shown-1]
      const count=matches.length
      flipInfo.textContent=!shown?'Dek baru. Belum ada kartu terbuka.':shown===size?
        'Semua terbuka · '+(count?count+' cocok di posisi '+matches.join(', '):'Tidak ada yang cocok.'):
        'Posisi '+shown+' dari '+size+' · Kartu '+last+(last===shown?' cocok!':' tidak cocok.')+' Total cocok '+count+'.'
    }
    const result=metrics(['Peluang teori',pct(matchChance(size))],['Dek yang menang',observed===null?'—':pct(observed/n),observed===null?'Belum diundi':number(observed)+' dari '+number(n)+' dek'])
    const summary=$('.deckResult',root)
    if(summary)summary.textContent=observed===null?'':number(observed)+' dari '+number(n)+' dek menang · '+number(100*observed/n)+'%'
    return [result+`<div class="deck ${size>8?'compact':''}">${cards}</div><small>Satu dek contoh · Posisi di bawah kartu · Hijau berarti cocok</small>`,
      `${matches.length?'Menang! Posisi yang cocok sejauh ini <b>'+matches.join(', ')+'</b>.':shown===size?'Dek ini kalah. Tidak ada yang cocok.':'Sudah dibuka '+shown+' dari '+size+' kartu. Belum ada kecocokan.'} Simulasi memakai dek lain yang dikocok terpisah.`]
  })
}
labs.decision=root=>{
  const cases=[
    ['Memilih juara pertama dan kedua dari lima pelari tanpa hasil seri.',1,0,'5 × 4 = 20','Peringkatnya berbeda dan satu orang tidak bisa menang dua tempat.'],
    ['Membuat PIN dua digit dari 0 sampai 4, angka boleh sama. Nol boleh di depan.',1,1,'5² = 25','Setiap posisi menerima lima digit. PIN 04 berbeda dari 40.'],
    ['Memilih dua utusan dari lima siswa, tanpa jabatan khusus.',0,0,'C(5, 2) = 10','AB sama dengan BA. Dua utusan harus orang yang berbeda.'],
    ['Memilih dua bola es krim dari lima rasa. Rasanya boleh sama, dan letaknya di mangkuk tidak penting.',0,1,'C(6, 2) = 15','Pakai bintang dan garis dari §1.4.2. Lima rasa jadi lima kotak, dan dua bola es krim jadi dua bintang.']
  ]
  setup(root,choose('case','Situasi',['Podium','PIN','Tim','Es krim'].map((x,i)=>[i,x]),0)+yesNo('order','Urutan penting?',0)+yesNo('repeat','Boleh mengulang?',0)+button('check','Cek pilihan'),(v,act)=>{
    const [q,order,repeat,answer,why]=cases[v.case]
    const right=v.order===order&&v.repeat===repeat
    return [`<p class="lead">${q}</p>`+(act&&right?metric('Banyak hasil',answer):''),!act?'Bayangkan hasil AB, BA, dan AA. Mana yang sah dan mana yang sebenarnya sama?':right?'Tepat. '+why:v.order!==order?'Coba tukar posisi dua pilihan. Apakah maknanya berubah?':'Urutannya sudah tepat. Coba cek apakah pilihan pertama boleh terpakai lagi.']
  })
}
const keyPrefix='farrel.probability.c01.v1.'
const memory={}
function read(k){
  try{return localStorage.getItem(keyPrefix+k)??memory[k]}catch{return memory[k]}
}
function save(k,v){
  memory[k]=v
  try{localStorage.setItem(keyPrefix+k,v)}catch{}
}
labs.mastery=root=>{
  const prompts=[
    ['1.1','why','Menilai prakiraan lewat banyak pengamatan.'],
    ['1.2','pebbles','Memberi contoh hasil, kejadian, dan ruang sampel.'],
    ['1.3','naive','Menjelaskan kapan semua hasil sama mungkin.'],
    ['1.4.1','multiplication','Menghitung pilihan dan memakai komplemen untuk ulang tahun.'],
    ['1.4.2','overcounting','Memeriksa berapa kali tiap pilihan terhitung.'],
    ['1.5','proofs','Membuktikan identitas lewat dua cara memilih kapten.'],
    ['1.6','probability','Menghitung peluang ada kartu yang cocok tanpa menghitung satu urutan dua kali.'],
    ['1.8','lab','Membedakan hasil simulasi dan peluang eksak.']
  ]
  root.innerHTML=`<div class="checks">${prompts.map(([num,file,title])=>`<div><label><input type="checkbox" name="${num}" ${read('skill.'+num)==='1'?'checked':''}>${title}</label><a href="${file}.html">§${num} ↗</a></div>`).join('')}<p role="status"></p></div>`
  const count=()=>{$('p',root).textContent=$$('input:checked',root).length+' dari '+prompts.length+' konsep dikuasai'}
  root.onchange=e=>{save('skill.'+e.target.name,e.target.checked?'1':'0');count()}
  count()
}
// Conditional on no earlier triple, track probability mass by number of paired days.
function birthdayExact(k,target,days=365){
  if(target===2){
    let unique=1
    for(let i=1;i<k;i++)unique*=1-i/days
    return 1-unique
  }
  let mass=[1],collision=0
  for(let i=0;i<k;i++){
    const next=Array(Math.floor((i+1)/2)+1).fill(0)
    mass.forEach((p,j)=>{
      const singles=i-2*j,empty=days-j-singles
      if(empty>0)next[j]+=p*empty/days
      if(singles>0)next[j+1]+=p*singles/days
      collision+=p*j/days
    })
    mass=next
  }
  return Math.min(1,collision)
}
function birthdaySample(k,target,n,heavy){
  const count=new Uint8Array(365)
  let hits=0
  for(let t=0;t<n;t++){
    count.fill(0)
    for(let i=0;i<k;i++){
      const ticket=randomInt(heavy?455:365)
      const d=ticket<365?ticket:(ticket-365)%30
      if(++count[d]>=target){hits++;break}
    }
  }
  return hits
}
labs.birthdays=root=>{
  setup(root,choose('t','Kecocokan minimal',[[2,'Dua orang'],[3,'Tiga orang']],2)+range('k','Orang per kelas',1,120,23)+`<div class="btns">${[23,87,88].map(x=>button('k'+x,x+'','')).join('')}</div>`+choose('heavy','Bobot tanggal',[[0,'Merata'],[1,'Bervariasi']],0)+trials()+button('run','Jalankan simulasi'),({t,k,heavy,n},act)=>{
    if(act.startsWith('k')){
      k=+act.slice(1);$('input[name=k]',root).value=k;$('output',root).textContent=k
    }
    const p=heavy?null:birthdayExact(k,t)
    const hits=act==='run'?birthdaySample(k,t,n,heavy):null
    const code=`from random import Random
from collections import Counter

rng = Random(2026)
k, target, trials = ${k}, ${t}, ${n}
weights = ${heavy?'[4] * 30 + [1] * 335':'[1] * 365'}
hits = 0
for _ in range(trials):
    birthdays = rng.choices(range(1, 366), weights=weights, k=k)
    hits += max(Counter(birthdays).values()) >= target
print(f"{hits / trials:.2%}")`
    const message=heavy?'Pada contoh ini, 30 tanggal pertama punya peluang masing-masing 4/455. Untuk tiap tanggal lain, peluangnya 1/455.':`Peluangnya baru mencapai setidaknya 50% saat ada <b>${t===2?23:88} orang</b> di kelas. Setiap tanggal punya peluang 1/365.`
    return [metrics(['Orang',k],['Target','≥ '+t+' sama'])+(heavy?'':meter('Peluang dari rumus',p))+(hits===null?'<p class="pending">Jalankan simulasi untuk melihat berapa persen kelas yang memenuhi syarat.</p>':meter('Hasil simulasi',hits/n,true))+python(code),
      (hits===null?'':`<b>${number(hits)} dari ${number(n)} kelas</b> memenuhi syarat. `)+message]
  })
}
labs.vector=root=>{
  const x=[1,3,5,7,9]
  const choices=[['Indeks','x[1]',[x[1]]],['Buang','np.delete(x, 1)',x.filter((v,i)=>i!==1)],['Balik','x[::-1]',[...x].reverse()],['Pangkat','x ** 3',x.map(v=>v**3)],['Tambah','x + 2',x.map(v=>v+2)],['Jumlah','x.sum()',[sum(x)]]]
  setup(root,choose('mode','Operasi',choices.map(([label],i)=>[i,label]),0),({mode})=>{
    const [,expr,y]=choices[mode]
    const tiles=a=>`<div class="tiles">${a.map(v=>'<span>'+v+'</span>').join('')}</div>`
    return [`<small>Array awal</small>${tiles(x)}<code>${expr}</code>${tiles(y)}`+python('import numpy as np\nx = np.array([1, 3, 5, 7, 9])\nprint('+expr+')'),
    ['Indeks 1 menunjuk nilai kedua. Indeks awal adalah 0.','np.delete memberi array baru tanpa nilai pada indeks 1.','Langkah −1 membaca dari ujung.','Pangkat tiga berlaku untuk tiap nilai.','Angka 2 ditambahkan ke tiap nilai.','sum meringkas lima elemen menjadi satu angka.'][mode]]
  })
}
function drawTickets(repeat,weighted){
  const w=weighted?[5,3,2]:[1,1,1]
  return seq(2,()=>{
    let r=randomInt(sum(w)),j=0
    while(r>=w[j]){r-=w[j];j++}
    if(!repeat)w[j]=0
    return 'ABC'[j]
  })
}
labs.sampling=root=>{
  setup(root,yesNo('repeat','Dengan pengembalian?',1)+choose('weighted','Bobot A, B, C',[[0,'1 · 1 · 1'],[1,'5 · 3 · 2']],0)+button('draw','Ambil dua tiket'),({repeat,weighted},act)=>{
    const w=weighted?[5,3,2]:[1,1,1]
    const pair=act?drawTickets(repeat,weighted):['?','?']
    const code=`import numpy as np
rng = np.random.default_rng(2026)
weights = np.array([${w.join(', ')}])
p = weights / weights.sum()
print(rng.choice(list("ABC"), size=2, replace=${repeat?'True':'False'}, p=p))`
    const left=w.map((val,i)=>!repeat&&pair[0]==='ABC'[i]?0:val)
    return [`<div class="tickets">${pair.map(x=>'<b>'+x+'</b>').join('')}</div>`+metric('Peluang huruf yang sama',pct(repeat?sum(w.map(x=>(x/sum(w))**2)):0))+python(code),
      act?'Setelah '+pair[0]+', peluang tiket kedua adalah '+left.map((x,i)=>'ABC'[i]+' '+pct(x/sum(left),1)).join(' · ')+'.':'Dengan pengembalian, peluang mendapat label sama adalah P(A)² + P(B)² + P(C)². Tanpa pengembalian, setiap label hanya tersedia sekali.']
  })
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
    resume.href=next?.href||'recap.html'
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
