const PRODUCTS={"t-shirt": {"name": "Son Goku \u2014 Blue Aura Edition Oversized T-Shirt", "price": 1999, "img": "/images/t-shirt.webp", "series": "Dragon Ball", "url": "/product/t-shirt/"}, "attack-on-titan-oversized-anime-t-shirt": {"name": "Attack on Titan \u2014 Oversized Anime T-Shirt", "price": 1999, "img": "/images/attack-on-titan-oversized-anime-t-shirt.webp", "series": "Attack on Titan", "url": "/product/attack-on-titan-oversized-anime-t-shirt/"}, "hinata-hyuga-byakugan-princess-oversized-anime-t-shirt": {"name": "Hinata Hyuga \u2014 Byakugan Princess Oversized T-Shirt", "price": 1999, "img": "/images/hinata-hyuga-byakugan-princess-oversized-anime-t-shirt.webp", "series": "Naruto", "url": "/product/hinata-hyuga-byakugan-princess-oversized-anime-t-shirt/"}, "itachi-uchiha-akatsuki-oversized-anime-t-shirt": {"name": "Itachi Uchiha \u2014 Akatsuki Oversized T-Shirt", "price": 1999, "img": "/images/itachi-uchiha-akatsuki-oversized-anime-t-shirt.webp", "series": "Naruto", "url": "/product/itachi-uchiha-akatsuki-oversized-anime-t-shirt/"}, "tanjiro-kamado-demon-slayer-oversized-anime-t-shirt": {"name": "Tanjiro Kamado \u2014 Demon Slayer Oversized T-Shirt", "price": 1999, "img": "/images/tanjiro-kamado-demon-slayer-oversized-anime-t-shirt.webp", "series": "Demon Slayer", "url": "/product/tanjiro-kamado-demon-slayer-oversized-anime-t-shirt/"}, "rudeus-greyrat-mushoku-tensei-oversized-anime-t-shirt": {"name": "Rudeus Greyrat \u2014 Mushoku Tensei Oversized T-Shirt", "price": 1999, "img": "/images/rudeus-greyrat-mushoku-tensei-oversized-anime-t-shirt.webp", "series": "Mushoku Tensei", "url": "/product/rudeus-greyrat-mushoku-tensei-oversized-anime-t-shirt/"}, "sung-jin-woo-solo-leveling-oversized-anime-t-shirt": {"name": "Sung Jin-Woo \u2014 Solo Leveling Oversized T-Shirt", "price": 1999, "img": "/images/sung-jin-woo-solo-leveling-oversized-anime-t-shirt.webp", "series": "Solo Leveling", "url": "/product/sung-jin-woo-solo-leveling-oversized-anime-t-shirt/"}, "naruto-uzumaki-white-oversized-anime-t-shirt": {"name": "Naruto Uzumaki \u2014 White Oversized T-Shirt", "price": 1999, "img": "/images/naruto-uzumaki-white-oversized-anime-t-shirt.webp", "series": "Naruto", "url": "/product/naruto-uzumaki-white-oversized-anime-t-shirt/"}, "naruto-uzumaki-black-oversized-anime-t-shirt": {"name": "Naruto Uzumaki \u2014 Black Oversized T-Shirt", "price": 1999, "img": "/images/naruto-uzumaki-black-oversized-anime-t-shirt.webp", "series": "Naruto", "url": "/product/naruto-uzumaki-black-oversized-anime-t-shirt/"}, "naruto-uzumaki-premium-cotton-anime-t-shirt": {"name": "Naruto Uzumaki \u2014 Premium Cotton T-Shirt", "price": 1999, "img": "/images/naruto-uzumaki-premium-cotton-anime-t-shirt.webp", "series": "Naruto", "url": "/product/naruto-uzumaki-premium-cotton-anime-t-shirt/"}, "madara-uchiha-the-world-shall-know-pain-black-tee": {"name": "Madara Uchiha \u2014 'The World Shall Know Pain' Black Tee", "price": 1999, "img": "/images/madara-uchiha-the-world-shall-know-pain-black-tee.webp", "series": "Naruto", "url": "/product/madara-uchiha-the-world-shall-know-pain-black-tee/"}, "sasuke-uchiha-blue-crest-black-tee": {"name": "Sasuke Uchiha \u2014 Blue Crest Black Tee", "price": 1999, "img": "/images/sasuke-uchiha-blue-crest-black-tee.webp", "series": "Naruto", "url": "/product/sasuke-uchiha-blue-crest-black-tee/"}, "son-goku-ultra-instinct-white-ink-black-tee": {"name": "Son Goku \u2014 Ultra Instinct White Ink Black Tee", "price": 1999, "img": "/images/son-goku-ultra-instinct-white-ink-black-tee.webp", "series": "Dragon Ball", "url": "/product/son-goku-ultra-instinct-white-ink-black-tee/"}, "vegeta-prince-of-saiyans-purple-aura-black-tee": {"name": "Vegeta \u2014 Prince of Saiyans Purple Aura Black Tee", "price": 1999, "img": "/images/vegeta-prince-of-saiyans-purple-aura-black-tee.webp", "series": "Dragon Ball", "url": "/product/vegeta-prince-of-saiyans-purple-aura-black-tee/"}, "kakashi-hatake-copy-ninja-mono-black-tee": {"name": "Kakashi Hatake \u2014 Copy Ninja Mono Black Tee", "price": 1999, "img": "/images/kakashi-hatake-copy-ninja-mono-black-tee.webp", "series": "Naruto", "url": "/product/kakashi-hatake-copy-ninja-mono-black-tee/"}, "pain-nagato-akatsuki-path-to-peace-black-tee": {"name": "Pain Nagato \u2014 Akatsuki 'Path to Peace' Black Tee", "price": 1999, "img": "/images/pain-nagato-akatsuki-path-to-peace-black-tee.webp", "series": "Naruto", "url": "/product/pain-nagato-akatsuki-path-to-peace-black-tee/"}, "jiraiya-legendary-sannin-black-tee": {"name": "Jiraiya \u2014 Legendary Sannin Black Tee", "price": 1999, "img": "/images/jiraiya-legendary-sannin-black-tee.webp", "series": "Naruto", "url": "/product/jiraiya-legendary-sannin-black-tee/"}, "minato-namikaze-fourth-hokage-black-tee": {"name": "Minato Namikaze \u2014 Fourth Hokage Black Tee", "price": 1999, "img": "/images/minato-namikaze-fourth-hokage-black-tee.webp", "series": "Naruto", "url": "/product/minato-namikaze-fourth-hokage-black-tee/"}, "obito-uchiha-ghost-of-konoha-white-tee": {"name": "Obito Uchiha \u2014 Ghost of Konoha White Tee", "price": 1999, "img": "/images/obito-uchiha-ghost-of-konoha-white-tee.webp", "series": "Naruto", "url": "/product/obito-uchiha-ghost-of-konoha-white-tee/"}, "satoru-gojo-limitless-purple-white-tee": {"name": "Satoru Gojo \u2014 Limitless Purple White Tee", "price": 1999, "img": "/images/satoru-gojo-limitless-purple-white-tee.webp", "series": "Jujutsu Kaisen", "url": "/product/satoru-gojo-limitless-purple-white-tee/"}, "power-premium-oversized-anime-t-shirt": {"name": "Power \u2014 Premium Oversized Anime T-Shirt", "price": 1999, "img": "/images/power-premium-oversized-anime-t-shirt.webp", "series": "Chainsaw Man", "url": "/product/power-premium-oversized-anime-t-shirt/"}, "denji-premium-oversized-anime-t-shirt": {"name": "Denji \u2014 Premium Oversized Anime T-Shirt", "price": 1999, "img": "/images/denji-premium-oversized-anime-t-shirt.webp", "series": "Chainsaw Man", "url": "/product/denji-premium-oversized-anime-t-shirt/"}, "zenitsu-agatsuma-premium-oversized-anime-t-shirt": {"name": "Zenitsu Agatsuma \u2014 Premium Oversized Anime T-Shirt", "price": 1999, "img": "/images/zenitsu-agatsuma-premium-oversized-anime-t-shirt.webp", "series": "Demon Slayer", "url": "/product/zenitsu-agatsuma-premium-oversized-anime-t-shirt/"}, "yuta-okkotsu-premium-oversized-anime-t-shirt": {"name": "Yuta Okkotsu \u2014 Premium Oversized Anime T-Shirt", "price": 1999, "img": "/images/yuta-okkotsu-premium-oversized-anime-t-shirt.webp", "series": "Jujutsu Kaisen", "url": "/product/yuta-okkotsu-premium-oversized-anime-t-shirt/"}, "riftbound-kael-tee": {"name": "Kael \u2014 RIFTBOUND Original Character Tee", "price": 1999, "img": "/images/riftbound-kael.webp", "series": "RIFTBOUND", "url": "/product/riftbound-kael-tee/"}, "riftbound-mira-tee": {"name": "Mira \u2014 RIFTBOUND Original Character Tee", "price": 1999, "img": "/images/riftbound-mira.webp", "series": "RIFTBOUND", "url": "/product/riftbound-mira-tee/"}, "riftbound-soren-tee": {"name": "Soren \u2014 RIFTBOUND Original Character Tee", "price": 1999, "img": "/images/riftbound-soren.webp", "series": "RIFTBOUND", "url": "/product/riftbound-soren-tee/"}, "riftbound-ren-tee": {"name": "Ren \u2014 RIFTBOUND Original Character Tee", "price": 1999, "img": "/images/riftbound-ren.webp", "series": "RIFTBOUND", "url": "/product/riftbound-ren-tee/"}, "riftbound-tovan-tee": {"name": "Tovan \u2014 RIFTBOUND Original Character Tee", "price": 1999, "img": "/images/riftbound-tovan.webp", "series": "RIFTBOUND", "url": "/product/riftbound-tovan-tee/"}, "riftbound-eira-tee": {"name": "Eira \u2014 RIFTBOUND Original Character Tee", "price": 1999, "img": "/images/riftbound-eira.webp", "series": "RIFTBOUND", "url": "/product/riftbound-eira-tee/"}};
const WA="923394411298";
const SIZES=["S","M","L","XL","XXL"];
function loadCart(){try{const raw=JSON.parse(localStorage.getItem("dynoshi_cart")||"[]");
 if(!Array.isArray(raw))return[];
 const clean=[];
 for(const i of raw){if(!i||typeof i!=="object")continue;
  if(!Object.prototype.hasOwnProperty.call(PRODUCTS,i.slug))continue;
  const size=SIZES.includes(i.size)?i.size:"M";
  let qty=parseInt(i.qty,10);if(!Number.isFinite(qty))qty=1;
  qty=Math.max(1,Math.min(10,qty));
  const f=clean.find(x=>x.slug===i.slug&&x.size===size);
  if(f)f.qty=Math.min(10,f.qty+qty);else clean.push({slug:i.slug,size,qty})}
 return clean}catch(e){return[]}}
