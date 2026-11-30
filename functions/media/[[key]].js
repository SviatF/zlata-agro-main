export async function onRequestGet({env,params,request}) {
  const key=(params.key||[]).join('/');
  if(!/^(?:uploads|imported)\/[a-zA-Z0-9._-]+$/.test(key))return new Response('Not found',{status:404});
  const range=request.headers.get('Range');
  const options=range?{range:request.headers}:undefined;
  const obj=await env.MEDIA.get(key,options);
  if(!obj)return new Response('Not found',{status:404});
  const headers=new Headers();obj.writeHttpMetadata(headers);
  headers.set('etag',obj.httpEtag);headers.set('x-content-type-options','nosniff');headers.set('cache-control','public, max-age=31536000, immutable');headers.set('accept-ranges','bytes');
  if(range&&obj.range&&typeof obj.range.offset==='number'&&typeof obj.range.length==='number'){
    const {offset,length}=obj.range;
    headers.set('content-range','bytes '+offset+'-'+(offset+length-1)+'/'+obj.size);
    headers.set('content-length',String(length));
    return new Response(obj.body,{status:206,headers});
  }
  headers.set('content-length',String(obj.size));return new Response(obj.body,{headers});
}
