const ink='#211f1a', red='#be3223', paper='#faf7ed'

export function titleFor({score,total,best}){
 if(!total)return ['Apple Inspector','All the facts. None of the risk.']
 if(total>=5&&score===total)return ['Gravity Master','You got them all. I got the apples.']
 if(best>=5)return ['Streak Scientist','An impressive run. My wig disagrees.']
 if(score/total>=.8)return ['Orchard Scholar','Sharp mind. Excellent aim.']
 if(score/total>=.5)return ['Curiosity Collector','Every apple raises another question.']
 return ['Chaos Researcher','A bold experiment in guessing.']
}

function wrap(ctx,text,width){
 const lines=[]
 for(const w of text.split(' ')){
  const last=lines.at(-1)
  if(!last||ctx.measureText(last+' '+w).width>width)lines.push(w)
  else lines[lines.length-1]+=' '+w
 }
 return lines
}
export function paint(canvas,art,apple,stats,item,host){
 const ctx=canvas.getContext('2d')
 canvas.width=1080;canvas.height=1350
 function text(s,x,y,font,color=ink,align='left',width=920){
  ctx.fillStyle=color;ctx.font=font;ctx.textAlign=align
  ctx.fillText(s,x,y,width)
 }
 function para(s,y,max,size,font='DM',weight=500,color=ink){
  let lines
  do{
   ctx.font=weight+' '+size+'px '+font
   lines=wrap(ctx,s,900)
   if(lines.length*size*1.17<=max)break
   size-=2
  }while(size>20)
  for(const line of lines){
   text(line,90,y+size,ctx.font,color)
   y+=size*1.17
  }
  return y
 }
 function line(y){ctx.fillStyle=ink;ctx.fillRect(84,y,912,3)}
 ctx.fillStyle=paper;ctx.fillRect(0,0,1080,1350)
 ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.strokeRect(34,34,1012,1282)
 ctx.drawImage(apple,83,71,61,66)
 text('Bonk Newton',162,127,'750 55px Fraunces')
 text(item?item.topic.toUpperCase():'TRIVIA REPORT',990,122,'800 30px DM',red,'right')
 line(170)
 ctx.globalCompositeOperation='multiply'
 if(item){
  const end=para(item.q,203,292,67,'Fraunces',700)
  const ans=para(item.opts[0],end+34,128,58,'Fraunces',700,red)
  const bottom=para(item.why,ans+24,264,43)
  const side=Math.min(368,1150-bottom)
  ctx.drawImage(art,540-side/2,1170-side,side,side)
  text('Source · '+new URL(item.source).hostname.replace(/^www\./,''),540,1210,'500 26px DM',ink,'center')
 }else{
  const {score,total,best,skips,reveals}=stats
  const [rank,quote]=titleFor(stats)
  text(rank,540,295,'750 88px Fraunces',ink,'center')
  text('“'+quote+'”',540,384,'600 54px Caveat',red,'center')
  ctx.drawImage(art,64,445,480,480)
  text(score+' / '+total,765,650,'750 112px Fraunces',red,'center',410)
  text('CORRECT ANSWERS',765,714,'800 29px DM',ink,'center')
  text(total?Math.round(score/total*100)+'% accuracy':'No guesses yet',765,800,'550 40px DM',ink,'center',405)
  line(967)
  ;[['Best streak',best],['Skipped',skips],['Revealed',reveals]].forEach(([label,n],i)=>{
   text(String(n),230+i*310,1089,'700 76px Fraunces',ink,'center')
   text(label,230+i*310,1156,'650 34px DM',ink,'center')
  })
 }
 line(1230)
 text(host,540,1284,'700 30px DM',ink,'center')
}

export async function openCard(dialog,stats,item){
 const kind=item?'Fact card':'Scorecard'
 const title=item?item.q+' '+item.opts[0]+'. '+item.why:
  titleFor(stats)[0]+'. '+stats.score+' correct from '+stats.total+' guesses. Best streak '+stats.best+'. Skipped '+stats.skips+'. Revealed '+stats.reveals+'.'
 const root=dialog.querySelector('#message')
 root.innerHTML='<h2>'+kind+'</h2><canvas class="poster" role="img"></canvas><div class="card-actions"><a download>Save PNG</a><button disabled>Share image</button></div><small role="status">Preparing image…</small>'
 const canvas=root.querySelector('canvas'),msg=root.querySelector('small')
 canvas.setAttribute('aria-label',title)
 const save=root.querySelector('a'),share=root.querySelector('button')
 const art=document.querySelector('.drawing'),apple=document.querySelector('#apple img')
 dialog.showModal()
 try{
  await Promise.all([art.decode(),apple.decode(),...['700 50px Fraunces','600 48px Caveat','500 36px DM'].map(f=>document.fonts.load(f))])
  const local=['localhost','127.0.0.1'].includes(location.hostname)
  paint(canvas,art,apple,stats,item,local?'BONK NEWTON   /   TRIVIA CLUB':location.host)
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(!blob)throw Error()
  if(!dialog.open||!canvas.isConnected)return
  const url=URL.createObjectURL(blob)
  dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
  const name='bonk-newton-'+(item?item.id:'score')+'.png'
  save.href=url;save.download=name
  const file=new File([blob],name,{type:'image/png'})
  const canShare=navigator.share&&navigator.canShare?.({files:[file]})
  share.hidden=!canShare
  share.disabled=false
  msg.textContent=canShare?'':'Save the image to share it from your device.'
  share.onclick=async()=>{
   try{await navigator.share({files:[file],title:'Bonk Newton · '+kind})}
   catch(e){if(e.name!=='AbortError')msg.textContent='Use Save PNG to share the file manually.'}
  }
 }catch{msg.textContent='Image unavailable. Reload and try again.'}
}