let cart=loadCart();
function save(){try{localStorage.setItem("dynoshi_cart",JSON.stringify(cart))}catch(e){}renderCart()}
function cartTotalQty(){return cart.reduce((a,i)=>a+i.qty,0)}
function cartTotal(){return cart.reduce((a,i)=>a+i.qty*PRODUCTS[i.slug].price,0)}
function bounceBadge(){const b=document.getElementById("cartCount");if(!b)return;b.classList.remove("bounce");void b.offsetWidth;b.classList.add("bounce")}
function addToCart(slug,size,qty){if(!PRODUCTS[slug])return;if(!SIZES.includes(size))size="M";qty=parseInt(qty,10);if(!Number.isFinite(qty))qty=1;qty=Math.max(1,Math.min(10,qty));const f=cart.find(i=>i.slug===slug&&i.size===size);if(f)f.qty=Math.min(10,f.qty+qty);else cart.push({slug,size,qty});save();bounceBadge();openCart()}
function quickAdd(slug){addToCart(slug,"M",1)}
function curSize(){const s=document.querySelector(".size.sel");return s?s.dataset.size:"M"}
function curQty(){const q=document.getElementById("qty");return q?parseInt(q.textContent):1}
function addCurrent(slug){addToCart(slug,curSize(),curQty())}
function buyNow(slug){const p=PRODUCTS[slug];if(!p)return;const msg=`Assalamualaikum! I want to order from DYNOSHI:\n\n• ${p.name} — Size ${curSize()} × ${curQty()} = Rs ${(p.price*curQty()).toLocaleString()}\n\nSubtotal: Rs ${(p.price*curQty()).toLocaleString()} (COD)\nDelivery charges: please confirm\n\nPlease confirm my order, the delivery charges and the final total before making it.\nName:\nPhone:\nCity:\nAddress:`;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank")}
function chQty(d){const q=document.getElementById("qty");if(!q)return;const v=Math.max(1,Math.min(10,(parseInt(q.textContent)||1)+d));q.textContent=v;const t=document.getElementById("qtyTotal");if(t)t.textContent="Rs "+(1999*v).toLocaleString();const m=document.getElementById("qtyMinus"),p=document.getElementById("qtyPlus");if(m)m.disabled=v<=1;if(p)p.disabled=v>=10}
function setQty(i,d){if(!cart[i])return;cart[i].qty=Math.max(1,Math.min(10,cart[i].qty+d));save()}
function removeItem(i){cart.splice(i,1);save()}
function renderCart(){document.getElementById("cartCount").textContent=cartTotalQty();
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML='<p class="cempty">Your cart is empty.<br><a href="/shop/">Shop the drop →</a></p>'}
 else box.innerHTML=cart.map((i,idx)=>{const p=PRODUCTS[i.slug];return `<div class="citem"><img decoding="async" src="${p.img}" alt="${p.name}"><div><b>${p.name}</b><span>Size ${i.size} • Rs ${p.price.toLocaleString()}</span><div class="cqty"><button type="button" onclick="setQty(${idx},-1)" aria-label="Decrease quantity" ${i.qty<=1?"disabled":""}>−</button><span class="cqtyval" aria-live="polite">${i.qty}</span><button type="button" onclick="setQty(${idx},1)" aria-label="Increase quantity" ${i.qty>=10?"disabled":""}>+</button><span class="cline">Rs ${(p.price*i.qty).toLocaleString()}</span><button type="button" class="crm" onclick="removeItem(${idx})">Remove</button></div></div></div>`}).join("");
 document.getElementById("cartTotal").textContent="Rs "+cartTotal().toLocaleString()}
