const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}})}
if(location.pathname.endsWith('/')||location.pathname.endsWith('/index.html')){const routes={plants:'orchard.html',projects:'orchard.html#projects',care:'orchard.html'};if(routes[location.hash.slice(1)])location.replace(routes[location.hash.slice(1)])}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('[data-group]').forEach(g=>g.hidden=b.dataset.filter!=='All'&&g.dataset.group!==b.dataset.filter)}));const dialog=document.querySelector('#lightbox');if(dialog&&typeof dialog.showModal==='function'){let last;document.addEventListener('click',e=>{const a=e.target.closest('a.photo');if(!a)return;e.preventDefault();last=a;dialog.querySelector('img').src=a.href;dialog.querySelector('img').alt=a.dataset.caption;dialog.querySelector('p').textContent=a.dataset.caption;dialog.showModal()});dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>last?.focus())}

/* Lokahi Kai Orchard — full-site Decap content loader.
   Static HTML remains a working fallback if JSON cannot be fetched. */
(() => {
  const page = location.pathname.split('/').pop().replace(/\.html$/,'') || 'index';
  const pages = new Set(['index','stay','work-trade','orchard','gallery']);
  const asset = (value) => {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, location.origin);
      if (url.origin !== location.origin || !url.pathname.startsWith('/assets/') || url.pathname.includes('..')) return null;
      return url.pathname + url.search;
    } catch (_) { return null; }
  };
  const json = async path => {
    const r = await fetch(path,{cache:'no-cache'});
    if(!r.ok) throw new Error(`${path}: ${r.status}`);
    return r.json();
  };
  const get = (key, map) => document.querySelectorAll(`[${key}]`).forEach(el=>{
    const v = map?.[el.getAttribute(key)];
    if (typeof v !== 'string' || !v.trim()) return;
    if (key === 'data-cms-text') {
      const current = el.textContent.replace(/\s+/g,' ').trim();
      if (current !== v.trim()) el.textContent = v;
    } else if (key === 'data-cms-image') {
      const url=asset(v); if(url) el.src=url;
    } else if (key === 'data-cms-bg') {
      const url=asset(v); if(url) el.style.setProperty('--hero',`url("${url}")`);
    }
  });
  if(pages.has(page)) json(`/content/${page}.json`).then(data=>{
    get('data-cms-text',data.texts);
    get('data-cms-image',data.images);
    get('data-cms-bg',data.backgrounds);
  }).catch(e=>console.warn('Page CMS content unavailable; showing built-in page content.',e));
  json('/content/site.json').then(data=>{
    // Navigation labels and order are CMS-managed; destinations remain fixed in HTML.
    // If data is incomplete or invalid, retain the original working navigation.
    const entries=data.navigation;
    const expected=['home','stay','work','orchard','gallery'];
    const valid=Array.isArray(entries)&&entries.length===expected.length&&
      entries.every(item=>item&&typeof item.id==='string'&&expected.includes(item.id)&&
        typeof item.label==='string'&&item.label.trim().length>0&&item.label.trim().length<=40)&&
      new Set(entries.map(item=>item.id)).size===expected.length;
    if(valid){
      const nav=document.querySelector('header #nav');
      if(nav){
        const anchors=new Map([...nav.querySelectorAll('a[data-cms-nav]')].map(a=>[a.dataset.cmsNav,a]));
        if(expected.every(id=>anchors.has(id))){
          for(const item of entries){
            const a=anchors.get(item.id);
            a.textContent=item.label.trim();
            nav.appendChild(a);
          }
        }
      }
    }
    document.querySelectorAll('[data-cms-link]').forEach(a=>{
      const key=a.getAttribute('data-cms-link'),v=data[key];
      if(typeof v!=='string') return;
      try {
        const u=new URL(v);
        if(u.protocol!=='https:') return;
        if(key==='airbnb_url' && !/(^|\.)airbnb\.com$/i.test(u.hostname)) return;
        if(key==='worldpackers_url' && !/(^|\.)worldpackers\.com$/i.test(u.hostname)) return;
        a.href=u.href;
      }catch(_){}
    });
  }).catch(e=>console.warn('Site settings unavailable; using built-in links.',e));
  if(page==='gallery') json('/content/gallery-items.json').then(data=>{
    if(!Array.isArray(data.photos)) return;
    const groups={};
    document.querySelectorAll('[data-group]').forEach(g=>{groups[g.dataset.group]=g.querySelector('.gallerygrid')});
    const fragmentByGroup={};
    Object.keys(groups).forEach(g=>fragmentByGroup[g]=document.createDocumentFragment());
    for(const photo of data.photos){
      const grid=groups[photo.group],url=asset(photo.image);
      if(!grid||!url) continue;
      const figure=document.createElement('figure');
      const a=document.createElement('a');a.className='photo';a.href=url;
      a.dataset.caption=typeof photo.caption==='string'?photo.caption:'';
      const img=document.createElement('img');img.src=url;img.loading='lazy';img.decoding='async';
      img.alt=typeof photo.alt==='string'&&photo.alt.trim()?photo.alt:a.dataset.caption;
      const caption=document.createElement('figcaption');caption.textContent=a.dataset.caption;
      a.append(img);figure.append(a,caption);fragmentByGroup[photo.group].append(figure);
    }
    for(const group of Object.keys(groups)) groups[group].replaceChildren(fragmentByGroup[group]);
  }).catch(e=>console.warn('Gallery CMS unavailable; using built-in photos.',e));
})();
