// Inventory training only: all names, counts and results are simulated.
(() => {
  const board=document.querySelector('#preview');
  const scene=board.querySelector('.scene');
  const caption=board.querySelector('.caption');
  const grid=board.querySelector('.grid');
  const step=board.querySelector('#step');
  const tip=board.querySelector('.tip');
  const icons={grass:'Grass_Block',sapling:'oak_sapling',door:'oak_door',map:'map',book:'writable_book',head:'Player_Head',chest:'Chest',compass:'compass_19',settings:'comparator',arrow:'arrow',paper:'paper.svg'};
  const PAGE_SIZE=45;
  const names=prefix=>Array.from({length:46},(_,i)=>prefix+String(i+1).padStart(2,'0'));
  let owned,pending,joined,online,sent,island,scenario;
  function reset(kind='normal'){
    scenario=kind; owned=false; island=null; sent=new Set();
    pending=new Set(kind==='many'?names('Host'):kind==='normal'?['Alex']:[]);
    joined=new Set(kind==='many'?names('Member'):[]);
    online=kind==='many'?names('Guest'):kind==='normal'?['Steve']:[];
    render('portal');
  }
  function close(message){render('closed',message);}
  function enter(name,message=''){
    island=name;
    close((message?message+' ':'')+name+'に移動しました（練習）。ゲームでは棒または /menu で島のメニューを開きます。');
  }
  function render(view,message,page=0,focus=true){
    const items=new Map();
    const add=(index,icon,name,hint,action,count=1)=>items.set(index,{icon,name,hint,action,count});
    const portal=()=>render('portal');
    let title,initial;
    if(view==='portal'){
      title='空島を選ぶ ｜ 同じ番号で合流'; initial=11;
      message??='草ブロックは①、苗木の数字は②〜⑩です。招待が届いた人は5段目の本を押してください。人数は練習用の表示です。';
      [11,12,13,14,15,20,21,22,23,24].forEach((slot,index)=>{
        const number=index+1;
        add(slot,index?'sapling':'grass','空島 '+number+(index?'':' ｜ いつもの島'),[3,2,0,1,0,0,1,0,0,0][index]+'人がプレイ中 ｜ クリックで参加',()=>enter('空島 '+number),number);
      });
      add(37,'door',owned?'自分の島':'個人島を作る',owned?'自分の島に移動':'1人1島 ｜ 無料',()=>{
        if(owned)return enter('自分の島');
        owned=true;
        close('個人島を作っています。完成したらお知らせします。練習では完成までの待ち時間を省略します。島の完成後に /my を開き直すか /my home を使ってください。');
      });
      add(39,'map','参加中の個人島','友達の島へ移動',()=>render('joined'));
      add(41,'book','届いた招待','承認して参加',()=>render('inbox'));
      add(43,'head','友達を招待','オンラインの人を選ぶ',()=>render('send'));
    }else if(view==='island'){
      title='みんなの空島 ｜ 移動と復旧'; initial=2;
      message??='棒で開く島のメニューです。チェストは資源の復旧、ドアは島の選択、コンパスはロビーに戻るときに使います。';
      add(0,'grass','みんなの島へ','仲間と同じ島のホームに移動',()=>close('今いる島のホームへ移動します。チャットなら /home です。'));
      add(2,'chest','復旧キットを受け取る','苗木・土・水・溶岩 ｜ 島全体で10分に1回',()=>close('参加中の島の地上で持ち物を4枠空けてください。苗木1本、土2個、水と溶岩のバケツ各1個。島全体で10分に1回（再起動後も制限は継続）です。練習では実際の配布はありません。'));
      add(4,'head','島の仲間','チームを確認する',()=>close('ゲームでは /island team を実行し、BentoBoxのチーム画面を開きます。その先の画面は練習対象外です。'));
      add(6,'settings','島の設定','訪問者やブロックの保護を確認',()=>close('ゲームでは /island settings を実行します。BentoBox側の権限や設定により操作できる項目が異なります。'));
      add(7,'door','個人島と招待','島を選ぶ・友達を招待する',portal);
      add(8,'compass','ロビーへ','安全な案内所に戻る',()=>{island=null;close('ロビーへ戻りました（練習）。島を選ぶには /my、棒、または光の門を使います。');});
    }else if(view!=='closed'){
      if(view==='send'&&!owned){
        close('先に自分の個人島を作ってください。ゲームでは一覧を開かず、チャットにこのメッセージが表示されます。/my を開き直してドアを選びます。');return;
      }
      title={joined:'参加中の個人島',inbox:'届いた招待',send:'友達を招待'}[view];
      const choices=view==='joined'?[...joined]:view==='inbox'?[...pending]:online;
      const hint={joined:'移動する',inbox:'承認して参加する',send:'10分間有効の招待を送る'}[view];
      choices.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).forEach((name,index)=>{
        add(index,'head',name,hint,()=>{
          if(view==='joined')enter(name+' さんの島');
          else if(view==='inbox'){
            pending.delete(name);joined.add(name);
            enter(name+' さんの島','招待を承認しました。実際の移動は着地点や参加条件によって失敗する場合があります。');
          }else if(sent.has(name))close('招待済み、または招待できない相手です。');
          else{sent.add(name);close(name+' さんを招待しました。相手は10分以内に「届いた招待」から承認します（練習）。');}
        });
      });
      if(!choices.length)add(22,'paper','該当する人がいません','下の矢印で戻れます',null);
      if(page>0)add(45,'arrow','前へ','',()=>render(view,undefined,page-1));
      add(49,'arrow','戻る','空島を選ぶ',portal);
      if(choices.length>(page+1)*PAGE_SIZE)add(53,'arrow','次へ','',()=>render(view,undefined,page+1));
      const explanation={joined:'島主の顔を押すと、その個人島に移動します。',inbox:'島主の顔を押すと招待を承認します。',send:'オンラインの相手を選んで招待します。'}[view];
      message??=choices.length?explanation+'（練習用：'+(page+1)+' / '+Math.ceil(choices.length/PAGE_SIZE)+'ページ）':'該当する人がいません。下の矢印で戻れます。';
      initial=items.has(0)?0:choices.length?49:22;
    }
    step.textContent=message;
    scene.hidden=view==='closed';
    for(const button of board.querySelectorAll('[data-view]'))if(button.dataset.view!=='reset')button.setAttribute('aria-pressed',String(button.dataset.view===view));
    for(const button of board.querySelectorAll('[data-scenario]'))button.setAttribute('aria-pressed',String(button.dataset.scenario===scenario));
    grid.replaceChildren();
    if(view==='closed'){
      caption.textContent='';tip.querySelector('b').textContent='';tip.querySelector('span').textContent='';
      if(focus)step.focus({preventScroll:true});return;
    }
    caption.textContent=title;
    function describe(index){
      grid.querySelector('[aria-current]')?.removeAttribute('aria-current');
      grid.children[index].setAttribute('aria-current','true');
      tip.querySelector('b').textContent=items.get(index).name;
      tip.querySelector('span').textContent=items.get(index).hint;
    }
    for(let index=0;index<(view==='island'?9:54);index++){
      const item=items.get(index);
      const cell=document.createElement(item?'button':'span');
      cell.className='cell';
      if(item){
        cell.type='button';
        const img=document.createElement('img');
        img.src='items/'+icons[item.icon]+(item.icon==='paper'?'':'.png');img.alt='';img.draggable=false;
        cell.append(img);
        if(item.count>1){const count=document.createElement('b');count.textContent=item.count;cell.append(count);}
        cell.setAttribute('aria-label',item.name+(item.hint?'　'+item.hint:''));
        if(!item.action)cell.setAttribute('aria-disabled','true');
        cell.onpointerenter=cell.onfocus=()=>describe(index);
        cell.onclick=()=>{describe(index);item.action?.();};
      }
      grid.append(cell);
    }
    describe(initial);
    if(focus)caption.focus({preventScroll:true});
  }
  for(const button of board.querySelectorAll('[data-view]'))button.onclick=()=>{
    const view=button.dataset.view;
    if(view==='reset')reset();
    else if(view==='island'){island??='空島 1';render('island');}
    else render(view);
  };
  for(const button of board.querySelectorAll('[data-scenario]'))button.onclick=()=>reset(button.dataset.scenario);
  // Opening the preview must not steal focus from other guide pages.
  scenario='normal';owned=false;island=null;pending=new Set(['Alex']);joined=new Set();online=['Steve'];sent=new Set();
  render('portal',undefined,0,false);
  for(const jump of board.querySelectorAll('.jump'))jump.hidden=false;
})();
