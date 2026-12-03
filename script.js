const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];

/* Preview-only polish. Nothing here writes to Shopify. */
const polish=document.createElement('link');polish.rel='stylesheet';polish.href='fixes.css?v=7';document.head.appendChild(polish);

const header=$('#header'),progress=$('#scrollProgress');
window.addEventListener('scroll',()=>{header?.classList.toggle('scrolled',scrollY>55);const h=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(h?scrollY/h*100:0)+'%'});
const obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.1});$$('.reveal').forEach(el=>obs.observe(el));

const vid=$('#heroVideo'),toggle=$('#videoToggle');
if(vid){vid.muted=true;vid.defaultMuted=true;vid.playsInline=true;const play=()=>{vid.muted=true;const p=vid.play();if(p?.catch)p.catch(()=>{});};play();vid.addEventListener('canplay',play);window.addEventListener('pageshow',play);document.addEventListener('visibilitychange',()=>{if(!document.hidden)play()});}
if(vid&&toggle)toggle.addEventListener('click',()=>{if(vid.paused){vid.play();toggle.textContent='Ⅱ';toggle.setAttribute('aria-label','Pause video')}else{vid.pause();toggle.textContent='▶';toggle.setAttribute('aria-label','Play video')}});

const search=$('#searchPanel'),searchBtn=$('#searchBtn'),closeSearch=$('#closeSearch');if(searchBtn&&search)searchBtn.onclick=()=>{search.classList.add('open');setTimeout(()=>search.querySelector('input')?.focus(),150)};if(closeSearch&&search)closeSearch.onclick=()=>search.classList.remove('open');document.addEventListener('keydown',e=>{if(e.key==='Escape'){search?.classList.remove('open');closeProductModal();}});

/* Link the only active social requested right now. */
$$('a').forEach(a=>{if(a.textContent.trim().toLowerCase().startsWith('instagram')){a.href='https://www.instagram.com/southernsunfishing/';a.target='_blank';a.rel='noopener noreferrer';}});

/* Use the strongest fish-only and performance images from Drive. */
const fishFeature=$('.fish-feature img');if(fishFeature){fishFeature.src='https://drive.google.com/thumbnail?id=1qF95b3N_x6JmWlDXqeKfVaYdemQ_36xF&sz=w2200';fishFeature.alt='Tarpon at the surface';}
const perfCard=$('a[href*="southern-sun-hooded-performance-shirt"] .product-img, a.product-img[href*="southern-sun-hooded-performance-shirt"]');
const perfLink=$('a.product-img[href*="southern-sun-hooded-performance-shirt"]');if(perfLink){const im=$('img',perfLink);if(im){im.src='https://drive.google.com/thumbnail?id=1SNJi7mH05OXt7lyCBWAZoSsqPZ-gPb0Q&sz=w1600';im.alt='Southern Sun Hooded Performance Shirt';}}
const perfEditorial=$('.editorial-tile:nth-child(3) img');if(perfEditorial){perfEditorial.src='https://drive.google.com/thumbnail?id=1SNJi7mH05OXt7lyCBWAZoSsqPZ-gPb0Q&sz=w1600';}

/* Preview newsletter: visually functional, intentionally not connected to Shopify yet. */
if(!$('.preview-newsletter')){
  const newsletter=document.createElement('section');newsletter.className='preview-newsletter';
  newsletter.innerHTML='<div><div class="eyebrow">GET ON THE LIST</div><h2>FIRST LIGHT.<br>FIRST LOOK.</h2></div><div><p>New drops, fishing stories, and first access before everybody else.</p><form id="previewSignup"><input id="previewEmail" type="email" required placeholder="EMAIL ADDRESS" aria-label="Email address"><button type="submit">JOIN →</button></form><div class="signup-note" id="signupNote">Preview signup only — final email integration will be connected at handoff.</div></div>';
  const footer=document.querySelector('footer');document.body.insertBefore(newsletter,footer);
  newsletter.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const email=newsletter.querySelector('input').value.trim();if(!email)return;localStorage.setItem('southernSunPreviewEmail',email);newsletter.querySelector('#signupNote').textContent='YOU’RE ON THE PREVIEW LIST ✓';newsletter.querySelector('input').value='';});
}

