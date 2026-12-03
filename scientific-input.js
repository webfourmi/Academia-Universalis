const scientificSymbols = [
  ['Opérations','+ − × ÷ ± = ≠ ≤ ≥'],
  ['Lettres grecques','α β γ δ ε θ λ μ π ρ σ τ φ ψ ω Δ Ω'],
  ['Ensembles','∈ ∉ ⊂ ∪ ∩ ℕ ℤ ℚ ℝ ∅'],
  ['Logique','∀ ∃ ⇒ ⇔ ¬ ∧ ∨'],
  ['Analyse','∫ ∑ ∏ ∂ lim ∞'],
  ['Fonctions','sin cos tan ln exp']
];

const scientificTemplates = [
  ['Fraction', [['Numérateur','a'],['Dénominateur','b']],([a,b])=>`\\frac{${a}}{${b}}`],
  ['Puissance', [['Base','x'],['Exposant','n+1']],([a,b])=>`{${a}}^{${b}}`],
  ['Indice', [['Base','u'],['Indice','n+1']],([a,b])=>`{${a}}_{${b}}`],
  ['Racine', [['Degré','2'],['Radicande','x']],([a,b])=>a==='2'?`\\sqrt{${b}}`:`\\sqrt[${a}]{${b}}`],
  ['Intégrale', [['Borne basse','0'],['Borne haute','1'],['Intégrande','f(x)'],['Variable','x']],
    ([a,b,c,d])=>`\\int_{${a}}^{${b}} ${c}\\,\\mathrm{d}${d}`],
  ['Somme', [['Indice de départ','i=1'],['Borne haute','n'],['Terme','a_i']],([a,b,c])=>`\\sum_{${a}}^{${b}} ${c}`],
  ['Vecteur', [['Nom','v']],([a])=>`\\vec{${a}}`],
  ['Matrice', [['Lignes séparées par ;, valeurs par virgule','1, 0; 0, 1']],
    ([a])=>`\\begin{pmatrix}${a.split(';').map(row=>row.split(',').join(' & ')).join(' \\\\ ')}\\end{pmatrix}`],
  ['Système', [['Équations séparées par ;','x+y=3; x-y=1']],
    ([a])=>`\\begin{cases}${a.split(';').join(' \\\\ ')}\\end{cases}`],
  ['LaTeX', [['Expression LaTeX','\\frac{a}{b}']],([a])=>a]
];

function renderScientificText(container,text) {
  container.replaceChildren();
  const raw=String(text??'');
  const formulas=/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  let position=0;
  for(const match of raw.matchAll(formulas)){
    const expression=match[1]??match[2];
    container.append(document.createTextNode(raw.slice(position,match.index)));
    const part=document.createElement('span');
    part.className='scientific-expression';
    if(typeof katex!=='undefined'&&expression.length<=1600){
      try{katex.render(expression,part,{trust:false,maxExpand:200,maxSize:8,throwOnError:false,displayMode:match[2]!==undefined});}
      catch{part.textContent=match[0];}
    }else part.textContent=match[0];
    container.append(part);
    position=match.index+match[0].length;
  }
  container.append(document.createTextNode(raw.slice(position)));
}

const scientificEditors=new WeakMap();

