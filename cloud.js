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
 const valid=u=>typeof u==='string'&&/^https:\/\/[^\s"'()<>\\]+$/.test(u)?u:''
 let published={},reviews=[]
 const oldSlide=slide
 slide=n=>{
 oldSlide(n)
 if(idx===0){
 if(published.hero)headline.textContent=published.hero
 if(valid(published.cover))hero.style.backgroundImage='url('+published.cover+')'
 }
 }
 const oldDetail=detail
 detail=i=>{
 oldDetail(i)
 const p=items[i],imgs=(p.images||'').split('\n').filter(valid)
 if(imgs.length)panel.insertAdjacentHTML('beforeend',imgs.map(u=>'<img loading=lazy alt="'+esc(p.alt||p.name)+'" src="'+esc(u)+'">').join(''))
 reviews.filter(r=>r.product===p.id).forEach(r=>panel.insertAdjacentHTML('beforeend','<p>Sample review · '+esc(r.rating)+'/5<br>'+esc(r.body)+'</p>'))
 }
 function publish(doc){
 reviews=doc.reviews||[]
 const c=doc.cms||{},time=Date.now()
 published=(!c.start||time>=Date.parse(c.start))&&(!c.end||time<Date.parse(c.end))?c:{}
 if(doc.products?.length){
 defaults.splice(0,defaults.length,...doc.products.map(p=>({...p,url:valid(p.url),type:'Product'})))
 defaults.sort((a,b)=>Number(b.id===published.feature)-Number(a.id===published.feature)||Number(!!b.featured)-Number(!!a.featured))
 }
 checks=[];draw()
 if(published.title)document.title=published.title
 if(published.meta){const m=document.createElement('meta');m.name='description';m.content=published.meta;document.head.append(m)}
 if(published.eyebrow)eyebrow.textContent=published.eyebrow
 if(published.subtitle)headline.insertAdjacentHTML('afterend','<p>'+esc(published.subtitle)+'</p>')
 if(published.cta)document.querySelector('.copy .light span').textContent=published.cta
 if(published.promo&&published.announcement)$('storebar').append(' · '+published.announcement)
 if(published.collection)document.querySelector('nav a').textContent=published.collection
 if(published.visual)document.querySelector('nav button').textContent=published.visual
 const footer=document.querySelector('footer')
 if(published.footer)footer.append(published.footer)
 const info={deals:'Highlights',business:'Studio',delivery:'Delivery',support:'Support hours',about:'About',contact:'Contact',faq:'FAQs',privacy:'Privacy',returns:'Returns',terms:'Terms',trust:'Trust'}
 for(let [k,l] of Object.entries(info))if(published[k])footer.insertAdjacentHTML('beforeend','<details><summary>'+l+'</summary><p style="white-space:pre-line">'+esc(published[k])+'</p></details>')
 }
 request('eleva_content?id=eq.demo-public&select=data').then(async results=>{
 if(results.length)publish(results[0].data)
 else{
 const rows=await request('study_materials?select=i,name,category,description&order=i.asc')
 rows.forEach(p=>Object.assign(defaults[p.i],{name:p.name,category:p.category,desc:p.description}));draw()
 }
 status.textContent=items.length+' materials · Supabase connected'
 }).catch(()=>status.textContent='Offline catalogue · Local samples')
 const slot=p=>Number(p.id.slice(6))
 const local=()=>JSON.parse(localStorage.studyBasket||'{}')
 open.onclick=()=>{
 show('Saved sets',`<p>Save a snapshot of your bag and wishlist. Anyone with the code can open this selection. Room photos stay on your device.</p><button class=solid id=saveSet>Save current selection</button><div id=receipt role=status></div><hr><form id=restoreSet><label for=code>Selection code</label><input id=code required maxlength=36 placeholder="Paste your code"><small>Restoring replaces this browser’s bag and wishlist.</small><button class=outline>Restore selection</button></form><div id=restoreStatus role=status></div>`)
 const code=$('code'),save=$('saveSet'),result=$('receipt'),notice=$('restoreStatus')
 code.value=localStorage.lastSet||''
 save.onclick=async()=>{
 const size=Math.max(11,...defaults.map(p=>slot(p)+1)),values=Array(2*size).fill(0)
 for(const p of defaults){values[slot(p)]=Number(local()[p.id]||0);values[size+slot(p)]=Number(likes.includes(p.id))}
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
 if(!values||values.length%2!==0){notice.textContent='Selection not found.';return}
 localStorage.lastSet=id
 likes=defaults.filter((p,i)=>slot(p)<values.length/2&&values[slot(p)+values.length/2]).map(p=>p.id)
 localStorage.study=JSON.stringify(likes)
 window.restoreBasket(Object.fromEntries(defaults.map((p,i)=>[p.id,slot(p)<values.length/2?values[slot(p)]:0])))
 render()
 show('Selection restored','Your bag and wishlist are ready.<button class=solid onclick="bag.click()">View bag</button><button onclick="saved()">Wishlist</button>')
 }catch(err){notice.textContent=err.message}
 }
 }
})()
