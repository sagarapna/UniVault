const courses = ["BA","BBA","B.Com","BCA","MA","MBA","M.Com","MCA"];
const undergraduate = ["BA","BBA","B.Com","BCA"];
const postgraduate = ["MA","MBA","M.Com","MCA"];

// PDF entries are loaded from pdfs.json so the live site displays newly added files.
let documents = [];

const $ = (id) => document.getElementById(id);

// Theme preference is saved in this browser and restored on future visits.
function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const dark = theme === "dark";
  [$("themeToggle"), $("mobileThemeToggle")].forEach(button => {
    if (!button) return;
    button.innerHTML = dark ? '☀️ <span>Light mode</span>' : '🌙 <span>Dark mode</span>';
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? "#111827" : "#f7f8fc";
}
function toggleTheme() {
  const next = document.body.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("univault-theme", next);
  applyTheme(next);
}
applyTheme(localStorage.getItem("univault-theme") || "light");
$("themeToggle")?.addEventListener("click", toggleTheme);
$("mobileThemeToggle")?.addEventListener("click", toggleTheme);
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
async function loadDocuments(){
  try {
    const response = await fetch("./pdfs.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load pdfs.json (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("pdfs.json must contain a JSON array");
    documents = data.filter(d => d && d.title && d.course && d.file);
  } catch (error) {
    console.error("UniVault library loading error:", error);
    $("resultText").textContent = "The document list could not be loaded. Please refresh or check pdfs.json.";
  }
  $("heroDocs").textContent=documents.length;
  $("heroUnis").textContent=new Set(documents.map(d=>d.university).filter(Boolean)).size;
  initNavigation();initPills();initFilters();render();
}
loadDocuments();
