(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const cfg = window.PORTFOLIO_CONFIG || {};
  const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400); };

  window.addEventListener("load", () => setTimeout(()=>$("#loader")?.classList.add("done"),350));
  $("#year").textContent = new Date().getFullYear();

  // Theme preference
  const savedTheme = localStorage.getItem("mr-theme");
  if (savedTheme === "light") document.body.classList.add("light");
  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("mr-theme", document.body.classList.contains("light") ? "light" : "dark");
  });

  // Mobile navigation
  const nav=$("#nav"), menu=$("#menuToggle");
  menu.addEventListener("click", () => { const open=nav.classList.toggle("open"); menu.setAttribute("aria-expanded",String(open)); });
  $$("#nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));

  // Clock and reading progress
  const tick=()=>$("#localClock").textContent=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"});
  tick(); setInterval(tick,1000);
  const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;$("#readingProgress").style.width=(max>0?scrollY/max*100:0)+"%";};
  addEventListener("scroll",updateProgress,{passive:true}); updateProgress();

  // Typing role animation
  const roles=["Software Developer","Web Development Learner","Cybersecurity Explorer","Problem Solver"];
  let roleIndex=0,charIndex=0,deleting=false;
  const type=()=>{const target=$("#typedRole"), word=roles[roleIndex]; charIndex+=deleting?-1:1; target.textContent=word.slice(0,charIndex);
    let delay=deleting?42:78;if(!deleting&&charIndex===word.length){deleting=true;delay=1350;}else if(deleting&&charIndex===0){deleting=false;roleIndex=(roleIndex+1)%roles.length;delay=350;}setTimeout(type,delay);};
  setTimeout(type,700);

  // Project filters and search
  let currentFilter="all";
  const filterProjects=()=>{const q=$("#projectSearch").value.toLowerCase();let visible=0;$$(".project-card").forEach(card=>{const ok=(currentFilter==="all"||card.dataset.category===currentFilter)&&card.dataset.title.toLowerCase().includes(q);card.hidden=!ok;if(ok)visible++;});$("#emptyProjects").hidden=visible!==0;};
  $$("#projectFilters button").forEach(btn=>btn.addEventListener("click",()=>{$$("#projectFilters button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");currentFilter=btn.dataset.filter;filterProjects();}));
  $("#projectSearch").addEventListener("input",filterProjects);

  // Safe simulated terminal
  const terminalOutput=$("#terminalOutput"), terminalForm=$("#terminalForm");
  const commands={
    help:"Available demo commands: help, about, skills, projects, clear.",
    about:"Muhammad Raza — aspiring developer exploring web development and cybersecurity.",
    skills:"Learning areas: HTML, CSS, JavaScript, Python, Linux, networking and security fundamentals.",
    projects:"Explore the Projects section for sample portfolio entries. Replace them with completed work.",
    clear:""
  };
  terminalForm.addEventListener("submit",e=>{e.preventDefault();const input=$("#terminalCommand"),cmd=input.value.trim().toLowerCase();if(!cmd)return;
    const line=document.createElement("p");line.innerHTML='<span class="term-green">raza@portfolio</span>:~$ '+escapeHtml(cmd);terminalOutput.append(line);
    const out=document.createElement("p");out.textContent=Object.hasOwn(commands,cmd)?commands[cmd]:(`Command not found: ${cmd}. Type help to see demo commands.`);
    if(cmd==="clear")terminalOutput.innerHTML="";else terminalOutput.append(out);input.value="";terminalOutput.scrollTop=terminalOutput.scrollHeight;});
  function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

  // GitHub public repository preview
  const ghUser=cfg.githubUsername?.trim();
  if(ghUser){
    $("#githubProfile").href=`https://github.com/${encodeURIComponent(ghUser)}`;
    $("#githubStatus").textContent="Loading public repositories…";
    fetch(`https://api.github.com/users/${encodeURIComponent(ghUser)}/repos?sort=updated&per_page=4`)
      .then(r=>{if(!r.ok)throw new Error("GitHub request failed");return r.json();})
      .then(repos=>{const grid=$("#repoGrid");grid.innerHTML="";repos.forEach(repo=>{const card=document.createElement("article");card.className="repo-card";const h=document.createElement("h4");h.textContent=repo.name;const p=document.createElement("p");p.textContent=repo.description||"No description added yet.";const a=document.createElement("a");a.href=repo.html_url;a.target="_blank";a.rel="noopener";a.textContent="View repository ↗";card.append(h,p,a);grid.append(card);});$("#githubStatus").textContent=`Showing ${repos.length} recently updated public repositories.`;})
      .catch(()=>$("#githubStatus").textContent="Repositories could not be loaded right now. Visit the GitHub profile instead.");
  }
  // Contact details/social links
  if(cfg.email){$("#emailLink").textContent=cfg.email;$("#emailLink").href=`mailto:${cfg.email}`;$("#copyEmail").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(cfg.email);toast("Email address copied.");}catch{toast("Copy isn't available in this browser.");}});}else{$("#copyEmail").hidden=true;}
  Object.entries(cfg.socials||{}).forEach(([name,url])=>{if(!url)return;const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=name+" ↗";$("#socialLinks").append(a);});

  // Private message form: sends to the configured Formspree inbox; never displays submissions publicly.
  const messageForm=$("#privateMessageForm"), formStatus=$("#formStatus"), sendBtn=$("#sendMessage");
  messageForm.addEventListener("submit",async e=>{
    e.preventDefault();
    if(messageForm.elements._gotcha.value)return;
    const endpoint=cfg.formspreeEndpoint?.trim();
    if(!endpoint||!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)){
      formStatus.className="form-status error";
      formStatus.textContent="Private message delivery is not configured yet. The site owner must add a verified Formspree endpoint in config.js.";
      return;
    }
    if(!messageForm.reportValidity())return;
    sendBtn.disabled=true;sendBtn.textContent="Sending…";formStatus.className="form-status";formStatus.textContent="Sending your message securely…";
    try{
      const data=new FormData(messageForm);
      const response=await fetch(endpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});
      if(!response.ok)throw new Error("Submission failed");
      messageForm.reset();formStatus.className="form-status success";formStatus.textContent="Thank you. Your message has been submitted privately.";toast("Message submitted.");
    }catch{
      formStatus.className="form-status error";formStatus.textContent="We couldn't submit your message. Please try again later.";
    }finally{sendBtn.disabled=false;sendBtn.innerHTML='Send privately <span>↗</span>';}
  });

  // Command palette
  const backdrop=$("#paletteBackdrop"), paletteInput=$("#paletteSearch"), paletteItems=$("#paletteItems");
  const destinations=[["Home","#home"],["About me","#about"],["Skills & technologies","#skills"],["Services","#services"],["Projects","#projects"],["Cybersecurity lab","#lab"],["Learning journey","#journey"],["GitHub activity","#github"],["Contact","#contact"],["Toggle theme","theme"]];
  let selected=0;
  function renderPalette(){const q=paletteInput.value.toLowerCase();const matches=destinations.filter(x=>x[0].toLowerCase().includes(q));paletteItems.innerHTML="";selected=0;matches.forEach((item,i)=>{const b=document.createElement("button");b.className="palette-item"+(i===0?" selected":"");b.textContent=item[0];b.addEventListener("click",()=>choose(item));paletteItems.append(b);});}
  function choose(item){backdrop.hidden=true;if(item[1]==="theme")$("#themeToggle").click();else $(item[1])?.scrollIntoView({behavior:"smooth"});}
  function openPalette(){backdrop.hidden=false;paletteInput.value="";renderPalette();paletteInput.focus();}
  $("#openPalette").addEventListener("click",openPalette);
  paletteInput.addEventListener("input",renderPalette);
  backdrop.addEventListener("click",e=>{if(e.target===backdrop)backdrop.hidden=true;});
  document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openPalette();}if(e.key==="Escape")backdrop.hidden=true;if(!backdrop.hidden&&e.key==="Enter"){const item=destinations.filter(x=>x[0].toLowerCase().includes(paletteInput.value.toLowerCase()))[0];if(item)choose(item);}});
  // Active section navigation
  const sections=$$("main section[id]");if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$(".nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>observer.observe(s));}
})();