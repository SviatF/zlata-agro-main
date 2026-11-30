import thumbnails from './card-thumbnails.json';
export function cardPhoto(src){return thumbnails[src]||src;}
export function recoverPhoto(event,original,fallback='/placeholder.svg'){
  const img=event.currentTarget||event.target;
  if(img.getAttribute('src')===cardPhoto(original)&&cardPhoto(original)!==original&&original){img.src=original;return;}
  if(img.getAttribute('src')!==fallback){img.src=fallback;img.onerror=null;return;}
  img.onerror=null;
}
export async function optimizeUpload(file){
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||typeof createImageBitmap!=='function')return file;
  let bitmap;
  try{
    bitmap=await createImageBitmap(file);
    const scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',0.9));
    if(!blob||blob.type!=='image/webp'||(scale===1&&blob.size>=file.size))return file;
    return new File([blob],file.name.replace(/\.[^.]+$/,'')+'.webp',{type:'image/webp'});
  }catch{return file;}finally{bitmap?.close();}
}
