const endpoint='https://renqxntktgiqdttjdscp.supabase.co/',key='sb_publishable_-H-4nNnih4MXPIUNmLcXNw_7WsMl5lN',owner='elevainteriors1@gmail.com'
const hash=new URLSearchParams(location.hash.slice(1)),el=id=>document.getElementById(id),view=el('screen'),note=s=>el('message').textContent=s
let token=hash.get('access_token')||sessionStorage.studioToken,rows=[]
history.replaceState(null,'',location.pathname)
async function call(path,data,method=data?'POST':'GET'){
 const headers={apikey:key,'Content-Type':'application/json'}
 if(token)headers.Authorization='Bearer '+token
 if(method==='PATCH')headers.Prefer='return=representation'
 const res=await fetch(endpoint+path,{method,headers,body:JSON.stringify(data)})
 const raw=await res.text(),result=raw?JSON.parse(raw):null
 if(!res.ok){if(res.status===401&&token){token=null;login()}throw Error(result?.msg||result?.message||'Please sign in again.')}
 return result
}
window.onunhandledrejection=e=>note(e.reason.message)
function login(){
 sessionStorage.removeItem("studioToken");view.classList.remove("open");dialog.close();
 token=null
 view.innerHTML='<form id=loginForm><label>Owner access</label><h2>Sign in</h2><input type=email required autocomplete=username placeholder="Admin email"><input type=password autocomplete=current-password placeholder="Password"><button class=solid>Sign in</button><button type=button id=link class=outline>Email a secure login link</button><small>First visit? Use the email link, then choose Set password in your dashboard.</small></form>'
 const form=el('loginForm')
 form.innerHTML=`<div><div class=shield><svg width=32 height=32 viewBox="0 0 24 24"><path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6Z"/><path d="m8 12 3 3 5-6"/></svg></div><h1>ELEVA <span>INTERIORS</span></h1><p>Secure catalogue management portal</p></div>
 <div><label for=email>Admin Email Address</label><div class=field><svg viewBox="0 0 24 24"><rect x=2 y=4 width=20 height=16 rx=3 /><path d="m3 6 9 7 9-7"/></svg><input id=email required type=email autocomplete=username placeholder="Enter your Eleva email"></div></div>
 <div><label for=password>Password</label><div class=field><svg viewBox="0 0 24 24"><rect x=4 y=10 width=16 height=12 rx=2 /><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg><input id=password type=password autocomplete=current-password placeholder="Enter your password"></div></div>
 <button class=solid>Sign In to Dashboard　→</button><button type=button id=link>Email a secure login link</button><small>Eleva owner access only · Use the email link to set a password.</small>`
 const [email,password]=view.querySelectorAll('input')
 const check=()=>{if(email.value.trim().toLowerCase()!==owner)throw Error('Use the registered owner address.')}
 el('link').onclick=async()=>{
 check();await call('auth/v1/otp',{email:owner,create_user:false});note('Check your inbox for the one-time login link.')
 }
 el('loginForm').onsubmit=async e=>{
 e.preventDefault();check()
 token=(await call('auth/v1/token?grant_type=password',{email:owner,password:password.value})).access_token;await dashboard()
 }
}
let state,version,stats,historyRows=[],page=0,tab=0,q='',filters={},saving=false
const labels=['Overview','Orders & Shipments','Products & Stock','Categories','Customers','Reviews & Subscribers','Discount Coupons','Storefront CMS','Staff Activity Log','Store Settings']
const headings=['Store Performance Overview','Order Management','Catalog & Product Management','Categories & Collections','Customer Directory','Reviews & Newsletter Subscribers','Discount Coupons','Storefront CMS & Publishing','Staff Activity History','Store Configuration']
const paths=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M2 5h13v12H2z M15 9h4l3 4v4h-7 M6 17a2 2 0 1 0 .1 0 M18 17a2 2 0 1 0 .1 0','M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 5l9 5','M3 5h8l2 3h8v12H3z','M3 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2 M9 3a4 4 0 1 1-.1 0 M17 4q5 4 0 7 M18 14q4 1 3 6','M3 4h18v13H9l-6 4z M7 9h10 M7 13h6','M3 3h10l9 9-10 10-9-9z M8 7a1 1 0 1 1-.1 0','M3 4h18v16H3z M3 9h18 M9 9v11','M3 12h4l3-9 4 18 3-9h4','M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2 M12 6a6 6 0 1 1-.1 0','M3 6h18 M3 12h18 M3 18h18','M4 12h16 M15 7l5 5-5 5','M12 3v18 M3 12h18']
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),money=v=>'₹'+Number(v||0).toLocaleString('en-IN',{maximumFractionDigits:2}),id=()=>crypto.randomUUID(),slug=s=>s.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),now=()=>new Date().toISOString()
const btn=(text,act,cls='')=>'<button type="button" class="'+cls+'" onclick="'+act+'">'+text+'</button>'
const table=(cols,body,empty='No records yet')=>'<table><thead><tr>'+cols.split('|').map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+(body.map(c=>'<tr>'+c.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')||'<tr><td class=empty colspan="12">'+empty+'</td></tr>')+'</tbody></table>'
const selected=(set,fn)=>set.filter(fn).length
const dialog=document.createElement('dialog');document.body.append(dialog)
function popup(title,body){dialog.innerHTML='<div class=between><h2>'+esc(title)+'</h2>'+btn('✕','dialog.close()')+'</div>'+body;dialog.showModal();dialog.scrollTop=0}
function flash(text){note(text);clearTimeout(flash.timer);flash.timer=setTimeout(()=>note(''),4200)}
function signout(){const p=call('auth/v1/logout',{});sessionStorage.removeItem('studioToken');dialog.close();login();return p}
function passwordForm(){popup('Set password','<form><div class=fields><label>New password<input type=password minlength=12 autocomplete=new-password required></label><label>Repeat password<input type=password required autocomplete=new-password></label></div><p role=status></p><div class=actions><button class=primary>Save password</button></div></form>');dialog.querySelector('form').onsubmit=async e=>{e.preventDefault();const [a,b]=dialog.querySelectorAll('input');try{if(a.value!==b.value)throw Error('Passwords must match');await call('auth/v1/user',{password:a.value},'PUT');dialog.close();flash('Password saved.')}catch(err){dialog.querySelector('p').textContent=err.message}}}
async function dashboard(){
 note('Loading workspace…')
 const user=await call('auth/v1/user')
 if(user.email!==owner||!user.email_confirmed_at){login();note('Verified owner access required.');return}
 sessionStorage.studioToken=token
 const [data,materials,counts,log]=await Promise.all([call('rest/v1/studio_state?select=*'),call('rest/v1/study_materials?select=*&order=i.asc'),call('rest/v1/rpc/study_stats',{}),call('rest/v1/studio_history?select=*&order=id.desc&limit=500')])
 if(!data.length)throw Error('Owner permissions unavailable')
 stats=counts;historyRows=log;version=data[0].version
 const cats=[...new Set(materials.map(r=>r.category))]
 state={categories:cats.map((name,i)=>({id:'c'+i,name,slug:slug(name),rank:i+1,active:true})),products:materials.map(r=>({id:'sample'+r.i,i:r.i,name:r.name,sku:'EL-'+String(r.i+1).padStart(3,'0'),slug:slug(r.name),category:'c'+cats.indexOf(r.category),desc:r.description,active:true,stock:0,price:0,mrp:0})),orders:[],customers:[],reviews:[],newsletter:[],coupons:[],settings:{brand:'Eleva Interiors',returns:7},live:{},draft:{},revisions:[],...data[0].body}
 note('')
 view.innerHTML='<div id=shade onclick="view.classList.remove(\'open\')"></div><aside><div class=brand><span class=mark>E</span><div>ELEVA <b>INTERIORS</b><small>ADMIN　 v1.1</small></div></div>'+labels.map((l,i)=>btn(icon(i)+l,'go('+i+')')).join('')+'<a href="https://www.elevainteriors.in" target="_blank">'+icon(11)+'Open Live Storefront</a>'+btn(icon(11)+'Sign Out','signout()')+'</aside><div class=top><button id=toggle onclick="view.classList.add(\'open\')">'+icon(10)+'</button><span class=dot>● Supabase connected · Demo</span><div class=user>'+btn('Set password','passwordForm()')+'<div><b>Eleva Interiors</b><small>SUPER ADMIN</small></div></div></div><div class=area id=area></div>'
 renderPage()
}
const category=(k,s=state)=>s.categories.find(c=>c.id===k)
function publicData(s){
 const visible=c=>c&&c.active&&(!c.parent||category(c.parent,s)?.active)
 const products=s.products.filter(p=>p.active&&visible(category(p.category,s))).map(p=>({id:p.id,i:p.i,name:p.name,category:category(p.category,s).name,desc:p.desc,slug:p.slug,url:p.url,alt:p.alt,images:p.images,featured:p.featured,best:p.best,trending:p.trending,rank:category(p.category,s).rank,categorySlug:category(p.category,s).slug,parent:category(category(p.category,s).parent,s)?.name,availability:s.settings.showStock?(p.stock>0?"In stock":"Out of stock"):""})).sort((a,b)=>a.rank-b.rank)
 const offer=s.coupons.find(x=>x.id===s.live.coupon&&x.active)
 return {products,cms:s.live,offer:offer?{code:offer.code,description:offer.description,start:offer.start,end:offer.end}:null,reviews:s.reviews.filter(r=>r.status==='Approved').map(r=>({product:r.product,rating:r.rating,body:r.body}))}
}
async function save(action,change){
 if(saving)return
 saving=true
 const next=structuredClone(state)
 try{
 change(next)
 if(next.products.length>500)throw Error('Maximum 500 demo materials.');if(!publicData(next).products.length)throw Error('Keep at least one visible material for the room visualizer.')
 const result=await call('rest/v1/rpc/studio_write',{expected:version,doc:next,visible:publicData(next),action:labels[page]+' · '+action})
 version=result;state=next;historyRows.unshift({actor:owner,created_at:now(),description:labels[page]+' · '+action});dialog.close();renderPage();flash(action==='Saved draft'?'Private draft saved':'Saved · storefront updates within 15 seconds')
 }catch(err){if(dialog.open){let msg=dialog.querySelector('[role=status]');if(msg)msg.textContent=err.message;else alert(err.message)}else flash(err.message)}
 finally{saving=false}
}
function go(i,n=0){page=i;tab=n;q='';filters={};view.classList.remove('open');renderPage();window.scrollTo(0,0)}
const tabs=names=>'<div class=tabs>'+names.map((l,i)=>btn(l,'go('+page+','+i+')',tab===i?'on':'')).join('')+'</div>'
const statuses=['Pending','Confirmed','Ready to Ship','Pending Pickup','In Transit','Delivered','RTO','Return requested','Refunded','Cancelled'],payments=['Pending','Paid','Failed','Refunded']
const catName=k=>category(k)?.name||'—',productName=k=>state.products.find(p=>p.id===k)?.name||'—'
function field(key,label,type='text',v='',req=false){
 const options=Array.isArray(type)
 return '<label class="'+(type==='textarea'?'full':'')+'">'+esc(label)+(req?' *':'')+(options?'<select name="'+key+'" '+(req?'required':'')+'>'+type.map(x=>{let [id,title]=Array.isArray(x)?x:[x,x];return '<option value="'+esc(id)+'" '+(v===id?'selected':'')+'>'+esc(title)+'</option>'}).join('')+'</select>':type==='textarea'?'<textarea maxlength=5000 name="'+key+'" '+(req?'required':'')+'>'+esc(v)+'</textarea>':'<input name="'+key+'" type="'+type+'" '+(req?'required ':'')+(type==='checkbox'?(v?'checked':''):'value="'+esc(v)+'"')+(type==='number'?' min=0 step=any':' maxlength=300')+'>')+'</label>'
}
function fields(schema,r){return '<div class=fields>'+schema.map(([k,l,t,req])=>field(k,l,t,r[k]??'',req)).join('')+'</div>'}
function values(form,schema){
 const data={}
 for(let [k,l,t,req] of schema){const e=form.elements.namedItem(k);data[k]=t==='checkbox'?e.checked:t==='number'?Number(e.value):e.value.trim();if(req&&data[k]==='')throw Error(l+' is required')}
 return data
}
function filter(key,name,options){return '<select aria-label="'+name+'" onchange="filters[\''+key+'\']=this.value;listRows()"><option value="">'+name+'</option>'+options.map(x=>'<option '+(filters[key]===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>'}
function orderRows(rows){return table('Order Number|Customer|Destination|Amount|Status|Payment|Actions',rows.map(r=>[esc(r.number),esc(r.customer),esc(r.city),money(r.total),esc(r.status),esc(r.payment)+'<small>'+esc(r.channel)+'</small>',btn('Manage','manageOrder('+state.orders.indexOf(r)+')')]),'No demo orders recorded yet.')}
function overview(){
 const orders=state.orders,paid=orders.filter(o=>o.payment==='Paid'&&!['Refunded','Cancelled'].includes(o.status)),week=orders.filter(o=>Date.now()-Date.parse(o.created)<604800000),online=selected(paid,o=>o.channel==='Online'),pct=paid.length?Math.round(100*online/paid.length):0
 const activity=[['Confirmed purchases',selected(week,o=>o.payment==='Paid'||(o.channel==='COD'&&o.status==='Confirmed'))],['Saved material sets',stats.sets],['Awaiting payment over 1h',selected(week,o=>o.payment==='Pending'&&Date.now()-Date.parse(o.created)>36e5)],['Failed payments',selected(week,o=>o.payment==='Failed')]]
 const cards=[['Total Revenue',money(paid.reduce((a,b)=>a+b.total,0)),'Simulated settlements',6],['Total Orders',orders.length,selected(orders,o=>['Confirmed','Ready to Ship'].includes(o.status))+' awaiting fulfillment',1],['Active Customers',selected(state.customers,c=>c.active),'Demo profiles',4],['Low Stock SKUs',selected(state.products,p=>p.active&&p.stock<=5),'5 units or fewer',2]]
 return '<section><h2>Checkout activity · Last 7 days</h2><div class=metrics>'+activity.map(([k,v])=>'<div class=activity><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div><p>Saved sets are counted across all dates. No customer browsing or abandoned carts are tracked.</p></section><div class=metrics>'+cards.map(([l,v,d,i])=>'<div class=metric>'+icon(i)+'<small>'+l+'</small><b>'+v+'</b><small>'+d+'</small></div>').join('')+'</div><div class=two><section><h2>Payment Channel Split</h2>Online · '+pct+'%<div class=bar><i style="width:'+pct+'%"></i></div>Cash on Delivery · '+(paid.length?100-pct:0)+'%</section><section><h2>Shipment Status</h2><div class=fields>'+['In Transit','Delivered','Pending Pickup','RTO'].map(s=>'<div>'+s+' <b>'+selected(orders,o=>o.status===s)+'</b></div>').join('')+'</div></section></div><section><div class=between><h2>Recent Orders</h2>'+btn('View All Orders →','go(1)')+'</div>'+orderRows(orders.slice(0,5))+'</section>'
}

const kind=()=>['','orders','products','categories','customers',tab?'newsletter':'reviews','coupons'][page]
const flag=(i,k,v,yes='ACTIVE',no='Hidden')=>btn(v?yes:no,"flip("+i+",'"+k+"')",v?'yes':'')
function flip(i,k){const a=kind(),r=state[a][i];save('Toggle '+k+' · '+(r.name||r.code||r.alias),s=>s[a][i][k]=!r[k])}
function removeRow(i){
 const a=kind(),r=state[a][i]
 if(a==='products'){
 if(!Number.isInteger(r.slot)||r.slot<11)return flash('Original samples can only be hidden.')
 if(state.orders.some(o=>o.product===r.id)||state.reviews.some(v=>v.product===r.id)||[state.live,state.draft,...state.revisions.map(v=>v.data)].some(c=>c?.feature===r.id))return flash('This product is referenced by an order, review or storefront. Hide it instead.')
 if(confirm('Permanently delete '+r.name+' ('+r.sku+') from the catalogue and storefront? This cannot be undone.'))return save('Deleted '+r.name+' · '+r.sku,s=>{
 s.lastSlot=Math.max(s.lastSlot||10,r.slot)
 s.products.splice(i,1)
 })
 return
 }
 if(a==='categories'&&(state.products.some(p=>p.category===r.id)||state.categories.some(c=>c.parent===r.id)))return flash('Move products and child categories before deleting.')
 if(confirm('Remove this demo record?'))save('Removed '+(r.name||r.code||r.alias||a),s=>s[a].splice(i,1))
}
function listRows(){
 const a=kind(),source=page===8?historyRows:state[a]
 let rows=source.filter(r=>JSON.stringify(r).toLowerCase().includes(q.toLowerCase())&&Object.entries(filters).every(([k,v])=>!v||(k==='active'?(r.active?'Active':'Hidden'):k==='category'?catName(r.category):k==='entity'?r.description.split(' · ')[0]:r[k])===v))
 if(page===1){rows=rows.filter(o=>[true,['Ready to Ship','Confirmed'].includes(o.status),o.payment==='Pending',/Return|Refund|RTO/.test(o.status),!!o.request,o.status==='Cancelled'||o.payment==='Failed'][tab]);el('listing').innerHTML=orderRows(rows);return}
 const cols={products:'Product Details|SKU / Slug|Category|Selling Price|MRP|Stock|Featured / Best Seller|Store Visibility|Actions',categories:'Order|Category|Slug|Parent|Products|Visibility|Actions',customers:'Demo alias|City|Orders|Total|Status|Actions',reviews:'Material|Alias|Rating|Review|Status|Actions',newsletter:'Demo alias|Subscription|Actions',coupons:'Code|Discount|Minimum|Valid until|Status|Actions',undefined:'Date & time|Account|Action'}
 if(page===3)rows.sort((a,b)=>a.rank-b.rank)
 el('listing').innerHTML=table(cols[a],rows.map(r=>{
 const i=source.indexOf(r),edit=btn('Edit','editor('+i+')')+(a!=='products'||r.slot>=11?btn('Delete','removeRow('+i+')','danger'):'')
 if(page===8)return [esc(new Date(r.created_at).toLocaleString()),esc(r.actor),esc(r.description)]
 if(a==='products')return ['<div class=product><div class=thumb style="'+(r.url?'background-image:url('+safeImage(r.url)+')':'background-image:url(/materials.png);background-size:400% 300%;background-position:'+(r.i%4)*100/3+'% '+Math.floor(r.i/4)*50+'%')+'"></div><b>'+esc(r.name)+'</b></div>',esc(r.sku)+'<small>'+esc(r.slug)+'</small>',esc(catName(r.category)),money(r.price),money(r.mrp),r.stock,flag(i,'featured',r.featured,'★ Pick','Pick')+flag(i,'best',r.best,'Best seller','☆'),flag(i,'active',r.active),edit]
 if(a==='categories')return [r.rank,esc(r.name),esc(r.slug),esc(catName(r.parent)),selected(state.products,p=>p.category===r.id),flag(i,'active',r.active),edit]
 if(a==='customers'){const os=state.orders.filter(o=>o.customer===r.alias);return [esc(r.alias),esc(r.city),os.length,money(os.reduce((v,o)=>v+o.total,0)),flag(i,'active',r.active),edit]}
 if(a==='reviews')return [esc(productName(r.product)),esc(r.alias),r.rating+' / 5',esc(r.body),esc(r.status),edit]
 if(a==='newsletter')return [esc(r.alias),flag(i,'active',r.active,'Subscribed','Unsubscribed'),edit]
 return [esc(r.code),r.discount==='Percent'?r.value+'%':money(r.value),money(r.minimum),esc(r.end||'—'),flag(i,'active',r.active),edit]
 }))
}
function renderPage(){
 const a=kind(),area=el('area')
 view.querySelectorAll('aside button').forEach((b,i)=>b.classList.toggle('on',i===page))
 let add=['','New demo order','Add New Product','New Category','New demo profile',tab?'New demo subscriber':'New demo review','Create New Coupon'][page]
 area.innerHTML='<div class=between><h1>'+headings[page]+'</h1><div class=actions>'+btn('↻ Refresh','dashboard()')+(add?btn(icon(12)+add,page===1?'manageOrder()':'editor()','primary'):'')+'</div></div><p>'+(['Simulated checkout and fulfillment · Live catalogue and saved selections','Test orders only. No payments or shipping labels are created.','Stock and pricing are private. Only visible materials appear in the demo.','Organize the material library and set display order.','Fictional aliases only. Do not enter customer contact details.','Simulated profiles only. No emails are sent.','Test codes on a demo order.','Only Publish Live updates the customer site. Display times use India Standard Time.','Latest 500 changes saved to Supabase.','Only the stock visibility switch affects the public site. Identity and checkout settings stay private.'][page])+'</p>'
 if(page===0){area.innerHTML+=overview();return}
 if(page===7||page===9){configPage();return}
 area.innerHTML+=(page===1?tabs(['All Orders','Ready to Ship','Unpaid / Pending','Returns & Refunds','Customer requests','Cancelled / Failed']):page===5?tabs(['Reviews ('+state.reviews.length+')','Newsletter ('+state.newsletter.length+')']):'')+'<section><div class=actions><input type=search aria-label="Search" placeholder="Search '+esc(a||'history')+'…" value="'+esc(q)+'" oninput="q=this.value;listRows()">'+(page===2?filter('category','All categories',state.categories.map(c=>c.name))+filter('active','All statuses',['Active','Hidden']):page===1?filter('status','Order status',statuses)+filter('payment','Payment status',payments):page===8?filter('entity','All modules',labels):'')+'</div><div id=listing></div></section>'
 listRows()
}
const safeImage=v=>{try{let u=new URL(v);return u.protocol==='https:'&&!/[\s"'()<>\\]/.test(u.href)&&!u.username&&!u.password?u.href:''}catch{return ''}}
async function uploadImages(files){
 let urls=[]
 for(let file of files){
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>25000000)throw Error('Use JPG, PNG or WebP below 25 MB.')
 const path='eleva/'+id()+'.'+file.type.split('/')[1]
 const r=await fetch(endpoint+'storage/v1/object/'+path,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+token,'Content-Type':file.type},body:file})
 if(!r.ok)throw Error('Upload failed. Check file and session.')
 urls.push(endpoint+'storage/v1/object/public/'+path)
 }
 return urls
}
const active=['active','Active & visible','checkbox'],alias=['alias','Fictional alias','text',true],nameField=['name','Name','text',true],slugField=['slug','URL slug (auto if empty)']
function editor(i=-1){
 const a=kind(),list=state[a],r=list[i]||{id:id(),active:true,rank:list.length+1,rating:'5',stock:0},cats=state.categories.map(c=>[c.id,c.name])
 const schemas={
 products:[['name','Product title','text',true],['sku','SKU code','text',true],['category','Category',cats,true],slugField,['price','Selling price (₹)','number'],['mrp','MRP (₹)','number'],['stock','Stock quantity','number',true],['hsn','HSN code'],['gst','GST rate (%)','number'],['alt','Image alt text'],['desc','Product description','textarea',true],['images','Image URLs · One HTTPS link per line','textarea'],active,['featured','Featured pick','checkbox'],['best','Best seller','checkbox'],['trending','Trending drop','checkbox']],
 categories:[nameField,slugField,['rank','Display order','number'],['parent','Parent category',[['','None'],...cats.filter(([k])=>k!==r.id&&!category(k).parent)]],active],
 customers:[alias,['city','Demo city'],active],
 newsletter:[alias,['active','Subscribed','checkbox']],
 reviews:[['product','Product',state.products.map(p=>[p.id,p.name]),true],alias,['rating','Stars',['5','4','3','2','1']],['body','Sample review','textarea',true],['status','Moderation',['Pending','Approved','Rejected']]],
 coupons:[['code','Coupon code','text',true],['discount','Discount type',['Percent','Fixed']],['value','Discount','number',true],['minimum','Minimum cart (₹)','number'],['cap','Maximum discount (₹)','number'],['start','Start date (IST)','date'],['end','End date (IST)','date'],['description','Description','textarea'],['prepaid','Prepaid only','checkbox'],active]}
 const schema=schemas[a]
 popup((i<0?'Create ':'Edit ')+a,'<form>'+fields(schema,r)+(a==='products'?'<p>Upload images · public media</p><input type=file multiple accept="image/jpeg,image/png,image/webp">':'')+'<p role=status></p><div class=actions><button class=primary>Save changes</button>'+btn('Cancel','dialog.close()')+'</div></form>')
 dialog.querySelector('form').onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,submit=f.querySelector('.primary')
 try{
 submit.disabled=true
 const x={...r,...values(f,schema)}
 if(x.name)x.slug=slug(x.slug||x.name)||x.id
 if(x.code)x.code=x.code.toUpperCase()
 for(const k of ['sku','slug','alias','code'])if(x[k]&&!(a==='reviews'&&k==='alias')&&list.some(z=>z.id!==r.id&&z[k]?.toLowerCase()===x[k].toLowerCase()))throw Error('Duplicate '+k)
 if(a==='products'){
 if(!Number.isInteger(x.stock)||x.gst>100||x.mrp&&x.mrp<x.price)throw Error('Check stock, GST and MRP.')
 if(i<0){x.slot=Math.max(state.lastSlot||10,...list.map(p=>p.slot??p.i))+1;if(x.slot>=500)throw Error('Saved selection capacity reached.');x.i=11;x.id='sample'+x.slot}
 const urls=x.images.split('\n').map(u=>u.trim()).filter(Boolean)
 if(urls.some(u=>!safeImage(u)))throw Error('Use valid HTTPS image URLs.')
 urls.push(...await uploadImages(f.querySelector('[type=file]').files));x.url=urls[0]||'';x.images=urls.join('\n')
 }
 if(a==='categories'&&x.parent&&list.some(z=>z.parent===x.id))throw Error('Move child categories before assigning a parent.')
 if(a==='coupons'&&(!x.value||x.discount==='Percent'&&x.value>100||x.end&&x.start>x.end))throw Error('Check discount and validity dates.')
 await save((i<0?'Created ':'Edited ')+(x.name||x.code||x.alias),s=>{if(i<0)s[a].push(x);else s[a][i]=x;if(a==='customers'&&i>=0)s.orders.forEach(o=>{if(o.customer===r.alias)o.customer=x.alias})})
 }catch(err){f.querySelector('[role=status]').textContent=err.message}finally{submit.disabled=false}
 }
}

function manageOrder(i=-1){
 const r=state.orders[i]||{qty:1,customer:'Guest',channel:'Online',payment:'Pending',status:'Pending'}
 const schema=i<0?[['product','Material',state.products.map(p=>[p.id,p.name]),true],['qty','Quantity','number',true],['customer','Demo profile',['Guest',...state.customers.filter(c=>c.active).map(c=>c.alias)]],['city','Demo destination'],['channel','Payment method',state.settings.cod?['Online','COD']:['Online']],['coupon','Coupon code']]:[]
 schema.push(['status','Order status',statuses],['payment','Payment status',payments],['carrier','Simulated carrier',['Unassigned','ShipKia','Delhivery']],['tracking','Demo tracking reference'],['request','Demo request / return reason','textarea'])
 popup(r.number||'Simulate order','<form>'+(i>=0?'<p>'+esc(productName(r.product))+' × '+r.qty+' · '+money(r.total)+' · '+esc(r.channel)+'</p>':'')+fields(schema,r)+'<p id=summary></p><p role=status></p><div class=actions><button class=primary>Save demo order</button>'+btn('Cancel','dialog.close()')+'</div></form>')
 const f=dialog.querySelector('form')
 function calculate(){
 const x={...r,...values(f,schema)}
 if(i<0){
 const p=state.products.find(p=>p.id===x.product),settings=state.settings
 if(!Number.isInteger(x.qty)||x.qty<1||x.qty>p.stock)throw Error('Enter a whole quantity within available stock ('+p.stock+').')
 let subtotal=p.price*x.qty,discount=0
 if(x.coupon){
 const c=state.coupons.find(c=>c.code===x.coupon.toUpperCase()),day=new Date(Date.now()+19800000).toISOString().slice(0,10)
 if(!c?.active||c.start>day||c.end&&c.end<day||c.minimum>subtotal||c.prepaid&&x.channel==='COD')throw Error('Coupon inactive or ineligible.')
 discount=Math.min(subtotal,c.cap||Infinity,c.discount==='Percent'?subtotal*c.value/100:c.value)
 }
 const shipping=settings.threshold&&subtotal-discount>=settings.threshold?0:settings.fee||0
 x.total=Math.round((subtotal-discount+shipping)*100)/100
 if(x.channel==='COD'&&settings.maxCOD&&x.total>settings.maxCOD)throw Error('Above the COD limit.')
 x.advance=x.channel==='COD'?Math.min(x.total,settings.deposit||0):0
 x.created=now();x.number='DEMO-'+String(state.orders.length+1).padStart(4,'0')
 el('summary').textContent='Items '+money(subtotal)+' · Discount '+money(discount)+' · Delivery '+money(shipping)+' · Total '+money(x.total)+' · Advance '+money(x.advance)
 }
 return x
 }
 f.oninput=()=>{try{calculate()}catch(e){el('summary').textContent=e.message}}
 f.oninput()
 f.onsubmit=e=>{e.preventDefault();try{
 const x=calculate()
 const reserves=o=>!['Cancelled','Refunded','RTO'].includes(o.status)&&o.payment!=='Failed'&&o.payment!=='Refunded'
 save(x.number+' · '+x.status,s=>{
 const p=s.products.find(p=>p.id===x.product)
 const stock=p.stock+(i>=0&&reserves(r)?r.qty:0)-(reserves(x)?x.qty:0)
 if(stock<0)throw Error('Insufficient stock')
 p.stock=stock
 if(i<0)s.orders.unshift(x);else s.orders[i]=x
 })
 }catch(err){f.querySelector('[role=status]').textContent=err.message}}
}
const cmsTitles=['Hero & Promos','Business & SLAs','About, Contact & FAQs','Policies & Trust','Menus & Copy','Media & Schedule','SEO & Revisions']
const cmsSchemas=()=>[
 [['promo','Show announcement','checkbox'],['coupon','Linked demo coupon',[['','No coupon'],...state.coupons.map(c=>[c.id,c.code])]],['announcement','Banner copy'],['hero','Hero headline'],['eyebrow','Eyebrow badge'],['cta','Primary button'],['feature','Featured material',[['','None'],...state.products.map(p=>[p.id,p.name])]],['subtitle','Hero subheadline'],['deals','Editorial highlights · One per line','textarea']],
 [['business','Studio introduction','textarea'],['delivery','Delivery information','textarea'],['support','Support hours']],
 [['about','About','textarea'],['contact','Contact information','textarea'],['faq','FAQs','textarea']],
 [['privacy','Privacy','textarea'],['returns','Return policy','textarea'],['terms','Terms','textarea'],['trust','Trust statement']],
 [['collection','Collections label'],['visual','Visualizer label'],['footer','Footer copy'],['categoryTitle','Category heading'],['featuredTitle','Featured heading'],['bestTitle','Best seller heading'],['trendingTitle','Trending heading']],
 [['cover','Hero image (HTTPS)'],['start','Display from (local)','datetime-local'],['end','Display until (local)','datetime-local']],
 [['title','Page title'],['meta','Meta description','textarea']]
]
const settingsGroups=[['Store Identity & Contact',[['brand','Store brand name','text',true],['gstin','GSTIN'],['email','Support email','email'],['phone','Support phone'],['address','Warehouse address'],['city','City'],['region','State'],['pin','Dispatch PIN'],['showStock','Show stock status on storefront','checkbox']]],['Shipping & Delivery Rules',[['threshold','Free delivery threshold (₹)','number'],['fee','Standard shipping fee (₹)','number'],['returns','Return window (days)','number']]],['Cash on Delivery (COD) Settings',[['cod','Enable demo COD','checkbox'],['deposit','Advance deposit (₹)','number'],['maxCOD','Maximum COD order (₹)','number']]]]
function configPage(){
 const cms=page===7,groups=cms?cmsSchemas():settingsGroups.map(x=>x[1]),data=cms?state.draft:state.settings
 el('area').insertAdjacentHTML('beforeend','<form id=config>'+(cms?'<div class=tabs>'+cmsTitles.map((n,i)=>btn(n,'configTab('+i+')')).join('')+'</div>':'')+groups.map((g,i)=>'<section><h2>'+esc(cms?cmsTitles[i]:settingsGroups[i][0])+'</h2>'+fields(g,data)+(cms&&i===5?'<p>Upload cover</p><input type=file accept="image/png,image/jpeg,image/webp">':'')+(cms&&i===6?state.revisions.map((x,j)=>'<p>'+esc(new Date(x.date).toLocaleString())+' '+btn('Restore to draft','restoreRevision('+j+')')+'</p>').join(''):'')+'</section>').join('')+'<div class=actions>'+(cms?'<button value=draft>Save Draft</button><button class=primary value=publish>Publish Live</button>':'<button class=primary>Save Store Configuration</button>')+'</div></form>')
 if(cms)configTab(tab)
 el('config').onsubmit=async e=>{
 e.preventDefault()
 const publish=e.submitter.value==='publish',x=values(e.target,groups.flat())
 if(cms){
 const files=e.target.querySelector('[type=file]').files
 if(files.length)x.cover=(await uploadImages(files))[0]
 if(x.cover&&!safeImage(x.cover))return flash('Use a valid HTTPS cover URL')
 if(x.end&&x.start>=x.end)return flash('Check display dates')
 }else if(x.pin&&!/^\d{6}$/.test(x.pin))return flash('Enter a six-digit PIN')
 await save(cms?publish?'Published storefront':'Saved draft':'Updated configuration',s=>{
 if(!cms)s.settings=x
 else{s.draft=x;if(publish){s.revisions.unshift({date:now(),data:s.live});s.revisions=s.revisions.slice(0,20);s.live=x}}
 })
 }
}
function configTab(i){tab=i;el('config').querySelectorAll('section').forEach((n,j)=>n.hidden=j!==i);el('config').querySelectorAll('.tabs button').forEach((b,j)=>b.classList.toggle('on',j===i))}
function restoreRevision(i){if(confirm('Replace the draft with this revision?'))save('Restored revision',s=>s.draft=s.revisions[i].data)}
if(token)dashboard();else{login();note(hash.get('error_description')||'')}