let lastFocus=null;function openCart(){const d=document.getElementById("cartDrawer");lastFocus=document.activeElement;d.classList.add("open");d.removeAttribute("inert");d.setAttribute("aria-hidden","false");document.getElementById("cartOverlay").classList.add("show");const b=document.getElementById("cartBtn");if(b)b.setAttribute("aria-expanded","true");const c=document.getElementById("cartClose");if(c)c.focus()}
function closeCart(){const d=document.getElementById("cartDrawer");if(!d.classList.contains("open"))return;d.classList.remove("open");d.setAttribute("inert","");d.setAttribute("aria-hidden","true");document.getElementById("cartOverlay").classList.remove("show");const b=document.getElementById("cartBtn");if(b)b.setAttribute("aria-expanded","false");if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function checkoutWA(){if(!cart.length){alert("Your cart is empty.");return}
 const lines=cart.map(i=>{const p=PRODUCTS[i.slug];return `• ${p.name} — Size ${i.size} × ${i.qty} = Rs ${(p.price*i.qty).toLocaleString()}`});
 const msg=`Assalamualaikum! I want to order from DYNOSHI:\n\n${lines.join("\n")}\n\nSubtotal: Rs ${cartTotal().toLocaleString()} (COD)\nDelivery charges: please confirm\n\nPlease confirm my order, the delivery charges and the final total before making it.\nName:\nPhone:\nCity:\nAddress:`;
 window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank")}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();const nav=document.getElementById("mainNav");if(nav&&nav.classList.contains("open"))toggleMenu();const bar=document.getElementById("searchBar");if(bar&&!bar.hidden)toggleSearch()}});
document.querySelectorAll(".size").forEach(b=>b.onclick=()=>{document.querySelectorAll(".size").forEach(x=>{x.classList.remove("sel");x.setAttribute("aria-pressed","false")});b.classList.add("sel");b.setAttribute("aria-pressed","true")});
function toggleMenu(){const nav=document.getElementById("mainNav"),btn=document.getElementById("menuBtn");const open=nav.classList.toggle("open");btn.classList.toggle("open",open);btn.setAttribute("aria-expanded",open);btn.setAttribute("aria-label",open?"Close menu":"Open menu")}
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{const nav=document.getElementById("mainNav");if(nav.classList.contains("open"))toggleMenu()}));
function toggleSearch(){const bar=document.getElementById("searchBar"),btn=document.getElementById("searchBtn");const open=bar.hidden;bar.hidden=!open;btn.setAttribute("aria-expanded",open);if(open)document.getElementById("searchInput").focus()}
/* Wishlist (validated localStorage) */
function loadWish(){try{const raw=JSON.parse(localStorage.getItem("dynoshi_wishlist")||"[]");
 if(!Array.isArray(raw))return[];
 const out=[];for(const slug of raw){if(typeof slug==="string"&&Object.prototype.hasOwnProperty.call(PRODUCTS,slug)&&!out.includes(slug))out.push(slug)}
 return out.slice(0,60)}catch(e){return[]}}
