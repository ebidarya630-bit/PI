const SUPABASE_URL="https://wjqnrpqozfelarbgwcdb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_V3yuZqtaRlq1aoXJK7Lwmg_Oh8IFiFU";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const $=s=>document.querySelector(s), safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function safeUrl(raw){try{const u=new URL(raw);return u.protocol==="https:"?safe(u.href):""}catch{return""}}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3400)}
function toggleMenu(open){const drawer=$("#drawer"),scrim=$("#scrim");if(!drawer||!scrim)return;drawer.classList.toggle("open",open);scrim.classList.toggle("show",open);drawer.setAttribute("aria-hidden",String(!open));document.body.classList.toggle("menu-open",open)}
$("#menuToggle").onclick=()=>toggleMenu(true);$("#closeMenu").onclick=()=>toggleMenu(false);$("#scrim").onclick=()=>toggleMenu(false);$("#drawer").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>toggleMenu(false)));
function setTheme(){const dark=document.documentElement.dataset.theme!=="dark";document.documentElement.dataset.theme=dark?"dark":"mint";localStorage.setItem("pi-theme",document.documentElement.dataset.theme)}
$("#themeToggle").onclick=setTheme;$("#drawerTheme").onclick=setTheme;if(localStorage.getItem("pi-theme"))document.documentElement.dataset.theme=localStorage.getItem("pi-theme");
const fa={
".drawer-head b":"گشت‌وگذار در PI","#drawer a:nth-of-type(1)":"برندهای موبایل","#drawer a:nth-of-type(2)":"کانال‌های یوتیوب برندها","#drawer a:nth-of-type(3)":"صفحات اینستاگرام برندها","#drawer a:nth-of-type(4)":"درباره برندها","#drawer a:nth-of-type(5)":"لوگوهای برندها","#drawer a:nth-of-type(6)":"تاریخچه جوایز سالانه","#drawer a:nth-of-type(7)":"گواهی‌های PI","#drawer a:nth-of-type(8)":"آرشیو فیزیکی AXT","#drawer a:nth-of-type(9)":"ثبت برند جدید","#drawer a:nth-of-type(10)":"پنل مدیریت","#drawer a:nth-of-type(11)":"درباره PI","#drawer a:nth-of-type(12)":"درباره AXT",
".hero-copy .eyebrow":"مرجع تخصصی دنیای گوشی‌های هوشمند",".hero-copy h1":"دنیای گوشی‌ها را<br><em>کشف کن.</em>",".hero-copy>p":"برندها را بشناس، گوشی‌ها را مقایسه کن، نوآوری‌ها را دنبال کن و با محصولاتی آشنا شو که آینده را می‌سازند.",".hero-actions a:first-child":"کاوش گوشی‌ها ↗",".hero-actions a:last-child":"جوایز سالانه",
"#search .eyebrow":"گوشی بعدی‌ات را پیدا کن","#search h2":"در <em>شاخص PI</em> جست‌وجو کن","#search button":"جست‌وجو ↗",
"#homeSlides .eyebrow":"منتخب PI","#homeSlides h2":"تازه‌ترین <em>ویژه‌نامه‌ها</em>",
"#hot .eyebrow":"گوشی‌های مورد توجه","#hot h2":"گوشی‌های <em>پرطرفدار</em>","#hot .text-link":"مشاهده برندها ↗",
".feature-band .eyebrow":"شاخص سالانه PI",".feature-band h2":"یک سال.<br><em>از هر زاویه.</em>",".feature-band p":"از برتری دوربین تا تحول طراحی، گوشی‌هایی را بشناس که در هر دسته درخشیده‌اند.",".feature-band .btn":"مشاهده تاریخچه جوایز ↗",
"#awards .eyebrow":"تقدیر از برترین‌ها","#awards h2":"جوایز <em>سالانه</em>",
"#brands .eyebrow":"سازندگان","#brands h2":"کاوش <em>برندها</em>",
"#youtube .eyebrow":"تماشای سازندگان","#youtube h3":"کانال‌های رسمی<br>یوتیوب","#youtube>p":"کانال‌های ویدئویی رسمی برندهای گوشی را پیدا کن.",
"#instagram .eyebrow":"دنبال‌کردن تازه‌ها","#instagram h3":"صفحات رسمی<br>اینستاگرام","#instagram>p":"صفحات رسمی و تازه‌های محصولات را دنبال کن.",
"#about-brands .eyebrow":"فهرست برندها","#about-brands h2":"برندها را <em>بشناس</em>",
"#logos .eyebrow":"مجموعه هویت بصری","#logos h2":"<em>لوگوهای</em> برندها",
"#certificates .eyebrow":"برنامه اعتباردهی","#certificates h2":"گواهی‌های <em>PI</em>","#certificates h3":"اعتبار بر پایه ارزیابی","#certificates p":"گواهی‌های PI برای دستاوردها و دسته‌بندی‌های مشخص صادر می‌شوند. هر گواهی منتشرشده باید دستگاه، دسته، سال، معیارهای ارزیابی و شناسه یکتای تأیید را مشخص کند. استفاده تبلیغاتی از نشان گواهی نیازمند مجوز و رعایت شرایط PI است.",
"#archive .eyebrow":"حفظ تاریخ فناوری","#archive h2":"آرشیو فیزیکی <em>AXT</em>","#archive h3":"به حفظ تاریخ گوشی‌ها کمک کن.","#archive .archive-panel p:first-of-type":"AXT از برندهای گوشی دعوت می‌کند یک دستگاه برای آزمایش، مستندسازی و نگهداری در آرشیو فیزیکی خود اهدا کنند. پیش از ارسال، با AXT هماهنگ و تأیید دریافت کنید.","#archive .archive-panel li:nth-child(1)":"تمام هزینه‌های ارسال و هزینه‌های مرتبط بر عهده برند مشارکت‌کننده است.","#archive .archive-panel li:nth-child(2)":"پیش از ارسال، با AXT هماهنگ و یک کد شش‌رقمی تحویل دریافت کنید.","#archive .archive-panel li:nth-child(3)":"پس از تحویل بسته، AXT را مطلع کنید و نام شرکت حمل‌ونقل و محل دریافت را اعلام کنید.","#archive .archive-panel li:nth-child(4)":"AXT برای دریافت بسته به محل هماهنگ‌شده مراجعه می‌کند و پس از بررسی فیزیکی، دریافت دستگاه را تأیید می‌کند.","#archive .archive-panel .address":"درگهان، جزیره قشم، استان هرمزگان، ایران",
"#register .eyebrow":"ویژه سازندگان گوشی","#register h2":"شرکت شما یک<br><em>برند موبایل است؟</em>","#brandForm .form-intro":"برند خود را برای بررسی تیم PI ثبت کنید. برندهای تأییدشده به فهرست عمومی اضافه می‌شوند.",
"#about-pi .eyebrow":"درباره شاخص","#about-pi h2":"<em>PI</em> چیست?","#about-pi p":"PHONE INDEX یک طرح تخصصی اطلاعات، ارزیابی و معرفی گوشی‌های هوشمند زیرمجموعه AXT است. مأموریت آن سازمان‌دهی دانش موبایل، مستندسازی تاریخچه برندها، مقایسه دستگاه‌ها و انتشار انتخاب‌های سالانه شفاف است.",
"#about-axt .eyebrow":"سازمان مادر","#about-axt h2":"درباره <em>AXT</em>","#about-axt p":"AXT سازمان مادر PHONE INDEX است. این بخش پیشینه رسمی، مأموریت، پروژه‌ها و برنامه‌های آینده AXT را معرفی می‌کند.",
".feedback .eyebrow":"به بهترشدن ما کمک کن",".feedback h2":"صدای تو<br><em>مهم است.</em>",".feedback>div>p":"نظرت را درباره PI و AXT با ما در میان بگذار.","#feedbackForm button":"ارسال بازخورد ↗"
};
let lang=localStorage.getItem("pi-lang")||"en";function applyLanguage(){const isFa=lang==="fa";localStorage.setItem("pi-lang",lang);document.documentElement.lang=lang;document.body.dir=isFa?"rtl":"ltr";Object.entries(fa).forEach(([sel,value])=>{const el=$(sel);if(!el)return;if(!el.dataset.englishHtml)el.dataset.englishHtml=el.innerHTML;el.innerHTML=isFa?value:el.dataset.englishHtml});$("#langToggle").textContent=isFa?"English / فارسی ✓":"فارسی / English";translateFormLabels(isFa);applyPageContent(lang);toast(isFa?"زبان فارسی فعال شد.":"English enabled.");}
$("#langToggle").onclick=()=>{lang=lang==="en"?"fa":"en";applyLanguage()};

