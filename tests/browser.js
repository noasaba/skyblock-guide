// Browser regression tests: open tests/browser.html over HTTP, no dependencies.
const frame=document.querySelector('#subject');
const output=document.querySelector('#result');
frame.addEventListener('load',()=>{
  const d=frame.contentDocument;
  const b=d.querySelector('#preview');
  let passed=0,failed=0;
  const log=[];
  const check=(condition,message)=>{if(!condition)throw new Error(message);};
  const jump=view=>b.querySelector('[data-view="'+view+'"]').click();
  const scenario=name=>b.querySelector('[data-scenario="'+name+'"]').click();
  const cell=n=>b.querySelector('.grid').children[n];
  const label=n=>cell(n)?.getAttribute('aria-label')||'';
  const click=n=>{check(cell(n)?.tagName==='BUTTON','missing button at '+n);cell(n).click();};
  const title=()=>b.querySelector('.caption').textContent;
  const status=()=>b.querySelector('#step').textContent;
  const closed=()=>b.querySelector('.scene').hidden;
  const count=()=>b.querySelectorAll('.grid .cell').length;
  const test=(name,fn)=>{try{jump('reset');fn();passed++;log.push('PASS '+name);}catch(e){failed++;log.push('FAIL '+name+': '+e.message);}};
  test('共有島の番号と配置',()=>{
    check(count()===54,'54 slots');
    [11,12,13,14,15,20,21,22,23,24].forEach((slot,i)=>check(label(slot).startsWith('空島 '+(i+1)+(i===0?' ｜':'　')),'room '+(i+1)));
    [37,39,41,43].forEach(n=>check(cell(n).tagName==='BUTTON','portal action '+n));
  });
  test('個人島未作成の送信は一覧を開かない',()=>{click(43);check(closed()&&status().includes('先に自分の個人島を作ってください'),'reject');jump('portal');check(label(37).startsWith('個人島を作る'),'still unowned');});
  test('個人島作成は閉じてから再度開く',()=>{click(37);check(closed()&&status().includes('完成'),'creation');jump('portal');check(label(37).startsWith('自分の島'),'owned');click(37);check(closed()&&status().includes('自分の島'),'travel');});
  test('招待の送信と重複の拒否',()=>{click(37);jump('portal');click(43);check(title()==='友達を招待'&&label(0).startsWith('Steve'),'online');click(0);check(closed()&&status().includes('10分以内'),'sent');jump('portal');click(43);click(0);check(closed()&&status().includes('招待済み'),'duplicate');});
  test('個人島なしでも承認、参加済みに移動',()=>{click(41);check(label(0).startsWith('Alex'),'pending');click(0);check(closed()&&status().includes('招待を承認しました'),'accepted');jump('portal');check(label(37).startsWith('個人島を作る'),'no own island required');click(39);check(label(0).startsWith('Alex'),'joined');click(0);check(closed()&&status().includes('Alex'),'visit');jump('inbox');check(label(22).startsWith('該当する人がいません'),'consumed');});
  for(const [name,slot] of [['参加中の個人島',39],['届いた招待',41],['友達を招待',43]]){
    const own=()=>{if(slot===43){click(37);jump('portal');}};
    test(name+'：空一覧と戻る',()=>{scenario('empty');own();click(slot);check(count()===54&&title()===name,'list');check(label(22)==='該当する人がいません　下の矢印で戻れます','paper');check(cell(22).getAttribute('aria-disabled')==='true','non-action');check(!label(45)&&!label(53),'no paging');click(22);check(!closed()&&title()===name,'paper does not navigate');click(49);check(title().startsWith('空島を選ぶ'),'back');});
    test(name+'：46件の前後ページと戻る',()=>{scenario('many');own();click(slot);check([...Array(45).keys()].every(n=>label(n))&&!label(45)&&label(53)==='次へ','first');const first=label(0);click(53);check(label(0).includes('46')&&!label(1)&&label(45)==='前へ'&&!label(53),'last');click(45);check(label(0)===first&&label(53)==='次へ','previous');click(49);click(slot);check(label(0)===first&&!label(45),'reopen first');});
  }
  test('45件ちょうど：次へなし',()=>{scenario('many');click(41);click(53);click(0);jump('inbox');check([...Array(45).keys()].every(n=>label(n))&&!label(53),'exact boundary');});
  test('島のメニューは移動後に明示的に開く',()=>{click(11);check(closed(),'travel closes');jump('island');check(count()===9,'9 slots');[0,2,4,6,7,8].forEach(n=>check(label(n),'slot '+n));click(7);check(title().startsWith('空島を選ぶ'),'door');});
  test('復旧キットとホーム、ロビー',()=>{jump('island');click(2);check(closed()&&status().includes('4枠')&&status().includes('10分'),'rescue');jump('island');click(0);check(closed()&&status().includes('/home'),'home');jump('island');click(8);check(closed()&&status().includes('ロビーへ戻りました'),'hub');});
  test('BentoBoxへの操作説明',()=>{jump('island');click(4);check(closed()&&status().includes('/island team'),'team');jump('island');click(6);check(closed()&&status().includes('/island settings'),'settings');});
  test('リセットとキーボード用フォーカス',()=>{scenario('many');click(37);jump('reset');check(label(37).startsWith('個人島を作る'),'reset owned');click(41);check(label(0).startsWith('Alex'),'reset scenario');cell(0).focus();check(cell(0).getAttribute('aria-current')==='true'&&d.activeElement===cell(0),'focus');});
  output.textContent=log.join('\n')+'\n\n'+passed+' passed, '+failed+' failed';
  output.dataset.status=failed?'failed':'passed';
},{once:true});