let wishlist=loadWish();
function saveWish(){try{localStorage.setItem("dynoshi_wishlist",JSON.stringify(wishlist))}catch(e){}}
function paintWish(){document.querySelectorAll("[data-wish]").forEach(b=>{const on=wishlist.includes(b.dataset.wish);
 b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");
 const ic=b.querySelector("span");if(ic)ic.textContent=on?"♥":"♡";
 const name=(PRODUCTS[b.dataset.wish]||{}).name||"design";
 b.setAttribute("aria-label",(on?"Remove ":"Save ")+name+(on?" from wishlist":" to wishlist"))});
 const wc=document.getElementById("wishCount");if(wc)wc.textContent=wishlist.length}
function toggleWish(e,slug){if(e){e.preventDefault();e.stopPropagation()}
 if(!Object.prototype.hasOwnProperty.call(PRODUCTS,slug))return;
 wishlist=wishlist.includes(slug)?wishlist.filter(x=>x!==slug):[slug,...wishlist].slice(0,60);
 saveWish();paintWish();
 const sel=document.querySelector('.chip[data-filter="__wishlist"].sel');
 if(sel)applyFilter("__wishlist")}
const chips=document.querySelectorAll(".chip[data-filter]");
function shopCards(){return document.querySelectorAll("#shopGrid .card")}
function setCount(n,label){const sc=document.getElementById("shopCount");if(sc)sc.textContent=n+" design"+(n===1?"":"s")+label;
 const nr=document.getElementById("noResults");if(nr)nr.hidden=n>0}
