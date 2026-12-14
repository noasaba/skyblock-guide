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