function renderScientificMarkup(container) {
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
  const nodes=[];
  while(walker.nextNode())if(/\\[([]/.test(walker.currentNode.data))nodes.push(walker.currentNode);
  for (const node of nodes){
    const wrapper=document.createElement('span');
    renderScientificText(wrapper,node.data);
    node.replaceWith(wrapper);
  }
}


function installScientificInput(field) {
  const native=field instanceof HTMLTextAreaElement;
  const annotation=field.matches?.('.annotation-editor[contenteditable=true]');
  if((!native&&!annotation)||field.readOnly||scientificEditors.has(field))return;
  const panel=document.createElement('details');
  panel.className='scientific-input';
  panel.innerHTML=`<summary>Clavier scientifique</summary>
    <div class="scientific-tools"></div>
    <details class="scientific-builder"><summary>Construire une formule</summary>
      <label>Structure <select>${scientificTemplates.map(([label],i)=>`<option value="${i}">${label}</option>`).join('')}</select></label>
      <div data-formula-fields></div><div class="scientific-preview" data-formula-preview></div>
      <button type="button" data-formula-insert>Insérer la formule</button>
    </details>
    <div class="scientific-preview" data-text-preview></div><p aria-live="polite" aria-atomic="true" data-keyboard-status></p>`;
  const tools=panel.querySelector('.scientific-tools');
  const builder=panel.querySelector('.scientific-builder');
  const select=builder.querySelector('select');
  const inputs=builder.querySelector('[data-formula-fields]');
  const formulaPreview=builder.querySelector('[data-formula-preview]');
  const textPreview=panel.querySelector('[data-text-preview]');
  const keyboardStatus=panel.querySelector('[data-keyboard-status]');
  let start=0,end=0,selectionKnown=false,annotationRange;
  const rememberSelection=()=>{
    if(native){
      start=field.selectionStart;end=field.selectionEnd;selectionKnown=true;
    }else{
      const selection=window.getSelection();
      if(selection?.rangeCount&&field.contains(selection.anchorNode)&&field.contains(selection.focusNode))
        annotationRange=selection.getRangeAt(0).cloneRange();
    }
  };
  const expression=()=>{
    const definition=scientificTemplates[Number(select.value)];
    return definition[2]([...inputs.querySelectorAll('input')].map(input=>input.value||input.placeholder));
  };
  const renderFormula=()=>renderScientificText(formulaPreview,'\\('+expression()+'\\)');
  const renderText=()=>{
    if(!panel.open)return;
    const text=native?field.value:field.innerText;
    textPreview.hidden=!/\\[([]/.test(text);
    if(!textPreview.hidden)renderScientificText(textPreview,text);
  };
  const insert=text=>{
    if(field.hidden||field.readOnly||field.disabled)return;
    if(native){
      if(!selectionKnown)start=end=field.value.length;
      const length=field.value.length-(end-start)+text.length;
      if(field.maxLength>=0&&length>field.maxLength){
        keyboardStatus.textContent='La réponse est trop longue pour ajouter ce symbole.';
        return;
      }
      field.setRangeText(text,start,end,'end');
      field.focus({preventScroll:true});
    }else{
      const range=annotationRange&&field.contains(annotationRange.commonAncestorContainer)?annotationRange:document.createRange();
      if(range!==annotationRange){range.selectNodeContents(field);range.collapse(false);}
      range.deleteContents();
      const node=document.createTextNode(text);
      range.insertNode(node);
      range.setStartAfter(node);range.collapse(true);
      field.focus({preventScroll:true});
      const selection=window.getSelection();
      selection.removeAllRanges();selection.addRange(range);
    }
    rememberSelection();
    field.dispatchEvent(new Event('input',{bubbles:true}));
    keyboardStatus.textContent='Insertion effectuée.';
  };
  const drawSymbols=()=>{
    for(const [category,symbols] of scientificSymbols){
      const group=document.createElement('details');
      const heading=document.createElement('summary');
      heading.textContent=category;
      const buttons=document.createElement('div');
      for(const symbol of symbols.split(' ')){
        const button=document.createElement('button');
        button.type='button';
        button.textContent=symbol;
        button.onclick=()=>insert(symbol);
        buttons.append(button);
      }
      group.append(heading,buttons);
      tools.append(group);
    }
  };
  const drawBuilder=()=>{
    inputs.replaceChildren();
    for(const [title,placeholder] of scientificTemplates[Number(select.value)][1]){
      const label=document.createElement('label'),input=document.createElement('input');
      input.type='text';input.placeholder=placeholder;input.maxLength=220;
      label.append(title,input);inputs.append(label);
    }
    if(selectionKnown&&end>start){
      const first=inputs.querySelector('input');
      first.value=field.value.slice(start,end).slice(0,first.maxLength);
    }
    renderFormula();
  };
  select.onchange=drawBuilder;
  inputs.oninput=renderFormula;
  builder.ontoggle=()=>{if(builder.open)drawBuilder();};
  builder.querySelector('[data-formula-insert]').onclick=()=>insert('\\('+expression()+'\\)');
  field.addEventListener('focus',rememberSelection);
  field.addEventListener('blur',rememberSelection);
  field.addEventListener('select',rememberSelection);
  if(annotation){field.addEventListener('keyup',rememberSelection);field.addEventListener('pointerup',rememberSelection);}
  field.addEventListener('input',()=>{rememberSelection();renderText();});
  panel.ontoggle=()=>{if(panel.open&&!tools.childElementCount)drawSymbols();renderText();};
  const label=field.closest('label');
  if(label)label.after(panel);
  else field.before(panel);
  scientificEditors.set(field,panel);
  panel.hidden=field.hidden||field.disabled;
}

function watchScientificInputs(view) {
  const update=field=>{
    if(!field.matches?.('textarea,.annotation-editor[contenteditable=true]'))return;
    if(!scientificEditors.has(field))installScientificInput(field);
    const editor=scientificEditors.get(field);
    if(editor)editor.hidden=field.hidden||field.disabled||field.readOnly;
  };
  const scan=root=>{
    if(!root.isConnected)return;
    update(root);
    root.querySelectorAll?.('textarea,.annotation-editor[contenteditable=true]').forEach(update);
  };
  scan(view);
  new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='attributes')update(record.target);
      else record.addedNodes.forEach(scan);
    }
  }).observe(view,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','disabled','readonly']});
}
