const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const base='https://renqxntktgiqdttjdscp.supabase.co',key='sb_publishable_-H-4nNnih4MXPIUNmLcXNw_7WsMl5lN',owner='elevainteriors1@gmail.com'
let session,content=[],items=[],idx=0,likes=JSON.parse(localStorage.eleva||'[]'),checks=[]
async function api(path,body,method=body?'POST':'GET'){
 const headers={apikey:key}
 if(session)headers.Authorization='Bearer '+session.access_token
 if(body instanceof File)headers['Content-Type']=body.type
 else if(body){headers['Content-Type']='application/json';body=JSON.stringify(body)}
 if(path==='rest/v1/eleva_content')headers.Prefer='resolution=merge-duplicates'
 const r=await fetch(base+'/'+path,{method,headers,body})
 const data=await r.text()
 if(!r.ok)throw Error(JSON.parse(data).msg||'Please sign in again or contact the showroom.')
 return data?JSON.parse(data):null
}
window.onunhandledrejection=e=>alert(e.reason.message)
const dict=`Collections|संग्रह|સંગ્રહ
Visualizer|कमरे में देखें|રૂમમાં જુઓ
Trade|व्यापार|વેપાર
Showroom|शोरूम|શોરૂમ
Request quote|कोटेशन लें|ભાવ પૂછો
Explore collections|संग्रह देखें|સંગ્રહ જુઓ
Book a visit|समय बुक करें|મુલાકાત બુક કરો
Material library|सामग्री|સામગ્રી
Our collections|हमारे संग्रह|અમારા સંગ્રહ
Download catalogue|कैटलॉग डाउनलोड करें|કેટલોગ ડાઉનલોડ કરો
Visit our showroom|हमारे शोरूम आएं|અમારા શોરૂમની મુલાકાત લો
Search materials|सामग्री खोजें|સામગ્રી શોધો
All materials|सभी सामग्री|બધી સામગ્રી
Compare|तुलना|સરખામણી
Name|नाम|નામ
Phone|मोबाइल|મોબાઇલ
Details|विवरण|વિગતો
Submit|भेजें|મોકલો
Wishlist|पसंदीदा|મનપસંદ
Saved|सहेजा गया|સાચવ્યું
Panels|पैनल|પેનલ
Sheets|शीट|શીટ
Finishes|फिनिश|ફિનિશ
Elevate your|सजाएँ अपना|સજાવો તમારું
space.|घर।|ઘર.
Thank you|धन्यवाद|આભાર
We will call to confirm.|हम पुष्टि के लिए कॉल करेंगे।|અમે ખાતરી માટે ફોન કરીશું.`.split('\n').map(x=>x.split('|'))
const t=s=>dict.find(x=>x[0]===s)?.[lang.selectedIndex]||s
const names='Fluted panels|WPC panels|PVC panels|Charcoal panels|PU stone panels|UV marble sheets|Wallpapers|Louvers|Decorative laminates|Acrylic sheets|Artificial grass'.split('|')
const defaults=names.map((name,i)=>({id:'sample'+i,name,i,category:[5,9].includes(i)?'Sheets':[6,8,10].includes(i)?'Finishes':'Panels',desc:['Vertical oak flutes','Dark walnut grooves','Soft ivory ribs','Sculpted waves','Rock texture','Gold veining','Botanical print','Deep teak slats','Burl grain','Sage gloss','Green turf'][i],type:'Product'}))
const media=p=>p?.url?.startsWith(base+'/storage/v1/object/public/eleva/')?p.url:''
const sample=p=>media(p)&&!p.video?'background-image:url('+media(p)+')':'background-image:url(materials.png);background-size:400% 300%;background-position:'+((p.i??11)%4*100/3)+'% '+Math.floor((p.i??11)/4)*50+'%'
const tile=p=>p.video?'<video controls src="'+media(p)+'"></video>':'<div class=sample style="'+sample(p)+'"></div>'
function draw(){
 items=[...defaults.filter(d=>!content.some(p=>p.id===d.id)),...content.filter(p=>p.type==='Product')]
 document.querySelectorAll('[data-t]').forEach(a=>a.textContent=t(a.dataset.t))
 document.documentElement.lang=['en','hi','gu'][lang.selectedIndex]
 search.placeholder=t('Search materials')
 filter.innerHTML='<option value="">'+t('All materials')+'</option>'+[...new Set(items.map(p=>p.category))].map(c=>'<option value="'+esc(c)+'">'+esc(t(c))+'</option>').join('')
 const more=content.filter(p=>['Project','Testimonial'].includes(p.type))
 stories.hidden=!more.length;stories.innerHTML=more.map(p=>'<h3>'+esc(p.name)+'</h3>'+(media(p)?tile(p):'')+'<p>'+esc(p.desc)+'</p>').join('')
 slide(0);render()
}
function slide(n){
 let slides=[null,...content.filter(p=>p.type==='Banner'),items[0],items[4]].filter(p=>p!==undefined)
 idx=(idx+n+slides.length)%slides.length
 const p=slides[idx]
 hero.style.backgroundImage=p?'url('+(media(p)||'materials.png')+')':'url(room.png)'
 hero.style.backgroundSize=p?media(p)?'cover':'400% 300%':'cover'
 hero.style.backgroundPosition=p&&!media(p)?((p.i??0)%4*100/3)+'% '+Math.floor((p.i??0)/4)*50+'%':'center'
 headline.innerHTML=p?esc(p.name):t('Elevate your')+'<br><em>'+t('space.')+'</em>'
 progress.textContent='0'+(idx+1)+'  ───  0'+slides.length
 credit.textContent=media(p)?'Eleva Interiors':'Illustrative image'
}
function cards(list){
 return list.map(p=>{
 const i=items.indexOf(p)
 return `<article><button class=sample style="${sample(p)}" onclick="detail(${i})" aria-label="${esc(p.name)}"></button><button class=heart title="Wishlist" onclick="like(${i},this)">${likes.includes(p.id)?'♥':'♡'}</button><h3><button onclick="detail(${i})">${esc(p.name)}</button></h3><div class=row><button onclick="lead(items[${i}].name)">${t('Request quote')} ↗</button><button onclick="checkItem(${i},this)">${checks.includes(i)?'✓':'+'} ${t('Compare')}</button></div></article>`
 }).join('')||'<p>No materials here yet.</p>'
}
function render(){
 grid.innerHTML=cards(items.filter(p=>(!filter.value||p.category===filter.value)&&(p.name+' '+p.desc).toLowerCase().includes(search.value.trim().toLowerCase())))
 count.textContent=likes.length||'';compare.hidden=!checks.length;compare.textContent=t('Compare')+' ('+checks.length+')'
}
search.oninput=filter.onchange=render;lang.onchange=draw
function show(title,html){panel.oninput=null;panel.innerHTML='<h2>'+esc(title)+'</h2>'+html;modal.showModal();modal.scrollTop=0;panel.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=()=>modal.close())}
function like(i,b){const id=items[i].id;likes=likes.includes(id)?likes.filter(x=>x!==id):[...likes,id];localStorage.eleva=JSON.stringify(likes);b.textContent=likes.includes(id)?'♥':'♡';render();if(modal.open)saved()}
function saved(){show(t('Wishlist'),cards(items.filter(p=>likes.includes(p.id))))}
function checkItem(i,b){if(checks.includes(i))checks=checks.filter(x=>x!==i);else if(checks.length<3)checks.push(i);else return alert('Compare up to three');render();if(modal.open)modal.close()}
function comparison(){show(t('Compare'),checks.map(i=>'<div>'+tile(items[i])+'<h3>'+esc(items[i].name)+'</h3>'+esc(items[i].category)+' · '+esc(items[i].desc)+' <button onclick="checkItem('+i+')">× Remove</button></div>').join('')+'<button class=solid onclick="lead(checks.map(i=>items[i].name).join(\', \'))">'+t('Request quote')+'</button>')}
function detail(i){const p=items[i];show(p.name,tile(p)+esc(p.desc)+'<button class=solid onclick="lead(items['+i+'].name)">'+t('Request quote')+'</button><button onclick="studio('+i+')">'+t('Visualizer')+'</button>')}
function catalog(){const pdf=content.find(p=>p.type==='Catalogue');if(pdf)window.open(media(pdf),'_blank','noopener');else window.print()}
const wa=msg=>'<a class=outline target=_blank rel=noopener href="https://wa.me/919023767561?text='+encodeURIComponent(msg)+'">WhatsApp ↗</a>'
function booking(){lead('Visit')}
function partner(){lead('Trade')}
function lead(subject=''){
 let visit=subject==='Visit',trade=subject==='Trade',kind=visit?'Book a visit':trade?'Trade':'Request quote'
 show(t(kind),'<form id=request>'+ (visit?'<input required type=datetime-local name=slot min="'+new Date(Date.now()+19800000).toISOString().slice(0,16)+'">Ahmedabad · IST':trade?'<select name=role><option>Architect</option><option>Dealer</option><option>Designer</option></select><input required name=firm placeholder="Company / City">':esc(subject))+`<input required name=client placeholder="${t('Name')}" maxlength=120><input required type=tel name=phone pattern="[0-9]{10}" placeholder="${t('Phone')} (10 digits)"><textarea name=note maxlength=850 placeholder="${t('Details')}"></textarea><small>Eleva will store these details to respond to your request.</small><button class=solid>${t('Submit')}</button></form>`+wa('Hello Eleva, '+kind+' '+subject))
 $('request').onsubmit=async e=>{
 e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),btn=f.querySelector('button');btn.disabled=true
 try{await api('rest/v1/eleva_leads',{name:d.client.trim(),phone:d.phone,kind,details:[subject,d.slot,d.role,d.firm,d.note].filter(Boolean).join(' • ')})
 if(location.protocol==='https:')fetch('/',{method:'POST',body:new URLSearchParams({'form-name':'enquiry',kind,reference:new Date().toISOString()})}).catch(()=>{})
 show(t('Thank you'),t('We will call to confirm.'))}finally{btn.disabled=false}
 }
}
function studio(i=0){
 show(t('Visualizer'),`<select id=pick>${items.map((p,j)=>'<option value="'+j+'">'+esc(p.name)+'</option>').join('')}</select><div id=scene><img id=room src=room.png><div id=layer></div></div>Before ↔ After<input type=range id=reveal value=72>Try your room photo (stays on this device)<input type=file accept="image/*" id=photo>`+['Left','Top','Width','Height'].map((k,j)=>k+'<input type=range id=r'+j+' value='+[44,0,41,52][j]+'>').join('')+'<button class=solid onclick="lead(items[pick.value].name)">'+t('Request quote')+'</button>')
 pick.value=i
 const paint=()=>layer.style.cssText=sample(items[pick.value])+';left:'+r0.value+'%;top:'+r1.value+'%;width:'+r2.value+'%;height:'+r3.value+'%;clip-path:inset(0 '+(100-reveal.value)+'% 0 0)'
 panel.oninput=paint;photo.onchange=()=>{if(photo.files[0])room.src=URL.createObjectURL(photo.files[0])};paint()
}

