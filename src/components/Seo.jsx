import Head from 'next/head';
const site='https://zlataagro.com.ua';
const defaultTitle='Zlata Agro — Мінітрактори й агротехніка України';
const defaultDescription='Zlata Agro — офіційні дилери мінітракторів і навісного обладнання. Великий вибір, гарантія, trade-in програма, доставка по всій Україні.';
const defaultImage='/media/imported/home-hero-1.webp';
const absolute=u=>typeof u==='string'&&u.startsWith('/')?site+u:u;
const isImage=u=>typeof u==='string'&&!/\.mp4(?:[?#]|$)/i.test(u);
export default function Seo({title=defaultTitle,description=defaultDescription,path='/',image=defaultImage,noindex=false,product}){
  const canonical=site+path;
  const imageUrl=absolute(image||defaultImage);
  const org={'@type':'Organization','@id':site+'/#organization',name:'Zlata Agro',url:site+'/',telephone:'+380971170854'};
  const website={'@type':'WebSite','@id':site+'/#website',name:'Zlata Agro',url:site+'/',inLanguage:'uk',publisher:{'@id':org['@id']}};
  const graph=[];
  if(!noindex&&path==='/')graph.push(org,website);
  if(!noindex&&path!=='/'){
    const crumbs=[{'@type':'ListItem',position:1,name:'Головна',item:site+'/'},{'@type':'ListItem',position:2,name:'Каталог техніки',item:site+'/catalog'}];
    if(product)crumbs.push({'@type':'ListItem',position:3,name:product.name,item:canonical});
    graph.push({'@type':'BreadcrumbList',itemListElement:crumbs});
  }
  if(!noindex&&product){
    const photos=[...new Set([product.main_image,...(product.gallery||[])].filter(isImage).map(absolute))];
    const node={'@type':'Product','@id':canonical+'#product',url:canonical,name:product.name,description:product.description||description,sku:product.id,image:photos.length?photos:undefined,brand:product.brand?{'@type':'Brand',name:product.brand}:undefined};
    if(product.price!==null&&product.price!==''&&product.price!==undefined&&Number.isFinite(Number(product.price))&&Number(product.price)>0)node.offers={'@type':'Offer',price:Number(product.price),priceCurrency:'UAH',url:canonical,seller:{'@id':org['@id']}};
    graph.push(org,node);
  }
  const schema=graph.length?{'@context':'https://schema.org','@graph':graph}:null;
  return <Head>
    <title>{title}</title><meta name="description" content={description}/>
    <meta name="keywords" content="мінітрактор купити, трактор ціна Україна, навісне обладнання, агротехніка, Forte, ДМТЗ, Скаут, Dongfeng, trade-in трактор"/>
    <meta name="robots" content={noindex?'noindex, nofollow':'index, follow'}/>
    <link rel="canonical" href={canonical}/>
    <meta property="og:type" content={product?'product':'website'}/><meta property="og:url" content={canonical}/>
    <meta property="og:site_name" content="Zlata Agro"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:image" content={imageUrl}/><meta property="og:locale" content="uk_UA"/>
    <meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={imageUrl}/>
    {schema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}
  </Head>;
}
