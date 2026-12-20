const toggle=document.querySelector('.xp-toggle');
if(toggle)toggle.addEventListener('click',()=>{
  const open=document.getElementById('xpCard').classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  document.getElementById('xpLabel').textContent=open?'Hide details':'Show details';
});

document.querySelectorAll('.filterable').forEach(sec=>{
  const buttons=sec.querySelectorAll('.list-filter button');
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
    sec.dataset.view=btn.dataset.view;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  }));
});
