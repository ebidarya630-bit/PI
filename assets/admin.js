const SUPABASE_URL="https://wjqnrpqozfelarbgwcdb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_V3yuZqtaRlq1aoXJK7Lwmg_Oh8IFiFU";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast=m=>{const t=$("#adminToast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)};
const slugify=s=>String(s||"").normalize("NFKD").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
let adminUser=null, currentView="overview", rows=[], brands=[];
const titles={overview:"Overview",submissions:"Brand applications",brands:"Brands & logos",phones:"Smartphones",awards:"Awards",certificates:"Certificates",sliders:"Home sliders",content:"Page content",archive:"AXT physical archive",reviews:"Phone reviews",feedback:"Feedback"};
const descriptions={overview:"A live snapshot of the PHONE INDEX platform.",submissions:"Review brand applications. Approving an application publishes its brand profile.",brands:"Create and maintain the public smartphone brand directory.",phones:"Manage device profiles, specifications, gallery images and publication status.",awards:"Publish annual winners by category. Only published records appear publicly.",certificates:"Issue verifiable PI certificates and define permitted brand usage.",sliders:"Manage the image and link carousel on the public homepage.",content:"Edit published page copy by locale and content key.",archive:"Track device contributions and coordinate delivery to the AXT archive.",reviews:"Moderate submitted phone reviews before they appear publicly.",feedback:"Read feedback sent to PI and AXT."};
function field(label,name,value="",type="text",extra=""){return '<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>'}
function area(label,name,value="",extra=""){return '<label class="full">'+label+'<textarea name="'+name+'" '+extra+'>'+esc(value)+'</textarea></label>'}
function selectField(label,name,opts,value=""){return '<label>'+label+'<select name="'+name+'">'+opts.map(o=>'<option value="'+esc(o.value)+'" '+(String(o.value)===String(value)?"selected":"")+'>'+esc(o.label)+'</option>').join("")+'</select></label>'}
function entityOptions(list,placeholder){return [{value:"",label:placeholder},...list.map(x=>({value:x.id,label:x.name}))]}
async function isAdmin(user){
 const {data,error}=await db.from("admin_roles").select("role").eq("user_id",user.id).maybeSingle();
 if(error)throw error;
 return data;
}
async function showWorkspace(user){
 const role=await isAdmin(user);
 if(!role){await db.auth.signOut();$("#loginMessage").textContent="This account is not assigned a PI admin role. Ask the project owner to grant access.";throw new Error("This account is not an authorised PI administrator.");}
 adminUser=user;$("#loginPanel").hidden=true;$("#workspace").hidden=false;$("#signOut").hidden=false;$("#adminUser").textContent=user.email+" · "+role.role;
 await loadBrands();await showView("overview");
}
$("#loginForm").addEventListener("submit",async e=>{
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());$("#loginMessage").textContent="Checking access…";
 const {data,error}=await db.auth.signInWithPassword({email:d.email,password:d.password});
 if(error){$("#loginMessage").textContent=error.message;return}
 try{await showWorkspace(data.user)}catch(err){$("#loginMessage").textContent=err.message;toast(err.message)}
});
$("#signOut").onclick=async()=>{await db.auth.signOut();location.reload()};
db.auth.getSession().then(async({data})=>{if(data.session){try{await showWorkspace(data.session.user)}catch(e){$("#loginMessage").textContent=e.message}}});
async function loadBrands(){const r=await db.from("brands").select("id,name,slug,status").order("name");if(!r.error)brands=r.data||[]}
async function count(table,filters=[]){let q=db.from(table).select("id",{count:"exact",head:true});for(const [k,v] of filters)q=q.eq(k,v);const r=await q;return r.count??0}
async function overview(){
 const [b,p,a,s,c,ar,fb]=await Promise.all([count("brands",[["status","approved"]]),count("phones",[["status","published"]]),count("awards",[["status","published"]]),count("brand_submissions",[["status","pending"]]),count("certificates",[["status","verified"]]),count("archive_requests"),count("feedback")]);
 $("#stats").innerHTML=[["Approved brands",b],["Published phones",p],["Published awards",a],["Pending applications",s],["Verified certificates",c],["Archive requests",ar],["Feedback messages",fb]].map(([k,v])=>'<div class="stat-card"><small>'+k+'</small><b>'+v+'</b></div>').join("");
 $("#viewContent").innerHTML='<div class="admin-grid"><section class="admin-panel"><h3>Quick actions</h3><div class="admin-list">'+[['submissions','Review brand applications'],['phones','Add a smartphone'],['awards','Publish an annual award'],['sliders','Update homepage sliders'],['content','Edit page text']].map(([v,t])=>'<div class="admin-row"><div class="admin-row-main"><b>'+t+'</b><small>Open the relevant management area</small></div><button class="mini-btn good" data-goto="'+v+'">Open ↗</button></div>').join("")+'</div></section><section class="admin-panel"><h3>Admin access setup</h3><p class="muted">Admin access is granted only by the Supabase project owner. Create the user in Authentication, then insert that user ID into public.admin_roles. The admin interface cannot grant itself access.</p><a class="text-link" target="_blank" rel="noopener" href="https://supabase.com/dashboard/project/wjqnrpqozfelarbgwcdb/auth/users">Open Supabase Auth users ↗</a></section></div>';
}
async function fetchRows(table,order="created_at"){const r=await db.from(table).select("*").order(order,{ascending:false});if(r.error)throw r.error;return r.data||[]}
function actions(id){return '<div class="admin-row-actions"><button class="mini-btn" data-edit="'+id+'">Edit</button><button class="mini-btn danger" data-delete="'+id+'">Delete</button></div>'}
function crudList(list,titleKey,subKey="status"){
 if(!list.length)return '<div class="empty-state">No records yet. Add the first one using the editor.</div>';
 return '<div class="admin-list">'+list.map(x=>'<div class="admin-row"><div class="admin-row-main"><b>'+esc(x[titleKey]||"Untitled")+'</b><small>'+esc(x[subKey]||"")+(x.slug?" · "+esc(x.slug):"")+'</small></div>'+actions(x.id)+'</div>').join("")+'</div>';
}
function formShell(title,inner,editing=false){return '<section class="admin-panel"><h3>'+title+'</h3><form id="entityForm" class="editor-form">'+inner+'<div class="form-actions"><button class="btn primary" type="submit">'+(editing?"Save changes":"Create record")+'</button><button class="btn secondary" type="reset">Clear</button></div></form></section>'}
function uploadField(label,name){return '<label class="full">'+label+'<input type="file" name="'+name+'" accept="image/*,application/pdf"><small class="upload-note">Optional. Uploads to the PI public media bucket.</small></label>'}
function brandForm(x={}){return formShell("Brand profile",field("Brand name","name",x.name)+field("Company / legal name","company_name",x.company_name)+field("URL slug","slug",x.slug)+field("Country","country",x.country)+field("Founded year","founded_year",x.founded_year,"number")+field("CEO / managing director","ceo",x.ceo)+field("Website URL","website_url",x.website_url,"url")+field("Instagram URL","instagram_url",x.instagram_url,"url")+field("YouTube URL","youtube_url",x.youtube_url,"url")+field("Logo image URL","logo_url",x.logo_url,"url")+uploadField("Upload logo","asset")+area("Brand history","history",x.history)+area("Description","description",x.description)+selectField("Publication status","status",["pending","approved","rejected"].map(v=>({value:v,label:v})),x.status||"approved"),!!x.id)}
function phoneForm(x={}){const specs=typeof x.specifications==="string"?x.specifications:JSON.stringify(x.specifications||{},null,2);return formShell("Smartphone profile",selectField("Brand","brand_id",entityOptions(brands,"Choose brand"),x.brand_id)+field("Phone model name","name",x.name)+field("URL slug","slug",x.slug)+field("Release date","release_date",x.release_date||"","date")+field("Overall PI score / 1000","overall_score",x.overall_score,"number",'step="0.01" min="0" max="1000"')+selectField("Publication status","status",["draft","published","archived"].map(v=>({value:v,label:v})),x.status||"draft")+'<label>Featured on homepage<input type="checkbox" name="is_featured" '+(x.is_featured?"checked":"")+'></label>'+field("Cover image URL","cover_image_url",x.cover_image_url,"url")+uploadField("Upload cover image","asset")+area("Short description","description",x.description)+area("Advantages / pros","advantages",x.advantages)+area("Disadvantages / cons","disadvantages",x.disadvantages)+area("What is missing?","what_is_missing",x.what_is_missing)+area("Improvement suggestions","improvement_suggestions",x.improvement_suggestions)+area("Specifications JSON","specifications",specs,'spellcheck="false"')+area("PI score breakdown JSON","score_breakdown",JSON.stringify(x.score_breakdown||{},null,2),'spellcheck="false"')+area("Official source URLs JSON array","source_urls",JSON.stringify(x.source_urls||[],null,2),'spellcheck="false"')+field("Last verified date","last_verified_at",x.last_verified_at||"","date")+area("Source notes","source_notes",x.source_notes)+area("Additional gallery image URLs (one per line)","gallery_urls",x.gallery_urls||"") + '<label class="full">Upload multiple gallery images<input type="file" name="gallery_assets" accept="image/*" multiple><small class="upload-note">Select several photos at once.</small></label>',!!x.id)}
function awardForm(x={}){return formShell("Annual award",field("Award title","title",x.title)+field("Year","year",x.year||new Date().getFullYear(),"number")+field("Category","category",x.category)+selectField("Phone winner","phone_id",entityOptions(phoneOptions,"No phone selected"),x.phone_id)+selectField("Brand winner","brand_id",entityOptions(brands,"No brand selected"),x.brand_id)+field("Score","score",x.score,"number",'step="0.01"')+area("Evaluation explanation","rationale",x.rationale)+selectField("Status","status",["draft","published"].map(v=>({value:v,label:v})),x.status||"draft"),!!x.id)}
function certForm(x={}){return formShell("PI certificate",field("Certificate title","certificate_title",x.certificate_title)+field("Unique verification code","verification_code",x.verification_code||("PI-"+Date.now().toString(36).toUpperCase()))+selectField("Brand","brand_id",entityOptions(brands,"Optional brand"),x.brand_id)+selectField("Phone","phone_id",entityOptions(phoneOptions,"Optional phone"),x.phone_id)+selectField("Related award","award_id",entityOptions(awardOptions,"Optional award"),x.award_id)+field("Issue date","issued_at",x.issued_at||new Date().toISOString().slice(0,10),"date")+field("Certificate image / PDF URL","image_url",x.image_url,"url")+uploadField("Upload certificate file","asset")+area("Criteria JSON","criteria",JSON.stringify(x.criteria||{},null,2))+area("Usage terms","usage_terms",x.usage_terms)+selectField("Status","status",["draft","verified","revoked"].map(v=>({value:v,label:v})),x.status||"draft"),!!x.id)}
function sliderForm(x={}){return formShell("Homepage slide",field("Slide title","title",x.title)+field("Image URL","image_url",x.image_url,"url")+uploadField("Upload slide image","asset")+field("Target URL","target_url",x.target_url,"url")+field("Sort order","sort_order",x.sort_order??0,"number")+'<label>Visible on homepage<input type="checkbox" name="is_active" '+(x.is_active!==false?"checked":"")+'></label>',!!x.id)}
function contentForm(x={}){return formShell("Page text / content block",field("Language code","locale",x.locale||"en")+field("Page key","page_key",x.page_key||"about-pi")+field("Content key","content_key",x.content_key||"body")+area("Content JSON (string or object)","content",JSON.stringify(x.content??{text:""},null,2))+ '<label>Published publicly<input type="checkbox" name="is_published" '+(x.is_published?"checked":"")+'></label>',!!x.id)}
let phoneOptions=[],awardOptions=[];
async function getOptions(){const [p,a]=await Promise.all([db.from("phones").select("id,name").order("name"),db.from("awards").select("id,title").order("year",{ascending:false})]);phoneOptions=p.data||[];awardOptions=(a.data||[]).map(x=>({id:x.id,name:x.title}))}
async function renderCrud(table,titleKey,formFn,order="created_at"){
 rows=await fetchRows(table,order);
 $("#viewContent").innerHTML='<div class="admin-grid"><section class="admin-panel"><h3>Existing records · '+rows.length+'</h3><div id="recordList">'+crudList(rows,titleKey)+'</div></section><div id="editor">'+formFn({})+'</div></div>';
 $("#entityForm").dataset.table=table;$("#entityForm").dataset.mode="create";
}
async function submissions(){
 rows=await fetchRows("brand_submissions");
 $("#viewContent").innerHTML='<section class="admin-panel"><h3>Review queue · '+rows.filter(x=>x.status==="pending").length+' pending</h3><div class="admin-list">'+(rows.length?rows.map(x=>'<div class="admin-row"><div class="admin-row-main"><b>'+esc(x.brand_name)+(x.company_name?' · '+esc(x.company_name):'')+' <span class="status-pill">'+esc(x.status)+'</span></b><small>'+esc(x.country)+' · '+esc(x.contact_email)+' · '+esc(x.instagram_id||"")+'</small><small>'+esc(x.description||"")+'</small></div><div class="admin-row-actions">'+(x.status==="pending"?'<button class="mini-btn good" data-approve="'+x.id+'">Approve</button><button class="mini-btn danger" data-reject="'+x.id+'">Reject</button>':"")+'</div></div>').join(""):'<div class="empty-state">No brand applications have arrived yet.</div>')+'</div></section>';
}
async function archive(){
 rows=await fetchRows("archive_requests");
 $("#viewContent").innerHTML='<section class="admin-panel"><h3>Device contributions · '+rows.length+'</h3><div class="admin-list">'+(rows.length?rows.map(x=>'<div class="admin-row"><div class="admin-row-main"><b>'+esc(x.brand_name)+' · '+esc(x.phone_model)+'</b><small>'+esc(x.contact_email)+' · Code: '+esc(x.delivery_code||"not assigned")+'</small><small>'+esc(x.shipping_provider||"")+' · '+esc(x.dropoff_location||"")+'</small></div><select data-archive-status="'+x.id+'" class="mini-btn">'+["submitted","in_transit","ready_for_pickup","received","rejected"].map(v=>'<option '+(v===x.status?"selected":"")+'>'+v+'</option>').join("")+'</select></div>').join(""):'<div class="empty-state">No archive requests yet.</div>')+'</div></section>';
}
async function reviews(){
 rows=await fetchRows("phone_reviews");
 $("#viewContent").innerHTML='<section class="admin-panel"><h3>Submitted reviews · '+rows.length+'</h3><div class="admin-list">'+(rows.length?rows.map(x=>'<div class="admin-row"><div class="admin-row-main"><b>'+esc(x.reviewer_name||"Guest")+' · '+esc(x.rating)+'/10 <span class="status-pill">'+esc(x.status)+'</span></b><small>'+esc(x.review_text)+'</small></div><div class="admin-row-actions">'+["published","rejected"].map(v=>'<button class="mini-btn" data-review-status="'+x.id+'" data-status="'+v+'">'+v+'</button>').join("")+'</div></div>').join(""):'<div class="empty-state">No phone reviews yet.</div>')+'</div></section>';
}
async function feedback(){
 rows=await fetchRows("feedback");
 $("#viewContent").innerHTML='<section class="admin-panel"><h3>Visitor feedback · '+rows.length+'</h3><div class="admin-list">'+(rows.length?rows.map(x=>'<div class="admin-row"><div class="admin-row-main"><b>'+esc(x.name||"Anonymous")+'</b><small>'+new Date(x.created_at).toLocaleString()+'</small><small>'+esc(x.message)+'</small></div></div>').join(""):'<div class="empty-state">No feedback messages yet.</div>')+'</div></section>';
}
async function showView(view){
 currentView=view;$("#viewTitle").textContent=titles[view]||view;$("#viewDescription").textContent=descriptions[view]||"";
 document.querySelectorAll("#adminNav button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 $("#stats").hidden=view!=="overview";$("#viewDescription").hidden=view==="overview";
 if(view==="overview")return overview();
 await loadBrands();await getOptions();
 if(view==="submissions")return submissions();
 if(view==="archive")return archive();
 if(view==="reviews")return reviews();
 if(view==="feedback")return feedback();
 const cfg={brands:["brands","name",brandForm,"name"],phones:["phones","name",phoneForm,"created_at"],awards:["awards","title",awardForm,"year"],certificates:["certificates","certificate_title",certForm,"issued_at"],sliders:["sliders","title",sliderForm,"sort_order"],content:["page_content","content_key",contentForm,"updated_at"]}[view];
 if(cfg)return renderCrud(...cfg);
}
$("#adminNav").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)showView(b.dataset.view)});
$("#viewContent").addEventListener("click",async e=>{
 const go=e.target.closest("[data-goto]");if(go)return showView(go.dataset.goto);
 const edit=e.target.closest("[data-edit]");if(edit){const x={...rows.find(r=>r.id===edit.dataset.edit)};if(!x.id)return;if(currentView==="phones"){const g=await db.from("phone_images").select("image_url").eq("phone_id",x.id).order("sort_order");x.gallery_urls=(g.data||[]).map(z=>z.image_url).join("\n")}const fn={brands:brandForm,phones:phoneForm,awards:awardForm,certificates:certForm,sliders:sliderForm,content:contentForm}[currentView];$("#editor").innerHTML=fn(x);$("#entityForm").dataset.table=({brands:"brands",phones:"phones",awards:"awards",certificates:"certificates",sliders:"sliders",content:"page_content"})[currentView];$("#entityForm").dataset.mode="edit";$("#entityForm").dataset.id=x.id;return}
 const del=e.target.closest("[data-delete]");if(del){if(!confirm("Delete this record permanently?"))return;const table=({brands:"brands",phones:"phones",awards:"awards",certificates:"certificates",sliders:"sliders",content:"page_content"})[currentView];const {error}=await db.from(table).delete().eq("id",del.dataset.delete);if(error)return toast(error.message);toast("Record deleted.");return showView(currentView)}
 const approve=e.target.closest("[data-approve]");if(approve){const x=rows.find(r=>r.id===approve.dataset.approve);if(!x)return;const slug=slugify(x.brand_name);const {error:insertError}=await db.from("brands").upsert({name:x.brand_name,company_name:x.company_name||null,history:x.history||null,slug,country:x.country,founded_year:x.founded_year,ceo:x.ceo,instagram_url:x.instagram_id?.startsWith("http")?x.instagram_id:(x.instagram_id?"https://instagram.com/"+x.instagram_id.replace(/^@/,"")+"/":null),youtube_url:x.youtube_url,website_url:x.website_url,logo_url:x.logo_url,description:x.description,status:"approved"},{onConflict:"slug"});if(insertError)return toast(insertError.message);const {error}=await db.from("brand_submissions").update({status:"approved"}).eq("id",x.id);if(error)return toast(error.message);toast("Brand approved and published.");return showView("submissions")}
 const reject=e.target.closest("[data-reject]");if(reject){const {error}=await db.from("brand_submissions").update({status:"rejected"}).eq("id",reject.dataset.reject);if(error)return toast(error.message);toast("Application rejected.");return showView("submissions")}
 const rs=e.target.closest("[data-review-status]");if(rs){const {error}=await db.from("phone_reviews").update({status:rs.dataset.status}).eq("id",rs.dataset.reviewStatus);if(error)return toast(error.message);toast("Review status updated.");return showView("reviews")}
});
$("#viewContent").addEventListener("change",async e=>{
 if(e.target.matches("[data-archive-status]")){const {error}=await db.from("archive_requests").update({status:e.target.value,...(e.target.value==="received"?{received_at:new Date().toISOString() }:{})}).eq("id",e.target.dataset.archiveStatus);toast(error?error.message:"Archive status updated.");}
});
async function uploadAsset(file,bucket){
 if(!file)return null;
 const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,"");
 const path=Date.now()+"-"+crypto.randomUUID()+"."+ext;
 const {error}=await db.storage.from(bucket).upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
 if(error)throw error;
 return db.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}
