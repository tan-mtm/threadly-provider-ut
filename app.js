const providers = [
  { id: 'taytum', name: 'Taytum', studio: 'Taytum Nykelle', area: 'Goleta', rating: '5.0', services: ['Hemming','Custom garment','Alterations'], price: 15, turnaround: 'Hemming 2–3 days; custom orders 2–4 weeks', next:'Tomorrow', distance:'4.2 mi', languages:'English', completed:42, image: './assets/founder.jpg.png', verified: true },
  { id: 'marisol', name: 'Marisol', studio: 'Vega Stitch & Alter', area: 'Downtown', rating: '4.8', services: ['Alterations','Tailoring','Repairs'], price: 20, turnaround: 'Most jobs in 3–5 days', next:'Tuesday', distance:'1.3 mi', languages:'English, Spanish', completed:118, image: './assets/sewist-marisol.jpg', verified: true },
  { id: 'odette', name: 'Odette', studio: 'Odette Bridal Atelier', area: 'Riviera', rating: '4.9', services: ['Wedding dress','Alterations','Custom garment'], price: 45, turnaround: 'Bridal fittings by appointment; 1–2 weeks typical', next:'Wednesday', distance:'2.1 mi', languages:'English, French', completed:206, image: './assets/sewist-odette.jpg', verified: true },
  { id: 'jamie', name: 'Jamie', studio: 'Blue Thread Denim Works', area: 'Funk Zone', rating: '4.7', services: ['Repairs','Alterations','Tailoring'], price: 22, turnaround: 'Repairs often same week', next:'Friday', distance:'0.8 mi', languages:'English', completed:76, image: './assets/sewist-jamie.jpg', verified: false },
  { id: 'priya', name: 'Priya', studio: 'Quick Hem Studio', area: 'Goleta', rating: '4.6', services: ['Hemming','Alterations','Repairs'], price: 12, turnaround: 'Same-day hemming when booked before noon', next:'Today', distance:'5.0 mi', languages:'English, Hindi', completed:91, image: './assets/sewist-priya.jpg', verified: true }
];

const defaultRequests = [
  { id: 'r1', customer: 'Maya Chen', initials: 'MC', service: 'Bridal hemming', item: 'Silk wedding guest dress', submitted: 'Today, 9:42 AM', deadline: 'November 14', status: 'new', budget: 'Not provided', description: 'The dress is about 2 inches too long with the shoes I plan to wear. I would like to keep the original hem if possible.', location: 'Santa Barbara', photo: true },
  { id: 'r2', customer: 'Luis Ortega', initials: 'LO', service: 'Repairs', item: 'Denim jacket', submitted: 'Yesterday, 4:18 PM', deadline: 'No deadline', status: 'quoted', budget: '$40–60', description: 'The elbow has a tear about three inches long. I am open to visible mending.', location: 'Goleta', photo: true, quote: '$48' },
  { id: 'r3', customer: 'Elena Park', initials: 'EP', service: 'Alterations', item: 'Vintage wool trousers', submitted: 'Oct 28, 1:05 PM', deadline: 'November 20', status: 'accepted', jobStatus: 'Fitting scheduled', budget: '$60–90', description: 'The waist needs to come in and the legs are wider than I prefer.', location: 'Santa Barbara', photo: false, quote: '$72' }
];

const profileDefault = { name:'Odette', studio:'Odette Bridal Atelier', location:'Riviera, Santa Barbara', bio:'Bridal and formal-wear specialist, from last-minute bustle fixes to full gown alterations.', experience:'18', response:'Within 24 hours', visible:true };
const servicesDefault = [
  { id:'wedding', name:'Wedding dress alterations', note:'Fittings required', price:85 },
  { id:'bridal-hemming', name:'Bridal hemming', note:'Original hem when possible', price:45 },
  { id:'custom', name:'Custom garment', note:'Consultation required', price:200 }
];
const defaultCustomerRequests = [
  { id:'c1', providerId:'marisol', service:'Alterations', item:'Black cocktail dress', deadline:'November 21', submitted:'November 7', updated:'Today, 10:24 AM', status:'quoted', quote:'$68', budget:'$50–80', note:'Marisol sent a quote. Review the price and fitting details.' },
  { id:'c2', providerId:'priya', service:'Hemming', item:'Two pairs of jeans', deadline:'November 18', submitted:'November 5', updated:'Yesterday, 3:10 PM', status:'accepted', quote:'$32', budget:'$30–50', note:'Priya accepted your order and is working on the hems.' },
  { id:'c3', providerId:'taytum', service:'Repairs', item:'Denim jacket', deadline:'November 15', submitted:'November 2', updated:'Today, 8:15 AM', status:'ready', quote:'$48', budget:'$40–60', note:'Your jacket is ready. Arrange pickup with Taytum.' }
];
const heroPlaces = [
  { src:'./assets/shop-hero.png', alt:'A neighborhood sewing shop with a striped awning, dress forms, and spools of thread in the window', position:'center 30%' },
  { src:'./assets/street-shop.jpg', alt:'A neighborhood alteration shop viewed from the street', position:'center' },
  { src:'./assets/thread-studio.jpg', alt:'A sewing studio filled with colorful thread and fabric', position:'center' },
  { src:'./assets/workroom.jpg', alt:'A sewing workroom with machines, dress forms, and tables of fabric', position:'center' },
  { src:'./assets/window-table.jpg', alt:'A sunlit sewing table beside a shop window', position:'center' }
];
let state = {
  requests: JSON.parse(localStorage.getItem('threadly-requests') || 'null') || defaultRequests,
  profile: JSON.parse(localStorage.getItem('threadly-profile') || 'null') || profileDefault,
  services: JSON.parse(localStorage.getItem('threadly-services') || 'null') || servicesDefault,
  availability: JSON.parse(localStorage.getItem('threadly-availability') || 'null') || {Mon:false,Tue:false,Wed:true,Thu:true,Fri:true,Sat:true,Sun:true},
  favorites: JSON.parse(localStorage.getItem('threadly-favorites') || '[]'),
  customerRequests: JSON.parse(localStorage.getItem('threadly-customer-requests-v2') || 'null') || defaultCustomerRequests,
  capacity: JSON.parse(localStorage.getItem('threadly-capacity') || 'null') || {weekly:6,rushFee:25,next:'Wednesday'},
  filter: { service:'All services', area:'All areas', deadline:'Any deadline' }
};

