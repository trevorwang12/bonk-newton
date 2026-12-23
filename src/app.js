import {topics} from './topics.js'
import {openCard,titleFor} from './cards.js'
import {bank} from './bank.js'
const $=selector=>document.querySelector(selector)
const mode=+document.body.dataset.mode, quiz=mode===0
const icon=n=>`<svg aria-hidden="true"><use href="/icons.svg#${n}"/></svg>`
const shuffle=a=>{
 const v=a.slice()
 for(let i=v.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}
 return v
}
const today=Math.floor(Date.now()/86400000)
const params=new URLSearchParams(location.search)
const dailyKey='bonk-v2-'+today+'-'+bank[(today*17)%bank.length].id
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function write(k,v){try{localStorage.setItem(k,v)}catch{}}
const sessionKey='bonk-session-v1'
function readSession(){
 try{return JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{return null}
}
function writeSession(){
 if(!quiz)return
 try{sessionStorage.setItem(sessionKey,JSON.stringify({score,total,streak,best,skips,reveals,count,round,roundSkips,roundReveals,roundRun,roundBest}))}catch{}
}
const saved=quiz?readSession():null
const roundSize=5
let round=saved?.round??[]
let roundSkips=saved?.roundSkips??0,roundReveals=saved?.roundReveals??0
let roundRun=saved?.roundRun??0,roundBest=saved?.roundBest??0
let answersHere=0
function event(name){
 try{window.plausible?.(name)}catch{/* Analytics must never interrupt play. */}
}
const initialTopic=document.body.dataset.topic||''
const lastKey=initialTopic?'last-'+initialTopic.toLowerCase():quiz?'last':'last-'+mode
let best=saved?.best??0,skips=saved?.skips??0,reveals=saved?.reveals??0
let topic=initialTopic,remaining=[],item,opts,pick=null,shown=false,busy=false,daily=false
let score=saved?.score??0,total=saved?.total??0,streak=saved?.streak??0,count=saved?.count??0,sound=read('sound')!=='off',ctx
const dialog=$('dialog')
function popup(content){
 $('#message').innerHTML=content
 dialog.showModal()
}
$('#dismiss').onclick=()=>dialog.close()
$('#help').onclick=()=>popup(`<h2>How to play</h2><p>Tap any answer to drop the apple. Five guesses make a round. A correct guess earns a point and adds to your streak.</p><p>Reveal without guessing to learn the answer, or skip. Either ends your streak. Use 1–4 to answer, or Enter to reveal or advance when no button is focused.</p><p>Prefer reading? Try <a href="/random-fact-generator/">Random Facts</a>. The daily challenge resets at midnight UTC.</p>`)
function soundLabel(){
 $('#sound').innerHTML=icon(sound?'Volume2':'VolumeX')
 $('#sound').ariaLabel=sound?'Mute sound':'Enable sound'
}
soundLabel()
$('#sound').onclick=()=>{sound=!sound;write('sound',sound?'on':'off');soundLabel();tone(530)}
function tone(freq){
 if(!sound||!window.AudioContext)return
 try{
 ctx??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime
 o.type='sine';o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(freq*.52,now+.14)
 g.gain.setValueAtTime(.17,now);g.gain.exponentialRampToValueAtTime(.001,now+.2)
 o.connect(g).connect(ctx.destination);o.start();o.stop(now+.21)
 }catch{sound=false;soundLabel()}
}
const prompts={
 Space:'If you could visit one place in space for an hour, where would you go?',
 History:'Which discovery would you most like to have witnessed?',
 Science:'Which everyday mystery would you like a scientist to explain?',
 Animals:'Which animal would you love to see in the wild?'
}
// Avoid neighboring questions that share distractors. Keep every card in the deck.
function deal(){
 const avoid=new Set(roundGroups)
 let candidate=-1
 for(let i=remaining.length-1;i>=0;i--){
  const x=remaining[i]
  if(x!==item&&(!x.group||!avoid.has(x.group))){candidate=i;break}
 }
 return candidate<0?remaining.pop():remaining.splice(candidate,1)[0]
}
let roundGroups=[]
const recentKey='bonk-recent'
let recent=(read(recentKey)||'').split(',').filter(Boolean)

function deck(){
 remaining=shuffle(bank.filter(x=>!topic||x.topic===topic))
 remaining.sort((a,b)=>Number(recent.includes(b.id))-Number(recent.includes(a.id)))
 if(remaining.at(-1)===item)remaining.unshift(remaining.pop())
}
function start(first,isDaily=false){
 if(busy)return
 resetImpact()
 daily=isDaily
 if(!daily&&round.length===roundSize){
  round=[];roundGroups=[]
  roundSkips=roundReveals=roundRun=roundBest=0
 }
 if(!remaining.length)deck()
 item=first||deal()
 if(!daily){
  recent=[...recent.filter(id=>id!==item.id).slice(-29),item.id]
  write(recentKey,recent.join(','))
 }
 if(!daily&&item.group)roundGroups=[...roundGroups.slice(-4),item.group]
 if(first)remaining=remaining.filter(x=>x!==first)
 if(!daily){count++;writeSession()}
 if(!daily&&mode!==2)write(lastKey,item.id)
 opts=shuffle(item.opts);pick=null;shown=false
 if(daily&&read(dailyKey)){
   const v=read(dailyKey),idx=opts.indexOf(v)
   pick=v==='-'||idx===-1?null:idx
   shown=true
 }
 $('#note').firstChild.nodeValue=shown||!quiz?'Next one!':'Drop me!'
 draw()
}
function finished(){return quiz&&!daily&&round.length===roundSize}
function roundStats(){
 return {score:round.filter(Boolean).length,total:round.length,best:roundBest,skips:roundSkips,reveals:roundReveals}
}
function draw(){
 const correct=opts.indexOf(item.opts[0]),won=pick===correct
 const n=Math.min(roundSize,round.length+Number(!shown||pick===null))
 const name=daily?'Daily challenge':quiz?(finished()?'Round complete':item.topic+' · '+n+' of 5'):mode===2?'Meeting starter':'Fact '+String(count).padStart(2,'0')
 $('#progress').innerHTML=quiz&&!daily?Array.from({length:roundSize},(_,i)=>`<i class="${i<round.length?round[i]?'good':'miss':i===round.length?'current':''}"></i>`).join(''):''
 $('#stats').innerHTML=`<strong>${name}</strong>`+(quiz?`<span title="Correct answers">${icon('Trophy')}${daily?score:roundStats().score}/${daily?total:round.length}</span><span title="Streak">${icon('Flame')}${streak}</span>`:`<span>${item.topic}</span>`)
 const source=`<a href="${item.source}" target="_blank" rel="noopener">Source ${icon('ArrowUpRight')}</a>`
 const title=quiz||mode===2?item.q:item.why
 $('#content').innerHTML=`<h2>${title}</h2>`+(quiz?`<div class="answers">${opts.map((o,i)=>`<button data-i="${i}" aria-pressed="${pick===i}" ${shown?'disabled':''} class="${shown&&i===correct?'right':pick===i?shown?'wrong':'picked':''}"><b>${shown&&i===correct?icon('Check'):shown&&pick===i?icon('X'):'ABCD'[i]}</b>${o}</button>`).join('')}</div>`:
 `<p class="explain">${mode===2?'<b>'+item.opts[0]+'.</b> '+item.why+'<br><br><b>Ask the room</b> '+prompts[item.topic]:item.q+' <b>'+item.opts[0]+'.</b>'} ${source}</p>`)+
 (shown?`<div class="explain"><b>${won?'Correct!':pick===null?'Answer: '+item.opts[0]+'.':'It’s '+item.opts[0]+'.'}</b> ${item.why} ${source}</div>`:'')
 if(finished()){
  const result=roundStats()
  const [rank,remark]=titleFor(result)
  $('#content').insertAdjacentHTML('beforeend',`<div class="result"><strong>${result.score}/5 · ${rank}</strong><div>“${remark}”</div></div>`)
 }
 $('#cards').innerHTML=(quiz?'<button id="report">'+icon('Trophy')+(finished()?'Round card':'Scorecard')+'</button>':'')+
 (shown||!quiz?'<button id="picture">'+icon('ArrowDownToLine')+'Fact card</button>':'')
 if(finished())$('#report').classList.add('milestone')
 const next=!quiz||shown
 const text=next?(daily?'Back to quiz':finished()?'Play again':quiz?'Next question':'Next fact'):pick===null?'Reveal answer':'Drop the apple'
 $('#actions').classList.toggle('guessing',!next)
 $('#actions').innerHTML=`<button id="primary">${next?'':icon('ArrowDown')}${text}${next?icon('ArrowRight'):''}</button>`+
 (next?`<button id="share" title="${mode===2?'Copy icebreaker':'Share'}" aria-label="${mode===2?'Copy icebreaker':'Share'}">${icon(mode===2?'Copy':'Share2')}${mode===2?'Copy':'Share'}</button>`:daily?'':`<button id="skip">${icon('SkipForward')}Skip</button>`)
}
$('#cards').onclick=e=>{
 if(busy)return
 const button=e.target.closest('button')
 if(button)openCard(dialog,finished()?roundStats():{score,total,best,skips,reveals},button.id==='picture'?item:null)
}
function select(i){
 if(!quiz||busy||shown)return
 pick=i
 document.querySelectorAll('.answers button').forEach((b,j)=>{
  b.classList.toggle('picked',j===pick);b.setAttribute('aria-pressed',j===pick)
 })
 drop()
}
$('#content').onclick=e=>{let b=e.target.closest('[data-i]');if(b)select(+b.dataset.i)}
function clearLink(){history.replaceState({},'',location.pathname)}
function next(){
 if(busy)return
 if(daily){clearLink();start();return}
 if(finished())event('Play Another Round')
 if(!quiz)event('Next Fact')
 if(quiz&&!shown){streak=0;skips++;roundRun=0;roundSkips++;writeSession()}
 clearLink();start()
 const panel=$('.panel').getBoundingClientRect()
 if(panel.top<0){
  const play=$('.play').getBoundingClientRect()
  window.scrollBy(0,Math.max(play.top-10,panel.bottom-innerHeight+12))
 }
}
const scene=$('.scene')
const lines={
 correct:['Right! My head still hurts.', 'Correct. Must we celebrate this way?', 'A fine answer. A bruised genius.'],
 wrong:['Wrong. And I paid for it.', 'Do try thinking before dropping.', 'My wig deserved better.'],
 reveal:['I was reading that.', 'Gravity works. Your turn.', 'A guess would be nice.'],
 next:['Another one? Really?', 'That’s quite enough science.', 'I miss the quiet.'],
 streak:['Three in a row. Spare the wig!', 'Clever. Now try a grape.', 'You’re on fire. I’m on ice.'],
 combo:['Is the whole tree coming down?', 'I surrender. Keep the apples.', 'I should’ve studied feathers.']
}
const uses={}
let hits=0,finishTimer
function resetImpact(){
 clearTimeout(finishTimer)
 scene.classList.remove('hit','fall')
 $('#quip').textContent=''
}
function reactToHit(kind){
 hits++
 if(hits%5===0&&kind!=='streak')kind='combo'
 const group=lines[kind]
 const n=uses[kind]??0
 $('#quip').textContent=group[n%group.length].replace('Three in a row',streak+' in a row')
 uses[kind]=n+1
 scene.classList.replace('fall','hit')
 tone(195)
 if(sound&&ctx){
  // A short woody click over a low thud.
  const t=ctx.currentTime
  const o=ctx.createOscillator(),g=ctx.createGain()
  o.type='triangle'
  o.frequency.setValueAtTime(740,t)
  o.frequency.exponentialRampToValueAtTime(92,t+.055)
  g.gain.setValueAtTime(.25,t)
  g.gain.exponentialRampToValueAtTime(.001,t+.09)
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.1)
  if(kind==='correct'||kind==='streak')setTimeout(()=>{if(sound)tone(1046)},115)
 }
 finishTimer=setTimeout(()=>scene.classList.remove('hit'),580)
}
function drop(){
 if(busy)return
 busy=true
 resetImpact()
 tone(410)
 scene.classList.add('fall')
 const ms=matchMedia('(prefers-reduced-motion: reduce)').matches?0:370
 function land(){
  busy=false
  let kind='next'
  if(shown||!quiz){
   // Preserve the falling apple while changing the card.
   next()
   scene.classList.add('fall')
  }else{
   shown=true
   const won=opts[pick]===item.opts[0]
   if(pick!==null){
    total++
    if(daily)event('Daily Answer')
    else{
     round.push(won)
     roundRun=won?roundRun+1:0
     roundBest=Math.max(roundRun,roundBest)
     answersHere++
     if(answersHere===1)event('First Answer')
     if(answersHere===2)event('Second Answer')
     if(finished())event('Round Complete')
    }
   }else{
    reveals++
    if(!daily){roundReveals++;roundRun=0}
    event('Reveal Answer')
   }
   if(won){score++;streak++}else streak=0
   best=Math.max(best,streak)
   writeSession()
   kind=won?(streak>=3?'streak':'correct'):pick===null?'reveal':'wrong'
   if(daily)write(dailyKey,opts[pick]??'-')
   $('#note').firstChild.nodeValue='Next one!'
   draw()
  }
  reactToHit(kind)
  // Keep the punchline visible on shorter screens when the explanation expands.
  const bubble=$('#quip').getBoundingClientRect()
  const bottom=$('#actions').getBoundingClientRect().bottom
  const upper=finished()?$('#content').getBoundingClientRect().top:bubble.top
  const shift=Math.min(bottom-innerHeight+14,upper-12)
  if(shift>0||upper<0)window.scrollBy({top:shift,behavior:ms?'smooth':'instant'})
 }
 if(ms)setTimeout(land,ms)
 else land()
}
$('#apple').onclick=drop
$('#actions').onclick=e=>{
 if(busy)return
 if(e.target.closest('#primary'))return quiz&&shown?next():drop()
 if(e.target.closest('#skip'))return next()
 if(e.target.closest('#share'))share()
}
async function share(){
 const link=location.origin+location.pathname+'?q='+item.id
 const text=mode===2?item.q+'\n'+item.opts[0]+'. '+item.why+'\n'+prompts[item.topic]+'\n'+item.source:quiz?item.q:item.why
 try{
 if(mode!==2&&navigator.share)return await navigator.share({text,url:link})
 await navigator.clipboard.writeText(text+(mode===2?'':'\n'+link))
 if($('#share'))$('#share').innerHTML=icon('Check')+'Copied'
 }catch(e){
 if(e.name!=='AbortError'){
  popup('<h2>Copy this</h2><p class="copy-fallback"></p><a class="copy-link"></a>')
  const msg=$('#message')
  msg.querySelector('.copy-fallback').textContent=text
  const a=msg.querySelector('.copy-link')
  a.href=link;a.textContent=link
 }
 }
}
$('#topics').onclick=e=>{
 const b=e.target.closest('[data-topic]')
 if(!b||busy)return
 if(initialTopic&&b.dataset.topic!==initialTopic){location.assign(b.dataset.topic?'/'+topics.find(x=>x.name===b.dataset.topic).slug+'/':'/');return}
 topic=b.dataset.topic
 document.querySelectorAll('#topics button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 clearLink();remaining=[];start()
}
function challenge(){
 if(busy)return
 if(!quiz||initialTopic){location.assign('/?daily=1');return}
 history.replaceState({},'','/?daily=1')
 topic='';remaining=[]
 document.querySelectorAll('#topics button').forEach(x=>x.setAttribute('aria-pressed',!x.dataset.topic))
 start(bank[(today*17)%bank.length],true)
}
$('#daily').onclick=challenge
document.addEventListener('keydown',e=>{
 if(dialog.open||busy||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
 if(/^[1-4]$/.test(e.key))select(+e.key-1)
 if(e.key==='Enter'){
  const onOption=e.target.closest?.('.answers button')
  if(onOption){
   e.preventDefault()
   select(+onOption.dataset.i)
  }else if(e.target===document.body)drop()
 }
})
const shared=bank.find(x=>x.id===params.get('q')&&(!initialTopic||initialTopic===x.topic))
if(params.has('daily')&&quiz&&!initialTopic)challenge()
else if(shared)start(shared)
else if(mode===2)start(bank[(today*31+1)%bank.length])
else if(!read(lastKey)){
 const first=initialTopic?bank.find(x=>x.topic===initialTopic):mode===1?bank.filter(x=>x.topic==='Science')[1]:bank[0]
 start(first)
}else{
 item=bank.find(x=>x.id===read(lastKey))
 start()
}
