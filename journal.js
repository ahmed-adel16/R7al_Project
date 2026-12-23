const chapters=[
 ['Giza','Explore Egypt','Pyramids of Giza'],
 ['Luxor','Visit Luxor','Karnak Temple'],
 ['Dahab','Dive into Dahab','South Sinai'],
 ['Cairo','Discover Cairo','Cairo Citadel'],
 ['Alexandria','Alexandria','Mediterranean coast']
]
let chapter=0,startX,startY
function turn(n){
 chapter=(n+chapters.length)%chapters.length
 const pane=document.querySelector('.egyptTour')
 if(pane)pane.innerHTML=cover()
}
function cover(){
 const [city,title,landmark]=chapters[chapter]
 return `<button class="tourPhoto" data-a="dest|${city}" aria-label="Explore ${city}" style="background-image:linear-gradient(90deg,#052550ed 0%,#082e5bb0 36%,#09284508 90%),url(assets/${localPics[city]}.jpg)">
 <b>${title}</b><span>${ic('pin',15)}${landmark}</span><strong>Explore now ${ic('cr',16)}</strong></button>
 <div class="dots">${chapters.map(([name],i)=>`<button aria-label="Show ${name}" aria-pressed="${chapter===i}" onclick="turn(${i})"></button>`).join('')}</div>`
}
function journal(){
 return `<div class="explore">
 <header><img class="mobileBrand" src="assets/r7al-logo/logo.svg" alt="R7al"><button class="portrait" data-a="nav|prof" aria-label="Profile">${esc(S.name[0]||'A')}</button><div><small>Welcome back,</small><h2>${esc(S.name)}</h2></div><button class="myPlanner" data-a="go|planner">${ic('cal',18)} My Planner</button><button class="review" onclick="openTracker()">Feature map</button><button aria-label="Settings" data-a="nav|set">${ic('gear',22)}</button></header>
 <div class="travelBody"><div class="start">
 <button class="findCity" data-a="go|search">${ic('search',21)}Where do you want to go?</button>
 <div class="shortcuts">${[['plane','Flights','go|trn'],['bed','Hotels','modal|hcity'],['pin','Destinations','go|search'],['heart','Healthcare','go|care']].map(([i,t,d])=>`<button data-a="${d}"><span>${ic(i,25)}</span>${t}</button>`).join('')}</div>
 <div class="egyptTour" ontouchstart="startX=event.touches[0].clientX;startY=event.touches[0].clientY" ontouchend="let x=event.changedTouches[0].clientX-startX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(event.changedTouches[0].clientY-startY))turn(chapter-Math.sign(x))">${cover()}</div>
 <div class="guide">${[['cam','Scan place','scan'],['msg','Ask R7al','chat'],['hp','Wellness','med']].map(([i,t,d])=>`<button data-a="go|${d}">${ic(i,23)}${t}</button>`).join('')}</div></div>
 <div class="places"><div class="shelf"><h2>Popular destinations</h2><button data-a="go|search">See all ${ic('cr',15)}</button></div>
 <div class="film">${['Luxor','Dahab','Cairo','Alexandria'].map(n=>`<div class="place"><button class="frame" data-a="dest|${n}"><span style="background:${bg(n)}"></span><b>${n}</b><small>${ic('pin',14)}${D[n][0]}</small></button>${bookmark(n)}</div>`).join('')}</div></div></div></div>${nav('Home')}`
}

function desktopMenu(screen){
 if(['splash','onb','login'].includes(screen))return ''
 const links=items=>items.map(([id,icon,label])=>`<button data-a="nav|${id}" ${screen===id?'aria-current="page"':''}>${ic(icon,21)}${label}</button>`).join('')
 return `<nav class="desktopMenu" aria-label="Main navigation">
 <button class="brand" data-a="nav|home" aria-label="R7al home"><img src="assets/r7al-logo/logo.svg" alt="R7al"></button>
 ${links([['home','home','Home'],['search','pin','Destinations'],['saved','bm','Saved'],['trip','bag','My trips'],['planner','cal','My Planner']])}
 <hr>
 ${links([['chat','msg','Ask R7al'],['scan','cam','Scan a place'],['trn','plane','Transport'],['hot','bed','Hotels'],['care','heart','Healthcare'],['med','globe','Wellness']])}
 <div class="menuFoot"><hr><button onclick="openTracker()">${ic('cal',21)}Feature map</button>
 ${links([['set','gear','Settings'],['prof','user','Profile']])}</div></nav>`
}


