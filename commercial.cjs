// Netlify sales deployment. The Vercel demo builds separately.
require('./demo.cjs')
const fs=require('node:fs')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const write=(f,v)=>fs.writeFileSync('dist/'+f,v)
function replace(s,from,to){
 if(!s.includes(from))throw Error('Missing expected build input: '+from)
 return s.replace(from,to)
}
fs.copyFileSync('logo.png','dist/logo.png')
let html=read('storefront.html')
html=replace(html,'Material Study • Personal design demo','Eleva Interiors | Interior surfaces in Ahmedabad')
html=html.replace(/<a href="#" style="font:italic.*?<\/a>/,'<a href="#" class=logo><img src="logo.png" alt="Eleva Interiors"></a>')
 .replaceAll('Material Study','Eleva Interiors')
 .replace('PERSONAL DEMO &nbsp; / &nbsp; SURFACE STUDIES','AHMEDABAD &nbsp; / &nbsp; INTERIOR SURFACES')
 .replace('Personal design demo · Illustrative textures only · Photos stay on your device',
 '<div><strong>Eleva Interiors · Ahmedabad</strong><p><a href="tel:+919023767561">+91 90237 67561</a> · <a href="mailto:elevainteriors1@gmail.com">Email</a> · <a href="https://www.instagram.com/eleva.interiors/" rel="noopener" target="_blank">Instagram ↗</a></p><p>Images are illustrative. Confirm finishes, availability and pricing on WhatsApp. Room photos stay on your device.</p></div>')
if(/Personal demo|Material Study|Personal design demo/i.test(html)||!html.includes('logo.png'))throw Error('Incomplete branding')
write('index.html',html)
fs.unlinkSync('dist/storefront.html')
write('_redirects','https://admin.elevainteriors.in/ /admin.html 200!\n/admin.html https://admin.elevainteriors.in/ 302!\n')
let shop=replace(read('shop.js'),"const phone=''","const phone='919023767561'")
shop=replace(shop,'Personal shopping demo · No orders or payments','Ahmedabad · Select materials and request a quote on WhatsApp')
 .replace('Review your request before sending it in WhatsApp.','Review your request. WhatsApp opens a draft for +91 90237 67561. Press Send there to submit it.')
let cloud=read('cloud.js').replace('Demo coupon','Offer').replace('For simulated admin orders only.','Mention this code when requesting a quote.').replace('Sample review · ','Review · ').replace('materials · Supabase connected','materials').replace('Offline catalogue · Local samples','Offline · Sample materials only')
for(const [name,src] of Object.entries({'shop.js':shop,'cloud.js':cloud,'site.js':read('site.js').replaceAll('Personal demo','Eleva Interiors').replaceAll('Material Study','Eleva Interiors')})){
 new Function(src)
 write(name,src)
}
