const notice=document.querySelector('#notice');
let timer;
for (const row of document.querySelectorAll('.cmd')) {
  const code=row.querySelector('code');
  const button=document.createElement('button');
  button.textContent='コピー';
  button.setAttribute('aria-label',code.textContent+' をコピー');
  button.onclick=async()=>{
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      notice.textContent='コピーしました　'+code.textContent;
    } catch {
      window.getSelection().selectAllChildren(code);
      notice.textContent='選択したコマンドを手動でコピーしてください';
    }
    timer=setTimeout(()=>{notice.textContent=''},2500);
  };
  row.append(button);
}

// Original 16 × 16 illustrations for the menu rehearsal.
const pixels={
  grass:[
    ['563426','M1 5h14v8h-2v1h-3v1H6v-1H3v-1H1z'],
    ['ad734c','M1 6h7v8H6v-1H3v-1H1z'],
    ['79442f','M2 9h2v2H2zM6 11h1v2H6zM10 10h2v2h-2z'],
    ['d8a279','M4 10h1v1H4zM6 9h1v1H6z'],
    ['367333','M1 4h14v4h-2v1h-2v2h-1V9H6v1H5V8H1z'],
    ['60a940','M1 4h7v4H6v1H5V7H1z'],
    ['94d25a','M1 4h2V3h3V2h4v1h3v1h2v1h-3v1H9v1H7V6H4V5H1z'],
    ['c6ed78','M4 4h2v1H4zM9 3h1v1H9zM8 5h2v1H8z']
  ],
  sapling:[
    ['513122','M7 4h2v5h2V7h1v3h-2v1H9v4H7v-4H5V9H3V8h3v2h1z'],
    ['b78647','M7 11h1v3H7z'],
    ['254922','M5 3h1V1h4v2h1v3H9v2H7V6H5zM1 6h4v1h1v3H2V9H1zM10 6h2V5h3v3h-1v1h-4zM3 11h4v2H3zM9 10h4v2H9z'],
    ['5c962a','M5 3h2V1h3v3H9v2H7V5H5zM1 6h3v1h1v2H2V8H1zM11 6h1V5h3v2h-2v1h-2zM3 11h3v1H3zM10 10h2v1h-2z'],
    ['adde52','M7 2h2v1H7zM2 6h1v2H2zM12 5h2v1h-2zM6 4h1v1H6z']
  ],
  door:[
    ['4b301a','M3 1h10v14H3z'],['d5a65b','M4 2h8v12H4z'],
    ['966233','M4 13h7V2h1v12H4zM5 9h5v3H5z'],
    ['4b301a','M5 3h2v2H5zM8 3h2v2H8zM5 6h2v2H5zM8 6h2v2H8zM10 8h2v2h-2z'],
    ['ffe08a','M4 2h7v1H4zM5 12h5v1H5zM10 8h1v1h-1z']
  ],
  map:[
    ['5d472c','M1 3h4V2h2v1h4V2h4v11h-4v1H7v-1H5v1H1z'],
    ['efd392','M2 4h3V3h1v1h5V3h3v9h-4v1H8v-1H5v1H2z'],
    ['fff6d5','M2 4h2v8H2zM11 4h2v8h-2z'],['bea36b','M6 4h1v8H6zM10 4h1v8h-1z'],
    ['779c67','M3 6h3V5h2v2H6v2H3zM9 9h3v2H9z'],['659dbd','M5 10h2V8h2v3H5z'],
    ['cf3729','M10 5h1v1h1V5h1v1h-1v1h1v1h-1V7h-1v1h-1V7h1V6h-1z']
  ],
  book:[
    ['371e1b','M1 3h2V2h9v1h1v11H2v-1H1z'],['942b23','M2 3h9v7H3v1H2z'],
    ['d44935','M3 3h1v7H3zM4 3h7v1H4z'],['ffe89f','M2 4h2v1H2zM2 8h2v1H2zM3 11h9v2H3z'],
    ['656983','M5 10h1V8h1V6h1V4h2V2h2V1h3v4h-1v2h-2v2H9v1H7v1H5z'],
    ['d7e9f0','M7 8h1V6h1V4h2V3h1V2h3v2h-2v1h1v1h-2v1h-2v1H8v1H7z'],
    ['ffffff','M8 7h1V5h2V3h2V2h1v1h-1v1h-1v1h-1v1H9v1z']
  ],
  head:[
    ['382420','M2 2h12v12H2z'],['5b3729','M3 3h8v4H3z'],
    ['bd7750','M3 6h7v7H3z'],['e4a679','M3 6h6v4H3zM4 5h4v1H4z'],
    ['fff7e8','M3 8h6v1H3z'],['413586','M4 8h1v1H4zM7 8h1v1H7z'],
    ['bc7652','M5 8h2v2H5zM11 8h2v4h-2z'],['683e30','M4 10h1v1h2v-1h1v2H4z']
  ],
  chest:[
    ['422415','M1 3h14v11H1z'],['e19429','M2 4h12v3H2zM2 8h12v5H2z'],
    ['9d551b','M2 6h12v1H2zM2 12h12v1H2zM12 8h2v4h-2z'],['ffcf62','M2 4h11v1H2zM2 8h1v4H2z'],
    ['35261c','M6 6h4v4H6z'],['939da4','M7 6h2v3H7z'],['fff','M7 6h1v2H7z']
  ],
  compass:[
    ['28232e','M5 1h6v1h2v2h2v8h-2v2h-2v1H5v-1H3v-2H1V4h2V2h2z'],
    ['8e9ba1','M5 2h6v1h2v2h1v6h-2v2H4v-2H2V5h1V3h2z'],
    ['eee','M5 2h6v1H5zM3 4h2v1H3zM2 5h1v3H2z'],
    ['34323b','M5 4h6v2h2v4h-2v2H5v-2H3V6h2z'],
    ['eee','M5 10h1V9h1V8h2v2H7v1H5z'],['ff382d','M7 7h2V6h1V5h2v2h-1v1H9v1H7z']
  ],
  settings:[
    ['585659','M1 9h14v4H1z'],['eae4e1','M1 8h14v3H1z'],['772c19','M3 4h2v5H3zM11 4h2v5h-2zM7 7h2v4H7z'],
    ['d2261f','M2 3h4v3H2zM10 3h4v3h-4zM6 6h4v3H6z'],['ffd576','M3 3h2v2H3zM11 3h2v2h-2zM7 6h2v2H7z']
  ],
  arrow:[
    ['54412c','M2 7h2V5h2V3h2v3h6v4H8v3H6v-2H4V9H2z'],
    ['e8e4db','M3 7h2V5h2v6H5V9H3z'],['c39a63','M7 7h6v2H7z']
  ]
};
function artwork(item){
  return '<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">'+
    pixels[item].map(([fill,d])=>'<path fill="#'+fill+'" d="'+d+'"/>').join('')+'</svg>';
}
const board=document.querySelector('#preview');
const caption=board.querySelector('.caption');
const grid=board.querySelector('.grid');
const step=board.querySelector('#step');
const tip=board.querySelector('.tip');
let created=false, accepted=false;
function render(view,message,focus=true){
  const items=new Map();
  function add(index,icon,name,hint,action,count=1){
    items.set(index,{icon,name,hint,action,count});
  }
  let title,initial;
  const portal=()=>render('portal');
  const enter=name=>render('island',name+' に合流！ 島で棒を使うとこのメニューが開きます。チェストで復旧キットを確認してみましょう。');
  if(view==='portal'){
    title='空島を選ぶ ｜ 同じ番号で合流';
    initial=11;
    message??='草ブロックは①、苗木の数字は②〜⑩です。招待が届いた人は5段目の本を押してみましょう。';
    [11,12,13,14,15,20,21,22,23,24].forEach((slot,index)=>{
      const number=index+1;
      add(slot,index?'sapling':'grass','空島 '+number+(index?'':' ｜ いつもの島'),
          [3,2,0,1,0,0,1,0,0,0][index]+'人がプレイ中 ｜ クリックで参加',()=>enter('空島 '+number),number);
    });
    add(37,'door',created?'自分の島':'個人島を作る',created?'自分の島に移動':'1人1島 ｜ 無料',()=>{
      if(created)return enter('自分の島');
      created=true;
      render('portal','個人島ができました。ゲームでは完成のお知らせを待ち、もう一度この画面を開きます。ドアから移動、右の顔から招待ができます。');
    });
    add(39,'map','参加中の個人島','友達の島へ移動',()=>render('joined'));
    add(41,'book','届いた招待','承認して参加',()=>render('inbox'));
    add(43,'head','友達を招待','オンラインの人を選ぶ',()=>render('send'));
  }else if(view==='island'){
    title='みんなの空島 ｜ 移動と復旧';
    initial=2;
    message??='棒で開く島のメニューです。チェストは資源の復旧、ドアは島の選択、コンパスはロビーに戻るときに使います。';
    const explain=text=>()=>{step.textContent=text;};
    add(0,'grass','みんなの島へ','仲間と同じ島のホームに移動',explain('今いる島のホームに移動します。チャットなら /home です。'));
    add(2,'chest','復旧キットを受け取る','苗木・土・水・溶岩 ｜ 島全体で10分に1回',explain('持ち物は4枠空けましょう。苗木1本、土2個、水と溶岩のバケツ各1個を受け取れます。次の受け取りまで島全体で10分です。'));
    add(4,'head','島の仲間','チームを確認する',explain('ゲームで選ぶと、今いる島のチームを確認できます。'));
    add(6,'settings','島の設定','訪問者やブロックの保護を確認',explain('ゲームで選ぶと、島の保護設定を確認できます。'));
    add(7,'door','個人島と招待','島を選ぶ・友達を招待する',portal);
    add(8,'compass','ロビーへ','安全な案内所に戻る',portal);
  }else{
    title={joined:'参加中の個人島',inbox:'届いた招待',send:'友達を招待'}[view];
    if(view==='inbox'){
      if(accepted)message='招待は承認済みです。下の矢印で戻り、地図から Alex さんの島に行けます。';
      else{
        message='Alex さんからの招待です。左上の顔を押すと承認して島へ移動します。';
        add(0,'head','Alex','承認して参加する',()=>{accepted=true;enter('Alex さんの島');});
      }
    }else if(view==='joined'){
      message=accepted?'島主の顔を押してもう一度参加しましょう。':'まだ参加中の島がありません。矢印で戻って本を選び、招待を承認しましょう。';
      if(accepted)add(0,'head','Alex','移動する',()=>enter('Alex さんの島'));
    }else{
      message='オンラインの相手を選びます。自分の島をまだ作っていない場合は、先にドアを選びましょう。';
      add(0,'head','Steve','10分間有効の招待を送る',()=>render('portal',created?'Steve さんへの招待を練習しました。相手は10分以内に「届いた招待」から承認します。':'まず5段目のドアから個人島を作ってください。'));
    }
    add(49,'arrow','戻る','空島を選ぶ',portal);
    initial=items.has(0)?0:49;
  }
  caption.textContent=title;
  step.textContent=message;
  grid.replaceChildren();
  function describe(index){
    const current=grid.querySelector('[aria-current]');
    if(current)current.removeAttribute('aria-current');
    grid.children[index].setAttribute('aria-current','true');
    tip.querySelector('b').textContent=items.get(index).name;
    tip.querySelector('span').textContent=items.get(index).hint;
  }
  for(let index=0;index<(view==='island'?9:54);index++){
    const item=items.get(index);
    const cell=document.createElement(item?'button':'span');
    cell.className='cell';
    if(item){
      cell.innerHTML=artwork(item.icon)+(item.count>1?'<b>'+item.count+'</b>':'');
      cell.setAttribute('aria-label',item.name+'　'+item.hint);
      cell.onpointerenter=cell.onfocus=()=>describe(index);
      cell.onclick=()=>{describe(index);item.action();};
    }
    grid.append(cell);
  }
  describe(initial);
  for(const button of board.querySelectorAll('.jump button')){
    if(button.dataset.view!=='reset')button.setAttribute('aria-pressed',button.dataset.view===view);
  }
  if(focus)caption.focus({preventScroll:true});
}
for(const button of board.querySelectorAll('.jump button')){
  button.onclick=()=>{
    if(button.dataset.view==='reset'){
      created=accepted=false;
      render('portal');
    }else render(button.dataset.view);
  };
}
render('portal',null,false);
board.querySelector('.scene').hidden=false;
board.querySelector('.jump').hidden=false;