const main = document.querySelector('#main');
const modalRoot = document.querySelector('#modal-root');
const sewTransition = document.querySelector('#sew-transition');
const motionToggle = document.querySelector('#motion-toggle');
const esc = (v='') => String(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const money = n => `$${Number(n).toFixed(0)}`;
const statusLabel = s => ({new:'New request',quoted:'Quote sent',accepted:'Accepted',declined:'Declined'}[s] || s);
function persist(){ localStorage.setItem('threadly-requests',JSON.stringify(state.requests)); localStorage.setItem('threadly-profile',JSON.stringify(state.profile)); localStorage.setItem('threadly-services',JSON.stringify(state.services)); localStorage.setItem('threadly-availability',JSON.stringify(state.availability)); localStorage.setItem('threadly-favorites',JSON.stringify(state.favorites)); localStorage.setItem('threadly-customer-requests-v2',JSON.stringify(state.customerRequests)); localStorage.setItem('threadly-capacity',JSON.stringify(state.capacity)); }
function resetTestData(){
  ['threadly-requests','threadly-profile','threadly-services','threadly-availability','threadly-favorites','threadly-customer-requests','threadly-customer-requests-v2','threadly-capacity'].forEach(key=>localStorage.removeItem(key));
  state.requests=structuredClone(defaultRequests);
  state.profile={...profileDefault};
  state.services=structuredClone(servicesDefault);
  state.availability={Mon:false,Tue:false,Wed:true,Thu:true,Fri:true,Sat:true,Sun:true};
  state.favorites=[];
  state.customerRequests=structuredClone(defaultCustomerRequests);
  state.capacity={weekly:6,rushFee:25,next:'Wednesday'};
  toast('Test data reset for the next participant');
  renderOverview();
}
function toast(message){ const el=document.querySelector('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove('show'),2600); }
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionEnabled = localStorage.getItem('threadly-motion') !== 'off' && !reduceMotion.matches;
let heroIndex = 0;
let homeCarouselTimer = null;
function applyMotionPreference(){ document.body.classList.toggle('motion-off',!motionEnabled); motionToggle.textContent=`Motion: ${motionEnabled?'on':'off'}`; motionToggle.setAttribute('aria-pressed',String(motionEnabled)); }
function startSewTransition(){ if(!motionEnabled || reduceMotion.matches) return; sewTransition.classList.remove('is-sewing'); void sewTransition.offsetWidth; sewTransition.classList.add('is-sewing'); }
function stopHomeCarousel(){ if(homeCarouselTimer){ clearInterval(homeCarouselTimer); homeCarouselTimer=null; } }
function startHomeCarousel(){
  stopHomeCarousel();
  if(!motionEnabled || reduceMotion.matches || location.hash!=='#/home' || !document.querySelector('.place-gallery')) return;
  homeCarouselTimer=setInterval(()=>setHeroPlace((heroIndex+1)%heroPlaces.length,false),4800);
}
function setHeroPlace(index,restart=true){
  heroIndex=(index+heroPlaces.length)%heroPlaces.length;
  document.querySelectorAll('.hero-place-image').forEach((image,i)=>{
    const active=i===heroIndex;
    image.classList.toggle('active',active);
    image.alt=active?heroPlaces[i].alt:'';
    image.setAttribute('aria-hidden',String(!active));
  });
  document.querySelectorAll('.gallery-dots button').forEach((button,i)=>{
    const active=i===heroIndex;
    button.classList.toggle('active',active);
    if(active) button.setAttribute('aria-current','true'); else button.removeAttribute('aria-current');
  });
  if(restart){
    const gallery=document.querySelector('.place-gallery');
    if(gallery && (gallery.matches(':hover') || gallery.contains(document.activeElement))) stopHomeCarousel();
    else startHomeCarousel();
  }
}
motionToggle.addEventListener('click',()=>{ motionEnabled=!motionEnabled; localStorage.setItem('threadly-motion',motionEnabled?'on':'off'); applyMotionPreference(); if(motionEnabled) startHomeCarousel(); else stopHomeCarousel(); toast(`Motion turned ${motionEnabled?'on':'off'}`); });
applyMotionPreference();

function setActive(area){
  document.querySelectorAll('[data-nav],[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.nav===area||a.dataset.page===area));
}
function route(){
  startSewTransition();
  const hash = location.hash || '#/home';
  if(hash!=='#/home') stopHomeCarousel();
  if(hash.startsWith('#/provider')){ setActive('provider'); renderProvider(hash.replace('#/provider','') || '/'); }
  else if(hash==='#/home'){ setActive('home'); renderHome(); }
  else if(hash==='#/map'){ setActive('map'); renderMapView(); }
  else if(hash==='#/saved'){ setActive('saved'); renderSaved(); }
  else if(hash==='#/my-requests'){ setActive('requests'); renderMyRequests(); }
  else if(hash.startsWith('#/signup')){ setActive('signup'); renderSignup(hash.replace('#/signup','') || '/'); }
  else if(hash==='#/help'){ setActive('help'); renderHelp(); }
  else if(hash==='#/about'){ setActive('about'); renderAbout(); }
  else if(hash.startsWith('#/request/')){ setActive('search'); renderQuoteRequest(hash.split('/').pop()); }
  else { setActive('search'); renderCustomer(hash); }
  window.scrollTo({top:0});
}

function renderCustomer(hash){
  const profileMatch = hash.match(/^#\/seamstress\/(.+)$/);
  if(profileMatch) return renderPublicProfile(profileMatch[1]);
  const filtered = providers.filter(p => (state.filter.service==='All services'||p.services.includes(state.filter.service)) && (state.filter.area==='All areas'||p.area===state.filter.area));
  main.innerHTML = `<div class="page search-page"><section aria-labelledby="results-title">
    <div class="section-head search-heading"><h1 id="results-title">Find a seamstress</h1><div class="view-actions" aria-label="View"><button class="active">List</button><button onclick="location.hash='#/map'">Map</button><button onclick="location.hash='#/saved'">Saved (${state.favorites.length})</button></div></div>
    <div class="stitched-rule"></div>
    <div class="search-filters" role="search">
      <div class="field"><label for="service-filter">Service</label><select id="service-filter">${['All services','Hemming','Alterations','Repairs','Custom garment','Wedding dress','Tailoring'].map(x=>`<option ${x===state.filter.service?'selected':''}>${x}</option>`).join('')}</select></div>
      <div class="field"><label for="area-filter">Area</label><select id="area-filter">${['All areas','Goleta','Downtown','Riviera','Funk Zone'].map(x=>`<option ${x===state.filter.area?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label for="deadline-filter">Needed by</label><select id="deadline-filter">${['Any deadline','This week','1–2 weeks','Flexible'].map(x=>`<option ${x===state.filter.deadline?'selected':''}>${x}</option>`).join('')}</select></div>
    </div>
    <div class="search-layout"><div class="listing-grid">${filtered.length?filtered.map(providerCard).join(''):`<div class="empty-note">No seamstresses match these filters. Try another service or area.</div>`}</div>${filtered.length?mapPreview():''}</div>
  </section></div>`;
  const applyFilters=()=>{ state.filter.service=document.querySelector('#service-filter').value;state.filter.area=document.querySelector('#area-filter').value;state.filter.deadline=document.querySelector('#deadline-filter').value;renderCustomer('#/search'); };
  document.querySelector('#service-filter').onchange=applyFilters;
  document.querySelector('#area-filter').onchange=applyFilters;
  document.querySelector('#deadline-filter').onchange=applyFilters;
}

function providerCard(p){ const saved=state.favorites.includes(p.id); const service=state.filter.service==='All services'?'Services':state.filter.service; return `<article class="card provider-card-wrap"><a class="provider-card" href="#/seamstress/${p.id}"><img class="provider-photo" src="${p.image}" alt="${esc(p.name)} of ${esc(p.studio)}"><div class="provider-card-body"><div class="card-top"><div><h2>${esc(p.name)}</h2><div class="muted">${esc(p.studio)}</div></div>${p.verified?'<span class="verified">Verified</span>':''}</div><div class="area">${esc(p.area)} · ${esc(p.distance)}</div><div class="tag-row">${p.services.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div><div class="card-top card-price"><span class="price">${esc(service)} from ${money(p.price)}</span><span class="rating">★ ${p.rating}</span></div><p class="availability-line">Next available: <strong>${esc(p.next)}</strong></p><p class="small muted">${esc(p.turnaround)}</p></div></a><button class="favorite ${saved?'selected':''}" aria-label="${saved?'Remove':'Add'} ${esc(p.name)} ${saved?'from':'to'} saved" aria-pressed="${saved}" onclick="event.stopPropagation();toggleFavorite('${p.id}')">${saved?'♥':'♡'}</button></article>`; }

function toggleFavorite(id){ const index=state.favorites.indexOf(id); if(index>=0) state.favorites.splice(index,1); else state.favorites.push(id); persist(); toast(index>=0?'Removed from saved':'Saved for later'); route(); }

function mapPreview(){ return `<aside class="map-card" aria-label="Map of seamstresses in Santa Barbara and Goleta"><div class="map-controls"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button></div><span class="map-pin pin-one"></span><span class="map-pin pin-two"></span><span class="map-pin pin-three"></span><span class="map-pin pin-four"></span><div class="map-label goleta">Goleta</div><div class="map-label santa-barbara">Santa Barbara</div></aside>`; }

function renderHome(){
  stopHomeCarousel();
  main.innerHTML=`<div class="page home-page"><section class="home-hero"><div class="place-gallery" role="region" aria-roledescription="carousel" aria-label="Sewing places"><div class="place-gallery-stage">${heroPlaces.map((place,i)=>`<img class="hero-place-image ${i===heroIndex?'active':''}" src="${place.src}" alt="${i===heroIndex?esc(place.alt):''}" aria-hidden="${i!==heroIndex}" style="object-position:${place.position}">`).join('')}</div><div class="gallery-dots">${heroPlaces.map((_,i)=>`<button class="${i===heroIndex?'active':''}" aria-label="Show sewing place ${i+1}" ${i===heroIndex?'aria-current="true"':''} data-place-index="${i}"></button>`).join('')}</div></div><div class="home-copy"><h1>Threadly.<br>Connecting you to the people who sew.</h1><p>Hemming, alterations, custom garments, and repairs from seamstresses near you. See their work, compare starting prices, and request a quote without chasing messages.</p><form id="home-search" class="home-search"><div class="field"><label for="home-service">What do you need?</label><select id="home-service"><option>All services</option><option>Hemming</option><option>Alterations</option><option>Repairs</option><option>Custom garment</option></select></div><div class="field"><label for="home-area">Where?</label><select id="home-area"><option>All areas</option><option>Goleta</option><option>Downtown</option><option>Riviera</option></select></div><button class="btn">Search</button></form></div></section></div>`;
  const gallery=document.querySelector('.place-gallery');
  gallery.querySelectorAll('[data-place-index]').forEach(button=>button.addEventListener('click',()=>setHeroPlace(Number(button.dataset.placeIndex))));
  gallery.addEventListener('pointerenter',stopHomeCarousel);
  gallery.addEventListener('pointerleave',startHomeCarousel);
  gallery.addEventListener('focusin',stopHomeCarousel);
  gallery.addEventListener('focusout',event=>{ if(!gallery.contains(event.relatedTarget)) startHomeCarousel(); });
  document.querySelector('#home-search').onsubmit=e=>{e.preventDefault();state.filter={...state.filter,service:document.querySelector('#home-service').value,area:document.querySelector('#home-area').value};location.hash='#/search';};
  startHomeCarousel();
}

function renderMapView(){
  const filtered = providers.filter(p => (state.filter.service==='All services'||p.services.includes(state.filter.service)) && (state.filter.area==='All areas'||p.area===state.filter.area));
  main.innerHTML=`<div class="page map-page"><div class="section-head search-heading"><h1>Map</h1><div class="view-actions" aria-label="View"><button onclick="location.hash='#/search'">List</button><button class="active">Map</button><button onclick="location.hash='#/saved'">Saved (${state.favorites.length})</button></div></div><div class="stitched-rule"></div><div class="search-filters map-filters" role="search"><div class="field"><label for="map-service-filter">Service</label><select id="map-service-filter">${['All services','Hemming','Alterations','Repairs','Custom garment','Wedding dress','Tailoring'].map(x=>`<option ${x===state.filter.service?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label for="map-area-filter">Area</label><select id="map-area-filter">${['All areas','Goleta','Downtown','Riviera','Funk Zone'].map(x=>`<option ${x===state.filter.area?'selected':''}>${x}</option>`).join('')}</select></div></div><div id="customer-map" class="customer-map" role="region" aria-label="Map of seamstresses in Santa Barbara and Goleta"></div></div>`;
  const applyMapFilters=()=>{ state.filter.service=document.querySelector('#map-service-filter').value; state.filter.area=document.querySelector('#map-area-filter').value; renderMapView(); };
  document.querySelector('#map-service-filter').onchange=applyMapFilters;
  document.querySelector('#map-area-filter').onchange=applyMapFilters;
  initCustomerMap(filtered);
}

function initCustomerMap(items){
  if(!window.L){ document.querySelector('#customer-map').innerHTML='<div class="map-unavailable">Map tiles are temporarily unavailable.</div>'; return; }
  const coordinates={taytum:[34.4388,-119.8307],marisol:[34.4208,-119.7047],odette:[34.4371,-119.6946],jamie:[34.4122,-119.6921],priya:[34.4451,-119.8524]};
  const map=L.map('customer-map',{zoomControl:true,scrollWheelZoom:false}).setView([34.425,-119.755],12);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © <a href="https://www.esri.com/">Esri</a>',maxZoom:19}).addTo(map);
  const markerIcon=L.divIcon({className:'threadly-marker-wrap',html:'<span class="threadly-marker"></span>',iconSize:[26,34],iconAnchor:[13,32],popupAnchor:[0,-30]});
  items.forEach(p=>L.marker(coordinates[p.id],{icon:markerIcon,keyboard:true,title:p.name}).addTo(map).bindPopup(`<a class="map-popup" href="#/seamstress/${p.id}"><strong>${esc(p.name)}</strong><span>${esc(p.studio)} · ${esc(p.area)}</span><b>From ${money(p.price)} · ★ ${p.rating}</b></a>`));
}

function renderHelp(){
  main.innerHTML=`<div class="page simple-page"><h1>Help</h1><p class="simple-lead">Describe what you need done. Threadly suggests up to three sewists in Santa Barbara or Goleta, each with a service they already offer.</p><div class="stitched-rule"></div><form id="help-form" class="help-form"><div class="field"><label for="job-description">Job description</label><textarea id="job-description" placeholder="Hem these jeans, take in a dress…" required></textarea></div><div class="field"><label for="job-area">Area</label><select id="job-area"><option>Santa Barbara or Goleta</option><option>Santa Barbara</option><option>Goleta</option></select></div><button class="btn">Suggest sewists</button></form><div class="spool-pattern" aria-hidden="true"><span>◉╱╲</span><span>◉╱╲</span><span>◉╱╲</span></div></div>`;
  document.querySelector('#help-form').onsubmit=e=>{e.preventDefault();state.filter={service:'All services',area:'All areas'};location.hash='#/search';toast('Suggested sewists shown for your test request');};
}

function renderAbout(){
  main.innerHTML=`<div class="page simple-page about-page"><h1>About Threadly</h1><p class="about-tagline">Connecting you to the people who sew.</p><div class="stitched-rule"></div><section class="card story-card"><h2>Why this matters</h2><p>Most people want to keep wearing the clothes they already own, but finding a trusted local sewist is harder than it should be. Yelp and Google show names, not portfolios. Instagram takes forever. Dry cleaners offer alterations without showing who actually does the work or what it costs.</p><p>Threadly puts nearby seamstresses in one place: real work, starting prices, and a simple way to request a quote. That helps people repair and alter instead of replacing, which is good for your wardrobe, your wallet, and less waste.</p></section><section class="card story-card"><h2>Who it's for</h2><p>Shoppers who buy secondhand, mend what they can, and still need a skilled sewist for hems, repairs, and fit. Threadly is built for customers first. Browse, compare, and reach out without chasing DMs.</p></section><section class="card story-card"><h2>How it works</h2><ol class="steps"><li><span>1</span>Search by service and neighborhood.</li><li><span>2</span>Compare seamstresses on the map or in the list.</li><li><span>3</span>Open a profile and see the portfolio and starting prices.</li><li><span>4</span>Send a quote request in one form.</li></ol><div class="form-actions"><a class="btn" href="#/search">Find a seamstress</a><a class="btn btn-secondary" href="#/map">View map</a></div></section></div>`;
}

function renderSignup(path){
  if(path==='/customer') return renderSignupForm('customer');
  if(path==='/seamstress') return renderSignupForm('seamstress');
  main.innerHTML=`<div class="page signup-page"><div class="signup-intro"><div class="eyebrow">Join Threadly</div><h1>What would you like to do?</h1><p class="lead">Choose the experience that fits you. You can change roles later.</p></div><div class="role-grid"><a class="card role-card" href="#/signup/customer"><span class="role-icon" aria-hidden="true">✦</span><h2>Find a seamstress</h2><p>Save local seamstresses, request quotes, and track alterations in one place.</p><span class="role-link">Continue as a customer →</span></a><a class="card role-card provider-role" href="#/signup/seamstress"><span class="role-icon" aria-hidden="true">✂</span><h2>Offer sewing services</h2><p>Show your portfolio, set prices and availability, and manage customer requests.</p><span class="role-link">Continue as a seamstress →</span></a></div><p class="signup-note">Already testing Threadly? <a href="#/home">Continue without an account</a></p></div>`;
}

function renderSignupForm(role){
  const seamstress=role==='seamstress';
  main.innerHTML=`<div class="page signup-form-page"><a class="small muted" href="#/signup">← Choose another role</a><form id="signup-form" class="card signup-card"><div class="eyebrow">${seamstress?'Seamstress account':'Customer account'}</div><h1>${seamstress?'Create your workspace':'Create your account'}</h1><p class="muted">${seamstress?'Start with the basics. You can build your profile and portfolio next.':'Save your shortlist and keep every quote request together.'}</p><div class="form-grid signup-fields"><div class="field"><label for="signup-first">First name</label><input id="signup-first" autocomplete="given-name" required placeholder="Sample name"></div><div class="field"><label for="signup-last">Last name</label><input id="signup-last" autocomplete="family-name" required placeholder="Sample name"></div>${seamstress?'<div class="field full"><label for="signup-business">Business or studio name</label><input id="signup-business" required placeholder="Example: Blue Thread Studio"></div>':''}<div class="field full"><label for="signup-email">Email</label><input id="signup-email" type="email" autocomplete="email" required placeholder="tester@example.com"></div><div class="field"><label for="signup-password">Create password</label><input id="signup-password" type="password" minlength="8" autocomplete="new-password" required placeholder="At least 8 characters"></div><div class="field"><label for="signup-zip">ZIP code</label><input id="signup-zip" inputmode="numeric" pattern="[0-9]{5}" required placeholder="93101"></div>${seamstress?'<div class="field full"><label for="signup-specialty">Main specialty</label><select id="signup-specialty"><option>Alterations</option><option>Hemming</option><option>Repairs</option><option>Bridal</option><option>Custom garments</option></select></div>':''}<div class="field full consent-row"><label><input id="signup-terms" type="checkbox" required> I agree to the prototype terms and understand no real account is created.</label></div></div><button class="btn signup-submit">${seamstress?'Create test workspace':'Create test account'}</button><p class="small muted safe-note">Use sample information only. Passwords and email addresses are not stored or transmitted in this prototype.</p></form></div>`;
  document.querySelector('#signup-form').onsubmit=e=>{e.preventDefault();const first=document.querySelector('#signup-first').value;localStorage.setItem('threadly-onboarding',JSON.stringify({role,name:first}));toast(`${seamstress?'Workspace':'Account'} preview created for ${first}`);location.hash=seamstress?'#/provider':'#/home';};
}

function renderQuoteRequest(id){
  const p=providers.find(x=>x.id===id)||providers[0];
  main.innerHTML=`<div class="page request-page"><form id="request-form" class="card request-card"><div class="eyebrow">Step 1 of 1</div><h1>Request a quote</h1><p class="muted">${esc(p.studio)} · usually replies within 24 hours</p><div class="request-grid"><div class="field"><label for="request-service">Service</label><select id="request-service" required><option value="">Select a service</option>${p.services.map(s=>`<option>${esc(s)}</option>`).join('')}</select></div><div class="field"><label for="request-deadline">Needed by</label><input id="request-deadline" type="date" required></div><div class="field full"><label for="request-item">What is the item?</label><input id="request-item" placeholder="Example: linen dress" required></div><div class="field full"><label for="request-description">Describe the change you want</label><textarea id="request-description" placeholder="Include fabric, fit, damage, or measurements if known" required></textarea></div><div class="field"><label for="request-budget">Budget (optional)</label><input id="request-budget" placeholder="Example: $50–80"></div><div class="field"><label for="request-contact">Preferred contact</label><select id="request-contact"><option>Email</option><option>Text message</option><option>Phone call</option></select></div><div class="field full upload-box"><label for="request-photos">Add 3–5 helpful photos (optional)</label><input id="request-photos" type="file" accept="image/*" multiple><span id="photo-help" class="small muted">Front, back, problem area, and fit photos help the seamstress quote accurately.</span></div><div class="field"><label for="request-name">Your name</label><input id="request-name" required></div><div class="field"><label for="request-email">Email</label><input id="request-email" type="email" required></div><div class="field full consent-row"><label><input id="request-consent" type="checkbox" required> I agree that ${esc(p.name)} may contact me about this request.</label></div></div><button class="btn request-submit">Save test request</button><p class="small muted safe-note">Testing only: no request is sent to a real business and no payment is collected.</p></form></div>`;
  document.querySelector('#request-photos').onchange=e=>{ const count=e.target.files.length; document.querySelector('#photo-help').textContent=count?`${count} photo${count===1?'':'s'} selected for this test request.`:'Front, back, problem area, and fit photos help the seamstress quote accurately.'; };
  document.querySelector('#request-form').onsubmit=e=>{e.preventDefault();const files=document.querySelector('#request-photos').files;state.customerRequests.unshift({id:`c${Date.now()}`,providerId:p.id,service:document.querySelector('#request-service').value,item:document.querySelector('#request-item').value,deadline:document.querySelector('#request-deadline').value,submitted:'Just now',updated:'Just now',status:'sent',budget:document.querySelector('#request-budget').value||'Not provided',contact:document.querySelector('#request-contact').value,photoCount:files.length,note:'Waiting for the seamstress to review your request.'});persist();toast('Test request saved — nothing was sent');location.hash='#/my-requests';};
}

function renderPublicProfile(id){
  const p=providers.find(x=>x.id===id)||providers[2];
  const isTaytum=p.id==='taytum';
  const isWorkspaceProfile=p.id==='odette';
  const display=isWorkspaceProfile?{...p,name:state.profile.name,studio:state.profile.studio,area:state.profile.location}:p;
  const about=isTaytum?"Taytum has been sewing for three years and runs Taytum Nykelle, a Goleta-based sewing business and clothing line. She specializes in precise, clean hemming and made-to-order custom pieces designed around each client's measurements and style.":(p.id==='odette'?state.profile.bio:`${p.name} is a local specialist focused on ${p.services.join(', ').toLowerCase()}.`);
  const prices=isTaytum?[['Hemming','$20'],['Custom garment','$150'],['Custom order consultation','Free'],['Basic alterations','$25'],['Repairs','$15']]:(isWorkspaceProfile?state.services.map(s=>[s.name,money(s.price)]):p.services.map((s,i)=>[s,money(p.price+i*18)]));
  const saved=state.favorites.includes(p.id);
  main.innerHTML=`<div class="page profile-page">${isWorkspaceProfile&&!state.profile.visible?'<div class="empty-note">Preview only: this profile is currently hidden from customer search.</div>':''}<section class="profile-hero"><img class="profile-photo" src="${p.image}" alt="${esc(display.name)} of ${esc(display.studio)}"><div class="profile-title"><div class="profile-heading"><h1>${esc(display.name)}</h1><button class="favorite profile-favorite ${saved?'selected':''}" aria-pressed="${saved}" aria-label="${saved?'Remove from':'Add to'} saved" onclick="toggleFavorite('${p.id}')">${saved?'♥':'♡'}</button>${p.verified?'<span class="verified">Verified</span>':''}</div><p class="muted studio-name">${esc(display.studio)}</p><p class="muted">${esc(display.area)} · ${esc(p.distance)}</p><div class="profile-meta"><span class="rating">★ ${p.rating}</span><span>${isTaytum?'3 years experience':`${esc(state.profile.experience)} years experience`}</span><span>${p.completed} completed jobs</span></div><p class="availability-line">Next available: <strong>${esc(p.next)}</strong></p><p class="muted small">Languages: ${esc(p.languages)} · Usually replies ${isWorkspaceProfile?esc(state.profile.response.toLowerCase()):'within a few hours'}</p><a class="btn" href="#/request/${p.id}">Request a quote</a></div></section><div class="stitched-rule"></div>
    <section class="card content-card meet-card"><h2>Meet ${esc(display.name)}</h2><p>${esc(about)}</p></section>
    <section class="portfolio-section"><div class="section-head"><h2>Real project examples</h2><span class="small muted">Select a before-and-after project for details</span></div><div class="portfolio">${['./assets/portfolio-before-after-dress.jpg','./assets/portfolio-before-after-denim.jpg','./assets/portfolio-before-after-bridal.jpg'].map((src,i)=>`<button class="portfolio-item" onclick="openPortfolio('${p.id}',${i},'${src}')"><img src="${src}" alt="${esc(p.name)} ${['dress hemming and fit','denim repair','bridal fitting'][i]} before and after"><span class="before-after-label"><b>Before</b><b>After</b></span><strong class="project-title">${['Dress hem & fit','Denim repair','Bridal fitting'][i]}</strong></button>`).join('')}</div></section>
    <div class="profile-bottom"><section class="card content-card"><h2>Services & starting prices</h2>${prices.map(([s,price])=>`<div class="service-row"><span>${esc(s)}</span><strong>${price==='Free'?'Free':`From ${price}`}</strong></div>`).join('')}</section><aside><section class="card content-card"><h2>Hours</h2><p>Mon–Fri 10am–6pm, Sat by appointment</p></section><section class="card content-card turnaround-card"><h2>Turnaround</h2><p>${esc(p.turnaround)}</p></section><a class="btn profile-cta" href="#/request/${p.id}">Request a quote</a></aside></div></div>`;
}

function openPortfolio(id,index,src){ const p=providers.find(x=>x.id===id); const projects=[['Dress hem & fit','Hemming + waist adjustment','Completed in 4 days','From $45'],['Denim visible repair','Reinforced sashiko-style patch','Completed in 3 days','From $38'],['Bridal fitting & bustle','Bodice fitting + train bustle','Two fittings · 10 days','From $145']]; const project=projects[index]; modalRoot.innerHTML=`<div class="modal-backdrop" onclick="if(event.target===this)closeModal()"><div class="modal portfolio-modal" role="dialog" aria-modal="true" aria-labelledby="project-title"><div class="modal-head"><div><div class="eyebrow">Before & after</div><h2 id="project-title">${project[0]}</h2></div><button class="icon-btn" onclick="closeModal()" aria-label="Close">×</button></div><div class="modal-image-wrap"><img src="${src}" alt="${esc(p.name)} ${project[0].toLowerCase()} before and after"><span class="modal-before">Before</span><span class="modal-after">After</span></div><p class="project-description">${project[1]}. This project shows the type of result customers can discuss when requesting a quote.</p><div class="project-meta"><strong>${esc(p.studio)}</strong><span>${project[2]}</span><span>${project[3]}</span></div></div></div>`; }

function renderSaved(){ const items=providers.filter(p=>state.favorites.includes(p.id)); main.innerHTML=`<div class="page"><div class="section-head"><div><div class="eyebrow">Your shortlist</div><h1>Saved seamstresses</h1><p class="muted">Compare people you may want to contact later.</p></div><a class="btn btn-secondary" href="#/search">Find more</a></div><div class="stitched-rule"></div>${items.length?`<div class="saved-grid">${items.map(providerCard).join('')}</div>`:'<div class="empty-note"><h2>No saved seamstresses yet</h2><p>Use the heart on a search result or profile to build a shortlist.</p><a class="btn" href="#/search">Browse seamstresses</a></div>'}</div>`; }

const customerStatus = status => ({
  sent:{label:'Waiting for seamstress',step:1,tone:'sent',next:'The seamstress is reviewing your photos and deadline.'},
  quoted:{label:'Quote ready',step:2,tone:'quoted',next:'Review the quote and decide whether to accept it.'},
  accepted:{label:'In progress',step:3,tone:'accepted',next:'The seamstress is working on your garment.'},
  ready:{label:'Ready for pickup',step:4,tone:'ready',next:'Arrange a pickup time with the seamstress.'},
  completed:{label:'Completed',step:4,tone:'completed',next:'This order is complete.'}
}[status]||{label:status,step:1,tone:'sent',next:'Check back for an update.'});

function customerRequestCard(r){
  const p=providers.find(x=>x.id===r.providerId)||providers[0];
  const meta=customerStatus(r.status);
  const steps=['Request','Quote','In progress','Ready'];
  return `<article class="card order-card"><div class="order-card-top"><div class="order-provider"><img src="${p.image}" alt=""><div><div class="order-number">REQUEST #${esc(String(r.id).slice(-6).toUpperCase())}</div><h2>${esc(r.item)}</h2><p>${esc(p.studio)} · ${esc(r.service)}</p></div></div><div class="order-status-block"><span class="status status-${meta.tone}">${meta.label}</span>${r.quote?`<strong>${esc(r.quote)}</strong>`:''}</div></div><div class="order-update"><span>Updated ${esc(r.updated||r.submitted)}</span><span>Needed by <strong>${esc(r.deadline)}</strong></span></div><ol class="order-progress" aria-label="Order progress">${steps.map((label,i)=>`<li class="${i<meta.step?'done':''} ${i===meta.step-1?'current':''}"><span>${i<meta.step?'✓':i+1}</span><small>${label}</small></li>`).join('')}</ol><div class="next-step"><span aria-hidden="true">→</span><div><strong>What happens next</strong><p>${esc(meta.next)}</p></div></div><div class="order-actions"><button class="btn btn-secondary" onclick="openCustomerRequestDetail('${r.id}')">View details</button>${r.status==='quoted'?`<button class="btn" onclick="acceptCustomerQuote('${r.id}')">Review & accept quote</button>`:`<button class="btn btn-secondary" onclick="toast('Test message opened — nothing was sent')">Message seamstress</button>`}</div></article>`;
}

function renderMyRequests(filter='all'){
  const actionCount=state.customerRequests.filter(r=>r.status==='quoted').length;
  const activeCount=state.customerRequests.filter(r=>['sent','quoted','accepted'].includes(r.status)).length;
  const readyCount=state.customerRequests.filter(r=>r.status==='ready').length;
  const filters={all:state.customerRequests,action:state.customerRequests.filter(r=>r.status==='quoted'),progress:state.customerRequests.filter(r=>['sent','accepted'].includes(r.status)),ready:state.customerRequests.filter(r=>r.status==='ready'),completed:state.customerRequests.filter(r=>r.status==='completed')};
  const items=filters[filter]||filters.all;
  main.innerHTML=`<div class="page requests-page"><div class="section-head dashboard-heading"><div><div class="eyebrow">Customer dashboard</div><h1>My requests</h1><p class="muted">See every alteration, what changed, and what you need to do next.</p></div><a class="btn" href="#/search">+ New request</a></div><div class="dashboard-summary"><div class="card summary-tile"><span>Active</span><strong>${activeCount}</strong><small>Requests moving forward</small></div><div class="card summary-tile needs-action"><span>Needs your action</span><strong>${actionCount}</strong><small>${actionCount?'Quote waiting for review':'Nothing waiting'}</small></div><div class="card summary-tile ready-tile"><span>Ready for pickup</span><strong>${readyCount}</strong><small>${readyCount?'Contact the seamstress':'Nothing ready yet'}</small></div></div><div class="request-toolbar"><div class="request-tabs" role="tablist" aria-label="Filter requests">${[['all','All'],['action',`Needs action (${actionCount})`],['progress','In progress'],['ready',`Ready (${readyCount})`],['completed','Completed']].map(([key,label])=>`<button class="${filter===key?'active':''}" role="tab" aria-selected="${filter===key}" onclick="renderMyRequests('${key}')">${label}</button>`).join('')}</div></div><div class="customer-request-list">${items.length?items.map(customerRequestCard).join(''):`<div class="empty-note"><h2>No requests here</h2><p>When a request reaches this stage, it will appear here.</p></div>`}</div><p class="small muted safe-note">Prototype data is saved only in this browser. No real seamstress is contacted.</p></div>`;
}

function acceptCustomerQuote(id){ const r=state.customerRequests.find(x=>x.id===id); if(!r)return; r.status='accepted';r.updated='Just now';r.note='Quote accepted in this prototype. The seamstress can now begin the work.';persist();toast('Quote accepted locally — no payment was made');renderMyRequests('progress'); }

function openCustomerRequestDetail(id){ const r=state.customerRequests.find(x=>x.id===id); if(!r)return; const p=providers.find(x=>x.id===r.providerId)||providers[0]; const meta=customerStatus(r.status); modalRoot.innerHTML=`<div class="modal-backdrop" onclick="if(event.target===this)closeModal()"><div class="modal order-detail-modal" role="dialog" aria-modal="true" aria-labelledby="order-detail-title"><div class="modal-head"><div><div class="eyebrow">Request #${esc(String(r.id).slice(-6).toUpperCase())}</div><h2 id="order-detail-title">${esc(r.item)}</h2></div><button class="icon-btn" onclick="closeModal()" aria-label="Close">×</button></div><span class="status status-${meta.tone}">${meta.label}</span><div class="detail-list"><div><span>Seamstress</span><strong>${esc(p.studio)}</strong></div><div><span>Service</span><strong>${esc(r.service)}</strong></div><div><span>Needed by</span><strong>${esc(r.deadline)}</strong></div><div><span>Budget</span><strong>${esc(r.budget||'Not provided')}</strong></div><div><span>Quote</span><strong>${esc(r.quote||'Waiting')}</strong></div><div><span>Photos</span><strong>${r.photoCount?`${r.photoCount} attached`:'Not provided'}</strong></div></div><div class="next-step"><span aria-hidden="true">→</span><div><strong>Latest update</strong><p>${esc(r.note)}</p></div></div><div class="form-actions"><button class="btn btn-secondary" onclick="closeModal()">Close</button><button class="btn" onclick="toast('Test message opened — nothing was sent')">Message seamstress</button></div></div></div>`; }

function openCustomerQuote(id){
  const p=providers.find(x=>x.id===id);
  modalRoot.innerHTML=`<div class="modal-backdrop" role="presentation" onclick="if(event.target===this)closeModal()"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title"><div class="modal-head"><div><div class="eyebrow">Test form</div><h2 id="quote-title">Request a quote from ${esc(p.name)}</h2></div><button class="icon-btn" onclick="closeModal()" aria-label="Close">×</button></div><form id="customer-quote"><div class="form-grid"><div class="field"><label>Service</label><select required>${p.services.map(s=>`<option>${esc(s)}</option>`).join('')}</select></div><div class="field"><label>Preferred deadline</label><input type="date"></div><div class="field full"><label>Describe the garment and what you need</label><textarea required placeholder="Include fabric, fit, damage, or other useful details"></textarea></div><div class="field"><label>Your name</label><input required value="Prototype tester"></div><div class="field"><label>Email</label><input type="email" required value="tester@example.com"></div></div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button class="btn">Preview request</button></div></form><p class="small muted">This test prototype does not send the request to a real business.</p></div></div>`;
  document.querySelector('#customer-quote').onsubmit=e=>{e.preventDefault();closeModal();toast('Request preview completed — nothing was sent');};
}
function closeModal(){ modalRoot.innerHTML=''; }

const providerNav = (active) => `<aside class="sidebar"><div class="studio-switcher"><strong>${esc(state.profile.studio)}</strong><span class="small muted">Seamstress workspace</span></div><nav class="workspace-nav" aria-label="Seamstress workspace">
  ${[['/','Overview'],['/requests','Requests'],['/profile','Profile'],['/services','Services & pricing'],['/availability','Availability'],['/jobs','Jobs']].map(([path,label])=>`<a class="${active===path?'active':''}" href="#/provider${path==='/'?'':path}">${label}</a>`).join('')}</nav></aside>`;

function providerShell(active, content){ main.innerHTML=`<div class="workspace">${providerNav(active)}<section class="workspace-main">${content}</section></div>`; }
function renderProvider(path){
  if(path.startsWith('/request/')) return renderRequest(path.split('/').pop());
  if(path==='/requests') return renderRequests();
  if(path==='/profile') return renderProfileEditor();
  if(path==='/services') return renderServices();
  if(path==='/availability') return renderAvailability();
  if(path==='/jobs') return renderJobs();
  renderOverview();
}

function renderOverview(){
  const newCount=state.requests.filter(r=>r.status==='new').length;
  providerShell('/',`<div class="workspace-title"><div><div class="eyebrow">Seamstress workspace</div><h1>Good morning, ${esc(state.profile.name)}</h1><p class="muted">Here is what needs your attention today.</p></div><div class="form-actions"><button class="btn btn-secondary" onclick="resetTestData()">Reset test data</button><a class="btn btn-secondary" href="#/seamstress/odette">View public profile</a></div></div>
  <div class="stats"><div class="card stat"><span class="muted small">New requests</span><strong>${newCount}</strong><span class="small">Needs review</span></div><div class="card stat"><span class="muted small">Quotes awaiting reply</span><strong>${state.requests.filter(r=>r.status==='quoted').length}</strong><span class="small">Customer decision</span></div><div class="card stat"><span class="muted small">Active jobs</span><strong>${state.requests.filter(r=>r.status==='accepted').length}</strong><span class="small">In progress</span></div><div class="card stat"><span class="muted small">Profile completeness</span><strong>86%</strong><span class="small">Add policies</span></div></div>
  <div class="dashboard-grid"><section class="card panel"><div class="panel-head"><h2>Recent requests</h2><a href="#/provider/requests" class="small">View all</a></div><div class="request-list">${state.requests.slice(0,3).map(requestItem).join('')}</div></section><aside class="card panel"><div class="panel-head"><h2>Setup checklist</h2></div><ul class="checklist"><li><span class="check">✓</span><div><strong>Profile details</strong><div class="small muted">Studio, bio, and location</div></div></li><li><span class="check">✓</span><div><strong>Services and prices</strong><div class="small muted">Three services published</div></div></li><li><span class="check">✓</span><div><strong>Availability</strong><div class="small muted">Wed–Sun enabled</div></div></li><li><span class="check">!</span><div><strong>Business policies</strong><div class="small muted">Add cancellation guidance</div></div></li></ul></aside></div>`);
}
function requestItem(r){ return `<button class="request-item" onclick="location.hash='#/provider/request/${r.id}'"><span class="mini-avatar">${r.initials}</span><span><strong>${esc(r.item)}</strong><span class="small muted">${esc(r.customer)} · ${esc(r.service)}</span></span><span class="status status-${r.status}">${statusLabel(r.status)}</span></button>`; }
function renderRequests(){ providerShell('/requests',`<div class="workspace-title"><div><div class="eyebrow">Inbox</div><h1>Customer requests</h1><p class="muted">Review each request before deciding what to do.</p></div><select class="filter-select" id="request-filter"><option>All statuses</option><option>New request</option><option>Quote sent</option><option>Accepted</option></select></div><section class="card panel"><div class="request-list">${state.requests.map(requestItem).join('')}</div></section>`); }

function renderRequest(id){
  const r=state.requests.find(x=>x.id===id)||state.requests[0];
  providerShell('/requests',`<div class="workspace-title"><div><a href="#/provider/requests" class="small muted">← All requests</a><h1>${esc(r.item)}</h1><p class="muted">Submitted by ${esc(r.customer)} · ${esc(r.submitted)}</p></div><span class="status status-${r.status}">${statusLabel(r.status)}</span></div><div class="detail-layout"><div><section class="card detail-section"><h2>Request details</h2><div class="info-grid"><div><span class="info-label">Service</span>${esc(r.service)}</div><div><span class="info-label">Preferred deadline</span>${esc(r.deadline)}</div><div><span class="info-label">Customer location</span>${esc(r.location)}</div><div><span class="info-label">Budget</span>${esc(r.budget)}</div></div><h3 style="margin-top:22px">Customer description</h3><p class="lead" style="font-size:16px">${esc(r.description)}</p></section><section class="card detail-section"><h2>Reference photo</h2>${r.photo?'<div class="image-placeholder">Customer garment photo placeholder</div>':'<div class="empty-note">No photo was provided</div>'}</section><section class="card detail-section"><h2>Activity</h2><ol class="timeline"><li><strong>Request received</strong><div class="small muted">${esc(r.submitted)}</div></li>${r.quote?`<li><strong>Quote saved · ${esc(r.quote)}</strong><div class="small muted">${r.quoteDetails?`${esc(r.quoteDetails.turnaround)} · ${r.quoteDetails.fitting?'Fitting required':'No fitting required'}<br>${esc(r.quoteDetails.message)}`:'Prototype activity'}</div></li>`:''}</ol></section></div><aside><div class="card panel action-stack"><h3>Choose a next step</h3><button class="btn" onclick="openQuote('${r.id}')">${r.status==='quoted'?'Edit quote':'Send a quote'}</button><button class="btn btn-secondary" onclick="requestInfo('${r.id}')">Request more information</button><button class="btn btn-secondary" onclick="acceptRequest('${r.id}')">Accept without quote</button><button class="btn btn-secondary" onclick="referRequest('${r.id}')">Refer to another seamstress</button><button class="btn btn-danger" onclick="declineRequest('${r.id}')">Decline request</button><p class="small muted">Actions update this browser only. No customer is contacted.</p></div></aside></div>`);
}

function openQuote(id){ const r=state.requests.find(x=>x.id===id); const details=r.quoteDetails||{turnaround:'2–3 days',message:'Thanks for the details. This estimate may change after I inspect the garment in person.',fitting:false}; modalRoot.innerHTML=`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="send-quote-title"><div class="modal-head"><div><div class="eyebrow">Test action</div><h2 id="send-quote-title">Quote ${esc(r.customer)}</h2></div><button class="icon-btn" onclick="closeModal()" aria-label="Close">×</button></div><form id="quote-form"><div class="form-grid"><div class="field"><label for="quote-price">Estimated price</label><input id="quote-price" type="number" min="0" required value="${r.quote?esc(r.quote.replace(/\D/g,'')):'85'}"></div><div class="field"><label for="quote-turnaround">Estimated turnaround</label><select id="quote-turnaround">${['2–3 days','1 week','1–2 weeks','Requires fitting first'].map(x=>`<option ${x===details.turnaround?'selected':''}>${x}</option>`).join('')}</select></div><div class="field full"><label for="quote-message">Message to customer</label><textarea id="quote-message">${esc(details.message)}</textarea></div><div class="field full"><label><input id="quote-fitting" type="checkbox" style="width:auto" ${details.fitting?'checked':''}> A fitting is required before the price is final</label></div></div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button class="btn">Save test quote</button></div></form><p class="small muted">Nothing is sent outside this prototype.</p></div></div>`; document.querySelector('#quote-form').onsubmit=e=>{e.preventDefault();r.quote=money(document.querySelector('#quote-price').value);r.quoteDetails={turnaround:document.querySelector('#quote-turnaround').value,message:document.querySelector('#quote-message').value,fitting:document.querySelector('#quote-fitting').checked};r.status='quoted';persist();closeModal();toast('Test quote saved locally');location.hash=`#/provider/request/${r.id}`;route();}; }
function requestInfo(id){ toast('Test message drafted — nothing was sent'); }
function referRequest(id){ const r=state.requests.find(x=>x.id===id); r.status='referred'; persist(); toast('Referral saved locally — nothing was sent'); renderRequest(id); }
function acceptRequest(id){ const r=state.requests.find(x=>x.id===id);r.status='accepted';persist();toast('Request marked accepted locally');renderRequest(id); }
function declineRequest(id){ const r=state.requests.find(x=>x.id===id);r.status='declined';persist();toast('Request marked declined locally');location.hash='#/provider/requests';route(); }

function renderProfileEditor(){ const p=state.profile; providerShell('/profile',`<div class="workspace-title"><div><div class="eyebrow">Public presence</div><h1>Edit profile</h1><p class="muted">Control what customers see before they contact you.</p></div><a href="#/seamstress/odette" class="btn btn-secondary">Preview profile</a></div><form id="profile-form" class="card form-card"><div class="form-grid"><div class="field"><label for="owner-name">Display name</label><input id="owner-name" value="${esc(p.name)}" required></div><div class="field"><label for="studio-name">Studio name</label><input id="studio-name" value="${esc(p.studio)}" required></div><div class="field full"><label for="location">Location</label><input id="location" value="${esc(p.location)}"></div><div class="field full"><label for="bio">About your work</label><textarea id="bio">${esc(p.bio)}</textarea></div><div class="field"><label for="experience">Years of experience</label><input id="experience" type="number" min="0" value="${esc(p.experience)}"></div><div class="field"><label for="response">Typical response time</label><select id="response">${['Same day','Within 24 hours','Within 2 days','Within a week'].map(x=>`<option ${x===p.response?'selected':''}>${x}</option>`).join('')}</select></div><div class="field full"><div class="toggle-row"><div><strong>Profile visible to customers</strong><div class="small muted">Turn this off to hide the profile from search</div></div><button type="button" id="visibility-toggle" class="switch ${p.visible?'on':''}" aria-pressed="${p.visible}" aria-label="Profile visibility"></button></div></div></div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="renderProfileEditor()">Discard changes</button><button class="btn">Save profile</button></div><p class="small muted">Saved only in this browser for testing.</p></form>`);
  document.querySelector('#visibility-toggle').onclick=e=>{p.visible=!p.visible;e.currentTarget.classList.toggle('on',p.visible);e.currentTarget.setAttribute('aria-pressed',p.visible);};
  document.querySelector('#profile-form').onsubmit=e=>{e.preventDefault();state.profile={...p,name:document.querySelector('#owner-name').value,studio:document.querySelector('#studio-name').value,location:document.querySelector('#location').value,bio:document.querySelector('#bio').value,experience:document.querySelector('#experience').value,response:document.querySelector('#response').value};persist();toast('Profile changes saved locally');renderProfileEditor();};
}

function renderServices(){ providerShell('/services',`<div class="workspace-title"><div><div class="eyebrow">Offerings</div><h1>Services & starting prices</h1><p class="muted">Starting prices set customer expectations; final quotes may vary.</p></div></div><form id="services-form" class="card form-card">${state.services.map(s=>`<div class="service-row"><div><strong>${esc(s.name)}</strong><div class="small muted">${esc(s.note)}</div></div><div class="price-input"><span aria-hidden="true">$</span><input id="service-${esc(s.id)}" aria-label="${esc(s.name)} starting price" type="number" min="0" style="width:110px" value="${esc(s.price)}"></div></div>`).join('')}<div class="service-row"><div><strong>Rush fee</strong><div class="small muted">Optional fee for work needed sooner than your normal turnaround.</div></div><div class="price-input"><span aria-hidden="true">$</span><input id="rush-fee" aria-label="Rush fee" type="number" min="0" style="width:110px" value="${esc(state.capacity.rushFee)}"></div></div><div class="form-actions"><button class="btn">Save prices</button></div><p class="small muted">Saved only in this browser for testing. Final customer quotes can be different.</p></form>`); document.querySelector('#services-form').onsubmit=e=>{e.preventDefault();state.services=state.services.map(s=>({...s,price:Number(document.querySelector(`#service-${s.id}`).value)}));state.capacity.rushFee=Number(document.querySelector('#rush-fee').value);persist();toast('Starting prices saved locally');renderServices();}; }

function renderAvailability(){ providerShell('/availability',`<div class="workspace-title"><div><div class="eyebrow">Schedule</div><h1>Availability & capacity</h1><p class="muted">Show customers when you can take work without exposing your private calendar.</p></div></div><form id="capacity-form" class="card form-card capacity-card"><div class="form-grid"><div class="field"><label for="weekly-capacity">New jobs per week</label><input id="weekly-capacity" type="number" min="0" max="30" value="${esc(state.capacity.weekly)}"></div><div class="field"><label for="next-available">Next available</label><select id="next-available">${['Today','Tomorrow','Tuesday','Wednesday','Friday','Next week'].map(x=>`<option ${x===state.capacity.next?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="form-actions"><button class="btn">Save capacity</button></div></form><section class="card form-card"><h2>Weekly availability</h2>${Object.entries(state.availability).map(([d,on])=>`<div class="toggle-row"><div><strong>${d}</strong><div class="small muted">${on?'11:00 AM–7:00 PM':'Not available'}</div></div><button type="button" class="switch ${on?'on':''}" aria-pressed="${on}" aria-label="Toggle ${d}" onclick="toggleDay('${d}')"></button></div>`).join('')}<p class="small muted">This prototype does not publish live appointment slots.</p></section>`); document.querySelector('#capacity-form').onsubmit=e=>{e.preventDefault();state.capacity.weekly=Number(document.querySelector('#weekly-capacity').value);state.capacity.next=document.querySelector('#next-available').value;persist();toast('Capacity saved locally');renderAvailability();}; }
function toggleDay(day){state.availability[day]=!state.availability[day];persist();renderAvailability();toast(`${day} availability updated locally`);}

function renderJobs(){ const jobs=state.requests.filter(r=>r.status==='accepted'); const statuses=['Fitting scheduled','In progress','Ready for pickup','Completed']; providerShell('/jobs',`<div class="workspace-title"><div><div class="eyebrow">Work in progress</div><h1>Jobs</h1><p class="muted">Track accepted work from fitting to pickup.</p></div></div><section class="card panel">${jobs.length?`<table class="jobs-table"><thead><tr><th>Customer</th><th>Item</th><th>Deadline</th><th>Status</th><th></th></tr></thead><tbody>${jobs.map(r=>`<tr><td>${esc(r.customer)}</td><td>${esc(r.item)}</td><td>${esc(r.deadline)}</td><td><select id="job-status-${r.id}" aria-label="Status for ${esc(r.customer)}">${statuses.map(s=>`<option ${s===(r.jobStatus||'In progress')?'selected':''}>${s}</option>`).join('')}</select></td><td><button class="btn btn-secondary btn-small" onclick="updateJobStatus('${r.id}')">Save status</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-note">Accepted requests will appear here.</div>'}</section>`); }
function updateJobStatus(id){ const r=state.requests.find(x=>x.id===id); r.jobStatus=document.querySelector(`#job-status-${id}`).value; persist(); toast(`Job updated to ${r.jobStatus}`); renderJobs(); }

window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',route);
