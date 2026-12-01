(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function s(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(i){if(i.ep)return;i.ep=!0;const r=s(i);fetch(i.href,r)}})();const v={name:"Shahiq Imam",title:"Full-Stack Engineer",focus:["Full-stack","Cyber security","DevOps"],stackLine:["TypeScript","React","Next.js","NestJS","PostgreSQL","Docker"],email:"shahiqimam@gmail.com",linkedin:"https://www.linkedin.com/in/shahiqimam",github:"https://github.com/shahiqimam",resume:"/Shahiq-Imam-Resume.pdf",summary:"Full-stack software developer building web applications, backend services and enterprise software with TypeScript, React, Next.js, NestJS and PostgreSQL. I work across REST APIs, relational databases, multi-tenant systems, authentication and authorization, testing, Dockerized environments and CI/CD, with a growing focus on cyber security, GRC and DevOps.",facts:[{k:"Base",v:"Islamabad, Pakistan"},{k:"Now",v:"Full Stack Engineer @ Multi Vision World"},{k:"Founder",v:"ASVEX, automation & software studio"},{k:"Studying",v:"BSc Software Engineering (UoPeople) · CompTIA Security+ SY0-801"}]},Se=[{role:"Full Stack Engineer",org:"Multi Vision World",when:"Mar 2026 – Present",points:["Develop a multi-tenant GRC platform with NestJS, TypeORM, PostgreSQL and Next.js: backend APIs, database migrations and frontend workflows.","Contribute to governance and ISO 27001 automation: policies, Statement of Applicability, risk management and evidence workflows.","Work with enterprise integrations across asset inventory, SIEM, SOAR and endpoint security; support testing, release verification and deployment prep.","Build and maintain company and product web applications with Next.js and TypeScript."]},{role:"Freelance Web Developer",org:"Clients in the UK & KSA (under NDA)",when:"Jan 2026 · two 3-month contracts",points:["Delivered development and technical research for two clients on fixed-term contracts.","Client names and project details are confidential under contract."]},{role:"Full-Stack Developer & Automation Engineer",org:"ASVEX",orgUrl:"https://www.asvex.ae",when:"Sep 2025 – Present · Remote",points:["Build full-stack apps, REST API / webhook integrations and workflow automation with Next.js, React, Node.js, PostgreSQL/Supabase, n8n, Make and Zapier.","Develop AI-assisted workflows with OpenAI, Claude, LangChain and Vapi, from requirements through testing and deployment."]},{role:"UI/UX Designer",org:"Evox",when:"Jun 2024 – Sep 2024",points:["Designed user interfaces and user experiences in Adobe XD, Figma and Sketch.","Worked on branding, and used Azure as part of the team’s tooling."]},{role:"Customer Service Representative → Team Lead",org:"Touchstone BPO",when:"Summers 2022 & 2023 · 3 months each",points:["Started as a Customer Service Representative and later moved up to lead a team."]},{role:"Founder",org:"ASVEX",orgUrl:"https://www.asvex.ae",when:"Apr 2020 – Present · Islamabad",points:["Founded ASVEX as an independent technology business, starting with custom computer systems, hardware sourcing and technical services.","Grew it into software development and automation for business clients."]}],Le=[{name:"Core",icon:"◆",items:["TypeScript","JavaScript","Python","SQL","React","Next.js","Node.js","NestJS","REST APIs","TypeORM"]},{name:"Data",icon:"▣",items:["PostgreSQL","Redis","Supabase","PostGIS","Data modeling","Migrations","Transactions"]},{name:"DevOps",icon:"⚙",items:["Docker","Compose","Jenkins","CI/CD","Nginx","Git","GitHub","Vercel","Linux"]},{name:"Security",icon:"⛨",items:["JWT","RBAC","MFA / TOTP","Argon2id","GRC","ISO 27001","SIEM / SOAR"]},{name:"AI & Automation",icon:"✦",items:["OpenAI","Claude","LangChain","n8n","Make","Zapier"]},{name:"Design",icon:"✎",items:["Figma","Adobe XD","Sketch","UI/UX","Branding"]}],$=t=>`https://github.com/shahiqimam/${t}`,E=[{id:"stockpilot",name:"StockPilot",zone:"build",status:"public",color:"#e8774a",shot:"/shots/stockpilot.jpg",mockup:!0,tagline:"Inventory & asset management with a real audit trail.",stack:["Next.js","NestJS","PostgreSQL","TypeORM","Docker"],highlights:["Transactional stock movements: no phantom stock","Serialized assets and assignments","RBAC, CSV import/export workflows","Full audit history"],repo:$("inventory-manager")},{id:"pulsewatch",name:"PulseWatch",zone:"build",status:"public",color:"#3fae8c",shot:"/shots/pulsewatch.jpg",mockup:!0,tagline:"Service health & uptime monitor.",stack:["NestJS","Next.js","PostgreSQL"],highlights:["Scheduled HTTP checks","SSRF-hardened check engine","Incident lifecycle","Uptime & latency metrics"],repo:$("system-health-monitor")},{id:"ghostspend",name:"GhostSpend",zone:"build",status:"private",color:"#7b6cf0",tagline:"Find the subscriptions quietly draining your account, no bank login needed.",stack:["Next.js","TypeScript","NestJS","PostgreSQL","Recharts"],highlights:["Upload a bank or card statement (CSV or PDF); no live bank link, no Plaid, no stored credentials",'Merchant-name cleaner: "AMZN MKTP US*2K9…" becomes "Amazon"',"Detects recurring billing cycles (weekly, monthly, annual) from transaction patterns","Price-creep alerts when the same subscription silently gets more expensive",'"Annual Burn" dashboard: recurring vs one-time spend and the yearly cost of forgotten subscriptions'],shot:"/shots/ghostspend.jpg",mockup:!0,note:"Code and a live demo are available on request."},{id:"taskflow",name:"TaskFlow API",zone:"build",status:"public",color:"#d9a62e",shot:"/shots/taskflow.jpg",mockup:!0,tagline:"Project-management REST API built like production.",stack:["NestJS","TypeScript","PostgreSQL","TypeORM","JWT","Docker"],highlights:["Auth + role-based access control","Validation, migrations, filtering & pagination","Swagger / OpenAPI docs","Automated tests"],repo:$("TaskFlow-API")},{id:"tabzero",name:"TabZero",zone:"build",status:"private",color:"#ff5a36",tagline:"Split group expenses and settle up in the fewest possible payments.",stack:["Next.js","TypeScript","NestJS","PostgreSQL"],highlights:["Debt-simplification engine: nets every balance, then greedily matches largest debtor to largest creditor (at most n − 1 transfers)","Equal, exact, percentage and itemized receipt splits, with tax and tip shared proportionally","Money stored as integer cents; rounding remainders assigned by largest remainder so totals always match","Multi-user group ledgers modeled relationally","Shareable settlement cards and links, ready to paste into WhatsApp","Mobile-first UX"],shot:"/shots/tabzero.jpg",mockup:!0,note:"Code and a live demo are available on request."},{id:"rooted",name:"Rooted",zone:"build",status:"private",color:"#3d6b35",tagline:"Helps people move toward whole, organic food alongside their treatment.",stack:["React Native","TypeScript","iOS & Android"],highlights:["Health profile of conditions and current medications","Food safety check against a curated food–drug and food–condition interaction library (e.g. grapefruit with statins)","Week-by-week whole-food transition plans with safer swaps","Progress tracking and a shareable report for the user’s doctor","Built around clinician oversight: medication decisions stay with the doctor"],shot:"/shots/rooted.jpg",mockup:!0,note:"Not medical advice: Rooted supports, and never replaces, a doctor’s guidance. Code and a demo are available on request."},{id:"keeptrack",name:"KeepTrack",zone:"build",status:"private",color:"#c0587e",shot:"/shots/keeptrack.jpg",mockup:!0,tagline:"Never miss an important date: passports, renewals, documents.",stack:["Next.js","NestJS","PostgreSQL","Prisma","BullMQ","Turborepo"],highlights:["Monorepo: web app, REST API and background worker","Timezone-aware reminders with DST coverage","Idempotent notifications, retries & failure classification","Households, documents, Smart Add and billing flows"]},{id:"metropulse",name:"MetroPulse",zone:"build",status:"public",color:"#5b8bd9",shot:"/shots/metropulse.jpg",mockup:!0,tagline:"Real-time transit operations platform (synthetic data).",stack:["Java 21","Spring Boot","Kafka","PostGIS","Redis","Angular"],highlights:["Transactional outbox → Kafka","Idempotent consumers with dead-letter topic","PostGIS route projection, headway & bunching detection","Incident workflow and historical playback"],repo:$("METROPULSE_JAVA_SPRING")},{id:"gridlens",name:"GridLens",zone:"build",status:"wip",color:"#8a6bd1",shot:"/shots/gridlens.jpg",mockup:!0,tagline:"Utility-network GIS & outage intelligence (synthetic data).",stack:["Next.js","MapLibre","NestJS","PostGIS","Redis","Docker"],highlights:["Network topology modeling in PostGIS","Telemetry ingestion from a simulator","Downstream outage impact tracing","In active development"],repo:$("GRIDLENS_UTILITY_GIS")},{id:"asvex",name:"ASVEX",zone:"client",status:"private",color:"#e63957",tagline:"Website for my automation & software studio.",stack:["Next.js","TypeScript","Tailwind CSS","Vercel"],highlights:["Bold, brand-led design system","Animated workflow showcase","Services, work and insights sections","Lead capture"],live:"https://asvex-website.vercel.app",shot:"/shots/asvex.jpg"},{id:"complai",name:"ComplAI",zone:"security",status:"private",color:"#4c6ef5",tagline:"Multi-tenant GRC platform I build at Multi Vision World.",stack:["NestJS","Next.js 14","PostgreSQL","Redis","Python FastAPI","Docker","Jenkins","Terraform"],highlights:["Schema-per-tenant PostgreSQL isolation; JWT in memory + httpOnly refresh cookie","18 frameworks (ISO 27001, NIST CSF 2.0, SOC 2, PCI DSS, regional) with Statement of Applicability","Three-phase assessments, evidence, findings → risk register, ERM with bow-tie, KRIs and board reports","Vendor risk (TPRM) portal, policy lifecycle, awareness training & phishing simulations","20+ roles incl. time-boxed external-auditor access; hash-chained, tamper-evident audit log","AI assistance (gap detection, policy drafting) that always needs human approval","Integrations: Wazuh, Shuffle SOAR, Snipe-IT, Velociraptor; ClamAV scanning on upload"],live:"https://complai-next.vercel.app",shot:"/shots/complai-platform.jpg",mockup:!0,note:"Work project at Multi Vision World; the source is private."},{id:"authforge",name:"AuthForge",zone:"security",status:"public",color:"#2f8f83",shot:"/shots/authforge.jpg",mockup:!0,tagline:"Authentication & session service, security-first.",stack:["NestJS","PostgreSQL","Redis","JWT","TOTP"],highlights:["Argon2id password hashing","Short-lived JWTs + rotating opaque refresh tokens","Refresh-token replay detection","TOTP MFA with one-time recovery codes","Session revocation, RBAC, durable audit events"],repo:$("secure-auth-service")},{id:"sentinelview",name:"SentinelView",zone:"security",status:"public",color:"#c4492f",shot:"/shots/sentinelview.jpg",mockup:!0,tagline:"Security-event dashboard: normalize SIEM / EDR / IAM.",stack:["Next.js","NestJS","PostgreSQL","Docker"],highlights:["Adapter pattern per source with validation","Normalized event model, JSONB raw payloads","Idempotent ingestion & duplicate merging","Analyst workflow: status, assignment, notes, history"],repo:$("security-events-dashboard")},{id:"grc",name:"GRC Risk Register",zone:"security",status:"public",color:"#b5832c",shot:"/shots/grc.jpg",mockup:!0,tagline:"Assets, controls, treatments, inherent & residual risk.",stack:["Next.js","NestJS","PostgreSQL","TypeORM","Recharts"],highlights:["5×5 inherent-risk heatmap","Admin / Risk Manager / Viewer roles","Risk history, filtering & CSV export","Clear GRC domain modeling"],repo:$("grc-risk-register")},{id:"saudiready",name:"SaudiReady",zone:"security",status:"public",color:"#3c7d4f",shot:"/shots/saudiready.jpg",mockup:!0,tagline:"KSA cybersecurity & privacy readiness workspace.",stack:["Next.js","NestJS","PostgreSQL","TypeScript"],highlights:["Profile → applicability → assessment → evidence → gaps → actions","Readiness always reported with coverage: never a fake 0%","Type system enforces what the app refuses to claim","Educational, with explicit non-certification disclaimers"],repo:$("ksa-compliance-readiness")},{id:"releaseboard",name:"ReleaseBoard",zone:"devops",status:"public",color:"#2b6cb0",shot:"/shots/releaseboard.jpg",mockup:!0,tagline:"Containerized deployment lab.",stack:["Docker","Jenkins","Nginx","PostgreSQL"],highlights:["Multi-stage Docker images","Nginx reverse proxy + health checks","Jenkins pipeline with smoke tests","Rollback workflow"],repo:$("docker-cicd-lab")},{id:"cicd",name:"CI/CD Pipeline Demo",zone:"devops",status:"public",color:"#d4672a",shot:"/shots/cicd.jpg",mockup:!0,tagline:"Enterprise-style Jenkins pipeline, end to end.",stack:["Jenkins","Docker","NestJS","Next.js","Vitest"],highlights:["Lint, type-check, coverage-gated unit tests","Dependency, secret & image scanning","Integration tests on throwaway Postgres + Redis","Staging → manual approval → prod with auto-rollback"],repo:$("cicd-pipeline-demo")}],Ce=["Commit","Lint","Test","Scan","Build","Stage","Approve","Deploy"],I={inProgress:["CompTIA Security+ (SY0-801)","Cyber Security Specialization"],earned:["IBM AI Engineering Professional Certificate","Machine Learning Specialization","Deep Learning Specialization","LangChain: Develop LLM-Powered Applications"],training:["CS50x","Full Stack Open","React","Next.js","Linux","Docker","Jenkins","Networking","Cybersecurity","Azure Fundamentals"]},o=t=>t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function xe(t){return t==="private"?' <span class="badge badge-private">Private code</span>':t==="wip"?' <span class="badge badge-wip">In progress</span>':""}const je={k:"#1b1b2f",h:"#2b1d17",s:"#c98d61",S:"#a56c45",e:"#1b1b2f",t:"#1f9e8f",T:"#157066",y:"#ffcf3f",j:"#2f3b6b",J:"#222b50",b:"#f4f1ea",g:"#6d6a80",w:"#ffffff"},te=["....kkkkkk....","...khhhhhhk...","..khhhhhhhhk..","..khhhhhhhhhk.","..khhhsssssk..","..khhssesesk..","..khSssssssk..","...kSssssSk...","....kkSSkk...."],se=["...kttttttk...","..kttttttttk..",".ktTttttyyttk.",".ktTtttyyyytk.",".ktTttttyyttk.",".kskTTTTTTksk.","..kkjjjjjjkk.."],De=["...kjjk.kjjk..","...kjjk.kjjk..","...kJJk.kJJk..","..kbbbk.kbbbk.","..kgggk.kgggk."],Ne=["...kjjkkjjk...","..kjjk..kjjk..",".kJJk....kJJk.","kbbbk....kbbbk","kgggk....kgggk"],Fe=["....kjjjjk....","....kjjjjk....","....kJJJJk....","...kbbbbbbk...","...kggggggk..."],Oe={idle:[...te,...se,...De],walkA:[...te,...se,...Ne],walkB:[...te,...se,...Fe]};function y(t,e=je,s=""){const a=Math.max(...t.map(l=>l.length)),i=t.length;let r="";return t.forEach((l,f)=>{let n=0;for(;n<l.length;){const c=l[n];let p=1;for(;n+p<l.length&&l[n+p]===c;)p++;const u=e[c];u&&(r+=`<rect x="${n}" y="${f}" width="${p}" height="1" fill="${u}"/>`),n+=p}}),`<svg class="${s}" viewBox="0 0 ${a} ${i}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}function Je(){return Object.entries(Oe).map(([t,e])=>y(e,je,`frame frame-${t}`)).join("")}const Be=[".....wwww.......","...wwwwwwww.....","..wwwwwwwwwww...",".wwwwwwwwwwwwww.","wwwwwwwwwwwwwwww",".cccccccccccccc."],Ge=()=>y(Be,{w:"#ffffff",c:"#dfe9f3"},"cloud-svg"),We=["...gggg...","..gggggg..",".ggGgggGg.","gggggggggg","gGggggggGg",".gggGgggg.","..gggggg..","....tt....","....tt....","....tt...."],N=()=>y(We,{g:"#4f9a5a",G:"#3b7d47",t:"#6b4a2f"},"tree-svg"),qe=["krrrrrr.","krrrrrrr","krrwrrrr","krrrrrr.","k.......","k.......","k.......","k.......","k.......","k.......","k.......","kk......"],Ae=(t="#e63957")=>y(qe,{k:"#1b1b2f",r:t,w:"#ffcf3f"},"flag-svg"),He=[".kkkkkkkkkk.","kyyyyyyyyyyk","kyttttttttyk","kyttwwwwttyk","kyttwkkwttyk","kytwwwwwwtyk","kytwwkkwwtyk","kytwwwwwwtyk",".kyttttttyk.","..kyttttyk..","...kyyyyk...","....kkkk...."],Te=()=>y(He,{k:"#1b1b2f",y:"#ffcf3f",t:"#1f9e8f",w:"#f4f1ea"},"shield-svg"),Ve=["kkkkkkkkkk","kyyyyyyyyk","yyyyywyyyy","ykyyywyyky","yk.yyyyy.ky",".k.kyyyk.k","....kyk...","....kyk...","...kkkkk..","..kbbbbbk.","..kkkkkkk."],Me=()=>y(Ve,{k:"#1b1b2f",y:"#ffcf3f",w:"#fff6c8",b:"#8a5a33"},"trophy-svg");function ae(t){return()=>(t=t*16807%2147483647,(t-1)/2147483646)}const ze=(t,e)=>e[Math.floor(t()*e.length)];function Ze(){const t=[{x:3,w:128,h:92,roof:"#c0503a"},{x:20,w:104,h:78,roof:"#7a5ac0"},{x:55,w:140,h:100,roof:"#3f8f6f"},{x:76,w:112,h:84,roof:"#c98a2e"}],e=ae(41);return`<div class="zbg zbg-village" aria-hidden="true">
    <div class="vg-glow"></div>
    ${t.map((s,a)=>`
      <div class="vh" style="left:${s.x}%;--w:${s.w}px;--h:${s.h}px;--roof:${s.roof}">
        <i class="vh-chim">${a%2===0?"<s></s><s></s><s></s>":""}</i><i class="vh-roof"></i>
        <i class="vh-body"><b></b><b></b><u></u></i>
      </div>`).join("")}
    ${[12,38,47,68,92].map(s=>`<span class="vg-tree" style="left:${s}%;--s:${(1.1+e()*.9).toFixed(2)}">${N()}</span>`).join("")}
    ${[9,31,63,84].map(s=>`<span class="lantern" style="left:${s}%"><i></i></span>`).join("")}
    <div class="vg-fence"></div>
  </div>`}function Ue(){const t=ae(7);let e="";for(let s=-2;s<100;){const a=5+Math.round(t()*6),i=38+Math.round(t()*48),r=ze(t,["#3b4a6b","#46577a","#2f3d5c","#52618a","#3a4566"]),l=t()<.3;e+=`<i class="cb${l?" ant":""}" style="left:${s}%;width:${a}%;height:${i}%;--c:${r}"></i>`,s+=a+.6+t()*1.6}return`<div class="zbg zbg-city" aria-hidden="true">
    <div class="city-far"></div>
    ${e}
    ${[6,22,38,54,70,86].map(s=>`<span class="slamp" style="left:${s}%"><i></i></span>`).join("")}
    <div class="sidewalk"></div>
  </div>`}function Qe(){const t=[2,24,46,68,88];return`<div class="zbg zbg-academy" aria-hidden="true">
    <div class="ac-wall"></div>
    ${[14,36,58,79].map(s=>`<i class="ac-win" style="left:${s}%"></i>`).join("")}
    ${t.map(s=>`<i class="ac-shelf" style="left:${s}%"></i>`).join("")}
    ${[7,29,51,73,93].map((s,a)=>`<i class="ac-banner" style="left:${s}%;--c:${["#1f9e8f","#e63957","#4c6ef5","#d99a1e","#7a5ac0"][a]}"></i>`).join("")}
    <div class="ac-beam"></div>
  </div>`}function be(){let t="";for(let s=40;s<400;s+=20)t+=`<path d="M90 ${s} L110 ${s+20} M110 ${s} L90 ${s+20}"/>`;let e="";for(let s=30;s<300;s+=18)e+=`<path d="M${s} 20 L${s+9} 34 L${s+18} 20"/>`;return`<svg class="crane-svg" viewBox="0 0 320 400" preserveAspectRatio="xMidYMax meet" shape-rendering="crispEdges">
    <g class="cr-steel">
      <rect x="88" y="34" width="4" height="366"/><rect x="108" y="34" width="4" height="366"/>
      <rect x="0" y="16" width="310" height="4"/><rect x="30" y="34" width="280" height="3"/>
      <rect x="0" y="20" width="30" height="16"/>
      <rect x="84" y="0" width="32" height="18"/>
    </g>
    <g class="cr-lines">${t}${e}</g>
    <rect class="cr-cab" x="112" y="22" width="22" height="16"/>
    <rect class="cr-weight" x="4" y="36" width="22" height="20"/>
    <g class="cr-hook"><rect x="243" y="37" width="2" height="120"/><rect x="236" y="157" width="16" height="10"/><rect x="242" y="167" width="4" height="8"/></g>
  </svg>`}function Ke(){return`<div class="zbg zbg-workshop" aria-hidden="true">
    ${[0,30,62].map((t,e)=>`<i class="wh" style="left:${t}%;width:${e===1?34:30}%"></i>`).join("")}
    <i class="scaff" style="left:16%;width:14%;height:58%"></i>
    <i class="scaff" style="left:70%;width:12%;height:66%"></i>
    <span class="crane" style="left:4%;height:96%">${be()}</span>
    <span class="crane crane-2" style="left:52%;height:88%">${be()}</span>
    <i class="girders" style="left:38%"></i>
    <i class="girders" style="left:86%"></i>
  </div>`}function Xe(){const t=[8,22,36,50,64,78],e=ae(3),s=()=>Array.from({length:18},()=>`<b style="--d:${(e()*2).toFixed(2)}s;--c:${ze(e,["#2fd47a","#2fd47a","#2fd47a","#ffcf3f","#4cc3ff","#ff5470"])}"></b>`).join("");return`<div class="zbg zbg-fortress" aria-hidden="true">
    <i class="beam" style="left:18%;--a:-18deg"></i>
    <i class="beam" style="left:72%;--a:14deg;--dl:-3s"></i>
    <div class="ft-keep"></div>
    ${t.map(a=>`<span class="rack" style="left:${a}%">${s()}</span>`).join("")}
    ${[15,43,71].map(a=>`<i class="ft-banner" style="left:${a}%"></i>`).join("")}
    ${[2,30,58,86].map(a=>`<i class="beacon" style="left:${a}%"></i>`).join("")}
  </div>`}function _e(){return`<div class="zbg zbg-factory" aria-hidden="true">
    <i class="fx-shed" style="left:0;width:48%"></i>
    <i class="fx-shed" style="left:46%;width:54%"></i>
    ${[10,34,80].map((t,e)=>`<span class="stack" style="left:${t}%;height:${78-e*8}%"><s></s><s></s><s></s></span>`).join("")}
    <i class="pipe-h" style="top:34%;left:0;right:0"></i>
    <i class="pipe-h thin" style="top:46%;left:6%;right:22%"></i>
    ${[18,44,62,90].map(t=>`<i class="pipe-v" style="left:${t}%"></i>`).join("")}
    ${[26,52,74].map(t=>`<i class="valve" style="left:${t}%"></i>`).join("")}
    ${[22,58,94].map(t=>`<span class="vent" style="left:${t}%"><s></s><s></s></span>`).join("")}
  </div>`}function Ye(){return`<div class="zbg zbg-hall" aria-hidden="true">
    <div class="hl-wall"></div>
    ${[4,22,40,58,76,94].map(e=>`<i class="col" style="left:${e}%"></i>`).join("")}
    ${[13,31,49,67,85].map(e=>`<i class="hl-frame" style="left:${e}%"></i>`).join("")}
    ${[13,49,85].map(e=>`<span class="chand" style="left:${e}%"><i></i></span>`).join("")}
    <div class="drapes"></div>
    <div class="carpet"></div>
  </div>`}function et(){return`<div class="zbg zbg-summit" aria-hidden="true">
    <div class="aurora"><i></i><i></i></div>
    <i class="shoot"></i>
    <svg class="mtns" viewBox="0 0 400 200" preserveAspectRatio="none">
      <path class="m1" d="M0 200 L0 120 L30 120 L30 100 L60 100 L60 70 L90 70 L90 40 L120 40 L120 70 L150 70 L150 100 L190 100 L190 60 L220 60 L220 30 L250 30 L250 60 L280 60 L280 90 L320 90 L320 110 L360 110 L360 80 L400 80 L400 200 Z"/>
      <path class="snow" d="M90 40 L120 40 L120 52 L110 52 L110 48 L100 48 L100 54 L90 54 Z M220 30 L250 30 L250 42 L240 42 L240 38 L230 38 L230 44 L220 44 Z"/>
      <path class="m2" d="M0 200 L0 150 L40 150 L40 130 L80 130 L80 120 L130 120 L130 140 L170 140 L170 125 L230 125 L230 140 L270 140 L270 120 L330 120 L330 145 L400 145 L400 200 Z"/>
    </svg>
  </div>`}function tt(t){switch(t){case"about":return Ze();case"exp":return Ue();case"skills":return Qe();case"build":return Ke();case"security":return Xe();case"devops":return _e();case"train":return Ye();case"contact":return et();default:return""}}const L=(t,e)=>`<div class="signpost" aria-hidden="true"><div class="signpost-board"><small>ZONE ${t}</small>${e}</div><div class="signpost-pole"></div></div>`;function st(){const t=v.name.toUpperCase().split(" ");return`
  <section class="zone zone-boot" data-zone="boot" data-title="Boot" aria-label="Introduction">
    <div class="boot-card">
      <p class="boot-prompt"><span>$</span> ./shahiq --start</p>
      <h1 class="boot-title" aria-label="${o(v.name)}">
        <span class="t1">${t[0]}</span><span class="t2">${t[1]}</span>
      </h1>
      <p class="boot-role">${o(v.title)}</p>
      <ul class="boot-focus">${v.focus.map(e=>`<li>${o(e)}</li>`).join("")}</ul>
      <p class="boot-stack">${v.stackLine.map(o).join(" · ")}</p>
      <p class="boot-cta"><span class="blink">▶</span> Scroll to start
        <span class="boot-or">or <a href="/resume/">switch to the professional view</a></span></p>
    </div>
    <div class="tree-cluster" aria-hidden="true">${N()}${N()}</div>
  </section>`}function at(){return`
  <section class="zone zone-about" data-zone="about" data-title="Origin" aria-labelledby="about-h">
    ${L(1,"Origin")}
    <div class="house" aria-hidden="true"><div class="house-roof"></div><div class="house-body"><i></i><i></i><b></b></div></div>
    <article class="panel panel-about">
      <h2 id="about-h" class="panel-h">Hi, I'm Shahiq.</h2>
      <p>${o(v.summary)}</p>
      <dl class="facts">${v.facts.map(t=>`<div><dt>${o(t.k)}</dt><dd>${o(t.v)}</dd></div>`).join("")}</dl>
    </article>
    <div class="tree-cluster" aria-hidden="true">${N()}</div>
  </section>`}function it(){const t=Se.map((e,s)=>`
      <div class="checkpoint">
        <article class="panel panel-job">
          <p class="job-when">${o(e.when)}</p>
          <h3>${o(e.role)}</h3>
          <p class="job-org">${e.orgUrl?`<a href="${e.orgUrl}" target="_blank" rel="noopener">${o(e.org)}</a>`:o(e.org)}</p>
          <ul>${e.points.map(a=>`<li>${o(a)}</li>`).join("")}</ul>
        </article>
        <div class="cp-flag" aria-hidden="true">${Ae(s===0?"#1f9e8f":"#e63957")}</div>
      </div>`).join("");return`
  <section class="zone zone-exp" data-zone="exp" data-title="Experience" aria-labelledby="exp-h">
    ${L(2,"Experience Road")}
    <h2 id="exp-h" class="sr-only">Experience</h2>
    ${t}
  </section>`}function nt(){const t=Le.map(e=>`
      <div class="forge-group">
        <h3 class="forge-h"><span aria-hidden="true">${e.icon}</span> ${o(e.name)}</h3>
        <ul class="blocks">${e.items.map(s=>`<li class="block" data-block>${o(s)}</li>`).join("")}</ul>
      </div>`).join("");return`
  <section class="zone zone-skills" data-zone="skills" data-title="Stack Forge" aria-labelledby="skills-h">
    ${L(3,"The Stack Forge")}
    <div class="forge-intro panel panel-small">
      <h2 id="skills-h" class="panel-h">The Stack Forge</h2>
      <p>Walk under the blocks to collect the tools I build with.</p>
    </div>
    ${t}
  </section>`}function we(t,e){const s=[78,92,70,86,74,95,82],a=s[e%s.length];return`
    <button class="building ${t.zone==="client"?"building-studio":""}" type="button" data-project="${t.id}"
      style="--c:${t.color};--h:${a}%" aria-label="${o(t.name)}: ${o(t.tagline)} Open details">
      <span class="b-roof"><span class="b-sign">${o(t.name)}</span></span>
      <span class="b-face">
        <span class="b-windows" aria-hidden="true"></span>
        <span class="b-plaque">${o(t.tagline)}${xe(t.status)}</span>
        <span class="b-door">Enter ▸</span>
      </span>
    </button>`}function ot(){const t=E.filter(s=>s.zone==="build"),e=E.filter(s=>s.zone==="client");return`
  <section class="zone zone-build" data-zone="build" data-title="Build District" aria-labelledby="build-h">
    ${L(4,"Build District")}
    <div class="panel panel-small district-intro">
      <h2 id="build-h" class="panel-h">Build District</h2>
      <p>Full-stack products. Click a building to step inside.</p>
    </div>
    <div class="skyline">${t.map(we).join("")}</div>
    <div class="studio-lot">
      <p class="neon" aria-hidden="true">ASVEX STUDIO</p>
      <div class="skyline">${e.map((s,a)=>we(s,a+5)).join("")}</div>
    </div>
  </section>`}function rt(){const t=E.filter(e=>e.zone==="security").map(e=>`
      <button class="tower" type="button" data-project="${e.id}" style="--c:${e.color}" aria-label="${o(e.name)}: ${o(e.tagline)} Open details">
        <span class="t-top" aria-hidden="true"></span>
        <span class="t-body">
          <span class="t-name">${o(e.name)}</span>
          <span class="t-tag">${o(e.tagline)}</span>
          <span class="t-stack">${e.stack.slice(0,3).map(o).join(" · ")}</span>
          <span class="b-door">Enter ▸</span>
        </span>
      </button>`).join("");return`
  <section class="zone zone-security" data-zone="security" data-title="Firewall Fortress" aria-labelledby="sec-h">
    ${L(5,"Firewall Fortress")}
    <article class="panel panel-sec">
      <div class="sec-shield">${Te()}</div>
      <h2 id="sec-h" class="panel-h">Security is the job, not a feature.</h2>
      <ul class="ticks">
        <li>Building a multi-tenant <b>GRC platform</b> at work: ISO 27001 policies, Statement of Applicability, risk and evidence workflows.</li>
        <li>Integrations around <b>asset inventory, SIEM, SOAR</b> and endpoint security.</li>
        <li>Auth done properly: <b>Argon2id, rotating refresh tokens, MFA, RBAC, audit logs</b>.</li>
      </ul>
      <p class="studying"><span class="pulse" aria-hidden="true"></span> Currently studying: <b>${I.inProgress.map(o).join("</b> and <b>")}</b></p>
    </article>
    <div class="fortress">
      <div class="wall" aria-hidden="true"></div>
      ${t}
    </div>
  </section>`}function lt(){const t=E.filter(s=>s.zone==="devops").map(s=>`
      <button class="kiosk" type="button" data-project="${s.id}" style="--c:${s.color}" aria-label="${o(s.name)}: ${o(s.tagline)} Open details">
        <span class="k-screen"><span class="k-name">${o(s.name)}</span><span class="k-tag">${o(s.tagline)}</span>
          <span class="k-stack">${s.stack.map(o).join(" · ")}</span></span>
        <span class="b-door">Enter ▸</span>
      </button>`).join(""),e=Ce.map((s,a)=>`<li class="machine" style="--i:${a}"><span class="m-light" aria-hidden="true"></span>${o(s)}</li>`).join("");return`
  <section class="zone zone-devops" data-zone="devops" data-title="Pipeline Works" aria-labelledby="dev-h">
    ${L(6,"Pipeline Works")}
    <article class="panel panel-small">
      <h2 id="dev-h" class="panel-h">Pipeline Works</h2>
      <p>Code goes in, tested, scanned and containerized software comes out, with a rollback ready.</p>
      <p class="mono-line">Docker · Compose · Jenkins · Nginx · GitHub Actions · Vercel</p>
    </article>
    <div class="factory">
      <ol class="machines" aria-label="Pipeline stages">${e}</ol>
      <div class="belt" id="belt" aria-hidden="true">
        <div class="belt-crates">${'<span class="crate"></span>'.repeat(14)}</div>
      </div>
    </div>
    <div class="kiosks">${t}</div>
  </section>`}function ct(){const t=I.earned.map(s=>`<li class="pedestal"><span class="trophy">${Me()}</span><span class="ped-label">${o(s)}</span></li>`).join(""),e=I.inProgress.map(s=>`<li class="pedestal pedestal-wip"><span class="trophy"><span class="loading" aria-hidden="true"><i></i></span></span><span class="ped-label">${o(s)}<em>In progress</em></span></li>`).join("");return`
  <section class="zone zone-train" data-zone="train" data-title="Hall of Credentials" aria-labelledby="train-h">
    ${L(7,"Hall of Credentials")}
    <article class="panel panel-small">
      <h2 id="train-h" class="panel-h">Certifications & training</h2>
      <ul class="chips">${I.training.map(s=>`<li>${o(s)}</li>`).join("")}</ul>
    </article>
    <ul class="pedestals">${e}${t}</ul>
  </section>`}function dt(){return`
  <section class="zone zone-contact" data-zone="contact" data-title="Summit" aria-labelledby="contact-h">
    ${L(8,"Summit")}
    <div class="summit" aria-hidden="true"><div class="summit-hill"></div><div class="summit-flag">${Ae("#ffcf3f")}</div></div>
    <article class="panel panel-contact">
      <p class="boot-prompt"><span>$</span> deploy --target=your-team</p>
      <h2 id="contact-h" class="panel-h big">Let's build something secure.</h2>
      <p>I'm open to full-stack, security-focused and DevOps roles. The fastest way to reach me is email.</p>
      <div class="contact-links">
        <a class="btn btn-primary" href="mailto:${v.email}">${o(v.email)}</a>
        <a class="btn" href="${v.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a class="btn" href="${v.github}" target="_blank" rel="noopener">GitHub</a>
        <a class="btn" href="${v.resume}" download>Résumé PDF</a>
      </div>
      <p class="replay"><button type="button" class="linkish" id="replay">↺ Play again</button> · <a href="/resume/">Professional view</a></p>
    </article>
  </section>`}function H(t){return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function ve(t,e,s,a){const i=H(s),r=16;let l=e*.55,f=`M0 ${e} L0 ${l}`;for(let n=0;n<=t;n+=r){l+=(i()-.5)*26,l=Math.max(e*.12,Math.min(e*.85,l));const c=Math.round(l/8)*8;f+=` L${n} ${c} L${n+r} ${c}`}return f+=` L${t} ${e} Z`,`<svg class="${a}" width="${t}" height="${e}" viewBox="0 0 ${t} ${e}" preserveAspectRatio="none" aria-hidden="true"><path d="${f}"/></svg>`}function pt(t,e){const s=H(e);let a="",i=0;for(;i<t;)if(s()<.45){const r=.7+s()*.8;a+=`<span class="m-tree" style="left:${i}px;--s:${r.toFixed(2)}">${N()}</span>`,i+=60+s()*60}else{const r=40+Math.round(s()*5)*12,l=60+Math.round(s()*8)*14;a+=`<span class="m-bld" style="left:${i}px;width:${r}px;height:${l}px"></span>`,i+=r+8+s()*40}return a}function kt(t,e){const s=H(e);let a="";for(let i=40;i<t;i+=220+s()*260){const r=8+s()*30,l=3+Math.round(s()*3);a+=`<span class="cloud" style="left:${i}px;top:${r}%;--s:${l};--d:${(s()*6).toFixed(1)}s">${Ge()}</span>`}return a}const ut=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)),ht=(t,e,s)=>t.map((a,i)=>Math.round(a+(e[i]-a)*s)),C=t=>`rgb(${t[0]},${t[1]},${t[2]})`,gt=[[0,["#8fd3f7","#fff1d6","#a9c9b4","#7fae8a","#5f8f70"]],[.35,["#58b7ee","#cdeeff","#9cc3ae","#6ea37d","#4f8463"]],[.62,["#f5a15e","#ffe0a0","#c9977a","#8c7656","#6b5a43"]],[.82,["#3e3270","#f07b7b","#6e5a8c","#4a3f6c","#3a3157"]],[1,["#0b1131","#2b3270","#262c58","#1b2047","#141938"]]],D=gt.map(([t,e])=>[t,e.map(ut)]);function mt(t){for(let e=1;e<D.length;e++){const[s,a]=D[e],[i,r]=D[e-1];if(t<=s){const l=(t-i)/(s-i);return r.map((f,n)=>ht(f,a[n],l))}}return D[D.length-1][1]}function ft(t){var ue;const e=d=>document.getElementById(d),s=e("world"),a=e("stage"),i=e("scroller"),r=e("hero"),l=e("sky"),f=e("stars"),n=e("sun"),c=e("zone-label"),p=e("hud-map"),u=e("coin-count"),V=e("coin-total"),M=e("hint"),x={clouds:e("layer-clouds"),far:e("layer-far"),mid:e("layer-mid")},F=window.matchMedia("(prefers-reduced-motion: reduce)");s.innerHTML=st()+at()+it()+nt()+ot()+rt()+lt()+ct()+dt()+'<div class="ground" aria-hidden="true"></div>',s.querySelectorAll(".zone").forEach(d=>d.insertAdjacentHTML("afterbegin",tt(d.dataset.zone??""))),r.innerHTML=`<div class="hero-sprite">${Je()}</div><div class="hero-shadow"></div>`;const Z=H(7);f.innerHTML=Array.from({length:90},()=>`<i style="left:${(Z()*100).toFixed(2)}%;top:${(Z()*62).toFixed(2)}%;--d:${(Z()*3).toFixed(2)}s"></i>`).join("");const U=document.createElement("div");U.className="moon",a.insertBefore(U,n.nextSibling);let z=[],ne=0,O=[],b=0,S=0,P=0,g=0,oe=0,re=0,le=0,ce=0,Q=!1;const K=document.getElementById("belt");function J(){S=window.innerWidth;const d=a.clientHeight,k=s.scrollWidth;b=Math.max(0,k-S),i.style.height=`${b+d}px`,P=S<700?Math.round(S*.1):Math.round(Math.min(S*.22,300)),r.style.left=`${P}px`;const m=g;z=[...s.querySelectorAll(".zone")].map(h=>({id:h.dataset.zone,title:h.dataset.title,start:h.offsetLeft,el:h}));const R=new Set(O.filter(h=>h.hit).map(h=>h.el));O=[...s.querySelectorAll("[data-block]")].map(h=>{const j=h.getBoundingClientRect();return{el:h,x:j.left+m+j.width/2,hit:R.has(h)}}),V.textContent=String(O.length);const G=Math.ceil(b*.18+S+64),W=Math.ceil(b*.45+S+64),Y=Math.ceil(b*.08+S+64);x.far.innerHTML=ve(G,260,11,"ridge ridge-far")+ve(G,200,23,"ridge ridge-near"),x.mid.innerHTML=pt(W,5),x.mid.style.width=`${W}px`,x.clouds.innerHTML=kt(Y,3),p.innerHTML=z.map((h,j)=>`<button type="button" data-goto="${j}" title="${o(h.title)}" aria-label="Go to ${o(h.title)}"></button>`).join(""),de(!0)}function X(d){r.dataset.frame=d}function de(d=!1){var ye;Q=!1,g=Math.min(Math.max(window.scrollY,0),b);const k=g-oe;if(!d&&Math.abs(k)<.1)return;if(s.style.transform=`translate3d(${-g}px,0,0)`,x.clouds.style.transform=`translate3d(${-g*.08}px,0,0)`,x.far.style.transform=`translate3d(${-g*.18}px,0,0)`,x.mid.style.transform=`translate3d(${-g*.45}px,0,0)`,K){const w=g*.6;K.style.setProperty("--belt-bg",`${w.toFixed(1)}px`),K.style.setProperty("--belt-c",`${(w%74).toFixed(1)}px`)}const m=b?g/b:0,[R,G,W,Y,h]=mt(m);l.style.background=`linear-gradient(180deg, ${C(R)} 0%, ${C(G)} 100%)`,a.style.setProperty("--ridge-far",C(W)),a.style.setProperty("--ridge-near",C(Y)),a.style.setProperty("--mid",C(h));const j=Math.max(0,Math.min(1,(m-.72)/.22));a.style.setProperty("--night",j.toFixed(3)),f.style.opacity=j.toFixed(3);const he=Math.min(1,m/.86);n.style.transform=`translate3d(${(he*30).toFixed(1)}vw, ${(he*62).toFixed(1)}svh, 0)`,n.style.opacity=String(1-Math.max(0,(m-.8)/.08)),U.style.opacity=String(Math.max(0,(m-.84)/.12));const ge=g+P+28;Math.abs(k)>.1&&(re+=Math.abs(k),r.classList.toggle("flip",k<0),F.matches||X(Math.floor(re/22)%2?"walkA":"walkB"),clearTimeout(le),le=window.setTimeout(()=>X("idle"),140));let me=0;for(const w of O)!w.hit&&ge>=w.x-6&&(w.hit=!0,w.el.classList.add("hit"),!F.matches&&performance.now()>ce&&(ce=performance.now()+340,r.classList.remove("hop"),r.offsetWidth,r.classList.add("hop"))),w.hit&&me++;u.textContent=String(me);let q=0;z.forEach((w,ee)=>{ge>=w.start&&(q=ee)}),ne=q;const fe=((ye=z[q])==null?void 0:ye.title)??"";c.textContent!==fe&&(c.textContent=fe),p.querySelectorAll("button").forEach((w,ee)=>w.classList.toggle("on",ee<=q)),p.style.setProperty("--p",m.toFixed(4)),M.classList.toggle("gone",g>30),oe=g}function Ee(){Q||(Q=!0,requestAnimationFrame(()=>de()))}function _(d){const k=z[d];k&&window.scrollTo({top:Math.min(b,Math.max(0,k.start-8)),behavior:F.matches?"auto":"smooth"})}window.addEventListener("scroll",Ee,{passive:!0});let pe=0;window.addEventListener("resize",()=>{clearTimeout(pe),pe=window.setTimeout(J,120)});let B=null,ke=0;window.addEventListener("keydown",d=>{if(d.target.closest("dialog, input, textarea, select")||d.key!=="ArrowRight"&&d.key!=="ArrowLeft")return;d.preventDefault();const k=Math.round(window.innerWidth*.55)*(d.key==="ArrowRight"?1:-1);B=Math.min(b,Math.max(0,(B??window.scrollY)+k)),window.scrollTo({top:B,behavior:F.matches?"auto":"smooth"}),clearTimeout(ke),ke=window.setTimeout(()=>{B=null},700)}),s.addEventListener("focusin",d=>{const m=d.target.getBoundingClientRect();if(m.left<P||m.right>window.innerWidth-24){const R=m.left+g;window.scrollTo({top:Math.min(b,Math.max(0,R-P-80)),behavior:"auto"})}}),p.addEventListener("click",d=>{const k=d.target.closest("[data-goto]");k&&_(Number(k.dataset.goto))}),s.addEventListener("click",d=>{const k=d.target.closest("[data-project]");k&&t(k.dataset.project),d.target.id==="replay"&&_(0)}),X("idle"),(ue=document.fonts)==null||ue.ready.then(J),J();function Re(d){const k=s.querySelector(`[data-project="${CSS.escape(d)}"]`);if(!k)return!1;const m=k.getBoundingClientRect().left+g;return window.scrollTo({top:Math.min(b,Math.max(0,m-P-120)),behavior:"auto"}),!0}return{measure:J,goToZone:_,goToProject:Re,zones:()=>z.map(d=>({id:d.id,title:d.title})),currentZone:()=>ne}}const A="#1b1b2f",$e={boot:()=>y(["kkkkkkkkkkkk","kddddddddddk","kdgddddddddk","kddgdddddddk","kdgddyyyyddk","kddddddddddk","kkkkkkkkkkkk","....kkkk....","..kkkkkkkk.."],{k:A,d:"#25304a",g:"#9ff3d6",y:"#ffcf3f"}),about:()=>y([".....kk.....","....krrk....","...krrrrk...","..krrrrrrk..",".krrrrrrrrk.","kkkkkkkkkkkk",".kppppppppk.",".kpbbppbbpk.",".kpbbppbbpk.",".kppwwwpppk.",".kppwwwpppk.",".kkkkkkkkkk."],{k:A,r:"#e63957",p:"#f3e9d2",b:"#8fd3f7",w:"#b0743e"}),exp:()=>y(["krrrrrrr....","krrrrrrrr...","krrwrrrrrr..","krrrrrrrr...","krrrrrrr....","k...........","k...........","k...........","k...........","kk..........","kkk........."],{k:A,r:"#1f9e8f",w:"#ffcf3f"}),skills:()=>y(["kkkkkkkkkkkk","kwyyyyyyyydk","kyyykkkkyydk","kyykyyyykydk","kyyyyyykyydk","kyyyyykyyydk","kyyyyykyyydk","kyyyyyyyyydk","kyyyyykyyydk","kdddddddddk.","kkkkkkkkkkkk"],{k:A,y:"#ffcf3f",w:"#fff2b0",d:"#d99a1e"}),build:()=>y(["....kkkk....","....kbbk....","kkkkkbbk....","koookbbkkkkk","kowokbbkgggk","koookbwkgwgk","kowokbbkgggk","koookbwkgwgk","kowokbbkgggk","kooookbbkggk","kkkkkkkkkkkk"],{k:A,o:"#e8774a",b:"#4c6ef5",g:"#3fae8c",w:"#ffe9a8"}),security:()=>Te(),devops:()=>y(["..kkkk..kkkk","..kmmk..kmmk",".kkkkkkkkkkk",".kmmmmmmmmmk",".kmgmmmmmrmk",".kkkkkkkkkkk","kookkbbkkook","kookkbbkkook","kkkkkkkkkkkk","kskskskskskk","kkkkkkkkkkkk"],{k:A,m:"#3a3d5c",g:"#2fd47a",r:"#ff6f91",o:"#d4672a",b:"#2b6cb0",s:"#4a4d72"}),train:()=>Me(),contact:()=>y([".....kyy....",".....kyyy...",".....kyy....",".....k......","....kgk.....","...kgggk....","..kgggggk...","..kgggggk...",".kgggggggk..","kgggggggggk.","kkkkkkkkkkkk"],{k:A,y:"#ffcf3f",g:"#3f8f3f"})};function yt(t){const e=s=>E.filter(a=>a.zone===s).length;switch(t){case"boot":return"Start · who I am in one screen";case"about":return"Profile & quick facts";case"exp":return`${Se.length} roles, newest first`;case"skills":return`${Le.length} skill groups to collect`;case"build":return`${e("build")+e("client")} full-stack & client projects`;case"security":return`${e("security")} security & GRC projects`;case"devops":return`${e("devops")} DevOps projects + pipeline`;case"train":return`${I.inProgress.length+I.earned.length} certifications & courses`;case"contact":return"Email, LinkedIn, résumé";default:return""}}function bt(t){const e=document.getElementById("world-map"),s=document.getElementById("map-open");function a(){const n=t.zones(),c=t.currentZone();e.innerHTML=`
      <div class="wmap-inner">
        <header class="wmap-h">
          <h2 id="wmap-title">World map</h2>
          <p>Pick a place to travel there. <span class="wmap-keys">Arrow keys move · Enter travels · Esc closes</span></p>
          <button class="wmap-close" type="button" aria-label="Close map">✕</button>
        </header>
        <div class="wmap-board">
          <svg class="wmap-path" aria-hidden="true"><polyline /></svg>
          <ol class="wmap-tiles">
            ${n.map((p,u)=>`
              <li><button class="wmap-tile${u===c?" here":""}" type="button" data-zone-index="${u}"${u===c?' aria-current="location"':""}>
                <span class="wmap-num">${String(u+1).padStart(2,"0")}</span>
                <span class="wmap-ico" aria-hidden="true">${($e[p.id]??$e.boot)()}</span>
                <span class="wmap-name">${o(p.title)}</span>
                <span class="wmap-sub">${o(yt(p.id))}</span>
                ${u===c?'<span class="wmap-here">You are here</span>':""}
              </button></li>`).join("")}
          </ol>
        </div>
      </div>`}function i(){const n=e.querySelector(".wmap-board"),c=e.querySelector(".wmap-path");if(!n||!c)return;const p=n.getBoundingClientRect();c.setAttribute("viewBox",`0 0 ${p.width} ${p.height}`),c.setAttribute("width",String(p.width)),c.setAttribute("height",String(p.height));const u=[...e.querySelectorAll(".wmap-tile")].map(V=>{const M=V.getBoundingClientRect();return`${(M.left-p.left+M.width/2).toFixed(0)},${(M.top-p.top+M.height/2).toFixed(0)}`});c.querySelector("polyline").setAttribute("points",u.join(" "))}function r(){var n;a(),e.showModal(),requestAnimationFrame(i),(n=e.querySelector(".wmap-tile.here")??e.querySelector(".wmap-tile"))==null||n.focus()}function l(){e.open&&e.close()}e.addEventListener("close",()=>s.focus()),e.addEventListener("click",n=>{const c=n.target;if(c===e||c.closest(".wmap-close"))return l();const p=c.closest("[data-zone-index]");if(p){const u=Number(p.dataset.zoneIndex);l(),t.goToZone(u)}}),e.addEventListener("keydown",n=>{const c=[...e.querySelectorAll(".wmap-tile")],p=c.indexOf(document.activeElement);if(p<0)return;const u=n.key==="ArrowRight"||n.key==="ArrowDown"?1:n.key==="ArrowLeft"||n.key==="ArrowUp"?-1:0;u?(n.preventDefault(),c[(p+u+c.length)%c.length].focus()):n.key==="Home"?(n.preventDefault(),c[0].focus()):n.key==="End"&&(n.preventDefault(),c[c.length-1].focus())}),s.addEventListener("click",r),window.addEventListener("keydown",n=>{if(!(n.key!=="m"&&n.key!=="M"||n.metaKey||n.ctrlKey||n.altKey||n.target.closest("input, textarea, select, [contenteditable]"))){if(e.open){n.preventDefault(),l();return}document.querySelector("dialog[open]")||(n.preventDefault(),r())}});let f=0;return window.addEventListener("resize",()=>{e.open&&(clearTimeout(f),f=window.setTimeout(i,100))}),{open:r,close:l}}const T=document.getElementById("project-dialog");function Pe(t){var a;const e=E.find(i=>i.id===t);if(!e)return;const s=[e.live?`<a class="btn btn-primary" href="${e.live}" target="_blank" rel="noopener noreferrer">${e.zone==="security"?"Product site":"Live site"} ↗</a>`:"",e.repo?`<a class="btn" href="${e.repo}" target="_blank" rel="noopener noreferrer">View code ↗</a>`:"",`<a class="btn" href="/projects/${e.id}/">Full project page →</a>`].join("");T.style.setProperty("--c",e.color),T.innerHTML=`
    <div class="pd-inner">
      <button class="pd-close" type="button" aria-label="Close">✕</button>
      <p class="pd-kicker">${e.zone==="security"?"Firewall Fortress":e.zone==="devops"?"Pipeline Works":e.zone==="client"?"ASVEX Studio":"Build District"}</p>
      <h2 id="pd-title">${o(e.name)}${xe(e.status)}</h2>
      <p class="pd-tag">${o(e.tagline)}</p>
      ${e.shot?`<figure class="pd-shot"><img src="${e.shot}" alt="${e.mockup?"Design mockup":"Screenshot"} of ${o(e.name)}" loading="lazy" width="1440" height="900" />${e.mockup?"<figcaption>Design mockup of the app’s interface</figcaption>":""}</figure>`:""}
      <h3>Highlights</h3>
      <ul class="ticks">${e.highlights.map(i=>`<li>${o(i)}</li>`).join("")}</ul>
      <h3>Stack</h3>
      <ul class="chips">${e.stack.map(i=>`<li>${o(i)}</li>`).join("")}</ul>
      ${e.status==="private"?`<p class="pd-note">${e.note?o(e.note)+" ":"The source code is private. "}Happy to walk through the architecture in an interview.</p>`:""}
      <div class="pd-links">${s}</div>
    </div>`,T.showModal(),(a=T.querySelector(".pd-close"))==null||a.focus()}T.addEventListener("click",t=>{const e=t.target;(e===T||e.closest(".pd-close"))&&T.close()});const ie=ft(Pe);bt(ie);function Ie(){const t=location.hash.match(/^#project=([\w-]+)$/);t&&ie.goToProject(t[1])&&Pe(t[1])}window.addEventListener("hashchange",Ie);if(location.hash.startsWith("#project=")){history.scrollRestoration="manual";const t=()=>{var e;return(((e=document.fonts)==null?void 0:e.ready)??Promise.resolve()).then(()=>setTimeout(()=>{ie.measure(),Ie()},60))};document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})}
