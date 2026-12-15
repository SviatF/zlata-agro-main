// SEO presentation only: inventory, names, prices and source descriptions remain in D1.
const clean=v=>String(v??'').replace(/\s+/g,' ').trim();
const named=p=>clean(p.name);
export function productTitle(p){
 const name=named(p);
 const label=p.category_type==='tractor'&&!/трактор/i.test(name)?'Мінітрактор '+name:p.category_type==='equipment'&&!/трактор/i.test(name)?name+' до мінітрактора':name;
 return label+' — ціна, характеристики | Zlata Agro';
}
const missing={
 '6a48cff2429bb42b68faeed0':'ДМТЗ 5404 — модель мінітрактора для господарських робіт. Перед вибором уточніть параметри двигуна, комплектацію та вимоги до навісного обладнання для ваших завдань.',
 '6a7c41245021c28da535362e':'Скаут TY 404 з дашком — варіант мінітрактора для господарства. Під час консультації можна уточнити комплектацію, сумісність із потрібним навісним обладнанням і умови доставки.',
 '6a7c419bba18f9a4dc743e13':'Файтер T-254RD — модель мінітрактора в каталозі Zlata Agro. Перед замовленням уточніть паспортну потужність двигуна та параметри приєднання навісного обладнання.',
 '6a7c41f36bfb9852f342935a':'Файтер T-254 — модель мінітрактора для підбору техніки під завдання господарства. Порівняйте комплектацію, характеристики та умови замовлення з іншими моделями Файтер.',
 '6a7c427397412f0aa1e779aa':'Форте RD 244X — мінітрактор марки Форте. Для вибору комплектації визначте потрібні види робіт, параметри навісного обладнання та бюджет; деталі можна узгодити з менеджером.'
};
export function productDescription(p){
 return clean(p.description)?String(p.description).trim():missing[p.id]||named(p)+' — '+(p.category_type==='tractor'?'модель трактора':'навісне обладнання')+' в каталозі Zlata Agro. Уточніть комплектацію, характеристики та умови замовлення.';
}
export function productMetaDescription(p){
 const name=named(p);
 const desc=clean(productDescription(p));
 const prefix=desc.toLocaleLowerCase('uk').includes(name.toLocaleLowerCase('uk'))?'':name+'. ';
 const text=prefix+desc;
 if(text.length<=160)return text;
 const cut=text.slice(0,157);const stop=cut.lastIndexOf(' ');
 return (stop>60?cut.slice(0,stop):cut).replace(/[,. ;:]+$/,'')+'…';
}
