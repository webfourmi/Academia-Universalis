const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium,devices}=require('playwright');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  const base=process.env.CAMPUS_URL||'http://localhost:8765/';
  const key='au-startup-recovery-1';
  async function visit(raw){
    const context=await browser.newContext({...devices['Pixel 7'],acceptDownloads:true});
    await context.addInitScript(raw=>{
      if(localStorage.getItem('au')===null)localStorage.setItem('au',raw);
    },raw);
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base);
    return {context,page,errors};
  }
  try{
    const good=JSON.stringify({done:{'exercice':true},notes:{memo:'Garder mes notes < 3'},hours:6,history:{cours:true},extraLegacy:'à conserver'});
    {
      const {context,page,errors}=await visit(good);
      assert.equal(await page.locator('#campus-storage-notice').count(),0);
      assert.equal(await page.evaluate(()=>localStorage.getItem('au')),good);
      assert.equal(await page.evaluate(()=>S.notes.memo),'Garder mes notes < 3');
      assert.deepEqual(errors,[]);
      await context.close();
    }
    const partial=JSON.stringify({done:{'exercice':true,incorrect:null},notes:{memo:'Intacte',incorrect:42},hours:6,
      studyJournal:{ancienFormat:true},quizEvidence:[],studySession:{minutes:'erroné'},extraLegacy:'garder'});
    {
      const {context,page,errors}=await visit(partial);
      const note=page.locator('#campus-storage-notice');
      assert.match(await note.innerText(),/données locales sont illisibles/);
      assert.equal(await page.evaluate(()=>localStorage.getItem('au')),partial);
      assert.deepEqual(await page.evaluate(()=>[S.notes,S.done,S.studyJournal,S.studySession,S.extraLegacy]),
        [{memo:'Intacte'},{exercice:true},undefined,undefined,'garder']);
      const downloadPromise=page.waitForEvent('download');
      await note.getByRole('button',{name:'Télécharger les données d’origine'}).click();
      const download=await downloadPromise;
      assert.equal(await fs.readFile(await download.path(),'utf8'),partial);
      await page.locator('#desk-hours').selectOption('10');
      const written=await page.evaluate(key=>({raw:localStorage.getItem(key),state:JSON.parse(localStorage.getItem('au'))}),key);
      assert.equal(written.raw,partial);
      assert.deepEqual(written.state,{done:{exercice:true},notes:{memo:'Intacte'},hours:10,extraLegacy:'garder'});
      await page.reload();
      assert.equal(await page.locator('#campus-storage-notice').count(),0);
      await page.evaluate(()=>go(15));
      await page.getByText('Copies de récupération des données locales',{exact:true}).click();
      await page.getByRole('button',{name:'Télécharger la copie 1'}).waitFor();
      assert.deepEqual(errors,[]);
      await context.close();
    }
    for(const raw of ['{','"ancienne valeur"','[]']){
      const {context,page,errors}=await visit(raw);
      assert.deepEqual(await page.evaluate(()=>S),{done:{},notes:{},hours:6});
      assert.equal(await page.evaluate(()=>localStorage.getItem('au')),raw);
      assert.deepEqual(errors,[]);
      await context.close();
    }
    {
      const {context,page,errors}=await visit('{');
      const guard=await page.evaluate(()=>{
        const make = initial => {
          const values=new Map([['au',initial]]);
          return {get length(){return values.size;},getItem:key=>values.get(key)??null,setItem(key,value){
            if(key.startsWith('au-startup-recovery-'))throw Error('quota de test');
            values.set(key,value);
          }};
        };
        const before=make('{');
        let refused=false,race=false;
        try{writeCampusState(before,{original:'{'},{done:{},notes:{},hours:6});}catch{refused=true;}
        const changed=make('{}');
        try{writeCampusState(changed,{original:'{'},{done:{},notes:{},hours:6});}catch{race=true;}
        return [refused,before.getItem('au'),race,changed.getItem('au')];
      });
      assert.deepEqual(guard,[true,'{',true,'{}']);
      assert.deepEqual(errors,[]);
      await context.close();
    }
    console.log('Stockage local : état valide intact, lecture dégradée, copie octet pour octet et refus sans espace.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