function hideSearchBar(){const sr=document.getElementById("searchResults");if(sr)sr.hidden=true}
function setHeading(t){const h=document.getElementById("shopHeading");if(h)h.textContent=t}
function applyFilter(f){if(!f||![...chips].some(c=>c.dataset.filter===f))f="All";let n=0;
 const isWish=f==="__wishlist";
 shopCards().forEach(c=>{const show=isWish?wishlist.includes(c.dataset.slug):(f==="All"||c.dataset.series===f);c.style.display=show?"":"none";if(show)n++});
 chips.forEach(c=>{const on=c.dataset.filter===f;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on?"true":"false")});hideSearchBar();
 const we=document.getElementById("wishEmpty");if(we)we.hidden=!(isWish&&n===0);
 const nr=document.getElementById("noResults");if(nr&&isWish)nr.hidden=true;
 setCount(n,isWish?" in your wishlist":(f==="All"?"":" — "+f));
 setHeading(isWish?"♥ WISHLIST — "+n+" DESIGN"+(n===1?"":"S"):(f==="All"?"ALL 30 DESIGNS":f.toUpperCase()+" — "+n+" DESIGN"+(n===1?"":"S")))}
function applySearch(q){const term=q.trim().toLowerCase();let n=0;
 const we=document.getElementById("wishEmpty");if(we)we.hidden=true;
 shopCards().forEach(c=>{const show=(c.dataset.search||"").includes(term);c.style.display=show?"":"none";if(show)n++});
 chips.forEach(c=>{c.classList.remove("sel");c.setAttribute("aria-pressed","false")});
 const sr=document.getElementById("searchResults");if(sr){sr.hidden=false;
  document.getElementById("searchResultsText").textContent='Results for "'+q.trim()+'"';}
 setCount(n,' matching "'+q.trim()+'"');setHeading(n?"SEARCH — "+n+" DESIGN"+(n===1?"":"S"):"NO DESIGNS FOUND")}
