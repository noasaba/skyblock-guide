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
