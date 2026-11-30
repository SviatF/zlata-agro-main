const KEY='zlata_pending_conversion_v1';
let pending=null;
export async function sendToTelegram(message){
  const response=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.ok)throw Error(result.error||'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте.');
  pending={id:result.id,at:Date.now()};
  try{sessionStorage.setItem(KEY,JSON.stringify(pending));sessionStorage.setItem('za_callback_seen_v1','1');}catch{}
  return result;
}
export function consumeLeadConversion(){
  let record=pending;pending=null;
  try{const raw=sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY);if(raw)record=JSON.parse(raw);}catch{}
  if(!record||!record.id||Date.now()-record.at>300000)return null;
  return record.id;
}