$("#viewContent").addEventListener("submit",async e=>{
 if(e.target.id!=="entityForm")return;e.preventDefault();
 const form=e.target,table=form.dataset.table,fd=new FormData(form),id=form.dataset.id,editing=form.dataset.mode==="edit";
 const val=k=>fd.get(k),checked=k=>form.elements[k]?.checked||false;
 let payload={};
 try{
 if(table==="brands"){
  payload={name:val("name")?.trim(),company_name:val("company_name")||null,history:val("history")||null,slug:slugify(val("slug")||val("name")),country:val("country")||null,founded_year:val("founded_year")?Number(val("founded_year")):null,ceo:val("ceo")||null,website_url:val("website_url")||null,instagram_url:val("instagram_url")||null,youtube_url:val("youtube_url")||null,logo_url:val("logo_url")||null,description:val("description")||null,status:val("status")||"approved"};
  const file=fd.get("asset");if(file?.size)payload.logo_url=await uploadAsset(file,"brand-logos");
 }
 if(table==="phones"){
  payload={brand_id:val("brand_id"),name:val("name")?.trim(),slug:slugify(val("slug")||val("name")),release_date:val("release_date")||null,description:val("description")||null,advantages:val("advantages")||null,disadvantages:val("disadvantages")||null,what_is_missing:val("what_is_missing")||null,improvement_suggestions:val("improvement_suggestions")||null,cover_image_url:val("cover_image_url")||null,overall_score:val("overall_score")?Number(val("overall_score")):null,is_featured:checked("is_featured"),status:val("status")||"draft",specifications:JSON.parse(val("specifications")||"{}"),score_breakdown:JSON.parse(val("score_breakdown")||"{}"),source_urls:JSON.parse(val("source_urls")||"[]"),last_verified_at:val("last_verified_at")||null,source_notes:val("source_notes")||null};
  const file=fd.get("asset");if(file?.size)payload.cover_image_url=await uploadAsset(file,"phone-images");
 }
 if(table==="awards")payload={title:val("title"),year:Number(val("year")),category:val("category"),phone_id:val("phone_id")||null,brand_id:val("brand_id")||null,score:val("score")?Number(val("score")):null,rationale:val("rationale")||null,status:val("status")||"draft"};
 if(table==="certificates"){
  payload={certificate_title:val("certificate_title"),verification_code:val("verification_code"),brand_id:val("brand_id")||null,phone_id:val("phone_id")||null,award_id:val("award_id")||null,issued_at:val("issued_at"),image_url:val("image_url")||null,criteria:JSON.parse(val("criteria")||"{}"),usage_terms:val("usage_terms")||null,status:val("status")||"draft"};
  const file=fd.get("asset");if(file?.size)payload.image_url=await uploadAsset(file,"certificates");
 }
 if(table==="sliders"){
  payload={title:val("title")||null,image_url:val("image_url")||null,target_url:val("target_url")||null,sort_order:Number(val("sort_order")||0),is_active:checked("is_active")};
  const file=fd.get("asset");if(file?.size)payload.image_url=await uploadAsset(file,"site-media");
 }
 if(table==="page_content"){
  let content=JSON.parse(val("content")||"{}");payload={locale:val("locale")||"en",page_key:val("page_key"),content_key:val("content_key"),content,is_published:checked("is_published"),updated_at:new Date().toISOString()};
 }
 const q=editing?db.from(table).update(payload).eq("id",id):db.from(table).insert(payload);
 const {error}=await q;if(error)throw error;
 if(table==="phones"&&val("gallery_urls")!==null){const urls=String(val("gallery_urls")||"").split(/\r?\n/).map(x=>x.trim()).filter(x=>/^https:\/\//i.test(x));const files=Array.from(form.elements.gallery_assets?.files||[]);for(const file of files){urls.push(await uploadAsset(file,"phone-images"))}const pid=id||((await db.from("phones").select("id").eq("slug",payload.slug).single()).data?.id);if(pid){await db.from("phone_images").delete().eq("phone_id",pid);if(urls.length){const ins=await db.from("phone_images").insert(urls.map((u,i)=>({phone_id:pid,image_url:u,sort_order:i})));if(ins.error)throw ins.error;}}}
 toast(editing?"Changes saved.":"Record created.");await showView(currentView);
 }catch(err){console.error(err);toast("Could not save: "+err.message)}
});
$("#refreshData").onclick=()=>showView(currentView);
