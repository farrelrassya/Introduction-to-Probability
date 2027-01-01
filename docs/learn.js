// Shared numeric helpers for the interactive lessons.
const $=(s,node=document)=>node.querySelector(s)
const $$=(s,node=document)=>[...node.querySelectorAll(s)]
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const sum=a=>a.reduce((s,x)=>s+x,0)
const number=(x,d=5)=>x.toLocaleString('id-ID',{maximumFractionDigits:d})
function pct(p,d=2){
  const t=100*Math.min(1,Math.max(0,p))
  if(t>0&&t<0.5*10**-d)return '&lt;'+number(10**-d,d)+'%'
  if(t<100&&t>100-0.5*10**-d)return '&gt;'+number(100-10**-d,d)+'%'
  return number(t,d)+'%'
}
function C(n,k){
  if(k<0||k>n||!Number.isInteger(k))return 0
  let r=1
  for(let j=1;j<=Math.min(k,n-k);j++)r=r*(n-j+1)/j
  return r
}
function bin(n,p,k){
  if(k<0||k>n||!Number.isInteger(k))return 0
  if(p===0||p===1)return +(k===n*p)
  if(n<200)return C(n,k)*p**k*(1-p)**(n-k)
  let s=k*Math.log(p)+(n-k)*Math.log1p(-p)
  for(let i=1;i<=Math.min(k,n-k);i++)s+=Math.log((n-i+1)/i)
  return Math.exp(s)
}
function pois(lambda,k){
  if(k<0||!Number.isInteger(k))return 0
  let p=Math.exp(-lambda)
  for(let i=1;i<=k;i++)p*=lambda/i
  return p
}
const hg=(w,b,n,k)=>C(w,k)*C(b,n-k)/C(w+b,n)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const randomInt=n=>Math.floor(Math.random()*n)
const labs={},walkthroughs={},activities=[]
function define(key,section,after,link,title,manual,steps,factory){
  if(labs[key])throw Error(key)
  activities.push({key,section,after,link,title,manual})
  walkthroughs[key]=steps
  labs[key]=root=>setup(root,...factory())
}
const hint=s=>'<div class="graph-note">'+s+'</div>'
const svg=(w,h,s,label)=>`<svg class="figure" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`
function hist(values,{labels=values.map((_,i)=>i),active=-1,limit=Math.max(...values),precision=8,title='Peluang'}={}){
  const w=310,h=145,a=Array.isArray(active)?active:[active],w0=292/values.length,b=Math.min(42,w0*.68)
  const m=Math.max(limit,1e-12)
  let body=`<path d="M7 120H303" stroke="#879b98"/><text x="8" y="14" font-size="13" fill="var(--quiet)">${esc(title)}</text>`
  values.forEach((p,i)=>{
    const x=9+w0*(i+.5),r=92*p/m,on=a.includes(i)
    body+=`<rect x="${x-b/2}" y="${120-r}" width="${b}" height="${r}" rx="${Math.min(3,r*.15)}" fill="${on?'var(--rust)':'#449887'}"><title>${esc(labels[i])} · ${number(p,precision)}</title></rect>`
    if(values.length<=13||i%Math.ceil(values.length/11)===0||on&&a.length===1)body+=`<text x="${x}" y="138" text-anchor="middle" font-size="13" font-weight="${on?700:500}" fill="${on?'var(--rust)':'var(--deep)'}">${esc(labels[i])}</text>`
  })
  return svg(w,h,body,title+' — '+values.map((v,i)=>labels[i]+' = '+number(v,Math.min(precision,6))).join(', '))
}

