import {readFile,access} from 'node:fs/promises';const rows=JSON.parse(await readFile('data/products.json','utf8')).filter(p=>p.is_active);const home=await readFile('out/index.html','utf8');const cat=await readFile('out/catalog.html','utf8');for(const p of rows){const html=await readFile('out/product/'+p.id+'.html','utf8');const body=html.split('<script id="__NEXT_DATA__"')[0];if(!body.includes(p.name.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;')))throw Error('Missing prerendered product '+p.id);}if(!home.includes('Zlata')||!cat.includes('Каталог'))throw Error('Missing page content');for(const f of ['admin.html','thank-you.html','sitemap.xml','_routes.json'])await access('out/'+f);console.log('Verified HTML for '+rows.length+' products and main routes');

// A single branded reference must be present in prerendered home markup only.
const ptsHref='https://pts-cooperation.com/?utm_source=zlataagro&amp;utm_medium=referral&amp;utm_campaign=client_partners&amp;utm_content=about_page';
const bodyHtml=html=>html.split('<script id="__NEXT_DATA__"')[0];
const aboutMarkup=bodyHtml(home).match(/<section\b[^>]*id="about"[^>]*>[\s\S]*?<\/section>/)?.[0];
const ptsLinks=(bodyHtml(home).match(/<a\b[^>]*href="https:\/\/pts-cooperation\.com\/[^"]*"[^>]*>[\s\S]*?<\/a>/g)||[]);
if(ptsLinks.length!==1||!aboutMarkup?.includes(ptsLinks[0])||!ptsLinks[0].includes(ptsHref)||!ptsLinks[0].includes('rel="nofollow"')||!ptsLinks[0].includes('>PTS Cooperation</a>'))throw Error('PTS partnership link must be static, unique and confined to About');
if(!aboutMarkup.includes('src="/partners/pts-mark.svg"'))throw Error('Missing local PTS mark');
await access('out/partners/pts-mark.svg');
for(const file of ['catalog.html','catalog/equipment.html','admin.html','thank-you.html','product-runtime.html',...rows.map(p=>'product/'+p.id+'.html')]){const html=bodyHtml(await readFile('out/'+file,'utf8'));if(html.includes('https://pts-cooperation.com/'))throw Error('Unexpected PTS link on '+file);}
console.log('Verified PTS partnership placement in exported HTML');

const origin='https://zlataagro.com.ua';
const sitemap=await readFile('out/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const expected=['/','/catalog','/catalog/equipment',...rows.map(p=>'/product/'+p.id)];
if(urls.length!==expected.length||new Set(urls).size!==urls.length||!expected.every(p=>urls.includes(origin+p)))throw Error('Sitemap mismatch');
const titles=new Set();
for(const p of expected){
 const html=bodyHtml(await readFile('out/'+(p==='/'?'index':p.slice(1))+'.html','utf8'));
 if(!html.includes('rel="canonical" href="'+origin+p+'"')&&!html.includes('href="'+origin+p+'" rel="canonical"'))throw Error('Canonical mismatch '+p);
 if(!/<meta name="robots" content="index, follow"/.test(html))throw Error('Indexability mismatch '+p);
 if((html.match(/<h1\b/g)||[]).length!==1)throw Error('H1 mismatch '+p);
 const title=html.match(/<title\b[^>]*>([^<]+)<\/title>/i)?.[1];
 if(!title||titles.has(title))throw Error('Missing/duplicate title '+p);titles.add(title);
}
const eqHtml=bodyHtml(await readFile('out/catalog/equipment.html','utf8'));
for(const p of rows.filter(p=>p.category_type==='equipment'))if(!eqHtml.includes('href="/product/'+p.id+'"'))throw Error('Missing static equipment link '+p.id);
for(const p of rows.filter(p=>p.category_type==='tractor'))if(!bodyHtml(cat).includes('href="/product/'+p.id+'"'))throw Error('Missing static tractor link '+p.id);
for(const path of ['admin','thank-you','product-runtime'])if(!bodyHtml(await readFile('out/'+path+'.html','utf8')).includes('noindex, nofollow'))throw Error('Utility page indexable '+path);
console.log('SEO export verified: '+expected.length+' canonical indexable URLs, crawlable category links, private routes excluded');
