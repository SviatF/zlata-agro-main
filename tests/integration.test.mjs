import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
const load=async path=>import('data:text/javascript;base64,'+Buffer.from(readFileSync(new URL(path,import.meta.url))).toString('base64'));
const {onRequest}=await load('../functions/api/[[path]].js');
function setup(){
 const sql=new DatabaseSync(':memory:');
 sql.exec(readFileSync(new URL('../schema.sql',import.meta.url),'utf8'));
 const DB={prepare(query){const statement=sql.prepare(query);const bound=(args)=>({first:async()=>statement.get(...args)||null,all:async()=>({results:statement.all(...args)}),run:async()=>({meta:{changes:Number(statement.run(...args).changes)}})});return {...bound([]),bind:(...args)=>bound(args)};}};
 const env={DB,ADMIN_LOGIN:'integration-test-admin',ADMIN_PASSWORD:'fixture-password-not-production',MEDIA:{async put(key,stream,options){const bytes=await new Response(stream).arrayBuffer();assert.ok(bytes.byteLength>0);assert.equal(options.httpMetadata.contentType,'image/webp');return {key,size:bytes.byteLength};}}};
 const request=(path,method='GET',payload,sessionCookie='',origin='https://test.invalid')=>{
  const headers={Origin:origin};if(sessionCookie)headers.Cookie=sessionCookie;
  let body;
  if(payload instanceof FormData)body=payload;else if(payload!==undefined){headers['Content-Type']='application/json';body=JSON.stringify(payload);}
  return onRequest({request:new Request('https://test.invalid/api/'+path,{method,headers,body}),env,params:{path:path.split('?')[0].split('/')},waitUntil:()=>{}});
 };
 return {sql,request};
}
test('admin authorization, CRUD, public visibility and logout on isolated SQLite',async()=>{
 const {sql,request}=setup();
 try{
  assert.equal((await request('admin/products')).status,401);
  const login=await request('admin/login','POST',{login:'integration-test-admin',password:'fixture-password-not-production'});
  assert.equal(login.status,200);
  const cookie=login.headers.get('set-cookie').split(';')[0];
  assert.match(login.headers.get('set-cookie'),/HttpOnly/);
  assert.equal((await request('admin/session','GET',undefined,cookie)).status,200);
  const create=await request('admin/products','POST',{name:'TEST tractor',category_type:'tractor',price:125000,is_active:false,gallery:[],main_image:'/media/uploads/test.webp',sort_order:1},cookie);
  assert.equal(create.status,201);
  const item=await create.json();
  assert.equal((await (await request('products')).json()).length,0);
  assert.equal((await (await request('admin/products','GET',undefined,cookie)).json()).length,1);
  const edit=await request('admin/products/'+item.id,'PATCH',{is_active:true,price:130000},cookie);
  assert.equal(edit.status,200);
  const visible=await (await request('products?id='+item.id)).json();
  assert.equal(visible[0].price,130000);assert.equal(visible[0].name,'TEST tractor');
  assert.equal((await request('admin/products/'+item.id,'PATCH',{price:-1},cookie)).status,400);
  assert.equal((await request('admin/products/'+item.id,'DELETE',undefined,cookie,'https://other.invalid')).status,403);
  const form=new FormData();form.append('file',new Blob([Uint8Array.of(82,73,70,70,0,0,0,0,87,69,66,80)],{type:'image/webp'}),'fixture.webp');
  const uploaded=await request('admin/upload','POST',form,cookie);
  assert.equal(uploaded.status,200);assert.match((await uploaded.json()).file_url,/^\/media\/uploads\/.+\.webp$/);
  assert.equal((await request('admin/products/'+item.id,'DELETE',undefined,cookie)).status,200);
  assert.equal((await (await request('products')).json()).length,0);
  assert.equal((await request('admin/logout','POST',undefined,cookie)).status,200);
  assert.equal((await request('admin/session','GET',undefined,cookie)).status,401);
 }finally{sql.close();}
});
test('conversion marker consumed once and never created on failed submission',async()=>{
 const originalFetch=globalThis.fetch;const originalStorage=globalThis.sessionStorage;
 const storage=new Map();Object.defineProperty(globalThis,'sessionStorage',{value:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)||null,removeItem:k=>storage.delete(k)},configurable:true,writable:true});
 try{
  const {sendToTelegram,consumeLeadConversion}=await load('../src/utils/telegram.js');
  assert.equal(consumeLeadConversion(),null);
  globalThis.fetch=async()=>new Response(JSON.stringify({ok:true,id:'fixture-lead'}),{status:200});
  await sendToTelegram('fixture message');
  assert.equal(consumeLeadConversion(),'fixture-lead');
  assert.equal(consumeLeadConversion(),null);
  globalThis.fetch=async()=>new Response(JSON.stringify({error:'fixture failure'}),{status:502});
  await assert.rejects(()=>sendToTelegram('fixture message'));
  assert.equal(consumeLeadConversion(),null);
 }finally{globalThis.fetch=originalFetch;Object.defineProperty(globalThis,'sessionStorage',{value:originalStorage,configurable:true,writable:true});}
});