function clearSearch(){history.replaceState(null,"","/shop/");applyFilter("All")}
chips.forEach(c=>c.onclick=()=>{if(new URLSearchParams(location.search).get("q"))history.replaceState(null,"","/shop/");applyFilter(c.dataset.filter)});
if(chips.length){const params=new URLSearchParams(location.search);const q=params.get("q"),series=params.get("series");
 if(q&&q.trim())applySearch(q);
 else if(params.get("wishlist")==="1")applyFilter("__wishlist");
 else applyFilter(series&&[...chips].some(c=>c.dataset.filter===series)?series:"All")}
const revealEls=[...document.querySelectorAll(".reveal")];
revealEls.forEach((el,i)=>{el.style.setProperty("--d",((i%8)*65)+"ms")});
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window)){revealEls.forEach(el=>el.classList.add("in"))}
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -4% 0px"});revealEls.forEach(el=>io.observe(el))}

const REDUCED=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* skeleton shimmer until image load */
document.querySelectorAll(".skel-img").forEach(img=>{const done=()=>{img.classList.add("loaded");const w=img.closest(".skel");if(w)w.classList.add("loaded")};
 if(img.complete&&img.naturalWidth)done();else{img.addEventListener("load",done,{once:true});img.addEventListener("error",done,{once:true})}});
