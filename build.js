import {topics} from './src/topics.js'
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import {bank} from './src/bank.js'

const site=process.env.SITE_URL?.replace(/\/$/,'')
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const jsonLd=obj=>`<script type="application/ld+json">${JSON.stringify(obj).replace(/<\//g,'<\\/')}</script>`
const hash=buf=>crypto.createHash('sha256').update(buf).digest('hex').slice(0,8)
const url=p=>p?'/'+p+'/':'/'
const icon=name=>`<svg aria-hidden="true"><use href="/icons.svg#${name}"/></svg>`
const today=Math.floor(Date.now()/86400000)

const pages=[
['','Trivia Quiz','Random Trivia Generator','Tap an answer to drop the apple. Can you get 5 out of 5?','Play free multiple-choice trivia with instant answers, short explanations and sources. Try science, history, animals and space.'],
['random-fact-generator','Random Facts','Random Fact Generator','Drop an apple to discover something surprising.','Explore random science, animal, space and history facts. Each fact includes a source and a link to challenge a friend.'],
['fun-facts-for-work','For Work','Fun Facts for Work','Start a meeting with a fact and a question.','Find a daily meeting icebreaker with a short fact, a conversation starter and one-click copy.']
]
const sections=topics.map(t=>[t.slug,t.name,t.noun+' Facts & Trivia',t.tag,t.description,t.name])
const allQuizPages=[...pages,...sections]

const sourceCounts={}
for(const x of bank){const h=new URL(x.source).hostname.replace(/^www\./,'');sourceCounts[h]=(sourceCounts[h]||0)+1}
const sourceList=Object.entries(sourceCounts).sort((a,b)=>b[1]-a[1]).map(([host,n])=>`<li><strong>${esc(host)}</strong> — ${n} question${n===1?'':'s'}</li>`).join('')

const infoPages=[
['about','About','About Bonk Newton','A light-hearted trivia game built around one stubborn scientist and an apple tree.','Learn how Bonk Newton works, how questions are organized and how the site runs privately in your browser.',`
<h2>How it works</h2>
<p>Bonk Newton turns a quick trivia break into a tiny gravity gag. Tap an answer to drop the apple. Five guesses make a round. Reveal or skip a question to keep exploring without scoring it. Every question comes with a short explanation and a source link you can open to read further.</p>
<h2>What is inside</h2>
<p>The quiz currently holds <strong>${bank.length} multiple-choice questions</strong> across four topics—Science, Space, Animals and History—with ${bank.length/topics.length} questions in each topic. You can play mixed trivia, explore dedicated topic pages, grab a daily meeting icebreaker, or export 1080 × 1350 PNG scorecards and fact cards to share.</p>
<h2>Illustration &amp; fonts</h2>
<p>The Newton orchard illustration is AI-generated artwork edited for static web delivery. Open-source font licenses (Fraunces, DM Sans, Caveat) and Lucide icon licenses are bundled with the site.</p>
<p><a href="/">Back to the quiz →</a></p>`],
['sources','Sources','Editorial Sources','Every question in Bonk Newton links to a public reference page.','See the reference domains used across Bonk Newton’s 600 science, space, animal and history trivia questions.',`
<h2>Source breakdown</h2>
<p>All ${bank.length} questions include an HTTPS reference link next to the answer explanation. Current breakdown across primary and encyclopedia references:</p>
<ul class="info-list">${sourceList}</ul>
<h2>Review policy</h2>
<p>We aim to keep explanations concise, factual and easy to verify. Each answer links to a reference for further reading. Because scientific knowledge and public pages can change over time, links occasionally move or get revised—please double-check the linked reference before quoting a fact in formal work.</p>
<p><a href="/">Back to the quiz →</a></p>`],
['privacy','Privacy','Privacy Policy','No accounts, no ads and no cookies.','Read how Bonk Newton uses cookie-free Plausible Analytics and stores preferences locally in your browser.',`
<h2>Analytics</h2>
<p>Bonk Newton uses self-hosted Plausible Analytics to measure aggregate page views, referrers, quiz progress, answer reveals and requests for another fact. It does not set cookies, collect personal data or track you across websites.</p>
<h2>What stays on your device</h2>
<p>Bonk Newton runs entirely in your browser with no user accounts or database. It stores only a few small items locally:</p>
<ul class="info-list">
<li><strong>localStorage:</strong> your sound on/off toggle, the last question per mode and up to 30 recent question IDs to reduce repeats and your answer to today’s Daily Challenge.</li>
<li><strong>sessionStorage:</strong> your current tab’s score, streak, best streak, skips, reveals and five-question round progress so switching between topic pages keeps your session intact. Closing the tab clears it.</li>
</ul>
<h2>External links &amp; sharing</h2>
<p>Opening a source link takes you to an external site (such as NASA, NOAA, NobelPrize.org or Wikipedia) under that site’s own privacy policy. When you download or share a PNG scorecard or fact card, the image is generated on your device—nothing is uploaded to a server by Bonk Newton.</p>
<p><a href="/">Back to the quiz →</a></p>`]
]

