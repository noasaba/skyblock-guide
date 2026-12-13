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

// Java 26.2 textures and rendered inventory icons. See credits in index.html.
const icons={
  grass:'Grass_Block', sapling:'oak_sapling', door:'oak_door', map:'map',
  book:'writable_book', head:'Player_Head', chest:'Chest', compass:'compass_19',
  settings:'comparator', arrow:'arrow'
};
function artwork(item){
  return '<img src="items/'+icons[item]+'.png" alt="" draggable="false">';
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
  const enter=name=>render('island',name+'に着きました。島で棒を使うとこの画面が開きます。復旧キットは左から3つ目のチェストです。');
  if(view==='portal'){
    title='空島を選ぶ ｜ 同じ番号で合流';
    initial=11;
    message??='草ブロックは①、苗木の数字は②〜⑩です。招待が届いた人は5段目の本を押してください。';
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
    add(2,'chest','復旧キットを受け取る','苗木・土・水・溶岩 ｜ 島全体で10分に1回',explain('持ち物を4枠空けてください。苗木1本、土2個、水と溶岩のバケツ各1個を受け取れます。次の受け取りまで島全体で10分です。'));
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
      message=accepted?'島主の顔を押すと、前に参加した島に戻れます。':'まだ参加中の島がありません。矢印で戻って本を選び、招待を承認してください。';
      if(accepted)add(0,'head','Alex','移動する',()=>enter('Alex さんの島'));
    }else{
      message='オンラインの相手を選びます。自分の島をまだ作っていない場合は、先にドアから作れます。';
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

// Cross section through the four-block channel, including the two side walls.
const channel=document.querySelector('.cut');
const phases=document.querySelector('.phases');
const hints=[
  '左から2マス目だけ深く掘ります。穴の下に床を残してください。',
  '左端に水を入れます。右の2マスが乾いていれば、溶岩を置けます。',
  '右端に溶岩を置くと、水と溶岩の間に丸石ができます。',
  'ツルハシで丸石を掘ってみてください。'
];
function showChannel(n){
  const rows=['#    #','## ###','######'];
  if(n>=1){rows[0]='#ww  #';rows[1]='##w###';}
  if(n>=2)rows[0]='#wwcl#';
  const blocks={'#':['wall',''],' ':['gap',''],w:['water','水'],c:['stone','丸石'],l:['lava','溶岩']};
  channel.replaceChildren();
  document.querySelector('#hint').textContent=hints[n];
  for(const [index,button] of [...phases.children].entries())button.setAttribute('aria-pressed',String(n===index));
  for(const [index,key] of [...rows.join('')].entries()){
    const tile=document.createElement(n===3 && key==='c'?'button':'span');
    const [name,label]=blocks[key];
    tile.className=name;
    tile.textContent=label;
    if(n===0 && index>0 && index<5)tile.textContent=index;
    if(n===3 && key==='c'){
      tile.setAttribute('aria-label','丸石を掘る');
      tile.innerHTML='<img alt="" src="items/wooden_pickaxe.png">';
      tile.onclick=()=>{
        tile.disabled=true;
        tile.className='gap';
        tile.textContent='';
        document.querySelector('#hint').textContent='溶岩が流れてくるまで待ちます。';
        setTimeout(()=>{
          if(!tile.isConnected)return;
          tile.className='stone';
          tile.textContent='丸石';
          tile.disabled=false;
          document.querySelector('#hint').textContent='同じ場所にまた丸石ができました。続けて掘れます。';
        },1800);
      };
    }
    channel.append(tile);
  }
}
for(const [index,button] of [...phases.children].entries())button.onclick=()=>showChannel(index);
phases.hidden=false;
showChannel(0);

// Each guide page can be opened directly from chat or the browser's back button.
const pages=Array.from(document.querySelectorAll('main > section'));
for(const page of pages.slice(1)){
  const back=document.createElement('a');
  back.href='#start';
  back.className='back';
  back.textContent='← 遊び方の目次';
  page.prepend(back);
}
function openPage(){
  const target=document.getElementById(location.hash.slice(1));
  const active=target?.closest('main > section') || pages[0];
  for(const page of pages)page.hidden=page!==active;
  document.title=active.querySelector('h1,h2').textContent+'｜NOASABA SkyBlock';
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',openPage);
openPage();
