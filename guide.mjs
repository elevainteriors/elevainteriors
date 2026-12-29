export const config = {rateLimit:{windowLimit:6,windowSize:60,aggregateBy:['ip']}}
export default async request=>{
 if(request.method!=='POST'||!process.env.OPENAI_API_KEY)return new Response(null,{status:503})
 const {msg}=await request.json()
 if(typeof msg!=='string'||msg.length>350)return new Response(null,{status:400})
 const r=await fetch((process.env.OPENAI_BASE_URL||'https://api.openai.com/v1').replace(/\/$/,'')+'/chat/completions',{
 method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},
 body:JSON.stringify({model:'gpt-4o-mini',max_tokens:170,messages:[
 {role:'system',content:'You are the Eleva Interiors showroom guide. Reply briefly in the user language about interior finishes only. We offer fluted, WPC, PVC, charcoal and PU stone panels, UV marble sheets, wallpaper, louvers, laminates, acrylic sheets and turf. Never give prices or promise stock, safety, specs, installation, hours or appointments. Refer questions to +91 90237 67561, Panchamrut Sky, New Science City Road, Ognaj, Ahmedabad. Do not collect personal details.'},
 {role:'user',content:msg}]})})
 if(!r.ok)return new Response(null,{status:503})
 return Response.json({reply:(await r.json()).choices[0].message.content})
}
