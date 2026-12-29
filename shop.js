(()=>{
const demo=!document.querySelector('#visit')
const storageKey=demo?'studyBasket':'elevaBasket'
let cart=JSON.parse(localStorage.getItem(storageKey)||'{}')
const style=document.createElement('style')
style.textContent=`
#storebar{background:#601313;color:#fff1ce;text-align:center;font-size:12px;padding:6px 12px;letter-spacing:.7px}
header{gap:16px;padding:9px 4%}nav{gap:18px}.quick{flex:1;max-width:370px;background:#faf6f2;color:#501212;border-radius:24px;display:flex;align-items:center;padding:0 15px}.quick input{border:0;flex:1;color:#401515;padding:9px;background:transparent}.quick button{font-size:22px}
#departments{display:flex;justify-content:center;gap:30px;padding:11px 5%;font-size:14px;overflow:auto;white-space:nowrap}
#departments button:hover{color:var(--wine);text-decoration:underline}
#hero{height:clamp(420px,54vh,680px)}h1{font-size:clamp(55px,6vw,105px)}#collections{padding-top:40px}
.cartline{display:grid;grid-template-columns:65px 1fr auto;gap:12px;align-items:center;border-bottom:1px solid var(--line);padding:10px 0}.cartline button{padding:6px 10px}.addbasket{width:100%;margin:12px 0 0;padding:10px;border:1px solid var(--line);color:var(--wine);border-radius:3px}.addbasket:hover{background:#671515;color:white}
.waQuote,#panel .waQuote{display:flex;justify-content:center;align-items:center;text-decoration:none;width:100%;gap:8px;background:#12634c;color:white;padding:12px 6px;border-radius:4px;font-size:14px;margin:8px 0 0;line-height:1.4}
.waQuote:hover{background:#104535}.quoteActions .addbasket{font-weight:600;font-size:14px;padding:12px 6px}.quoteActions{margin-top:auto;width:100%}
#panel .draft{white-space:pre-wrap;overflow-wrap:anywhere;padding:18px;border:1px solid var(--line);border-radius:8px;line-height:1.6;font:inherit;background:#8881}
#panel .cartline{overflow-wrap:anywhere}#panel .cartline button{min-width:36px;min-height:40px}#panel #continueShop,#panel #backBag{display:block;margin:14px auto}
@media(max-width:1140px){nav{display:none}.mobile{display:block}#departments{justify-content:start}}
@media(max-width:740px){header{flex-wrap:wrap;gap:4px}.quick{order:4;flex-basis:100%;max-width:none}#departments{gap:22px}header>a{max-width:32%;line-height:1!important;font-size:20px!important}#hero{height:450px}h1{font-size:13vw}#storebar{font-size:10px}.cartline{grid-template-columns:52px 1fr;gap:8px}.cartline>div:last-child{grid-column:2}}
`
document.head.append(style)
const header=document.querySelector('header')
header.insertAdjacentHTML('beforebegin','<div id=storebar>'+(demo?'Personal shopping demo · No orders or payments':'Ahmedabad showroom  •  Build a material list for a custom quote')+'</div>')
header.insertAdjacentHTML('afterend','<div id=departments></div>')
const actions=header.querySelector('.row')
actions.insertAdjacentHTML('beforebegin','<form class=quick role=search><input id=lookup type=search aria-label="Search products" placeholder="Search panels, sheets, finishes…"><button aria-label="Search">⌕</button></form>')
actions.querySelector('.mobile').insertAdjacentHTML('beforebegin','<button id=bag class=icon aria-label="Shopping cart"><svg width=21 height=23 viewBox="0 0 24 24" stroke=currentColor fill=none stroke-width=1.7><path d="M4 7h16l1 15H3zM8 10V5a4 4 0 0 1 8 0v5"/></svg><small id=qty></small></button>')
const quick=header.querySelector('.quick')
quick.onsubmit=e=>{e.preventDefault();filter.value='';search.value=lookup.value;render();$('collections').scrollIntoView()}
const selected=()=>items.filter(p=>cart[p.id]>0&&p.availability!=='Out of stock')
function update(){
 localStorage.setItem(storageKey,JSON.stringify(cart))
 qty.textContent=selected().reduce((n,p)=>n+cart[p.id],0)
}
const phone=''
const label=(...values)=>values[lang.selectedIndex]||values[0]
const waLabel=()=>phone?label('Send on WhatsApp','WhatsApp पर भेजें','WhatsApp પર મોકલો'):label('Preview WhatsApp quote','WhatsApp ड्राफ्ट देखें','WhatsApp ડ્રાફ્ટ જુઓ')
function quote(products,back){
 const message=[label('Hello Eleva Interiors, please send a quotation for:','नमस्ते, कृपया इनकी कीमत बताएं:','નમસ્તે, કૃપા કરીને આના ભાવ જણાવો:'),'',
 ...products.map(([p,n],i)=>(i+1)+'. '+p.name+(p.sku?' ('+p.sku+')':'')+' × '+n),'',
 label('Please include availability and delivery time.','कृपया उपलब्धता और डिलीवरी का समय भी बताएं।','કૃપા કરીને ઉપલબ્ધતા અને ડિલિવરીનો સમય પણ જણાવો.')].join('\n')
 show(label('WhatsApp quotation','WhatsApp कोटेशन','WhatsApp કોટેશન'),
 '<p>'+(phone?label('Review your request before sending it in WhatsApp.','WhatsApp में भेजने से पहले अनुरोध जांचें।','WhatsApp માં મોકલતા પહેલાં વિનંતી તપાસો.'):
 label('Demo preview only. No message or order will be sent.','केवल डेमो। कोई संदेश या ऑर्डर नहीं भेजा जाएगा।','ફક્ત ડેમો. કોઈ સંદેશ કે ઓર્ડર મોકલવામાં આવશે નહીં.'))+'</p><div class=draft>'+esc(message)+'</div>'+
 (phone?'<a class=waQuote target="_blank" rel="noopener noreferrer" href="https://wa.me/'+phone+'?text='+encodeURIComponent(message)+'">'+waLabel()+' ↗</a>':'')+
 '<button id=backBag>'+label('Back','वापस','પાછા')+'</button>')
 $('backBag').onclick=back
}
function basket(){
 update()
 show(label('Your cart','आपका कार्ट','તમારું કાર્ટ'),selected().map(p=>`<div class=cartline><div class=sample style="${sample(p)}"></div><div>${esc(p.name)}<br><small>${esc(p.category)}</small></div><div><button aria-label="Decrease" data-step="-1" data-item="${items.indexOf(p)}">−</button>${cart[p.id]}<button aria-label="Increase" data-step="1" data-item="${items.indexOf(p)}">+</button><button data-item="${items.indexOf(p)}" aria-label="Remove">×</button></div></div>`).join('')+(selected().length?'<button class=solid id=review>'+label('Checkout','चेकआउट','ચેકઆઉટ')+' →</button>':label('Your cart is empty.','आपका कार्ट खाली है।','તમારું કાર્ટ ખાલી છે.'))+'<button id=continueShop>'+label('Continue browsing','और देखें','વધુ જુઓ')+'</button>')
 $('continueShop').onclick=()=>{modal.close();$('collections').scrollIntoView()}
 panel.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
 let id=items[b.dataset.item].id
 cart[id]=b.dataset.step?Math.min(999,cart[id]+Number(b.dataset.step)):0
 basket()
 })
 if($('review'))$('review').onclick=()=>quote(selected().map(p=>[p,cart[p.id]]),basket)
}
$('bag').onclick=basket
if(demo)window.restoreBasket=next=>{cart=next;update()}
const add=i=>{if(items[i].availability==='Out of stock')return;const id=items[i].id;cart[id]=Math.min(999,(cart[id]||0)+1);basket()}
const oldCards=cards,oldDetail=detail,oldDraw=draw
function buttons(i){
 const sold=items[i].availability==='Out of stock'
 return '<div class=quoteActions><button class=addbasket onclick="addMaterial('+i+')"'+(sold?' disabled>Out of stock':'>+ '+label('Add to Cart','कार्ट में जोड़ें','કાર્ટમાં ઉમેરો'))+'</button>'+
 (sold?'':'<button class=waQuote onclick="quoteMaterial('+i+')">'+waLabel()+'</button>')+'</div>'
}
cards=list=>{let n=0;return oldCards(list).replace(/<\/article>/g,()=>buttons(items.indexOf(list[n++]))+'</article>')}
window.addMaterial=add
window.quoteMaterial=i=>{
 const p=items[i],wasOpen=modal.open
 if(p.availability!=='Out of stock')quote([[p,cart[p.id]||1]],()=>wasOpen?detail(i):modal.close())
}
detail=i=>{oldDetail(i);panel.insertAdjacentHTML('beforeend',buttons(i))}
function departments(){
 const labels=['All materials',...new Set(items.map(p=>p.category))]
 $('departments').innerHTML=labels.map((name,i)=>'<button data-section="'+i+'">'+esc(t(name))+'</button>').join('')
 $('departments').querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>{filter.value=labels[b.dataset.section]==='All materials'?'':labels[b.dataset.section];lookup.value=search.value='';render();$('collections').scrollIntoView()})

 update()
}
draw=()=>{oldDraw();departments()}
lang.onchange=draw
defaults.forEach(p=>{if([0,1,7,8].includes(p.i))p.desc+=' · Wood texture';if([4,5].includes(p.i))p.desc+=' · Stone texture'})
draw()
})()
