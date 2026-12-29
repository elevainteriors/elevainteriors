(()=>{
 const endpoint='https://renqxntktgiqdttjdscp.supabase.co/rest/v1/'
 async function request(path,body){
 const response=await fetch(endpoint+path,{method:body?'POST':'GET',headers:{apikey:'sb_publishable_-H-4nNnih4MXPIUNmLcXNw_7WsMl5lN', 'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})
 if(!response.ok)throw Error('Could not connect. Please retry.')
 return response.json()
 }
 const open=document.createElement('button')
 open.textContent='Saved sets'
 open.style.cssText='font-weight:bold;color:var(--wine);white-space:nowrap'
 function place(){document.querySelector('#departments').prepend(open)}
 const refresh=draw
 draw=()=>{refresh();place()}
 lang.onchange=draw
 place()
 const status=document.createElement('small')
 document.querySelector('footer').append(status)
 request('study_materials?select=i,name,category,description&order=i.asc').then(rows=>{
 if(rows.length!==11||!rows.every((p,i)=>p.i===i))throw Error()
 rows.forEach((p,i)=>Object.assign(defaults[i],{name:p.name,category:p.category,desc:p.description}))
 draw();status.textContent='11 materials · Supabase connected'
 }).catch(()=>status.textContent='Offline catalogue · Local samples')
 const local=()=>JSON.parse(localStorage.studyBasket||'{}')
 open.onclick=()=>{
 show('Saved sets',`<p>Save a snapshot of your bag and wishlist. Anyone with the code can open this selection. Room photos stay on your device.</p><button class=solid id=saveSet>Save current selection</button><div id=receipt role=status></div><hr><form id=restoreSet><label for=code>Selection code</label><input id=code required maxlength=36 placeholder="Paste your code"><small>Restoring replaces this browser’s bag and wishlist.</small><button class=outline>Restore selection</button></form><div id=restoreStatus role=status></div>`)
 const code=$('code'),save=$('saveSet'),result=$('receipt'),notice=$('restoreStatus')
 code.value=localStorage.lastSet||''
 save.onclick=async()=>{
 const values=defaults.map(p=>Number(local()[p.id]||0)).concat(defaults.map(p=>Number(likes.includes(p.id))))
 if(!values.some(Boolean)){result.textContent='Add a material to your bag or wishlist first.';return}
 save.disabled=true
 try{
 const id=await request('rpc/study_save',{p:values})
 code.value=localStorage.lastSet=id
 result.textContent='Saved. Keep this code to open your set on another device.'
 code.select()
 }catch(e){result.textContent=e.message}
 finally{save.disabled=false}
 }
 $('restoreSet').onsubmit=async e=>{
 e.preventDefault()
 const id=code.value.trim()
 if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)){notice.textContent='Enter a valid selection code.';return}
 try{
 const values=await request('rpc/study_load',{k:id})
 if(!values||values.length!==22){notice.textContent='Selection not found.';return}
 localStorage.lastSet=id
 likes=defaults.filter((p,i)=>values[i+11]).map(p=>p.id)
 localStorage.study=JSON.stringify(likes)
 window.restoreBasket(Object.fromEntries(defaults.map((p,i)=>[p.id,values[i]])))
 render()
 show('Selection restored','Your bag and wishlist are ready.<button class=solid onclick="bag.click()">View bag</button><button onclick="saved()">Wishlist</button>')
 }catch(err){notice.textContent=err.message}
 }
 }
})()