const sampleStart=Date.UTC(2026,3,12,13,15)
let plannerEpoch
function countdown(seconds){
 const remaining=Math.max(0,Math.ceil(seconds))
 const [upper,lower,label]=remaining>=604800?[604800,86400,'wk:day']:remaining>=86400?[86400,3600,'day:hr']:remaining>=3600?[3600,60,'hr:min']:[60,1,'min:sec']
 const two=value=>String(value).padStart(2,'0')
 return two(Math.floor(remaining/upper))+':'+two(Math.floor(remaining%upper/lower))+' '+label
}
function clockMarkup(delta){
 return '<strong>'+delta.split(' ')[0]+'</strong> '+delta.split(' ')[1]
}
function plannerView(mode){
 plannerEpoch??=Date.now()
 const elapsed=(Date.now()-plannerEpoch)/1000
 const clock=new Date(sampleStart+elapsed*1000)
 const stamp=clock.toLocaleString('en-GB',{timeZone:'UTC',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',hour12:true})

 const city=S.city
 const activities=[
  ['car',CT[city][0]?'Airport pickup':'Arrival transfer',city,'10:00 AM',2],
  ['bed','Hotel check-in',hotels(city)[0][0],'1:00 PM',0],
  ['cult',NM[city][0].split('|')[0],city,'3:00 – 5:00 PM',1]
 ].map(([icon,title,place,time],i)=>{
 const start=[-11700,-900,6300][i],end=[-8100,900,13500][i]
 const status=S.done['Itinerary'+i]||elapsed>=end?2:elapsed<start?1:0
 return {icon,title,place,time,status,i,end,left:(status===1?start:end)-elapsed}
 })
 const groups=['Happening now','Up next','Recently finished']
 const block=groups.map((name,k)=>{
  const rows=activities.filter(a=>a.status===k)
  return `<section class="planGroup"><h3>${name}</h3>${rows.map(a=>`<div class="card row"><span class="ic">${ic(a.icon)}</span><div class="sp"><b>${esc(a.title)}</b><div class="g sm">${esc(a.place)} · ${a.time}</div>${a.status===2?'':`<div class="activityClock" role="timer">${a.status?'Starts in':'Ends in'} ${clockMarkup(countdown(a.left))}</div>`}</div>${elapsed>=a.end?'<span class="g sm">Ended</span>':`<button class="planToggle" data-a="done|Itinerary${a.i}">${S.done['Itinerary'+a.i]?'Undo':'Finish'}</button>`}</div>`).join('')||'<p class="g">No activities here.</p>'}</section>`
 }).join('')
 if(mode==='tick')return {block,stamp}
 return W(`${hdr('My Planner')}<div class="planBanner"><h3>${esc(city)}, Egypt</h3><p>Sample day · ${stamp}</p><button data-a="go|trip">Open trip ${ic('cr',16)}</button></div>
 <div class="plannerGrid"><div id="schedule">${block}</div><div><section class="planGroup"><h3>Recent plans</h3>
 ${S.plans.map((p,i)=>`<button class="card row" data-a="openplan|${i}">${ic('cal')}<span class="sp">${esc(p.city||city)} · ${p.nights} nights<br><small>Saved ${new Date(p.ts).toLocaleDateString()} · ${$$(p.total)}</small></span>${ic('cr')}</button>`).join('')||'<p class="g">Trips you save from the budget calculator will appear here.</p>'}
 <button class="planToggle" data-a="go|bud">Plan a budget →</button></section>
 ${S.trips.length?`<section class="planGroup"><h3>Unscheduled stops</h3>${S.trips.map(n=>`<button class="card row" data-a="go|trip">${ic('pin')}${esc(n)}</button>`).join('')}</section>`:''}
 <button class="card row" data-a="go|saved">${ic('bm')} Saved places and hotels ${ic('cr')}</button></div></div>`,'Trips')
}
setInterval(()=>{
 const schedule=document.getElementById('schedule')
 if(!schedule)return
 const {block,stamp}=plannerView('tick')
 const next=document.createElement('div')
 next.innerHTML=block
 const current=schedule.querySelectorAll('.activityClock')
 const updated=next.querySelectorAll('.activityClock')
 if(current.length!==updated.length||[...current].some((el,i)=>el.firstChild.data!==updated[i].firstChild.data)){
  schedule.innerHTML=block
 }else{
  current.forEach((el,i)=>{if(el.innerHTML!==updated[i].innerHTML)el.innerHTML=updated[i].innerHTML})
 }
 document.querySelector('.planBanner p').textContent='Sample day · '+stamp
},1000)
