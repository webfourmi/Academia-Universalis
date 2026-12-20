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

function mountFieldNotebook(root){
 const q=selector=>root.querySelector(selector);
 const levels=fieldCertainties.map(x=>`<option>${x}</option>`).join('');
 root.innerHTML=`<header><small>Biologie marine · Cycle I</small><h3>Carnet naturaliste</h3>
  <button type="button" data-field-new>Nouvelle observation</button>
  <button type="button" data-key-new>Clé de détermination</button></header>
  <section class="field-key" hidden></section>
  <p class="field-message" role="status"></p>
  <form hidden>
   <h4></h4>
   <button type="button" data-key-open>Identifier avec la clé méditerranéenne</button>
   <label>Espèce ou description courte
    <input required name="identification" maxlength="160" placeholder="Ex. Petite méduse translucide" list="field-species"></label>
   <datalist id="field-species">${Object.values(marineAtlas).map(x=>`<option value="${e(x.name)}">${e(x.scientific)}</option>`).join('')}</datalist>
   <label>Identification<select name="certainty">${levels}</select></label>
   <label>Date de l’observation<input required name="date" type="date"></label>
   <label>Lieu<input name="place" maxlength="180" placeholder="Plage, port, crique…"></label>
   <label>Profondeur en mètres<input type="number" name="depth" min="0" max="11000" step="any" inputmode="decimal" placeholder="Laisser vide si inconnue"></label>
   <label>Notes de terrain<textarea name="notes" rows="5" maxlength="6000" placeholder="Que vois-tu ? Décris la forme, le milieu, le comportement et les indices qui motivent ton identification."></textarea></label>
   <label>Photo facultative<input type="file" name="picture" accept="image/jpeg,image/png,image/webp"></label>
   <small>JPEG, PNG ou WebP. Une copie réduite est conservée sur cet appareil. Garde ton original.</small>
   <img hidden class="field-preview" alt="Aperçu de la photo">
   <button type="button" data-field-remove hidden>Retirer la photo</button>
   <p role="status"></p>
   <button type="submit">Enregistrer la fiche</button> <button type="button" data-field-cancel>Annuler</button>
  </form>
  <div class="field-filters">
   <label>Rechercher une observation<input type="search" placeholder="Espèce, lieu, date, notes…"></label>
   <label>Filtrer les identifications<select><option value="">Toutes</option>${levels}</select></label>
  </div>
  <p role="status" class="field-count"></p><div class="field-list"></div>
  <details><summary>Conserver mes observations</summary>
   <p>Les fiches et les photos restent dans ce navigateur. Avant de changer d’appareil ou d’effacer les données du site, utilise la sauvegarde complète. L’export des seules notes ne contient pas les fiches. La restauration d’une sauvegarde avec photos accepte jusqu’à 100 Mo.</p>
   <button type="button" data-field-backup>Exporter ma sauvegarde complète</button><p role="status" class="field-export"></p>
  </details>`;
 const form=q('form'),fields=form.elements,preview=q('.field-preview'),remove=q('[data-field-remove]');
 const search=q('.field-filters input'),filter=q('.field-filters select'),list=q('.field-list');
 const status=q('form [role=status]'),message=q('.field-message'),add=q('[data-field-new]');
 let editing=null,photo='',replacement='',busy=false,token=0;
 const setBusy=value=>{
  busy=value;
  form.querySelectorAll('button,input[type=file]').forEach(b=>b.disabled=value);
 };
 function displayPhoto(url){
  if(url)preview.src=url;else preview.removeAttribute('src');
  preview.hidden=!url;remove.hidden=!photo&&!replacement;
 }
 function close(){
  token++;form.hidden=true;q('[data-key-new]').hidden=false;form.reset();editing=null;photo=replacement='';displayPhoto('');
  add.hidden=false;list.hidden=false;q('.field-filters').hidden=false;q('.field-count').hidden=false;
 }
 async function start(row){
  const current=++token;
  message.textContent=status.textContent='';form.reset();editing=row;
  form.hidden=false;add.hidden=true;q('[data-key-new]').hidden=true;list.hidden=true;q('.field-filters').hidden=true;q('.field-count').hidden=true;
  q('form h4').textContent=row?'Modifier l’observation':'Nouvelle observation';
  fields.date.value=localStudyDate();
  if(row)for(const key of ['date','identification','place','depth','certainty','notes'])fields[key].value=row[key]??'';
  photo=row?.photo||'';replacement='';displayPhoto('');
  fields.identification.focus();form.scrollIntoView({block:'start'});
  if(photo){
   try{const url=await fieldReadPhoto(photo);if(current===token)displayPhoto(url);}
   catch{if(current===token)status.textContent='Photo indisponible. Retire-la ou choisis un autre fichier.';}
  }
 }
 fields.picture.onchange=async()=>{
  const file=fields.picture.files[0];if(!file)return;
  token++;setBusy(true);status.textContent='Préparation de la photo…';
  try{replacement=await fieldCompress(file);displayPhoto(replacement);status.textContent='Photo prête.';}
  catch{status.textContent='Photo illisible. Choisis une image JPEG, PNG ou WebP.';}
  finally{fields.picture.value='';setBusy(false);}
 };
 remove.onclick=()=>{token++;photo=replacement='';displayPhoto('');status.textContent='La photo sera retirée à l’enregistrement.';};
 q('[data-field-cancel]').onclick=()=>{close();add.focus();};
 add.onclick=()=>start(null);
 const keyPanel=q('.field-key');
 function identify(){
  if(busy)return;
  form.hidden=true;
  openMarineKey(keyPanel,preview,name=>{
   if(name){
    if((fields.identification.value.trim()||fields.certainty.value==='Confirmée')&&
       !confirm('Remplacer le nom et le degré de certitude par « '+name+' » au statut Probable ?'))return;
    fields.identification.value=name;fields.certainty.value='Probable';
   }
   keyPanel.hidden=true;keyPanel.replaceChildren();form.hidden=false;
   fields.identification.focus({preventScroll:true});form.scrollIntoView({block:'start'});
  });
 }
 q('[data-key-open]').onclick=identify;
 q('[data-key-new]').onclick=()=>{start(null);identify();};
 q('[data-field-backup]').onclick=async()=>{
  await backup();
  q('.field-export').textContent=v.querySelector('#backup-folder-status')?.textContent||'';
 };
 form.onsubmit=async event=>{
  event.preventDefault();if(busy)return;
  const name=fields.identification.value.trim();
  if(!name){status.textContent='Indique un nom ou un détail visible.';fields.identification.focus();return;}
  const row={id:editing?.id||crypto.randomUUID(),date:fields.date.value,identification:name,
   place:fields.place.value.trim(),depth:fields.depth.value===''?null:fields.depth.valueAsNumber,
   certainty:fields.certainty.value,notes:fields.notes.value.trim(),photo:replacement?crypto.randomUUID():photo};
  if(!validFieldRecords([row])){status.textContent='Vérifie la date et la profondeur de la fiche.';return;}
  setBusy(true);status.textContent='Enregistrement…';
  const original=editing,records=S.fieldRecords;
  try{
   if(replacement)await fieldPhotos('readwrite',store=>store.add(replacement,row.photo));
   if(records!==S.fieldRecords||original&&!records?.includes(original))throw Error('Fiche modifiée');
   const next=original?records.map(item=>item===original?row:item):[row,...(records||[])];
   if(!auditSave({fieldRecords:next}))throw Error('Stockage indisponible');
  }catch{
   if(replacement)void fieldDiscard([row.photo]);
   status.textContent='Fiche non enregistrée. Vérifie le stockage et réessaie. Le formulaire reste ouvert.';
   setBusy(false);return;
  }
  if(original?.photo&&original.photo!==row.photo)void fieldDiscard([original.photo]);
  setBusy(false);close();search.value=filter.value='';draw();
  message.textContent=original?'Observation mise à jour.':'Observation enregistrée.';
  add.focus({preventScroll:true});root.scrollIntoView({block:'start'});
 };
 function draw(){
  const all=S.fieldRecords||[],term=searchableText(search.value.trim());
  const rows=all.filter(r=>(!filter.value||r.certainty===filter.value)&&
   searchableText([r.identification,r.place,r.notes,r.date,r.date.split('-').reverse().join('/')].join(' ')).includes(term))
   .sort((a,b)=>b.date.localeCompare(a.date));
  q('.field-filters').hidden=!all.length;
  q('.field-count').textContent=!all.length?'Commence par décrire ce que tu vois, même si tu ignores encore le nom de l’espèce.':
   rows.length+' observation'+(rows.length===1?'':'s')+' sur '+all.length;
  list.replaceChildren();
  for(const row of rows){
   const card=document.createElement('article');card.className='card field-entry';
   const info=[row.date.split('-').reverse().join('/'),row.place,row.depth===null?'Profondeur inconnue':row.depth.toLocaleString('fr-FR',{maximumFractionDigits:6})+' m'].filter(Boolean);
   card.innerHTML=`<small>${e(row.certainty)}</small><h4>${e(row.identification)}</h4><p>${e(info.join(' · '))}</p>
    <p class="field-notes">${e(row.notes)}</p><button type="button" data-field-edit>Modifier</button> <button type="button" data-field-delete>Supprimer</button>`;
   if(row.photo){
    const img=new Image();img.loading='lazy';img.alt='Observation · '+row.identification;
    card.prepend(img);
    fieldReadPhoto(row.photo).then(url=>{if(img.isConnected)img.src=url;}).catch(()=>img.replaceWith('Photo indisponible'));
   }
   card.querySelector('[data-field-edit]').onclick=()=>start(row);
   card.querySelector('[data-field-delete]').onclick=()=>{
    if(!confirm('Supprimer la fiche « '+row.identification+' » et sa photo du carnet ?'))return;
    if(auditSave({fieldRecords:S.fieldRecords.filter(r=>r!==row)})){
     if(row.photo)void fieldDiscard([row.photo]);draw();message.textContent='Observation supprimée.';
    }
   };
   list.append(card);
  }
 }
 search.oninput=filter.onchange=draw;draw();
}
