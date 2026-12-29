(()=>{
 const endpoint='https://renqxntktgiqdttjdscp.supabase.co/rest/v1/'
 async function request(path,body){
 const response=await fetch(endpoint+path,{cache:'no-store',method:body?'POST':'GET',headers:{apikey:'sb_publishable_-H-4nNnih4MXPIUNmLcXNw_7WsMl5lN', 'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})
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
 const status=document.createElement('small'),footer=document.querySelector('footer')
 const title=document.title,bar=$('storebar'),notice=bar.textContent,eyebrowDefault=eyebrow.textContent
 const valid=u=>typeof u==='string'&&/^https:\/\/[^\s"'()<>\\]+$/.test(u)?u:''
 const meta=document.createElement('meta');meta.name='description';document.head.append(meta)
 let published={},reviews=[],last='',busy=false,current=null
 const css=document.createElement('style')
 css.textContent=`
 #browse{padding:40px 7% 8px;background:var(--paper)}#browse h2{font-size:clamp(32px,3vw,48px);margin:8px 0 24px}.rail{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}.rail article .row{flex-wrap:wrap}.rail article h3{font-size:23px}
 .depart{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:18px}
 .depart button{position:relative;min-height:168px;display:flex;flex-direction:column;align-items:start;justify-content:end;padding:22px;color:white;overflow:hidden;background:#51352c;border-radius:5px;text-align:left}
 .depart button b{font:normal 31px Georgia;position:relative;z-index:1}.depart button small{z-index:1;margin-top:4px}.depart button:after{content:'↗';position:absolute;right:20px;bottom:20px;font-size:24px}
 .depart button i{position:absolute;inset:0;transition:transform .35s;background-position:center;background-size:cover}
 .depart button i:after{content:'';position:absolute;inset:0;background:linear-gradient(10deg,#180502d9,transparent 94%)}.depart button:hover i{transform:scale(1.06)}
 .shelf{margin-top:40px;border-top:1px solid var(--line);padding-top:30px}#shopMenu{position:relative}#shopMenu summary{cursor:pointer;list-style:none}
 #shopMenu div{position:absolute;top:150%;left:-10px;width:235px;padding:14px;z-index:8;background:var(--paper);color:var(--ink);box-shadow:0 12px 35px #14060424;border-radius:8px}#shopMenu button{display:block;padding:8px 10px;width:100%;text-align:left}
 #storebar button{margin-left:12px;border-bottom:1px dashed currentColor;font-weight:700}#browse+.area{padding-top:0}
 .addbasket:disabled{opacity:.5;cursor:default}#heroCopy{max-width:34em;margin-top:-18px}#siteInfo{display:flex;gap:16px;flex-wrap:wrap;max-width:100%}#siteInfo p{max-width:55ch;white-space:pre-line}
 .rating{color:var(--wine);font-size:13px;margin-bottom:10px}.panelPhoto{width:100%;max-height:380px;object-fit:contain}#departments{justify-content:safe center}
 @media(max-width:930px){.rail{grid-template-columns:1fr 1fr}.depart{grid-template-columns:repeat(3,minmax(0,1fr))}.depart button{padding:14px;min-height:136px}.depart button b{font-size:24px}}
 @media(max-width:620px){#browse{padding:28px 5% 0}.depart{gap:10px;display:flex;overflow:auto;scroll-snap-type:x mandatory}.depart button{min-width:45%;scroll-snap-align:start;min-height:130px}.depart button:after{right:10px;bottom:10px;font-size:15px}.depart button b{font-size:22px}.rail{gap:14px}.rail article h3{font-size:19px}}
 `
 document.head.append(css)
 const nav=document.querySelector('nav')
 nav.insertAdjacentHTML('afterbegin','<a href="#">Home</a><details id=shopMenu><summary>Shop ⌄</summary><div></div></details>')
 const browse=document.createElement('section');browse.id='browse';hero.after(browse)
 const links=document.createElement('div');links.id='siteInfo';footer.append(links,status)
 const promo=document.createElement('p');promo.id='heroCopy';headline.after(promo)
 const resetBar=()=>{bar.textContent=notice;eyebrow.textContent=eyebrowDefault;promo.textContent='';links.replaceChildren();meta.content='';document.title=title}
 function choose(name=''){
 $('shopMenu').open=false;if(modal.open)modal.close()
 filter.value=name;lookup.value=search.value='';render()
 $('collections').scrollIntoView()
 }
 const oldSlide=slide
 slide=n=>{
 oldSlide(n)
 promo.textContent=''
 if(idx===0){
 if(published.hero)headline.textContent=published.hero
 if(valid(published.cover))hero.style.backgroundImage='url('+published.cover+')'
 promo.textContent=published.subtitle||''
 }
 }
 const oldDetail=detail
 detail=i=>{
 oldDetail(i)
 const p=items[i],imgs=(p.images||'').split('\n').filter(valid)
 if(p.availability)panel.insertAdjacentHTML('beforeend','<small>'+esc(p.availability)+'</small>')
 if(imgs.length)panel.insertAdjacentHTML('beforeend',imgs.slice(1).map(u=>'<img class=panelPhoto loading=lazy alt="'+esc(p.alt||p.name)+'" src="'+esc(u)+'">').join(''))
 reviews.filter(r=>r.product===p.id).forEach(r=>panel.insertAdjacentHTML('beforeend','<p>Sample review · '+esc(r.rating)+'/5<br>'+esc(r.body)+'</p>'))
 }
 const oldCards=cards
 cards=list=>{let n=0;return oldCards(list).replace(/<div class=row>/g,()=>{
 const p=list[n++],rs=reviews.filter(r=>r.product===p.id),notes=[]
 if(rs.length)notes.push('★ '+(rs.reduce((v,r)=>v+Number(r.rating),0)/rs.length).toFixed(1)+' ('+rs.length+')')
 if(p.availability)notes.push(esc(p.availability))
 return (notes.length?'<div class=rating>'+notes.join(' · ')+'</div>':'')+'<div class=row>'
 })}
 function regions(){
 const names=[...new Set(items.map(p=>p.category))]
 const menu=$('shopMenu').querySelector('div')
 menu.replaceChildren()
 for(const n of ['',...names]){
 const b=document.createElement('button');b.textContent=n||t('All materials');b.onclick=()=>choose(n);menu.append(b)
 }
 browse.innerHTML='<label>Material library</label><h2>'+esc(published.categoryTitle||['Shop by category','श्रेणी के अनुसार देखें','શ્રેણી પ્રમાણે જુઓ'][lang.selectedIndex])+'</h2><div class=depart></div>'
 for(const n of names){
 const group=items.filter(p=>p.category===n),b=document.createElement('button')
 b.innerHTML='<i></i><b>'+esc(t(n))+'</b><small>'+group.length+' '+(group.length===1?'material':'materials')+'</small>'
 b.firstChild.style.cssText=sample(group[0]);b.onclick=()=>choose(n)
 browse.querySelector('.depart').append(b)
 }
 for(const [k,h] of [['featured','Featured collection'],['best','Best sellers'],['trending','Trending now']]){
 const group=items.filter(p=>p[k]||(k==='featured'&&published.feature===p.id))
 if(group.length)browse.insertAdjacentHTML('beforeend','<div class=shelf><h2>'+esc(published[k+'Title']||h)+'</h2><div class=rail>'+cards(group)+'</div></div>')
 }
 if(published.collection)nav.querySelector('[data-t=Collections]').textContent=published.collection
 if(published.visual)nav.querySelector('[data-t=Visualizer]').textContent=published.visual
 if(published.cta)document.querySelector('.copy .light span').textContent=published.cta
 }
 const renderOld=render
 render=()=>{renderOld();browse.querySelectorAll('article').forEach(a=>{
 const button=a.querySelector('.addbasket')
 if(!button)return
 const p=items[Number(button.getAttribute('onclick').match(/\d+/)[0])]
 a.querySelector('.heart').textContent=likes.includes(p.id)?'♥':'♡'
 a.querySelector('.row button:last-child').textContent=(checks.includes(items.indexOf(p))?'✓ ':'+ ')+t('Compare')
 })}
 search.oninput=filter.onchange=render
 const previousDraw=draw
 draw=()=>{previousDraw();regions()}
 lang.onchange=draw
 const instant=x=>Date.parse(x+':00+05:30')
 function display(doc){
 const c=doc.cms||{},time=Date.now()
 const active=(!c.start||time>=instant(c.start))&&(!c.end||time<instant(c.end))
 const today=new Date(time+19800000).toISOString().slice(0,10),offer=doc.offer
 const showOffer=active&&c.promo&&offer&&(!offer.start||offer.start<=today)&&(!offer.end||offer.end>=today)
 const stamp=JSON.stringify([doc,active,!!showOffer])
 if(last===stamp||modal.open)return
 const prev=filter.value,compared=checks.map(i=>items[i]?.id)
 resetBar();published=active?c:{};reviews=doc.reviews||[]
 if(doc.products?.length){
 defaults.splice(0,defaults.length,...doc.products.map(p=>({...p,url:valid(p.url),type:'Product'})))
 defaults.sort((a,b)=>Number(b.id===published.feature)-Number(a.id===published.feature)||Number(!!b.featured)-Number(!!a.featured))
 }
 browse.replaceChildren();checks=[];idx=0;draw()
 checks=compared.map(id=>items.findIndex(p=>p.id===id)).filter(i=>i>=0)
 if(items.some(p=>p.category===prev))filter.value=prev
 render()
 if(published.title)document.title=published.title
 meta.content=published.meta||''
 if(published.eyebrow)eyebrow.textContent=published.eyebrow
 if(published.promo&&published.announcement&&(!published.coupon||showOffer))bar.append(' · '+published.announcement)
 if(showOffer){
 const b=document.createElement('button');b.textContent=offer.code
 b.onclick=()=>show('Demo coupon','<strong>'+esc(offer.code)+'</strong>'+esc(offer.description||'For simulated admin orders only.'))
 bar.append(b)
 }
 if(published.footer)links.append(published.footer)
 nav.querySelectorAll('.infoLink').forEach(n=>n.remove())
 const info={deals:'Highlights',business:'Studio',delivery:'Delivery',support:'Support hours',about:'About',contact:'Contact',faq:'FAQs',privacy:'Privacy',returns:'Returns',terms:'Terms',trust:'Trust'}
 for(let [k,l] of Object.entries(info))if(published[k]){
 const b=document.createElement('button');b.textContent=l;b.onclick=()=>show(l,'<p style="white-space:pre-line">'+esc(published[k])+'</p>');links.append(b)
 if(['about','contact'].includes(k)){let m=b.cloneNode(true);m.className='infoLink';m.onclick=b.onclick;nav.append(m)}
 }
 last=stamp
 }
 async function sync(){
 if(busy||document.hidden)return
 busy=true
 try{
 const results=await request('eleva_content?id=eq.demo-public&select=data')
 if(!results[0]?.data?.products?.length)throw Error('No published catalogue')
 current=results[0].data;display(current)
 status.textContent=current.products.length+' materials · Supabase connected'
 }catch(e){status.textContent=last?'Showing last synced catalogue':'Offline catalogue · Local samples'}
 finally{busy=false}
 }
 regions();sync()
 new MutationObserver(()=>{if(!modal.open&&current)display(current)}).observe(modal,{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('focus',sync)
 setInterval(sync,15000)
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
