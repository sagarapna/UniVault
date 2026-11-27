const courses = ["BA","BBA","B.Com","BCA","MA","MBA","M.Com","MCA"];
const undergraduate = ["BA","BBA","B.Com","BCA"];
const postgraduate = ["MA","MBA","M.Com","MCA"];

// Add your PDFs in assets/pdfs/<COURSE>/<UNIVERSITY>/ and register each file below.
// Example path: assets/pdfs/BCA/Manipal University Jaipur/BCA syllabus.pdf
const documents = [
  // { title: "BCA Programme Guide", course: "BCA", university: "Manipal University Jaipur", type: "Programme Guide", date: "2026-11-20", file: "assets/pdfs/BCA/Manipal University Jaipur/BCA Programme Guide.pdf" }
];

const $ = (id) => document.getElementById(id);
let activeCourse = "all";
let searchTerm = "";
let university = "";
let docType = "";

function safe(value){return String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function courseButton(course, count, target){
  const button=document.createElement("button");
  button.className="nav-item"; button.dataset.course=course;
  button.innerHTML=`<span>${course==="all"?"▦":"▧"}</span>${course==="all"?"All documents":course}<b>${count}</b>`;
  button.addEventListener("click",()=>setCourse(course));
  $(target).appendChild(button);
}
function initNavigation(){
  courseButton("all",documents.length,"ugNav");
  undergraduate.forEach(c=>courseButton(c,documents.filter(d=>d.course===c).length,"ugNav"));
  postgraduate.forEach(c=>courseButton(c,documents.filter(d=>d.course===c).length,"pgNav"));
  $("allCount").textContent=documents.length;
}
function setCourse(course){
  activeCourse=course;
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.course===course));
  document.querySelectorAll(".pill").forEach(b=>b.classList.toggle("active",b.dataset.course===course));
  $("crumb").textContent=course==="all"?"All documents":course;
  $("sectionTitle").textContent=course==="all"?"All documents":`${course} documents`;
  render();
}
function initPills(){
  const all=document.createElement("button");all.className="pill active";all.dataset.course="all";all.textContent="All courses";all.onclick=()=>setCourse("all");$("coursePills").appendChild(all);
  courses.forEach(c=>{const b=document.createElement("button");b.className="pill";b.dataset.course=c;b.textContent=c;b.onclick=()=>setCourse(c);$("coursePills").appendChild(b);});
}
function initFilters(){
  [...new Set(documents.map(d=>d.university).filter(Boolean))].sort().forEach(u=>{const o=document.createElement("option");o.value=u;o.textContent=u;$("universityFilter").appendChild(o);});
  [...new Set(documents.map(d=>d.type).filter(Boolean))].sort().forEach(t=>{const o=document.createElement("option");o.value=t;o.textContent=t;$("typeFilter").appendChild(o);});
}
function filtered(){
  return documents.filter(d=>{
    const hay=[d.title,d.course,d.university,d.type].join(" ").toLowerCase();
    return (activeCourse==="all"||d.course===activeCourse)&&(!searchTerm||hay.includes(searchTerm))&&(!university||d.university===university)&&(!docType||d.type===docType);
  }).sort((a,b)=>(b.date||"").localeCompare(a.date||""));
}
function render(){
  const items=filtered();$("documentGrid").innerHTML="";
  $("resultCount").textContent=`${items.length} document${items.length===1?"":"s"}`;
  $("resultText").textContent=items.length?`Showing ${items.length} resource${items.length===1?"":"s"} in your library.`:"Your search did not match any documents.";
  $("emptyState").hidden=items.length!==0;
  $("documentGrid").hidden=items.length===0;
  items.forEach(d=>{
    const card=document.createElement("article");card.className="doc-card";
    const file=safe(d.file||"#");
    card.innerHTML=`<div class="doc-top"><div class="file-icon">PDF</div><span class="doc-course">${safe(d.course)}</span></div>
      <h3>${safe(d.title)}</h3><div class="doc-university">${safe(d.university)}</div>
      <div class="doc-meta"><span class="doc-type">${safe(d.type||"Document")}</span><span>${safe(d.date||"")}</span></div>
      <div class="doc-actions"><a class="preview-btn" href="${file}" target="_blank" rel="noopener">Preview ↗</a><a class="download-btn" href="${file}" download>Download ↓</a></div>`;
    $("documentGrid").appendChild(card);
  });
}
function resetFilters(){searchTerm="";university="";docType="";$("searchInput").value="";$("universityFilter").value="";$("typeFilter").value="";setCourse("all");}
$("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();render();});
$("universityFilter").addEventListener("change",e=>{university=e.target.value;render();});
$("typeFilter").addEventListener("change",e=>{docType=e.target.value;render();});
$("clearBtn").addEventListener("click",resetFilters);$("emptyReset").addEventListener("click",resetFilters);
$("heroDocs").textContent=documents.length;
$("heroUnis").textContent=new Set(documents.map(d=>d.university)).size;
initNavigation();initPills();initFilters();render();
