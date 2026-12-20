// Les fiches font partie de la sauvegarde générale. Les photos sont stockées à part
// pour ne pas recopier des images dans localStorage à chaque modification d’une note.
const fieldLimits={id:36,date:10,place:180,identification:160,certainty:20,notes:6000,photo:36};
const fieldCertainties=['À identifier','Probable','Confirmée'];
const fieldKey=s=>typeof s==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(s);
function validFieldRecords(rows){
 if(rows===undefined)return true;
 const seen=new Set();
 return Array.isArray(rows)&&rows.every(r=>{
  if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).length!==8||
     !Object.entries(fieldLimits).every(([key,len])=>typeof r[key]==='string'&&r[key].length<=len)||
     !fieldKey(r.id)||seen.has(r.id)||!fieldCertainties.includes(r.certainty)||
     !r.identification.trim()||!/^\d{4}-\d\d-\d\d$/.test(r.date)||
     !Number.isFinite(Date.parse(r.date))||new Date(r.date).toISOString().slice(0,10)!==r.date||
     !(r.depth===null||(Number.isFinite(r.depth)&&r.depth>=0&&r.depth<=11000))||
     (r.photo!==''&&!fieldKey(r.photo)))return false;
  seen.add(r.id);return true;
 });
}
function fieldPhotos(mode,work){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('academia-naturaliste',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('photos');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result;
   try{
    const tx=db.transaction('photos',mode);
    let result;
    tx.oncomplete=()=>{db.close();resolve(result);};
    tx.onabort=()=>{db.close();reject(tx.error);};
    result=work(tx.objectStore('photos'));
   }catch(error){db.close();reject(error);}
  };
 });
}
async function fieldReadPhoto(id){
 const request=await fieldPhotos('readonly',store=>store.get(id));
 if(!request.result)throw Error('Photo introuvable');
 return request.result;
}
async function fieldSnapshot(data){
 const rows=data.fieldRecords;
 if(!rows?.some(r=>r.photo))return data;
 const images={};
 for(const id of new Set(rows.map(r=>r.photo).filter(Boolean)))images[id]=await fieldReadPhoto(id);
 return {...data,fieldImages:images};
}
function fieldBackupValid(data){
 if(!validFieldRecords(data.fieldRecords))return false;
 const ids=new Set((data.fieldRecords||[]).map(r=>r.photo).filter(Boolean)),images=data.fieldImages;
 if(images===undefined)return ids.size===0;
 return images!==null&&typeof images==='object'&&!Array.isArray(images)&&Object.keys(images).length===ids.size&&
  [...ids].every(id=>Object.hasOwn(images,id)&&typeof images[id]==='string'&&images[id].length<=180000&&
    /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(images[id]));
}
async function fieldRestoreImages(data){
 if(!data.fieldImages)return [];
 // Ne jamais écraser une photo que la copie de secours pourrait encore référencer.
 const keys=new Map();
 for(const [id,url] of Object.entries(data.fieldImages)){
  const image=new Image();image.src=url;await image.decode();
  if(image.naturalWidth>960||image.naturalHeight>960)throw Error('Dimensions invalides');
  keys.set(id,crypto.randomUUID());
 }
 if(keys.size)await fieldPhotos('readwrite',store=>{
  for(const [id,key] of keys)store.add(data.fieldImages[id],key);
 });
 for(const row of data.fieldRecords||[])if(row.photo)row.photo=keys.get(row.photo);
 delete data.fieldImages;
 return [...keys.values()];
}
async function fieldDiscard(ids){
 if(!ids.length)return;
 try{
  const prior=JSON.parse(localStorage.getItem('au-before-restore')||'{}');
  const current=JSON.parse(localStorage.getItem('au')||'{}');
  const keep=new Set([...(prior.fieldRecords||[]),...(current.fieldRecords||[])].map(r=>r.photo));
  await fieldPhotos('readwrite',store=>{for(const id of ids)if(id&&!keep.has(id))store.delete(id);});
 }catch{/* En cas de doute, garder la copie. */}
}
async function fieldCompress(file){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type))throw Error('Choisis une photo JPEG, PNG ou WebP.');
 const img=await createImageBitmap(file);
 try{
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  for(const limit of [960,760,560,400]){
   const ratio=Math.min(1,limit/Math.max(img.width,img.height));
   canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));
   ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const url=canvas.toDataURL('image/jpeg',.78);
   if(url.startsWith('data:image/jpeg;base64,')&&url.length<=180000)return url;
  }
  throw Error('Image trop volumineuse.');
 }finally{img.close();}
}