setTimeout(()=>document.querySelectorAll(".skel,.skel-img").forEach(el=>el.classList.add("loaded")),2600);
/* 3D tilt + spotlight (fine pointers only) */
if(!REDUCED&&window.matchMedia("(pointer:fine)").matches){
 document.querySelectorAll(".card,.col,.ccard,.whyitem,.stat").forEach(el=>{
  let raf=0;
  el.addEventListener("pointermove",e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   el.style.setProperty("--mx",(x*100)+"%");el.style.setProperty("--my",(y*100)+"%");
   el.style.setProperty("--ry",((x-.5)*7).toFixed(2)+"deg");el.style.setProperty("--rx",((.5-y)*7).toFixed(2)+"deg");
   el.classList.add("tilting")})});
  el.addEventListener("pointerleave",()=>{el.classList.remove("tilting");el.style.removeProperty("--rx");el.style.removeProperty("--ry")});
 });
}
/* subtle parallax: desktop fine-pointer only (mobile scroll stays free) */
if(!REDUCED&&window.matchMedia("(min-width:861px) and (pointer:fine)").matches){
 const px=[...document.querySelectorAll("[data-parallax]")];let ticking=false;
 const run=()=>{ticking=false;const vh=window.innerHeight;
  px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;
   const f=parseFloat(el.dataset.parallax)||0.04;const off=(r.top+r.height/2-vh/2)*-f;
   el.style.setProperty("--py",off.toFixed(1)+"px")})};
 window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(run)}},{passive:true});
 run();
}
/* page transitions for internal links only */
if(!REDUCED){
 document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]");if(!a)return;
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  if(a.target==="_blank"||a.hasAttribute("download"))return;
  let u;try{u=new URL(a.href,location.href)}catch(_){return}
  if(u.origin!==location.origin)return;
  if(u.pathname===location.pathname&&u.search===location.search)return;
  e.preventDefault();document.body.classList.add("leaving");
  setTimeout(()=>{location.href=u.href},210);
 });
}
function copyLink(btn,url){const done=()=>{const old=btn.textContent;btn.textContent="Copied ✓";btn.classList.add("copied");setTimeout(()=>{btn.textContent=old;btn.classList.remove("copied")},1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done).catch(()=>{window.prompt("Copy this link:",url)})}
 else{const t=document.createElement("textarea");t.value=url;document.body.appendChild(t);t.select();try{document.execCommand("copy");done()}catch(_){window.prompt("Copy this link:",url)}t.remove()}}
/* Hero poster carousel: auto 4s, dots, arrows, swipe, seamless loop */
(function(){
 const root=document.getElementById("heroCarousel");if(!root)return;
 const track=document.getElementById("hcarTrack"),dotsBox=document.getElementById("hcarDots");
 const slides=[...track.children],N=slides.length;if(N<2)return;
 const clone=slides[0].cloneNode(true);clone.setAttribute("aria-hidden","true");
 clone.querySelectorAll("a,button").forEach(a=>a.tabIndex=-1);clone.setAttribute("inert","");track.appendChild(clone);
 let i=0,timer=null,paused=false,startX=null,swiped=false;
 const dots=slides.map((_,k)=>{const d=document.createElement("button");d.type="button";d.className="hcar-dot";
  d.setAttribute("aria-label","Go to poster "+(k+1)+" of "+N);d.onclick=()=>{go(k);restart()};dotsBox.appendChild(d);return d});
 function paint(){dots.forEach((d,k)=>{d.classList.toggle("on",k===i%N);if(k===i%N)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current")});
  slides.forEach((sl,k)=>{const on=k===i%N;sl.setAttribute("aria-hidden",on?"false":"true");
   sl.querySelectorAll("a,button").forEach(a=>a.tabIndex=on?0:-1);if(on)sl.removeAttribute("inert");else sl.setAttribute("inert","")})}
 function go(k,anim=true){i=k;track.style.transition=anim&&!REDUCED?"transform .65s cubic-bezier(.22,.8,.24,1)":"none";
  track.style.transform="translateX(-"+(i*100)+"%)";paint()}
 function next(){if(i>=N)return;go(i+1);
  if(i===N)setTimeout(()=>go(0,false),REDUCED?0:680)}
 function prev(){if(i===0){go(N,false);requestAnimationFrame(()=>requestAnimationFrame(()=>go(N-1)))}else go(i-1)}
 function stop(){if(timer){clearInterval(timer);timer=null}}
 function start(){stop();if(REDUCED||paused||document.hidden)return;timer=setInterval(next,4000)}
 function restart(){start()}
 document.getElementById("hcarNext").onclick=()=>{next();restart()};
 document.getElementById("hcarPrev").onclick=()=>{prev();restart()};
 root.addEventListener("pointerenter",()=>{paused=true;stop()});
 root.addEventListener("pointerleave",()=>{paused=false;start()});
 root.addEventListener("focusin",()=>{paused=true;stop()});
 root.addEventListener("focusout",()=>{paused=false;start()});
 document.addEventListener("visibilitychange",start);
 if("IntersectionObserver" in window){new IntersectionObserver(es=>es.forEach(e=>{paused=!e.isIntersecting;e.isIntersecting?start():stop()}),{threshold:.05}).observe(root)}
 root.addEventListener("pointerdown",e=>{startX=e.clientX;swiped=false;paused=true;stop()},{passive:true});
 root.addEventListener("pointerup",e=>{if(startX===null)return;const dx=e.clientX-startX;startX=null;
  if(Math.abs(dx)>42){swiped=true;dx<0?next():prev()}paused=false;start()},{passive:true});
 root.addEventListener("pointercancel",()=>{startX=null;paused=false;start()},{passive:true});
 root.addEventListener("click",e=>{if(swiped){e.preventDefault();e.stopPropagation();swiped=false}},true);
 root.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){next();restart()}if(e.key==="ArrowLeft"){prev();restart()}});
 go(0,false);start();
})();