function translateFormLabels(isFa){
 const labels={
  "#archiveForm label:nth-child(1)":"نام برند / شرکت","#archiveForm label:nth-child(2)":"ایمیل تماس","#archiveForm label:nth-child(3)":"مدل گوشی","#archiveForm label:nth-child(4)":"کد تحویل هماهنگ‌شده","#archiveForm label:nth-child(5)":"شرکت حمل‌ونقل","#archiveForm label:nth-child(6)":"محل تحویل یا دریافت",
  "#brandForm label:nth-child(1)":"نام برند","#brandForm label:nth-child(2)":"نام شرکت / نام قانونی","#brandForm label:nth-child(3)":"کشور","#brandForm label:nth-child(4)":"سال تأسیس","#brandForm label:nth-child(5)":"مدیرعامل / مدیر مسئول","#brandForm label:nth-child(6)":"ایمیل رسمی","#brandForm label:nth-child(7)":"آدرس یا شناسه اینستاگرام","#brandForm label:nth-child(8)":"لینک رسمی یوتیوب","#brandForm label:nth-child(9)":"وب‌سایت رسمی","#brandForm label:nth-child(10)":"لینک لوگو","#brandForm label:nth-child(11)":"تاریخچه برند","#brandForm label:nth-child(12)":"اطلاعات بیشتر",
  "#feedbackForm label:nth-child(1)":"نام شما (اختیاری)","#feedbackForm label:nth-child(2)":"بازخورد شما"
 };
 Object.entries(labels).forEach(([sel,faText])=>{const el=$(sel);if(!el||!el.childNodes[0])return;if(!el.dataset.enLabel)el.dataset.enLabel=el.childNodes[0].textContent.trim();el.childNodes[0].textContent=(isFa?faText:el.dataset.enLabel)+" "});
 const placeholders={
  '#archiveForm input[name="brand_name"]':"نام برند",'#archiveForm input[name="contact_email"]':"ایمیل تماس",'#archiveForm input[name="phone_model"]':"نام دقیق مدل",'#archiveForm input[name="delivery_code"]':"کد هماهنگ‌شده، نمونه 372068",'#archiveForm input[name="shipping_provider"]':"شرکت پستی",'#archiveForm input[name="dropoff_location"]':"شعبه یا محل تحویل",
  '#brandForm input[name="brand_name"]':"نام برند شما",'#brandForm input[name="company_name"]':"نام شرکت ثبت‌شده",'#brandForm input[name="country"]':"کشور",'#brandForm input[name="founded_year"]':"مثلاً ۲۰۱۲",'#brandForm input[name="ceo"]':"نام کامل",'#brandForm input[name="contact_email"]':"ایمیل رسمی",'#brandForm input[name="instagram_id"]':"@brand",'#brandForm input[name="youtube_url"]':"لینک کانال یوتیوب",'#brandForm input[name="website_url"]':"وب‌سایت رسمی",'#brandForm input[name="logo_url"]':"لینک تصویر لوگو",'#brandForm textarea[name="history"]':"تاریخچه برند را بنویسید...",'#brandForm textarea[name="description"]':"درباره شرکت خود بنویسید...",
  '#feedbackForm input[name="name"]':"نام",'#feedbackForm textarea[name="message"]':"نظر خود را بنویسید..."
 };
 Object.entries(placeholders).forEach(([sel,faText])=>{const el=$(sel);if(!el)return;if(!el.dataset.enPlaceholder)el.dataset.enPlaceholder=el.placeholder;el.placeholder=isFa?faText:el.dataset.enPlaceholder});
 const copy={
  "#archiveForm .form-intro":"برندها می‌توانند اطلاعات اهدای یک دستگاه را اینجا ثبت کنند. پس از اعلام تحویل بسته، AXT برای هماهنگی دریافت اقدام می‌کند.",
  "#archiveForm .form-note":"تمام هزینه‌های ارسال و هزینه‌های مرتبط بر عهده برند مشارکت‌کننده است. پیش از هماهنگی با AXT دستگاهی ارسال نکنید.",
  "#brandForm .form-note":"درخواست شما وارد صف بررسی PI می‌شود. اطلاعات تماس خصوصی در فهرست عمومی نمایش داده نمی‌شود.",
  "#brandForm button":"ارسال برای بررسی PI ↗",
  "#archiveForm button":"ارسال درخواست آرشیو ↗",
  "#feedbackForm button":"ارسال بازخورد ↗"
 };
 Object.entries(copy).forEach(([sel,faText])=>{const el=$(sel);if(!el)return;if(!el.dataset.enHtml)el.dataset.enHtml=el.innerHTML;el.innerHTML=isFa?faText:el.dataset.enHtml});
 const search=$("#searchInput");if(search)search.placeholder=isFa?"جست‌وجوی برند، گوشی و کلیدواژه...":"Search brands, phones and keywords...";
}
const PI_LOGO_SLUGS={Apple:"apple",Google:"google",HONOR:"honor",Huawei:"huawei",Infinix:"infinix",Motorola:"motorola",OnePlus:"oneplus",OPPO:"oppo",Samsung:"samsung",TECNO:"tecno",vivo:"vivo",Xiaomi:"xiaomi"};
function brandMark(b){
 const initials=safe((b.name||"?").slice(0,2).toUpperCase());
 const primary=safeUrl(b.logo_url)||"https://cdn.simpleicons.org/"+(PI_LOGO_SLUGS[b.name]||"smartphone");
 return '<img loading="lazy" src="'+primary+'" alt="'+safe(b.name)+' logo" onerror="this.replaceWith(document.createTextNode(\''+initials+'\'))">';
}
const PI_MAJOR_BRANDS=["Apple","Google","HONOR","Huawei","Infinix","Motorola","OnePlus","OPPO","Samsung","TECNO","vivo","Xiaomi"];
async function renderBrands(){
 const {data,error}=await db.from("brands").select("id,name,slug,country,description,logo_url,youtube_url,instagram_url,website_url").eq("status","approved").in("name",PI_MAJOR_BRANDS).order("name");
 if(error){console.error("PI brand archive:",error);$("#brandGrid").innerHTML='<p class="muted">Brand directory could not be loaded. Please refresh.</p>';return}
 const list=data||[];
 const card=b=>'<a class="brand-card" href="detail.html?type=brand&slug='+encodeURIComponent(b.slug)+'"><span class="brand-logo">'+brandMark(b)+'</span><span><b>'+safe(b.name)+'</b><small>'+safe(b.country||"Global brand")+'</small></span><span class="brand-arrow">↗</span></a>';
 $("#brandGrid").innerHTML=list.length?list.map(card).join(""):'<p class="muted">Major brand directory is being prepared.</p>';
 $("#brandDirectory").innerHTML=list.length?list.map(b=>'<article><div><a href="detail.html?type=brand&slug='+encodeURIComponent(b.slug)+'"><b>'+safe(b.name)+'</b></a><p>'+safe(b.description||"Explore published smartphone models and brand information.")+'</p></div><span class="muted">'+safe(b.country||"")+'</span></article>').join(""):'<p class="muted">The brand directory is being prepared.</p>';
 $("#logoWall").innerHTML=list.map(b=>'<a class="logo-tile" href="detail.html?type=brand&slug='+encodeURIComponent(b.slug)+'" title="'+safe(b.name)+'">'+brandMark(b)+'</a>').join("");
 $("#youtubeLinks").innerHTML=list.filter(b=>safeUrl(b.youtube_url)).map(b=>'<a target="_blank" rel="noopener noreferrer" href="'+safeUrl(b.youtube_url)+'">'+safe(b.name)+'</a>').join("")||'<span class="muted">Official channels will appear here.</span>';
 $("#instagramLinks").innerHTML=list.filter(b=>safeUrl(b.instagram_url)).map(b=>'<a target="_blank" rel="noopener noreferrer" href="'+safeUrl(b.instagram_url)+'">'+safe(b.name)+'</a>').join("")||'<span class="muted">Official pages will appear here.</span>';
 window.piBrandCache=list;
 const select=$("#phoneBrandFilter");
 if(select)select.innerHTML='<option value="">All major brands</option>'+list.map(b=>'<option value="'+safe(b.name)+'">'+safe(b.name)+'</option>').join("");
}
let piAllPhones=[];
let piPhonePage=1;
const PI_PAGE_SIZE=24;
function renderPhonePage(){
 const query=($("#phoneSearch")?.value||"").trim().toLowerCase();
 const brand=$("#phoneBrandFilter")?.value||"";
 const filtered=piAllPhones.filter(p=>(!brand||p.brands?.name===brand)&&(!query||(p.name+" "+(p.brands?.name||"")+" "+(p.description||"")).toLowerCase().includes(query)));
 const pages=Math.max(1,Math.ceil(filtered.length/PI_PAGE_SIZE));
 piPhonePage=Math.min(piPhonePage,pages);
 const visible=filtered.slice((piPhonePage-1)*PI_PAGE_SIZE,piPhonePage*PI_PAGE_SIZE);
 $("#phoneCount").textContent=filtered.length+" published phones · "+piPhonePage+" / "+pages;
 $("#hotGrid").innerHTML=visible.length?visible.map(p=>'<a class="phone-card" href="detail.html?type=phone&slug='+encodeURIComponent(p.slug)+'">'+(safeUrl(p.cover_image_url)?'<img loading="lazy" class="phone-cover" src="'+safeUrl(p.cover_image_url)+'" alt="'+safe(p.name)+'">':'<div class="device-art"><div class="device-slab"></div></div>')+(p.is_featured?'<span class="phone-tag">PI FEATURED</span>':"")+'<div class="phone-card-copy"><small>'+safe(p.brands?.name||"")+'</small><h3>'+safe(p.name)+'</h3><p>'+(p.overall_score!==null&&p.overall_score!==undefined?'PI score · '+safe(p.overall_score)+'/1000':'PI profile')+'</p></div></a>').join(""):'<div class="catalog-empty">No published phones match this search.</div>';
 $("#phonePagination").innerHTML=pages>1?'<button type="button" data-page="'+Math.max(1,piPhonePage-1)+'" '+(piPhonePage===1?'disabled':'')+'>Previous</button><span>Page '+piPhonePage+' of '+pages+'</span><button type="button" data-page="'+Math.min(pages,piPhonePage+1)+'" '+(piPhonePage===pages?'disabled':'')+'>Next</button>':"";
 $("#phonePagination").querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{piPhonePage=Number(button.dataset.page);renderPhonePage();$("#hot").scrollIntoView({behavior:"smooth",block:"start"})}));
}
async function renderPhones(){
 const grid=$("#hotGrid"),count=$("#phoneCount");
 if(grid)grid.innerHTML='<div class="catalog-loading">Loading the PI smartphone archive…</div>';
 try{
  const {data:phones,error}=await db.from("phones").select("id,brand_id,name,slug,description,cover_image_url,overall_score,is_featured,created_at").eq("status","published").order("created_at",{ascending:false}).range(0,999);
  if(error)throw error;
  const ids=[...new Set((phones||[]).map(p=>p.brand_id).filter(Boolean))];
  const {data:brands,error:brandError}=await db.from("brands").select("id,name,slug").in("id",ids);
  if(brandError)throw brandError;
  const brandMap=new Map((brands||[]).map(b=>[b.id,b]));
  piAllPhones=(phones||[]).map(p=>({...p,brands:brandMap.get(p.brand_id)||null}));
  renderPhonePage();
  $("#phoneSearch")?.addEventListener("input",()=>{piPhonePage=1;renderPhonePage()});
  $("#phoneBrandFilter")?.addEventListener("change",()=>{piPhonePage=1;renderPhonePage()});
  window.piPhoneCache=piAllPhones;
 }catch(error){
  console.error("PI phone archive:",error);
  if(grid)grid.innerHTML='<div class="catalog-empty"><b>Phone archive could not be reached.</b><br>Please refresh in a moment.</div>';
  if(count)count.textContent="Archive connection error";
 }
}
async function renderAwards(){
 const {data,error}=await db.from("awards").select("id,year,category,title,rationale,score,phones(name,slug),brands(name,slug)").eq("status","published").order("year",{ascending:false});
 if(error){console.error(error);return}
 const list=data||[];
 $("#awardList").innerHTML=list.length?list.map(a=>'<a href="detail.html?type=award&id='+encodeURIComponent(a.id)+'" class="award-list-row"><span class="year">'+safe(a.year)+'</span><div><h3>'+safe(a.title)+'</h3><p>'+safe(a.category)+' · '+safe(a.phones?.name||a.brands?.name||"")+(a.rationale?" · "+safe(a.rationale):"")+'</p></div><span class="coming">PI AWARD</span></a>').join(""):'<article><span class="year">PI</span><div><h3>No award records published yet</h3><p>Only officially approved PI award records appear here. No historical winners are assumed.</p></div><span class="coming">COMING SOON</span></article>';
}
async function renderSliders(){
 const {data,error}=await db.from("sliders").select("title,image_url,target_url").eq("is_active",true).order("sort_order");
 if(error){console.error(error);return}
 const list=data||[];
 const slider=$("#homeSlider");if(!slider)return;slider.innerHTML=list.length?list.map(s=>'<a class="slider-card" href="'+(safeUrl(s.target_url)||"#hot")+'">'+(safeUrl(s.image_url)?'<img src="'+safeUrl(s.image_url)+'" alt="'+safe(s.title||"PI feature")+'">':'')+'<span class="slider-copy">'+safe(s.title||"Featured by PI")+'</span></a>').join(""):'<div class="slider-empty">PI featured stories will appear here as soon as the first slide is published.</div>';
}
async function renderCertificates(){
 const {data,error}=await db.from("certificates").select("certificate_title,verification_code").eq("status","verified").order("issued_at",{ascending:false}).limit(12);
 if(error){console.error(error);return}
 $("#certificateList").innerHTML=(data||[]).length?data.map(c=>'<a href="detail.html?type=certificate&code='+encodeURIComponent(c.verification_code)+'">'+safe(c.certificate_title)+' · Verify ↗</a>').join(""):'<span class="muted">Verified certificates will appear here.</span>';
}
function safeRichHtml(raw){
 const template=document.createElement("template");template.innerHTML=String(raw??"");
 const allowed=new Set(["P","B","STRONG","I","EM","UL","OL","LI","A","BR","H2","H3"]);
 const clean=parent=>Array.from(parent.childNodes).forEach(node=>{
  if(node.nodeType!==1)return;
  if(!allowed.has(node.tagName)){node.replaceWith(document.createTextNode(node.textContent||""));return}
  const href=node.tagName==="A"?safeUrl(node.getAttribute("href")):"";
  Array.from(node.attributes).forEach(attr=>node.removeAttribute(attr.name));
  if(node.tagName==="A"&&href){node.setAttribute("href",href);node.setAttribute("target","_blank");node.setAttribute("rel","noopener noreferrer")}
  else if(node.tagName==="A"){node.replaceWith(document.createTextNode(node.textContent||""));return}
  clean(node);
 });
 clean(template.content);return template.innerHTML;
}
async function applyPageContent(locale="en"){
 const {data,error}=await db.from("page_content").select("page_key,content_key,content").eq("locale",locale).eq("is_published",true);
 if(error)return;
 for(const item of data||[]){
  const target=Array.from(document.querySelectorAll("[data-page][data-content-key]")).find(el=>el.dataset.page===item.page_key&&el.dataset.contentKey===item.content_key);
  if(!target)continue;
  const content=item.content;
  if(typeof content==="string"){target.textContent=content;continue}
  if(typeof content?.html==="string")target.innerHTML=safeRichHtml(content.html);
  else if(typeof content?.text==="string")target.textContent=content.text;
  else if(typeof content?.value==="string")target.textContent=content.value;
 }
}
function formData(form){return Object.fromEntries(new FormData(form).entries())}
$("#brandForm").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.target);const payload={brand_name:d.brand_name.trim(),company_name:d.company_name||null,history:d.history||null,country:d.country.trim(),founded_year:d.founded_year?Number(d.founded_year):null,ceo:d.ceo||null,contact_email:d.contact_email.trim(),instagram_id:d.instagram_id||null,youtube_url:d.youtube_url||null,website_url:d.website_url||null,logo_url:d.logo_url||null,description:d.description||null};const {error}=await db.from("brand_submissions").insert(payload);if(error){console.error(error);toast("Could not submit. Please check the details and try again.");return}e.target.reset();toast("Application submitted. It is now waiting for PI review.")});
$("#archiveForm").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.target);const payload={brand_name:d.brand_name.trim(),contact_email:d.contact_email.trim(),phone_model:d.phone_model.trim(),delivery_code:d.delivery_code||null,shipping_provider:d.shipping_provider||null,dropoff_location:d.dropoff_location||null};const {error}=await db.from("archive_requests").insert(payload);if(error){console.error(error);toast("Archive request could not be sent. Please try again.");return}e.target.reset();toast("Archive request received by AXT.")});
$("#feedbackForm").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.target);const {error}=await db.from("feedback").insert({name:d.name||null,message:d.message.trim()});if(error){console.error(error);toast("Feedback could not be sent. Please try again.");return}e.target.reset();toast("Thank you. Your feedback reached PI.")});
let keywords=[];fetch("data/pi-keywords.json").then(r=>r.ok?r.json():null).then(d=>{keywords=d?.keywords||[]}).catch(()=>{});
const siteSearch=$("#siteSearch");if(siteSearch)siteSearch.addEventListener("submit",async e=>{e.preventDefault();const q=$("#searchInput")?.value.trim()||"";if(!q)return;const pattern="%"+q.replace(/[%_]/g,"")+"%";const [b,p]=await Promise.all([db.from("brands").select("name,slug,country").eq("status","approved").ilike("name",pattern).limit(8),db.from("phones").select("name,slug,brands(name)").eq("status","published").ilike("name",pattern).limit(8)]);const results=[...(b.data||[]).map(x=>({name:x.name,sub:"Brand · "+(x.country||""),url:"detail.html?type=brand&slug="+encodeURIComponent(x.slug)})),...(p.data||[]).map(x=>({name:x.name,sub:"Smartphone · "+(x.brands?.name||""),url:"detail.html?type=phone&slug="+encodeURIComponent(x.slug)}))];const keyMatches=keywords.filter(x=>x.toLowerCase().includes(q.toLowerCase())).slice(0,4);$("#searchResults").innerHTML=results.map(x=>'<a class="search-result" href="'+x.url+'"><b>'+safe(x.name)+'</b><small>'+safe(x.sub)+'</small></a>').join("")+(keyMatches.map(x=>'<div class="search-result"><b>'+safe(x)+'</b><small>Search keyword</small></div>').join(""))||'<div class="search-result">No matching published records found.</div>';});
$("#year").textContent=new Date().getFullYear();
Promise.allSettled([renderBrands(),renderPhones(),renderAwards(),renderSliders(),renderCertificates(),applyPageContent(lang)]);if(lang==="fa")applyLanguage();


// Restore the reader's last position on a plain refresh without overriding explicit section links.
(function piScrollMemory(){
  const key="pi-scroll:"+location.pathname;
  let restoring=false;
  const save=()=>{
    if(restoring||location.hash)return;
    try{sessionStorage.setItem(key,String(Math.max(0,window.scrollY||0)))}catch(_){}
  };
  window.addEventListener("scroll",save,{passive:true});
  window.addEventListener("pagehide",save);
  if(location.hash)return;
  let saved=0;
  try{saved=Number(sessionStorage.getItem(key)||0)}catch(_){}
  if(!Number.isFinite(saved)||saved<1)return;
  const restore=()=>{
    restoring=true;
    window.scrollTo({top:saved,left:0,behavior:"instant"});
    requestAnimationFrame(()=>{restoring=false});
  };
  if(document.readyState==="complete")setTimeout(restore,80);
  else window.addEventListener("load",()=>setTimeout(restore,80),{once:true});
})();
