const SUPABASE_URL="https://wjqnrpqozfelarbgwcdb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_V3yuZqtaRlq1aoXJK7Lwmg_Oh8IFiFU";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const $=s=>document.querySelector(s);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function safeUrl(raw){try{const u=new URL(raw);return u.protocol==="https:"?safe(u.href):""}catch{return""}}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3400)}
function toggleMenu(open){$("#drawer").classList.toggle("open",open);$("#scrim").classList.toggle("show",open);$("#drawer").setAttribute("aria-hidden",String(!open))}
$("#menuToggle").onclick=()=>toggleMenu(true);$("#closeMenu").onclick=()=>toggleMenu(false);$("#scrim").onclick=()=>toggleMenu(false);$("#drawer").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>toggleMenu(false)));
function setTheme(){const dark=document.documentElement.dataset.theme!=="dark";document.documentElement.dataset.theme=dark?"dark":"mint";localStorage.setItem("pi-theme",document.documentElement.dataset.theme)}
$("#themeToggle").onclick=setTheme;$("#drawerTheme").onclick=setTheme;if(localStorage.getItem("pi-theme"))document.documentElement.dataset.theme=localStorage.getItem("pi-theme");
let lang="en";$("#langToggle").onclick=()=>{lang=lang==="en"?"fa":"en";document.documentElement.lang=lang;document.body.dir=lang==="fa"?"rtl":"ltr";$("#langToggle").textContent=lang==="fa"?"فارسی ✓":"English ✓";toast(lang==="fa"?"چیدمان فارسی فعال شد. ترجمه کامل صفحات در مرحله بعد تکمیل می‌شود.":"English layout enabled.")};
function brandMark(b){if(b.logo_url&&safeUrl(b.logo_url))return '<img src="'+safeUrl(b.logo_url)+'" alt="'+safe(b.name)+' logo">';return safe((b.name||"?").slice(0,2).toUpperCase())}
async function renderBrands(){
  const {data,error}=await db.from("brands").select("name,slug,country,description,logo_url,youtube_url,instagram_url").eq("status","approved").order("name");
  if(error){console.error(error);$("#brandGrid").innerHTML='<p class="muted">Brand directory is temporarily unavailable.</p>';return}
  const rows=data||[];
  const card=b=>'<a class="brand-card" href="#about-brands"><span class="brand-logo">'+brandMark(b)+'</span><span><b>'+safe(b.name)+'</b><small>'+safe(b.country||"")+'</small></span></a>';
  $("#brandGrid").innerHTML=rows.length?rows.map(card).join(""):'<p class="muted">No approved brands yet.</p>';
  $("#brandDirectory").innerHTML=rows.length?rows.map(b=>'<article><div><b>'+safe(b.name)+'</b><p>'+safe(b.description||"")+'</p></div><span class="muted">'+safe(b.country||"")+'</span></article>').join(""):'<p class="muted">The brand directory is being prepared.</p>';
  $("#logoWall").innerHTML=rows.map(b=>'<div class="logo-tile" title="'+safe(b.name)+'">'+brandMark(b)+'</div>').join("");
  $("#youtubeLinks").innerHTML=rows.filter(b=>safeUrl(b.youtube_url)).map(b=>'<a target="_blank" rel="noopener noreferrer" href="'+safeUrl(b.youtube_url)+'">'+safe(b.name)+'</a>').join("")||'<span class="muted">Official channels will appear here.</span>';
  $("#instagramLinks").innerHTML=rows.filter(b=>safeUrl(b.instagram_url)).map(b=>'<a target="_blank" rel="noopener noreferrer" href="'+safeUrl(b.instagram_url)+'">'+safe(b.name)+'</a>').join("")||'<span class="muted">Official pages will appear here.</span>';
}
async function renderPhones(){
  const {data,error}=await db.from("phones").select("id,name,description,cover_image_url,brands(name)").eq("status","published").order("created_at",{ascending:false}).limit(8);
  if(error){console.error(error);$("#hotGrid").innerHTML='<p class="muted">Phone list is temporarily unavailable.</p>';return}
  const rows=data||[];
  $("#hotGrid").innerHTML=rows.length?rows.map(p=>'<article class="phone-card">'+(safeUrl(p.cover_image_url)?'<img class="phone-cover" src="'+safeUrl(p.cover_image_url)+'" alt="'+safe(p.name)+'">':'<div class="device-art"><div class="device-slab"></div></div>')+'<h3>'+safe(p.name)+'</h3><p>'+safe(p.brands?.name||"")+' · '+safe(p.description||"")+'</p></article>').join(""):'<article class="phone-card"><span class="phone-tag">PI DATABASE</span><h3>Phone reviews are coming</h3><p>Published phone profiles will appear here after PI research and review.</p></article>';
}
async function renderAwards(){
  const {data,error}=await db.from("awards").select("year,category,title,rationale,phones(name),brands(name)").eq("status","published").order("year",{ascending:false});
  if(error){console.error(error);return}
  const rows=data||[];
  $("#awardList").innerHTML=rows.length?rows.map(a=>'<article><span class="year">'+safe(a.year)+'</span><div><h3>'+safe(a.title)+'</h3><p>'+safe(a.category)+' · '+safe(a.phones?.name||a.brands?.name||"")+(a.rationale?" · "+safe(a.rationale):"")+'</p></div><span class="coming">PI AWARD</span></article>').join(""):'<article><span class="year">PI</span><div><h3>Awards archive is being prepared</h3><p>Only officially published PI award records will appear here.</p></div><span class="coming">COMING SOON</span></article>';
}
function formData(form){return Object.fromEntries(new FormData(form).entries())}
$("#brandForm").addEventListener("submit",async e=>{
  e.preventDefault();const d=formData(e.target);
  const payload={brand_name:d.brand_name.trim(),country:d.country.trim(),founded_year:d.founded_year?Number(d.founded_year):null,ceo:d.ceo||null,contact_email:d.contact_email.trim(),instagram_id:d.instagram_id||null,youtube_url:d.youtube_url||null,website_url:d.website_url||null,logo_url:d.logo_url||null,description:d.description||null};
  const {error}=await db.from("brand_submissions").insert(payload);
  if(error){console.error(error);toast("Could not submit. Please check the details and try again.");return}
  e.target.reset();toast("Application submitted. It is now waiting for PI review.");
});
$("#archiveForm").addEventListener("submit",async e=>{
  e.preventDefault();const d=formData(e.target);
  const payload={brand_name:d.brand_name.trim(),contact_email:d.contact_email.trim(),phone_model:d.phone_model.trim(),delivery_code:d.delivery_code||null,shipping_provider:d.shipping_provider||null,dropoff_location:d.dropoff_location||null};
  const {error}=await db.from("archive_requests").insert(payload);
  if(error){console.error(error);toast("Archive request could not be sent. Please try again.");return}
  e.target.reset();toast("Archive request received by AXT.");
});
$("#feedbackForm").addEventListener("submit",async e=>{
  e.preventDefault();const d=formData(e.target);
  const {error}=await db.from("feedback").insert({name:d.name||null,message:d.message.trim()});
  if(error){console.error(error);toast("Feedback could not be sent. Please try again.");return}
  e.target.reset();toast("Thank you. Your feedback reached PI.");
});
$("#year").textContent=new Date().getFullYear();
Promise.all([renderBrands(),renderPhones(),renderAwards()]);