// The recap checklist stays separate from the page completion tracker.
labs.mastery=root=>{
  const boxes=$$('input[type=checkbox]',root)
  const count=()=>{$('p',root).textContent=boxes.filter(b=>b.checked).length+' dari '+boxes.length+' konsep dikuasai'}
  for(const box of boxes){
    box.checked=read('skill.'+box.name)==='1'
    box.onchange=()=>{save('skill.'+box.name,box.checked?'1':'0');count()}
  }
  count()
}
function range(key,label,min,max,val,unit='',step=1){
  return `<label class="slider"><span>${label} <output data-unit="${unit}">${val}${unit}</output></span><input name="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}"></label>`
}
function choose(key,label,options,val){
  return `<fieldset><legend>${label}</legend><div class="select">${options.map(([x,txt])=>`<label><input type="radio" name="${key}" value="${x}" ${x===val?'checked':''}><span>${txt}</span></label>`).join('')}</div></fieldset>`
}
const button=(action,t,kind='go')=>`<button type="button" class="${kind}" data-act="${action}">${t}</button>`
const metric=(title,val,more='')=>`<div class="metric"><span>${title}</span><strong>${val}</strong>${more?`<small>${more}</small>`:''}</div>`
const metrics=(...items)=>`<div class="metrics">${items.map(item=>metric(...item)).join('')}</div>`
const meter=(label,p,alt=false)=>`<div class="meter"><span>${label}</span><b>${pct(p)}</b><div><i class="${alt?'clay':''}" style="width:${Math.min(100,100*p)}%"></i></div></div>`
const python=(text)=>`<details class="source"><summary>Lihat kode Python</summary><pre><code>${esc(text)}</code></pre></details>`
function setup(root,controls,draw) {
  const steps=typeof walkthroughs==='undefined'?null:walkthroughs[root.dataset.lab]
  const key=root.dataset.lab
  root.innerHTML=`<form autocomplete="off" onsubmit="return false" class="inputs">${controls}</form><div class="out"><div class="view"></div><div class="insight" role="status"></div></div>`
  const view=$('.view',root), insight=$('.insight',root),inputs=$('.inputs',root)
  let step=0,guide,tip,lead,next,count,free,peek,lastNote
  const guided=()=>root.classList.contains('guided')
  function refreshPeek(){
    if(!peek||guided())return
    const metrics=$$('.metric',view).map(m=>$('span',m).textContent+' = '+$('strong',m).textContent)
    const bars=$$('.meter',view).map(m=>$('span',m).textContent+' = '+$('b',m).textContent)
    const msg=metrics.length?metrics.slice(0,2).join(' · '):bars.join(' · ')
    peek.textContent=msg
  }
  function update(action='',target=null){
    const values={}
    for(const el of $$('input,select',inputs)){
      if(el.type==='radio'&&!el.checked)continue
      values[el.name]=el.type==='text'?el.value:Number(el.value)
      if(el.type==='range'){
        const out=$('output',el.parentElement)
        out.textContent=number(+el.value)+out.dataset.unit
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
    if(el.getBoundingClientRect().top < -8) el.scrollIntoView({block:'start',behavior:'instant'})
  }
  function unlock(){
    root.classList.remove('guided')
    if(steps[step][0].resetOnFree)update()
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
  resetBtn.type='button'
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
const grid=(headers,rows,active=-1)=>`<div class="tab"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr class="${i===active?'marked':''}"><th scope="row">${r[0]}</th>${r.slice(1).map(c=>'<td>'+c+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`
const chapterNo=String(typeof document==='undefined'?0:document.body.dataset.chapter).padStart(2,'0')
const keyPrefix='farrel.probability.c'+chapterNo+'.v1.'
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
    resume.href=next?.href||'recap-'+chapterNo+'.html'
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

// Chapter covers have a short, immediately playable example.
labs.coins3=root=>{
  let i=1
  const labels=['GG','GA','AG','AA']
  root.innerHTML=`<div class="kicker">Dua koin · G berarti gambar, A berarti angka</div><div class="pair3"></div><div class="tally3" role="status"></div><div class="face3">${labels.map((s,j)=>`<button aria-label="Pilih ${s}" data-i="${j}">${s}</button>`).join('')}</div><div class="btns"><button class="go">Lempar dua koin</button><button>Tukar urutan</button></div>`
  function render(){
    const s=labels[i],n=s.split('G').length-1
    $('.pair3',root).innerHTML=[...s].map((c,j)=>`<div><b class="mint3 ${c==='A'?'amber3':''}">${c}</b><span>${j+1} · ${c==='G'?'Gambar':'Angka'}</span></div>`).join('')
    $$('.face3 button',root).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    $('.tally3',root).innerHTML=`<b>${s} &nbsp;→&nbsp; ${n} gambar</b><small>${n===1?'GA dan AG berbeda urutan, tapi sama-sama dicatat 1.':n?'Kedua koin sama. Kalau ditukar, hasilnya tetap GG.':'Kedua koin sama. Kalau ditukar, hasilnya tetap AA.'}</small>`
    $('.btns button:last-child',root).disabled=i===0||i===3
  }
  root.onclick=e=>{const b=e.target.closest('button');if(b){i=b.dataset.i!=null?+b.dataset.i:b.classList.contains('go')?randomInt(4):3-i;render()}}
  render()
}
labs.die4=root=>{
  let a=[],s=0,n=0
  root.innerHTML=`<div class="kicker">Dadu seimbang</div><div class="read4" role="status"></div><div class="btns"><button class="go">Lempar 1×</button><button>+100 kali</button><button>Ulangi</button></div>`
  function render(){
    const x=n?30+248*(s/n-1)/5:154
    $('.read4',root).innerHTML=`<div class="die4">${(n?a:[1,2,3,4,5,6]).map(v=>`<b>${String.fromCodePoint(9855+v)}</b>`).join('')}</div>`+hint(n?'Hasil terbaru di kanan. Rata-ratanya memakai semua lemparan.':'Dadunya belum dilempar. Setiap sisi punya peluang 1 dari 6.')+svg(308,78,`<path d="M30 37H278" stroke="var(--green)" stroke-width="2"/>${seq(6,i=>`<text x="${30+i*49.6}" y="58" font-size="13" fill="var(--quiet)" text-anchor="middle">${i+1}</text>`).join('')}<path d="M154 29v26" stroke="var(--rust)" stroke-width="2"/><text x="154" y="71" text-anchor="middle" font-size="13" fill="var(--rust)">3,5</text>${n?`<path fill="var(--green)" d="M${x} 36l-6 -9h12z"/><text x="${x}" y="20" font-size="15" text-anchor="middle" fill="var(--green)">${number(s/n,2)}</text>`:''}`,'Rata-rata dan patokan 3,5')+metrics(['Lemparan',number(n)],['Rata-rata',n?number(s/n,2):'—'])
  }
  $$('.btns button',root).forEach((b,i)=>b.onclick=()=>{if(i===2){n=s=0;a=[]}else for(let j=0;j<(i?100:1);j++){const v=1+randomInt(6);s+=v;n++;a.push(v);a=a.slice(-6)}render()})
  render()
}
labs.bus5=root=>{
  root.innerHTML=`<div class="kicker">Setiap kotak mewakili 1 menit.</div>
    <div class="slots5" aria-hidden="true">${seq(10,j=>`<b>${j+1}</b>`).join('')}</div>
    <div class="clock5"><span>08.00</span><span>08.10</span></div>
    <div class="wait5" role="status" aria-atomic="true"></div>
    <div class="btns"><button type="button" class="go"></button><button type="button" class="back5">Ulangi</button></div>
    ${range('m','Lama kamu menunggu',0,10,2,' menit',.5)}`
  const control=$('input',root),btn=$('button.go',root)
  const time=m=>'08.'+String(Math.floor(m)).padStart(2,'0')+(m%1?' lewat 30 detik':'')
  function kalimat(m){
    const tiap='Tiap kotak mendapat 100% ÷ 10 = 10%. '
    const when=m===0?'Kamu langsung pergi pukul 08.00, jadi belum ada kotak hijau.':m===10?'Kamu menunggu sampai pukul 08.10, jadi semua kotak hijau.':'Kamu menunggu sampai pukul '+time(m)+'. Kotak hijau menunjukkan waktu kamu di halte.'
    const calc=tiap+(m===0?'Belum ada kotak hijau, jadi peluangnya 0%.':m===.5?'Separuh kotak hijau berarti 5%.':m===1?'Satu kotak hijau berarti 10%.':m===2?'Dua kotak hijau berarti 10% + 10%.':m===5?'Lima kotak hijau berarti separuh dari 100%.':m%1?`${Math.floor(m)} kotak penuh dan separuh kotak berarti ${10*Math.floor(m)}% + 5%.`:`${m} kotak hijau berarti ${m} × 10%.`)
    const lambat=m<3?'08.03':m<7?'08.07':m<9?'08.09':'08.10'
    const example=m===0?'Kalau bus tiba pukul 08.01, kamu sudah pergi. Kalau tiba pukul 08.03, kamu juga sudah pergi.':m===10?'Kalau bus tiba pukul 08.03, kamu sempat naik. Kalau tiba pukul 08.09, kamu juga sempat naik.':`Kalau bus ${m>1?'tiba pukul '+(m>3?'08.03':'08.01'):'langsung tiba'}, kamu sempat naik. Kalau tiba pukul ${lambat}, kamu sudah pergi.`
    return [when,calc,example]
  }
  // Every sentence of the 21 positions holds its place, so the slider never moves.
  const sisa=[0,1,2].map(j=>[...new Set(seq(21,i=>kalimat(i/2)[j]))].map(t=>`<i aria-hidden="true" data-t="${t}"></i>`).join(''))
  function show(){
    const m=Number(control.value)
    $('output',root).textContent=number(m)+' menit'
    control.setAttribute('aria-valuetext',number(m)+' menit')
    $$('.slots5 b',root).forEach((el,i)=>{el.className=i+1<=m?'here5':i<m?'half5':''})
    const [when,calc,example]=kalimat(m)
    $('.wait5',root).innerHTML=`<div class="tahan5"><span>${when}</span>${sisa[0]}</div><div class="tally3"><small class="tahan5"><span>${calc}</span>${sisa[1]}</small><b>Peluang sempat naik ${pct(m/10)}</b></div><div class="case5 tahan5"><span>${example}</span>${sisa[2]}</div>`
    btn.textContent=m===5?'Coba 2½ menit':m===2.5?'Tunggu 10 menit':'Tunggu 5 menit'
  }
  control.oninput=show
  btn.onclick=()=>{control.value=control.value==='5'?2.5:control.value==='2.5'?10:5;show()}
  $('.back5',root).onclick=()=>{control.value=2;show()}
  show()
}