fs.rmSync('dist',{recursive:true,force:true})
fs.mkdirSync('dist',{recursive:true})
fs.cpSync('public','dist',{recursive:true})

// Build content-hashed asset map so CSS and ES modules bust cache cleanly.
const cssSrc=fs.readFileSync('src/style.css')
const cssHash=hash(cssSrc)
fs.writeFileSync('dist/style.css',cssSrc)

const assetHashes={}
function emitJs(file){
 let src=fs.readFileSync('src/'+file,'utf8')
 src=src.replace(/(['"])\.\/([a-z]+\.js)\1/g,(m,q,dep)=>assetHashes[dep]?`${q}./${dep}?v=${assetHashes[dep]}${q}`:m)
 assetHashes[file]=hash(src)
 fs.writeFileSync('dist/'+file,src)
}
for(const file of ['sources.js','collection.js','questions.js','topics.js','cards.js','bank.js','app.js'])emitJs(file)

function headTags(slug,pageTitle,description,extra=''){
 const ogImg=(site||'')+'/og.jpg'
 const fullUrl=site?site+url(slug):''
 return `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(pageTitle)} | Bonk Newton</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#faf7ed">
${fullUrl?`<link rel="canonical" href="${esc(fullUrl)}">`:''}
<meta property="og:site_name" content="Bonk Newton">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(pageTitle)} | Bonk Newton">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Bonk Newton — Random Trivia Generator with Isaac Newton under an apple tree">
${fullUrl?`<meta property="og:url" content="${esc(fullUrl)}">`:''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pageTitle)} | Bonk Newton">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImg)}">
<link rel="icon" href="/apple.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/style.css?v=${cssHash}">
<link rel="preload" href="/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}</script>
<script async data-domain="bonknewton.com" src="https://plausibleonline.top/js/script.js"></script>
${extra}`
}

const footer=`<footer><span><strong>Bonk Newton</strong> <span>Made for curious minds.</span></span><nav class="footer-links" aria-label="Site info">${infoPages.map(([s,l])=>`<a href="${url(s)}">${esc(l)}</a>`).join('')}<a href="https://timerwithmusics.com/" rel="noopener">Timer with Music</a></nav></footer>`

for(const [index,[slug,label,title,tag,description,topic='']] of allQuizPages.entries()){
 const mode=topic?0:index
 const noun=topics.find(t=>t.name===topic)?.noun
 const articles=topic?bank.filter(x=>x.topic===topic):topics.map(t=>bank.filter(x=>x.topic===t.name)[mode])
 const pageTitle=topic?articles.length+' '+noun+' Facts and Trivia Questions With Answers':title+(mode===0?' – Free Questions & Answers':'')
 const detail=x=>`<details id="fact-${esc(x.id)}"><summary>${esc(x.q)}${icon('ChevronDown')}</summary><p><strong>${esc(x.opts[0])}.</strong> ${esc(x.why)} <a href="${esc(x.source)}">Source ↗</a> · <a href="${url(slug)}?q=${esc(x.id)}">Try this ${mode?'fact':'question'}</a></p></details>`
 const directory=topics.filter(t=>t.name!==topic).map(t=>`<a href="/${t.slug}/">${esc(t.noun)} facts ${icon('ArrowUpRight')}</a>`).join('')
 const initialHeading=mode===2?bank[(today*31+1)%bank.length].q:mode===1?articles[0].why:(topic?articles[0]:bank[0]).q
 const ldItems=[{
  '@context':'https://schema.org',
  '@type':'FAQPage',
  mainEntity:articles.map(x=>({
   '@type':'Question',
   name:x.q,
   acceptedAnswer:{'@type':'Answer',text:`${x.opts[0]}. ${x.why}`}
  }))
 }]
 if(!slug)ldItems.push({'@context':'https://schema.org','@type':'WebSite',name:'Bonk Newton',...(site?{url:site+'/'}:{}),description})
 const modules=Object.entries(assetHashes).map(([file,v])=>`<link rel="modulepreload" href="/${file}?v=${v}">`).join('\n')
 const extra=`${modules}
<link rel="preload" href="/orchard.webp" as="image" type="image/webp" fetchpriority="high">\n${ldItems.map(jsonLd).join('\n')}`

 const dir='dist/'+slug
 fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+'/index.html',`<!doctype html>
<html lang="en"><head>${headTags(slug,pageTitle,description,extra)}</head><body data-mode="${mode}" data-topic="${esc(topic)}">
<header><div class="bar"><a class="brand" href="/"><img src="/apple.svg" alt="">Bonk Newton</a>
<nav aria-label="Main">${pages.map(([p,l],i)=>`<a href="${url(p)}" ${!topic&&i===mode?'aria-current="page"':''}>${esc(l)}</a>`).join('')}</nav>
<div class="tools"><button id="daily">${icon('Sun')}Daily<span> Challenge</span></button><button class="round" id="sound" aria-label="Mute sound">${icon('Volume2')}</button><button class="round" id="help" aria-label="How to play">${icon('CircleHelp')}</button></div></div></header>
<main>
<section class="heading"><h1>${esc(title)}<em>.</em></h1><p>${esc(tag)}</p>
<div id="topics" aria-label="Categories">${['All topics','Science','Space','Animals','History'].map((t,i)=>`<button aria-pressed="${topic?t===topic:!i}" data-topic="${i?t:''}">${icon(['Shuffle','Atom','Orbit','PawPrint','Landmark'][i])}${t}</button>`).join('')}</div></section>
<section class="play">
<div class="scene">
<img src="/orchard.webp" width="900" height="900" fetchpriority="high" class="drawing" alt="Isaac Newton reading beneath an apple tree">
<button id="apple" aria-label="Drop apple"><img src="/apple.svg" alt=""></button>
<div id="note">Drop me!<svg viewBox="0 0 90 44"><path d="M86 6Q64 52 8 13m0 0 19-1M8 13l10 15"/></svg></div>
<svg id="impact" aria-hidden="true" viewBox="0 0 100 64"><path d="M37 57 8 45 30 44 15 21 41 36 45 5 56 33 83 14 69 43 96 42 63 57Z"/></svg>
<div id="bonk" aria-hidden="true">BONK!</div>
<div id="quip" role="status" aria-label="Newton" aria-atomic="true"></div>
</div>
<div class="panel"><div class="stats" id="stats"></div><div id="progress"></div><div id="content" aria-live="polite"><h2>${esc(initialHeading)}</h2><noscript>Enable JavaScript to play, or read the examples below.</noscript></div><div class="actions" id="actions"></div><div id="cards"></div></div>
</section>
<section class="below">
<div class="directory">${directory}</div>
<h2>${topic?articles.length+' '+noun.toLowerCase()+' questions and answers':['Sample trivia questions and answers','A few favorite facts','Icebreakers for your next meeting'][mode]}</h2>
<p>${esc(description)}</p>
${topic?'<div class="jump">'+Array.from({length:Math.ceil(articles.length/15)},(_,i)=>i*15).map(n=>`<a href="#set-${n}">${n+1}–${Math.min(n+15,articles.length)}</a>`).join('')+'</div>':''}
${articles.map((x,i)=>(topic&&i%15===0?`<h3 id="set-${i}">Questions ${i+1}–${Math.min(i+15,articles.length)}</h3>`:'')+detail(x)).join('')}
${topic?'<p><a href="#topics">Back to the quiz ↑</a></p>':''}
</section>
</main>${footer}
<dialog><button id="dismiss" aria-label="Close">${icon('X')}</button><div id="message"></div></dialog>
<script type="module" fetchpriority="high" src="/app.js?v=${assetHashes['app.js']}"></script></body></html>`)
}

for(const [slug,label,title,tag,description,body] of infoPages){
 const dir='dist/'+slug
 fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+'/index.html',`<!doctype html>
<html lang="en"><head>${headTags(slug,title,description)}</head><body class="info-page">
<header><div class="bar"><a class="brand" href="/"><img src="/apple.svg" alt="">Bonk Newton</a>
<nav aria-label="Main">${pages.map(([p,l])=>`<a href="${url(p)}">${esc(l)}</a>`).join('')}</nav>
<div class="tools"><a id="daily" class="pill-link" href="/?daily=1">${icon('Sun')}Daily<span> Challenge</span></a></div></div></header>
<main>
<section class="heading"><h1>${esc(title)}<em>.</em></h1><p>${esc(tag)}</p></section>
<article class="info-body">${body}</article>
</main>${footer}</body></html>`)
}

const sitemapPages=[...allQuizPages,...infoPages]
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(site?'Sitemap: '+site+'/sitemap.xml\n':''))
if(site)fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemapPages.map(([s])=>'<url><loc>'+esc(site+url(s))+'</loc></url>').join('')+'</urlset>')

if(process.argv.includes('--serve')){
 const port=Number(process.env.PORT||4173)
 const types={
  '.html':'text/html; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8',
  '.svg':'image/svg+xml',
  '.jpg':'image/jpeg',
  '.jpeg':'image/jpeg',
  '.webp':'image/webp',
  '.png':'image/png',
  '.ico':'image/x-icon',
  '.woff2':'font/woff2',
  '.xml':'application/xml; charset=utf-8',
  '.txt':'text/plain; charset=utf-8'
 }
 http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost').pathname
  const f=path.resolve('dist','.'+u+(u.endsWith('/')?'index.html':''))
  if(!f.startsWith(path.resolve('dist')+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end('Not found')}
  res.setHeader('Content-Type',types[path.extname(f)]||'text/plain');fs.createReadStream(f).pipe(res)
 }).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
}
