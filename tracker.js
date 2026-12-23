const featureRows = [
['Globe & country selection','Explore','search','Add a globe and country picker alongside city search.'],
['Destination discovery','Explore','search'],
['AI itinerary generation','Trips','trip','Design the preference form and generated itinerary preview.'],
['Conversational planning','Trips','chat','Show proposed edits and let travelers accept or undo them.'],
['Itinerary map & navigation','Trips','','Plot numbered stops with directions between visits.'],
['Save & edit itineraries','Trips','trip','Add reordering, replacement and version history.'],
['Budget calculator','Trips','bud'],
['Local transport','Trips','trn','Show transport between itinerary stops.'],
['Camera-to-Story','Explore','scan','Design uncertain matches and audio playback.'],
['Safety & emergency contacts','Care','care','Add local guidance and reviewed emergency numbers.'],
['Traveler stories & ratings','Explore','','Design reviews, posts and reporting.'],
['Visa & entry documents','Trips','req','Add nationality, travel dates and source review dates.'],
['Service links','Trips','','Show provider links on each relevant stop.'],
['Flight comparison','Trips','trn'],
['Hotel search','Trips','hot'],
['Expense tracking','Trips','bud','Compare recorded purchases with estimates.'],
['Offline maps & trips','Trips','','Show download size, progress and offline availability.'],
['Import existing bookings','Trips','trip','Add confirmation import and review.'],
['Collaborative editing','Trips','','Design invitations and change history.'],
['Accessible routes','Trips','','Add walking limits and step-free route preferences.'],
['Fair prices & scam guidance','Explore','','Show local price ranges and warning signs.'],
['Lost document recovery','Care','','Guide travelers through recovery steps.'],
['Document wallet','Trips','','Group tickets and documents by date.'],
['Disruption assistance','Trips','','Preview the impact of a cancellation.'],
['Live safety alerts','Care','','Show nearby incidents and affected stops.'],
['Offline translation','Explore','','Design language downloads and phrase translation.'],
['Medication rules','Care'],
['Healthcare assistance','Care','care'],
['Medical records wallet','Care'],
['Emergency dispatch','Care','sos'],
['Reservations & payment','Trips'],
['Travel insurance','Care'],
['Smart Tour Mode','Trips','','Preview a shorter route that preserves completed stops.'],
['Medical tourism planner','Care','med','Plan transfers and stays around confirmed appointments.']
].map(([name,area,route,note],i)=>{
 const id=i+1,scope=id<=10||id===33?'MVP':id>=27&&id<=32?'Out of scope':id>=12&&id<=15||id===34?'Conditional':'Phase 2'
 return {id,name,area,route,note,scope,status:scope==='Out of scope'?'Excluded':!route?'Planned':note?'Partial':'Designed'}
})
const tracker=document.createElement('dialog')
tracker.className='tracker'
tracker.setAttribute('aria-label','Feature map')
document.body.append(tracker)
const filters=['All stages','Designed','Partial','Planned','Excluded']
const optionsFor=items=>items.map(x=>`<option>${x}</option>`).join('')
tracker.innerHTML=`<div class="trackTop"><button onclick="tracker.close()" aria-label="Close feature map">×</button><small>R7AL / DESIGN REVIEW</small><h2>Feature map</h2><p>Screen coverage only. Partial means the linked screen still needs design work.</p><div class="counts">${filters.slice(1).map(k=>`<span><b>${featureRows.filter(f=>f.status===k).length}</b>${k}</span>`).join('')}</div></div>
<div class="trackFilters"><input type="search" aria-label="Search features" placeholder="Search by name, number or area"><select aria-label="Design stage">${optionsFor(filters)}</select><select aria-label="Project scope">${optionsFor(['All scopes','MVP','Phase 2','Conditional','Out of scope'])}</select></div><div class="trackList"></div>`
const [query,stage,scopeFilter]=tracker.querySelectorAll('input,select')
const trackList=tracker.querySelector('.trackList')
function refreshTracker(){
 const rows=featureRows.filter(f=>(!stage.selectedIndex||stage.value===f.status)&&(!scopeFilter.selectedIndex||scopeFilter.value===f.scope)&&('0'+f.id+' '+f.name+' '+f.area).toLowerCase().includes(query.value.trim().toLowerCase()))
 trackList.innerHTML=`<small aria-live="polite">${rows.length} of 34 features</small>`+rows.map(f=>`<details><summary><small>${String(f.id).padStart(2,'0')}</small><div>${f.name}<small>${f.area} · ${f.scope}</small></div><span class="${f.status}">${f.status}</span></summary><p>${f.note||(f.status==='Excluded'?'Outside the proposed scope. Any linked screen is a related concept only.':'Screen available for visual review.')}</p>${f.route?`<button onclick="inspectFeature(${f.id})">View ${f.status==='Designed'?'screen':'related screen'} →</button>`:''}</details>`).join('')+(rows.length?'':'<p>No matches. Try another name or filter.</p>')
}
tracker.oninput=refreshTracker
function openTracker(){if(!trackList.innerHTML)refreshTracker();tracker.showModal()}
function inspectFeature(id){
 tracker.close()
 A.go(featureRows[id-1].route)
 render()
 const back=document.createElement('button')
 back.className='reviewBack'
 back.textContent='← Feature map'
 back.onclick=()=>{back.remove();A.back();render();openTracker()}
 document.body.append(back)
 const watcher=new MutationObserver(()=>{back.remove();watcher.disconnect()})
 watcher.observe(document.getElementById('app'),{childList:true})
}
