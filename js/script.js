
// Nav
function toggleNav() { document.getElementById('navLinks').classList.toggle('open'); }
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')));

// WhatsApp
function sendWhatsApp() {
  var name = document.getElementById('qName').value.trim();
  var phone = document.getElementById('qPhone').value.trim();
  var email = document.getElementById('qEmail').value.trim();
  var product = document.getElementById('qProduct').value;
  var reqs = document.getElementById('qReq').value.trim();
  if (!name || !phone) { alert('Please enter your Name and Phone Number.'); return; }
  var msg = 'Hello Arcki Traders! I would like to enquire about your products.\n\n';
  msg += '*Name:* ' + name + '\n';
  msg += '*Phone:* ' + phone + '\n';
  if (email) msg += '*Email:* ' + email + '\n';
  msg += '*Product:* ' + product + '\n';
  if (reqs) msg += '*Requirements:* ' + reqs;
  window.open('https://wa.me/918870854242?text=' + encodeURIComponent(msg), '_blank');
}

// Product Data
const products = {
  tmt: { title:'TMT Bars', img:'images/tmt_bars.jpeg', desc:'Thermo Mechanically Treated bars are the backbone of any RCC structure. High tensile strength, excellent ductility and strong bonding with concrete — essential for safe and durable buildings.', brands:'TATA Tiscon, ARS TMT CRS Grade, Durga TMT', uses:'Columns, beams, slabs, foundations, retaining walls, staircases' },
  cement: { title:'Cement', img:'images/cement.jpeg', desc:'We stock premium PPC and PCC cement from India\'s top brands. The right grade for every construction stage — from foundation work to finishing plastering.', brands:'UltraTech Cement, Dalmia Cement, Ramco Cement', uses:'Foundations, columns, slabs, plastering, masonry, waterproofing work' },
  roofing: { title:'Roofing Sheets', img:'images/roofing_sheet.jpeg', desc:'Colour-coated and galvanized steel roofing sheets that are strong, weather-resistant and long-lasting. Available in various profiles, lengths and colours for residential and commercial use.', brands:'Multiple reputed manufacturers', uses:'Residential roofs, factory sheds, warehouses, agricultural shelters' },
  mspipes: { title:'MS Pipes', img:'images/ms_pipes.jpeg', desc:'Mild steel square and rectangular hollow sections in various sizes and thicknesses. Strong, weldable and versatile for structural and fabrication applications.', brands:'TATA Steel and other reputed manufacturers', uses:'Structural frames, gates, grilles, scaffolding, fabrication' },
  msangles: { title:'MS Angles & Flats', img:'images/ms_pipes.jpeg', desc:'Hot-rolled mild steel angles and flat bars with uniform dimensions and high weldability. A go-to material for fabricators, contractors and engineers for general structural work.', brands:'Reputed domestic manufacturers', uses:'Door and window frames, brackets, trusses, grilles, industrial structures' },
  gppipes: { title:'GP Pipes', img:'images/gp_pipes.jpeg', desc:'Galvanized iron pipes coated with zinc for excellent corrosion resistance. Ideal for water supply lines and plumbing systems where durability matters.', brands:'TATA Steel and reputed manufacturers', uses:'Water supply, overhead tanks, irrigation, plumbing, bore connections' },
  wire: { title:'GI / Binding Wire', img:'images/gi_wire.jpeg', desc:'Galvanized iron wire in coil form — used for tying TMT bars during RCC construction and general binding purposes on site. Available in various gauges.', brands:'Standard manufactured wire', uses:'Binding TMT bars, fencing support, general construction tying' },
  chainlink: { title:'Chain Links', img:'images/chain_link.jpeg', desc:'Heavy galvanized chain link fencing mesh made from interlocked steel wires. Durable, low-maintenance and effective for boundary fencing.', brands:'Durastrong, TATA Chainlinks and standard manufactured mesh', uses:'Farm boundaries, compounds, sports courts, industrial and garden fencing' },
  fencingstone: { title:'Fencing Stones', img:'images/fencing_stone.jpeg', desc:'Natural granite fencing posts that are strong, weather-resistant and maintenance-free. The traditional and most reliable choice for boundary fencing in Tamil Nadu.', brands:'Locally sourced granite posts', uses:'Agricultural boundaries, compound fencing, garden borders, roadside fencing' },
  doors: { title:'Doors', img:'images/door.jpeg', desc:'Premium flush and panel doors with attractive wood-finish surfaces. Moisture-resistant and built to last — suitable for all rooms in homes and commercial buildings.', brands:'Ileaf and other reputed door manufacturers', uses:'Bedrooms, bathrooms, kitchens, offices, commercial spaces, main entrances' },
  shadenet: { title:'Shade Nets', img:'images/shadenet.jpeg', desc:'High-density polyethylene knitted shade nets that block UV rays and reduce heat. Available in various shading percentages for agricultural and construction use.', brands:'Reputed HDPE shade net manufacturers', uses:'Vineyards, nurseries, vegetable farms, construction protection, car parking shade' },
  watertank: { title:'Water Tanks', img:'images/sintex.jpeg', desc:'Food-grade multi-layer plastic water storage tanks from Sintex. Available in a wide range of capacities with UV protection and hygienic inner surfaces.', brands:'Sintex', uses:'Household storage, overhead tanks, underground sumps, commercial water storage' }
};

function openModal(key) {
  const d = products[key]; if (!d) return;
  document.getElementById('mTitle').innerText = d.title;
  document.getElementById('mImg').src = d.img;
  document.getElementById('mImg').alt = d.title;
  document.getElementById('mDesc').innerText = d.desc;
  document.getElementById('mBrands').innerText = d.brands;
  document.getElementById('mUses').innerText = d.uses;
  document.getElementById('globalModal').classList.add('active');
  document.body.style.overflow = 'hidden';
  var sel = document.getElementById('qProduct');
  for (var i = 0; i < sel.options.length; i++) {
    if (sel.options[i].text.toLowerCase().includes(d.title.toLowerCase().split(' ')[0])) { sel.selectedIndex = i; break; }
  }
}
function closeModal() { document.getElementById('globalModal').classList.remove('active'); document.body.style.overflow = ''; }
function handleOutsideClick(e) { if (e.target === document.getElementById('globalModal')) closeModal(); }

// Testimonials slider (ready for real content)
var curSlide = 0;
var totalSlides = document.querySelectorAll('.testimonial-slide').length;
function slideTestimonial(dir) { curSlide = (curSlide + dir + totalSlides) % totalSlides; updateSlider(); }
function goToSlide(n) { curSlide = n; updateSlider(); }
function updateSlider() {
  document.getElementById('testimonialsTrack').style.transform = 'translateX(-' + (curSlide * 100) + '%)';
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === curSlide));
}