const products={
  'snook-southern-sun-hat':{title:'Snook Hat',price:'$30',kicker:'HEADWEAR',desc:'Steel-blue crown, dark-grey rope, structured polyester shell, and signature snook embroidery.',url:'https://southernsunfishing.com/products/snook-southern-sun-hat',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/19.png?v=1793891888','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/DSC02743.jpg?v=1795627058']},
  'signature-southern-sun-hat':{title:'Signature Hat',price:'$30',kicker:'HEADWEAR',desc:'Light-grey crown, dark-grey rope, structured cotton/poly shell, and the Southern Sun signature mark.',url:'https://southernsunfishing.com/products/signature-southern-sun-hat',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/25.png?v=1793891938','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/DSC02744.jpg?v=1795627104']},
  'retriever-southern-sun-hat':{title:'Retriever Hat',price:'$30',kicker:'HEADWEAR',desc:'Dark navy crown, gold rope, structured polyester shell, and retriever embroidery.',url:'https://southernsunfishing.com/products/retriever-southern-sun-hat',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/DSC02741.jpg?v=1791733255']},
  'southern-sun-skiff-tee':{title:'Skiff Tee',price:'$40',kicker:'T-SHIRT',desc:'Garment-dyed Comfort Colors pocket tee with a relaxed fit and skiff-inspired back graphic.',url:'https://southernsunfishing.com/products/southern-sun-skiff-tee',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/13.png?v=1793891393','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/B384C136-F592-4C10-91AB-99B1600B48A0.jpg?v=1794282519','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/26D1222E-2FF5-4AF2-8D37-31AF827D1350.jpg?v=1794282562']},
  'southern-sun-mangrove-tee':{title:'Mangrove Tee',price:'$40',kicker:'T-SHIRT',desc:'Garment-dyed Comfort Colors pocket tee with the mangrove waterway artwork on the back.',url:'https://southernsunfishing.com/products/southern-sun-mangrove-tee',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/4.svg?v=1793813194','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/5.svg?v=1793813193','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/462B8D28-744F-4AC0-AFEB-91AA29416B64.jpg?v=1795627387','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/8B27080E-4586-4DCA-A106-D9835EB30255.jpg?v=1795627387']},
  'southern-sun-sportfisher-tee':{title:'Sportfisher Tee',price:'$40',kicker:'T-SHIRT',desc:'Garment-dyed Comfort Colors pocket tee with a relaxed fit and offshore sportfisher artwork.',url:'https://southernsunfishing.com/products/southern-sun-sportfisher-tee',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/DSC01120_1.jpg?v=1794282378','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/9.png?v=1793891455','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/6.png?v=1793891454','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/7.png?v=1793891454']},
  'southern-sun-comfort-hooded-shirt':{title:'Comfort Hooded Shirt',price:'$55',kicker:'HOODIE / PERFORMANCE',desc:'Lightweight, breathable performance layer in an 88% polyester / 12% lyocell blend.',url:'https://southernsunfishing.com/products/southern-sun-comfort-hooded-shirt',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/14.png?v=1793891531','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/15.png?v=1793891532']},
  'southern-sun-hooded-performance-shirt':{title:'Hooded Performance Shirt',price:'$60',kicker:'HOODIE / PERFORMANCE',desc:'UPF 50+ sun protection, quick-dry stretch fabric, built-in hood, and face coverage.',url:'https://southernsunfishing.com/products/southern-sun-hooded-performance-shirt',images:['https://cdn.shopify.com/s/files/1/0966/4466/1534/files/DSC02794.jpg?v=1791733046','https://cdn.shopify.com/s/files/1/0966/4466/1534/files/DSC02797copy.jpg?v=1791733065']}
};

let modal;
function ensureProductModal(){
  if(modal)return modal;
  modal=document.createElement('div');modal.className='product-modal';modal.setAttribute('aria-hidden','true');
  modal.innerHTML='<div class="product-modal-card" role="dialog" aria-modal="true" aria-label="Product details"><button class="product-modal-close" aria-label="Close product">×</button><div class="product-modal-layout"><div class="product-modal-gallery"><img class="product-modal-main" alt=""><div class="product-modal-thumbs"></div></div><div class="product-modal-info"><div class="product-modal-kicker"></div><h3></h3><div class="product-modal-price"></div><p class="product-modal-desc"></p><a class="product-modal-shop">BUY NOW — SELECT OPTIONS ON SHOPIFY <span>↗</span></a></div></div></div>';
  document.body.appendChild(modal);
  modal.querySelector('.product-modal-close').onclick=closeProductModal;
  modal.addEventListener('click',e=>{if(e.target===modal)closeProductModal();});
  return modal;
}
function openProductModal(product){
  const m=ensureProductModal(),main=m.querySelector('.product-modal-main'),thumbs=m.querySelector('.product-modal-thumbs');
  m.querySelector('.product-modal-kicker').textContent=product.kicker;
  m.querySelector('h3').textContent=product.title;
  m.querySelector('.product-modal-price').textContent=product.price;
  m.querySelector('.product-modal-desc').textContent=product.desc;
  m.querySelector('.product-modal-shop').href=product.url;
  main.src=product.images[0];main.alt=product.title;
  thumbs.innerHTML='';
  product.images.forEach((src,i)=>{const b=document.createElement('button');b.className='product-modal-thumb'+(i===0?' active':'');b.type='button';b.innerHTML=`<img src="${src}" alt="${product.title} view ${i+1}">`;b.onclick=()=>{main.src=src;$$('.product-modal-thumb',thumbs).forEach(x=>x.classList.remove('active'));b.classList.add('active');};thumbs.appendChild(b);});
  if(product.images.length===1)thumbs.style.display='none';else thumbs.style.display='grid';
  m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeProductModal(){if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}

$$('.product-card .product-img').forEach(link=>{
  const match=link.href.match(/\/products\/([^?#/]+)/);if(!match)return;const product=products[match[1]];if(!product)return;
  link.addEventListener('click',e=>{e.preventDefault();openProductModal(product);});
  link.closest('.product-card')?.addEventListener('click',e=>{if(e.target.closest('a'))return;openProductModal(product);});
});
