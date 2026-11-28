(() => {
 const host=document.getElementById('site-nav');
 if(!host)return;
 const groups=[
  {label:'Explore',links:[['Universe Explorer','universe.html'],['Character Archive','characters.html'],['Lore','lore.html'],['Realm Arts','realm-art.html']]},
  {label:'Player Resources',links:[['Codes','codes.html'],['Game Guide','game-guide.html'],['Quest Info','quest-info.html'],['Items & Equipment','items-equipment.html'],['Leaderboards','leaderboards.html'],['Legends Store','store.html']]},
  {label:'Community',links:[['Newsroom','news.html'],['Support & FAQ','news.html#support'],['Discord','https://discord.gg/ucFkSp3zs'],['Roblox','game.html']]}
 ];
 const current=location.pathname.split('/').pop()||'index.html';
 const groupHTML=groups.map(g=>`<details class="nav-group"><summary>${g.label}</summary><div class="nav-drop">${g.links.map(([label,url])=>`<a href="${url}" ${current===url?'aria-current="page"':''} ${url.startsWith('https://')?'target="_blank" rel="noopener noreferrer"':''}>${label}</a>`).join('')}</div></details>`).join('');
 host.innerHTML=`<header class="site-header"><div class="nav-wrap"><a class="brand" href="index.html"><span class="brand-mark">B</span><span><span class="brand-name">THE BOOKS OF LEGENDS</span><span class="brand-sub">OFFICIAL WEBSITE</span></span></a><button class="nav-toggle" type="button" aria-expanded="false">Menu ☰</button><nav class="nav-groups" aria-label="Main navigation"><a class="nav-direct" href="index.html" ${current==='index.html'?'aria-current="page"':''}>Home</a>${groupHTML}<a class="nav-direct" href="game.html" ${current==='game.html'?'aria-current="page"':''}>Game</a></nav></div></header>`;
 const toggle=host.querySelector('.nav-toggle'),nav=host.querySelector('.nav-groups');
 toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 document.addEventListener('click',e=>{if(!host.contains(e.target)){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
})();