/* Recently viewed (product pages) */
function loadRecent(){try{const raw=JSON.parse(localStorage.getItem("dynoshi_recent")||"[]");
 if(!Array.isArray(raw))return[];
 const out=[];for(const slug of raw){if(typeof slug==="string"&&Object.prototype.hasOwnProperty.call(PRODUCTS,slug)&&!out.includes(slug))out.push(slug)}
 return out.slice(0,8)}catch(e){return[]}}
function recentCard(slug){const p=PRODUCTS[slug];
 const art=document.createElement("article");art.className="card";art.dataset.slug=slug;
 art.innerHTML='<button type="button" class="wishbtn" data-wish="'+slug+'" aria-pressed="false"><span aria-hidden="true">♡</span></button>'
 +'<a href="'+p.url+'"><div class="cimg"><img decoding="async" src="'+p.img+'" alt="" loading="lazy"><span class="tag"></span></div>'
 +'<div class="cbody"><h3></h3><div class="price">Rs 1,999 <small>COD available</small></div></div></a>'
 +'<button type="button" class="btn ghost full">Add to Cart</button>';
 art.querySelector("img").alt=p.name;
 art.querySelector(".tag").textContent=p.series;
 art.querySelector("h3").textContent=p.name;
 art.querySelector("[data-wish]").addEventListener("click",e=>toggleWish(e,slug));
 const add=art.querySelector(".btn");add.textContent="Add to Cart";
 add.setAttribute("aria-label","Add "+p.name+" to cart, size M");
 add.addEventListener("click",()=>quickAdd(slug));
 return art}
(function(){const sec=document.querySelector("[data-product]");if(!sec)return;
 const cur=sec.dataset.product;
 if(!Object.prototype.hasOwnProperty.call(PRODUCTS,cur))return;
 const prev=loadRecent().filter(x=>x!==cur);
 try{localStorage.setItem("dynoshi_recent",JSON.stringify([cur,...prev].slice(0,8)))}catch(e){}
 const show=prev.slice(0,4),grid=document.getElementById("recentGrid"),wrap=document.getElementById("recentSec");
 if(show.length&&grid&&wrap){show.forEach(slug=>grid.appendChild(recentCard(slug)));wrap.hidden=false}})();
/* Product image lightbox (native dialog: Escape + focus handled) */
let lbReturn=null;
function openLightbox(){const d=document.getElementById("lightbox");if(!d)return;
 lbReturn=document.activeElement;
 if(typeof d.showModal==="function"){if(!d.open)d.showModal()}
 else d.setAttribute("open","");
 const c=d.querySelector(".lbclose");if(c)c.focus()}
function closeLightbox(){const d=document.getElementById("lightbox");if(!d)return;
 if(d.open&&typeof d.close==="function")d.close();else d.removeAttribute("open");
 if(lbReturn&&lbReturn.focus)lbReturn.focus()}
(function(){const d=document.getElementById("lightbox");if(!d)return;
 d.addEventListener("click",e=>{if(e.target===d)closeLightbox()});
 d.addEventListener("close",()=>{if(lbReturn&&lbReturn.focus)lbReturn.focus()})})();
paintWish();
renderCart();

