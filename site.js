(()=>{const b=document.querySelector('.menu-button'),n=document.querySelector('#main-nav');if(!b||!n)return;function set(open){n.classList.toggle('is-open',open);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Close menu':'Open menu')}b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});document.addEventListener('click',e=>{if(!b.contains(e.target)&&!n.contains(e.target))set(false)})})();

/* Load homepage content from Decap CMS */
const heroTitle = document.getElementById("hero-title");
const heroImage = document.getElementById("hero-image");

if (heroTitle && heroImage) {
  fetch("/content/home.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Homepage content not found");
      }
      return response.json();
    })
    .then(data => {
      if (data.hero_title) {
        heroTitle.textContent = data.hero_title;
      }

      if (data.hero_image) {
        heroImage.src = data.hero_image;
      }
    })
    .catch(error => {
      console.error("CMS content error:", error);
    });
}
