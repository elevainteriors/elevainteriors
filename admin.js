const endpoint='https://renqxntktgiqdttjdscp.supabase.co/',key='sb_publishable_-H-4nNnih4MXPIUNmLcXNw_7WsMl5lN',owner='elevainteriors1@gmail.com'
const hash=new URLSearchParams(location.hash.slice(1)),el=id=>document.getElementById(id),view=el('screen'),note=s=>el('message').textContent=s
let token=hash.get('access_token'),rows=[]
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
 check();await call('auth/v1/otp',{email:owner,create_user:true});note('Check your inbox for the one-time login link.')
 }
 el('loginForm').onsubmit=async e=>{
 e.preventDefault();check()
 token=(await call('auth/v1/token?grant_type=password',{email:owner,password:password.value})).access_token;await dashboard()
 }
}
async function dashboard(){
 note('Checking access…')
 const user=await call('auth/v1/user')
 if(user.email!==owner||!user.email_confirmed_at){login();note('Verified owner access required.');return}
 const stats=await call('rest/v1/rpc/study_stats',{})
 rows=await call('rest/v1/study_materials?select=*&order=i.asc')
 note('')
 view.innerHTML=`<section><div class=split><h2>Dashboard</h2><div class=row><button id=pass>Set password</button><button class=outline id=out>Sign out</button></div></div>
 <div id=stats><div><b>${rows.length}</b>Materials</div><div><b>${stats.sets}</b>Saved sets</div><div><b>${stats.today}</b>Saved today · UTC</div></div>
 <h3>Material catalogue</h3><input type=search placeholder="Search materials" id=query><div id=list></div></section>`
 el('out').onclick=async()=>{try{await call('auth/v1/logout',{})}finally{login()}}
 el('pass').onclick=()=>{
 view.innerHTML='<form><h2>Set password</h2><input type=password required autocomplete=new-password minlength=12 placeholder="At least 12 characters"><input type=password required autocomplete=new-password placeholder="Repeat password"><button class=solid>Save password</button><button type=button id=cancel>Cancel</button></form>'
 el('cancel').onclick=dashboard
 view.querySelector('form').onsubmit=async e=>{e.preventDefault();const [a,b]=view.querySelectorAll('input');if(a.value!==b.value)return note('Passwords must match.');await call('auth/v1/user',{password:a.value},'PUT');await dashboard();note('Password saved.')}
 }
 el('query').oninput=()=>{
 const list=el('list');list.replaceChildren()
 for(const r of rows.filter(r=>(r.name+' '+r.category).toLowerCase().includes(el('query').value.toLowerCase()))){
 const article=document.createElement('article')
 article.innerHTML='<div class=sample></div><span></span><button class=outline>Edit</button>'
 article.firstChild.style.cssText='background-image:url(/materials.png);background-size:400% 300%;background-position:'+r.i%4*100/3+'% '+Math.floor(r.i/4)*50+'%'
 article.children[1].textContent=r.name+' · '+r.category
 article.lastChild.onclick=()=>edit(r);list.append(article)
 }
 }
 el('query').oninput()
}
function edit(r){
 view.innerHTML='<form><h2>Edit material</h2>Name<input required maxlength=70 name=name>Category<input required maxlength=40 name=category>Description<textarea required name=description maxlength=400 rows=4></textarea><button class=solid>Publish changes</button><button id=cancel type=button>Cancel</button></form>'
 const f=view.querySelector('form');for(const field of f.querySelectorAll('input,textarea'))field.value=r[field.name]
 el('cancel').onclick=dashboard
 f.onsubmit=async e=>{e.preventDefault();const result=await call('rest/v1/study_materials?i=eq.'+r.i,Object.fromEntries(new FormData(f)),'PATCH');if(result.length!==1)return note('Update not permitted.');await dashboard();note('Published to the live demo.')}
}
if(token)dashboard();else{login();note(hash.get('error_description')||'')}