async function account(){
 if(session){
 show('Account',esc(session.user.email)+'<button class=outline onclick="logout()">Sign out</button>')
 if(session.user.email===owner)await admin()
 return
 }
 show('Account','<form id=auth><input type=email name=email required placeholder=Email><input type=password minlength=8 required name=pass placeholder=Password><button class=solid>Sign in</button><button class=outline value=register>Create account</button></form>')
 auth.onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,reg=e.submitter.value==='register'
 const result=await api('auth/v1/'+(reg?'signup':'token?grant_type=password'),{email:f.email.value,password:f.pass.value})
 if(!result.access_token)return show('Check your inbox','Confirm your address, then return here and sign in.')
 session=result;account()
 }
}
async function logout(){try{await api('auth/v1/logout',{})}finally{session=null;modal.close()}}
async function admin(){
 const leads=await api('rest/v1/eleva_leads?select=*&order=created_at.desc')
 const list=[...items,...content.filter(p=>!['Product','Removed'].includes(p.type))]
 show('Eleva admin',`<button onclick="logout()">Sign out</button><p>${items.length} products · ${leads.length} leads · ${leads.filter(l=>l.status==='New').length} new · ${leads.filter(l=>l.status==='Won').length} won</p><button class=solid id=add>Add content</button><details><summary>Products, projects, testimonials, banners & PDFs</summary>${list.map((p,i)=>'<p><button data-edit="'+i+'">'+esc(p.type)+' · '+esc(p.name)+' ↗</button></p>').join('')}</details><h3>Enquiries & appointments</h3>`+leads.map((l,i)=>'<div><b>'+esc(l.kind)+' · '+esc(l.name)+'</b><br>'+esc(l.phone)+' · '+esc(new Date(l.created_at).toLocaleString())+'<p>'+esc(l.details)+'</p><select data-lead="'+i+'">'+['New','Contacted','Confirmed','Won','Closed'].map(s=>'<option '+(s===l.status?'selected':'')+'>'+s+'</option>').join('')+'</select></div><hr>').join(''))
 $('add').onclick=()=>edit({})
 panel.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>edit(list[b.dataset.edit]))
 panel.querySelectorAll('[data-lead]').forEach(b=>b.onchange=async()=>{await api('rest/v1/eleva_leads?id=eq.'+leads[b.dataset.lead].id,{status:b.value},'PATCH');admin()})
}
function edit(p){
 show('Content',`<form id=editor><select name=type>${['Product','Banner','Catalogue','Project','Testimonial'].map(v=>'<option '+(p.type===v?'selected':'')+'>'+v+'</option>').join('')}</select><input required name=title maxlength=80 placeholder=Title value="${esc(p.name)}"><input name=category placeholder=Category value="${esc(p.category)}"><textarea name=description placeholder="Details and specifications">${esc(p.desc)}</textarea><input type=file name=asset accept=".jpg,.jpeg,.png,.webp,.mp4,.pdf"><small>Up to 25 MB. PDF for catalogues, images for banners.</small><button class=solid>Save</button></form>`+(p.id?'<button id=removeItem>Remove from site</button>':'')+'<button onclick="admin()">Back</button>')
 const save=async data=>{await api('rest/v1/eleva_content',{id:p.id||crypto.randomUUID(),data});await loadContent();await admin()}
 if(p.id)$('removeItem').onclick=()=>{if(confirm('Remove this item from the public site?'))save({type:'Removed'})}
 editor.onsubmit=async e=>{
 e.preventDefault()
 const form=new FormData(e.target),f=form.get('asset'),type=form.get('type')
 let url=media(p),video=p.video
 if(f.size){
 if(f.size>25000000||((type==='Catalogue')!==(f.type==='application/pdf'))||type==='Banner'&&!f.type.startsWith('image/'))return alert('Check media type and size.')
 const path='eleva/'+crypto.randomUUID()+'.'+f.name.split('.').pop().replace(/[^a-z0-9]/gi,'')
 await api('storage/v1/object/'+path,f);url=base+'/storage/v1/object/public/'+path;video=f.type==='video/mp4'
 }else if(['Catalogue','Banner'].includes(type)&&(!url||type!==p.type))return alert('Select a file.')
 await save({type,name:form.get('title'),desc:form.get('description'),category:form.get('category')||'Other',url,video,i:p.i})
 }
}
function assistant(){
 show('Eleva',`<p>Ask about our materials or showroom. Please leave out personal details.</p><form id=ask><input required maxlength=350 placeholder="Which wall finish?"><button class=solid>Ask Eleva</button></form><div id=answer></div>`+wa('Hello, I need help choosing a finish.'))
 ask.onsubmit=async e=>{
 e.preventDefault();const msg=e.target.querySelector('input').value,out=$('answer')
 out.textContent='…'
 try{
 if(location.protocol==='file:')throw Error()
 const r=await fetch('/.netlify/functions/guide',{method:'POST',body:JSON.stringify({msg})})
 if(!r.ok)throw Error()
 out.textContent=(await r.json()).reply
 }catch{
 const matches=items.filter(x=>x.name.toLowerCase().split(' ').some(w=>msg.toLowerCase().includes(w)))
 out.textContent='Offline guide · '+(/address|where|location/i.test(msg)?'Panchamrut Sky, New Science City Road, Ognaj, Ahmedabad.':matches.length?matches.map(x=>x.name+' — '+x.desc).join(' • '):'Explore fluted panels for vertical texture, PU stone for relief or laminates for a wood finish. Contact us on WhatsApp for availability and quotes.')
 }
 }
}
async function loadContent(){
 content=(await api('rest/v1/eleva_content?select=*')).map(r=>({...r.data,id:r.id}))
 checks=[];draw()
}
draw()
loadContent().catch(()=>credit.textContent='Offline · sample collection')
