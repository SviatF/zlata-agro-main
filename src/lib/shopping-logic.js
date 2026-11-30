export const MAX_COMPARE=3;
export function toggleId(ids,id,max=100){return ids.includes(id)?ids.filter(x=>x!==id):ids.length>=max?ids:[...ids,id]}
export function recentIds(ids,id){return [id,...ids.filter(x=>x!==id)].slice(0,8)}
export function normalizeIds(ids,max=100){return Array.isArray(ids)?[...new Set(ids.filter(x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(x)))].slice(0,max):[]}
export function numeric(v){if(v===null||v===undefined||String(v).trim()==='')return null;const m=String(v).trim().replace(/\s/g,'').replace(',','.').match(/^\d+(?:\.\d+)?$/);return m&&Number.isFinite(Number(m[0]))?Number(m[0]):null}
export function matchTractors(rows,{budget='',power='',drive=''}={}){const cap=numeric(budget),hp=numeric(power);return rows.filter(p=>p.category_type==='tractor'&&p.is_active!==false).filter(p=>cap===null||(numeric(p.price)>0&&numeric(p.price)<=cap)).filter(p=>hp===null||(numeric(p.power_hp)!==null&&numeric(p.power_hp)>=hp)).filter(p=>!drive||String(p.drive_type||'').toLowerCase().replace(/[х×]/g,'x').replace(/\s/g,'').includes(drive)).sort((a,b)=>(numeric(a.price)||Infinity)-(numeric(b.price)||Infinity)||String(a.name).localeCompare(String(b.name),'uk'))}
export function estimateDifference(price,valuation){const p=numeric(price),v=numeric(valuation);return p===null||p<=0||v===null?null:p-v}
