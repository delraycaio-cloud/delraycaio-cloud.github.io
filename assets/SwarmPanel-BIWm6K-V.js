import{j as t}from"./ui-primitives-CVFCcFQB.js";import{r as i}from"./vendor-DG6wWiwi.js";import{K as j,A as E,H as I,y,x as H,S as R,W}from"./firebase-qtSL0Bsw.js";import{f as b,N as _,X as z,Y as O,Z as U,_ as V,$ as q,a0 as Y}from"./index-ISbU5JDw.js";import{S as m}from"./HelpTooltip-BQVibP6D.js";import"./helmet-B4BLAlHp.js";import"./pdf-CMNRyfYV.js";import"./icons-CBVPaFaW.js";function G(a){if(!a||typeof a!="object")return;const c=a;if(typeof c.toMillis=="function")return c.toMillis();if(typeof c.seconds=="number")return c.seconds*1e3}function A(a){return a instanceof Error?a.message:"Unknown error."}function Q(a){return a.startsWith("/hyyc")?"HOTTIE_YACHTIE":a.startsWith("/garmn")?"GARMN_CONNECT":"AC_YACHT_CLUB"}function re(){const[a,c]=i.useState([]),[p,T]=i.useState([]),[w,v]=i.useState(null),[C,P]=i.useState("Need staffing concierge for Miami weekend charter."),[k,f]=i.useState(""),[N,B]=i.useState(!1),[x,D]=i.useState("/contact"),[u,h]=i.useState(null),[S,n]=i.useState("");i.useEffect(()=>{const e=j(E(y(b,"agents"),I(300)),d=>{c(d.docs.map(l=>{const r=l.data();return{id:l.id,world:r.world||"AC_YACHT_CLUB",targetType:String(r.targetType||""),targetId:String(r.targetId||""),specialty:String(r.specialty||""),state:String(r.state||"ACTIVE"),queue:String(r.queue||"q-page"),slaMinutes:Number(r.slaMinutes||60)}}))}),s=j(E(y(b,"agent_runs"),I(400)),d=>{T(d.docs.map(l=>{const r=l.data();return{id:l.id,status:String(r.status||""),agentId:r.agentId?String(r.agentId):void 0,retryCount:r.retryCount?Number(r.retryCount):void 0,createdAtMs:G(r.createdAt)}}))});return()=>{e(),s()}},[]);const g=i.useMemo(()=>{const e=p.length||1,s=p.filter(o=>o.status==="FAILED").length,d=p.filter(o=>o.status==="QUEUED").length,l=a.filter(o=>o.state==="ACTIVE").length,r=a.filter(o=>o.state!=="ACTIVE").length,$=new Map(a.map(o=>[o.id,o.slaMinutes])),L=p.filter(o=>o.status==="QUEUED"&&o.createdAtMs&&o.agentId&&Date.now()-o.createdAtMs>($.get(o.agentId)??60)*6e4).length;return{active:l,paused:r,q:d,fail:(s/e*100).toFixed(1),sla:L}},[a,p]),M=async e=>{h(e),n("");try{if(e==="deploy"){const s=await O({targetId:x.trim(),type:"PAGE",world:Q(x)});n(`Deployed ${s.agents.length} agent(s). Swarm: ${s.swarmId}`)}else if(e==="boot-pages"){const s=await U();n(`Bootstrapped ${s.routes} routes.`)}else if(e==="boot-core"){const s=await V();n(`${s.swarms} swarms, ${s.agents} agents.`)}else if(e==="boot-titan"){const s=await q();n(`Titan: ${s.worldsUpdated} worlds, ${s.totalAgentsDeployed} agents.`)}else{const s=await Y();n(s.healthy?`Healthy: ${s.deployedRoutes} deployed.`:`Gaps: ${s.missingRoutes.length} missing.`)}}catch(s){n(A(s))}finally{h(null)}},F=async()=>{h("top12"),n("");try{const e="Featured New Listings: Miami's Top 12 Luxury Yachts for Sale",s=`Miami is the undisputed capital of luxury maritime activity. Whether you are looking for an aggressive sports yacht or a tri-deck mega yacht capable of ocean crossings, the local inventory is unmatched. Our team has aggregated internet data and broker feeds to present the top 12 highly anticipated yachts currently available in the Miami and South Florida area.

> **Important**: Contact us to start the process with digital registration at the time of finding, buying, or selling. 

---

### 1. Benetti Oasis 40M
- **Length**: 133 ft (40m)
- **Asking Price**: ~$22,000,000
- **Highlights**: Features the iconic Oasis Deck™, bridging the gap between interior luxury and the open sea with expandable side platforms. Perfect for entertaining off the coast of Star Island.

### 2. Pershing 140
- **Length**: 140 ft (42.5m)
- **Asking Price**: ~$26,000,000
- **Highlights**: The first all-aluminum superyacht from Pershing. Aggressive lines, top speed of nearly 40 knots, and unparalleled Italian craftsmanship. A true status symbol in Biscayne Bay.

### 3. Ocean Alexander 35R
- **Length**: 116 ft (35m)
- **Asking Price**: ~$16,500,000
- **Highlights**: An incredibly spacious layout redefining what a 116ft vessel can offer. Vast exterior decks and massive glazing make it the ultimate platform for the Bahamas runner.

### 4. Riva 110 Dolcevita 
- **Length**: 110 ft (33.5m)
- **Asking Price**: ~$15,500,000
- **Highlights**: A floating work of art with an aerodynamic profile and sweeping lines. Exceptional build quality matched with timeless elegance.

### 5. Custom Line Navetta 33
- **Length**: 108 ft (33m)
- **Asking Price**: ~$14,000,000
- **Highlights**: Tri-deck configuration offering massive volume. Stabilized for utmost comfort while anchored at the sandbar or cruising down to the Keys.

### 6. Sunseeker 116
- **Length**: 116 ft (35.2m)
- **Asking Price**: ~$13,200,000
- **Highlights**: Open-plan layout, striking exterior profiles, and deep-V hull design ensuring smooth performance. 

### 7. Sanlorenzo SL106
- **Length**: 106 ft (32.2m)
- **Asking Price**: ~$12,000,000
- **Highlights**: The asymmetry in Sanlorenzo’s signature design offers increased interior volume. Distinctive, innovative, and tailored entirely to the owner.

### 8. Westport 112
- **Length**: 112 ft (34.1m)
- **Asking Price**: ~$11,900,000
- **Highlights**: America's most popular superyacht. Renowned for its reliability, draft suited perfectly for the Bahamas, and exceptional resale value.

### 9. Princess X95
- **Length**: 95 ft (29.1m)
- **Asking Price**: ~$11,200,000
- **Highlights**: The 'Superfly' – boasts 10% more outdoor space and 40% more indoor space than a traditional motor yacht of its size.

### 10. Mangusta 104 REV
- **Length**: 104 ft (31.8m)
- **Asking Price**: ~$10,800,000
- **Highlights**: A revolution in the Mangusta maxi open line. Combines thrilling speeds with eco-friendly optimizations and shallow draft for Florida waters.

### 11. Ferretti Yachts 920
- **Length**: 92 ft (28.5m)
- **Asking Price**: ~$8,100,000
- **Highlights**: Wide-body design, innovative bow lounging area, and a striking profile. The perfect blend of performance and luxury cruising.

### 12. Azimut Grande 27M
- **Length**: 88 ft (26.8m)
- **Asking Price**: ~$6,400,000
- **Highlights**: Utilizing carbon fiber construction for expanded volumes without increasing weight. Features an owner's suite on the main deck—a rarity in this size class.

---

### Ready to Navigate the Market?
Our SmartBroker AI and elite human concierge team are standing by. We secure priority access to these top-tier vessels and off-market opportunities before they hit the general public.

**Contact us to start the process with digital registration at the time of finding, buying, or selling.** We don't do high-pressure sales. We build relationships, driven by a 10% pledge to GARMN for ocean conservation.`,d=H(y(b,"lml_blog_posts")),l={postId:d.id,title:e,slug:"top-12-miami-yachts-for-sale-featured-listings",category:"news",categoryName:"Market News",persona:"Delray Wannemacher — Fractional CAIO",targetAudience:["buyers","brokers","investors"],status:"PUBLISHED",viralityScore:92,body:s,promotionsIncluded:["Market Data","SmartBroker AI","GARMN"],leadCaptureUrl:"https://luxurymarinelife.com/contact",viralHook:"Looking for the finest inventory in Miami? We tracked down the top 12 breathtaking yachts currently available, from Sanlorenzo to Benetti.",tags:["brokerage","miami","yachts_for_sale","featured_listings"],dayOfWeek:new Date().getUTCDay(),wordCount:s.split(/\s+/).length,imageReady:!1,linkedInPosted:!1,publishDate:new Date().toISOString().split("T")[0],createdAt:R(),generatedBy:"antigravity_agent"};await W(d,l),n("✅ Blog Post Initialized: "+l.title)}catch(e){n(A(e))}finally{h(null)}};return t.jsxs("div",{className:"space-y-6",children:[t.jsx("div",{className:"grid grid-cols-2 gap-3 sm:grid-cols-5",children:[{l:"Active",v:g.active,c:"#10B981"},{l:"Paused",v:g.paused,c:"#F59E0B"},{l:"Queued",v:g.q,c:"#0A66C2"},{l:"Fail %",v:`${g.fail}%`,c:"#EF4444"},{l:"SLA Breach",v:g.sla,c:g.sla>0?"#EF4444":"#10B981"}].map(e=>t.jsxs("div",{className:"rounded-xl border border-[#1B3A5C]/20 bg-[#060E1A]/60 p-3",children:[t.jsx("p",{className:"text-[10px] uppercase tracking-wider text-[#7B8FA3]",children:e.l}),t.jsx("p",{className:"mt-1 text-xl font-bold",style:{color:e.c},children:e.v})]},e.l))}),t.jsxs("section",{className:"rounded-2xl border border-[#1B3A5C]/30 bg-[#0D1B2A]/80 p-6",children:[t.jsx(m,{title:"Swarm Provisioning",helpText:"Deploy new agents by route, bootstrap entire page/core swarms, boot the full Titan orchestrator, or validate deployment coverage. Each action creates agents in Firestore and triggers their first run."}),t.jsxs("div",{className:"flex flex-wrap gap-2",children:[t.jsx("input",{value:x,onChange:e=>D(e.target.value),placeholder:"/contact",className:"rounded-2xl border border-[#1B3A5C] bg-[#060E1A] px-4 py-2 text-sm text-[#E6EDF3] placeholder:text-[#4A6580] focus:border-[#C9A962] focus:outline-none"}),["deploy","boot-pages","boot-core","boot-titan","validate"].map(e=>t.jsx("button",{type:"button",disabled:u!==null,onClick:()=>M(e),className:`rounded-2xl border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-60 ${e==="boot-titan"?"border-red-500/30 text-[#ea3539]":"border-[#1B3A5C] text-[#C9A962] hover:bg-[#C9A962]/10"}`,children:u===e?"...":e.replace("boot-","Boot ")},e))]}),S&&t.jsx("p",{className:"mt-3 text-xs text-[#7B8FA3]",children:S})]}),t.jsxs("section",{className:"rounded-2xl border border-[#1B3A5C]/30 bg-[#0D1B2A]/80 p-6",children:[t.jsx(m,{title:"Content & Market Engine",helpText:"Deploy agents to synthesize market data and automatically draft rich blog posts."}),t.jsx("div",{className:"flex flex-wrap gap-2 mt-4",children:t.jsx("button",{type:"button",disabled:u!==null,onClick:F,className:"rounded-2xl border border-[#10B981]/50 bg-[#10B981]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#10B981] transition-all hover:bg-[#10B981]/20 disabled:opacity-60",children:u==="top12"?"Publishing...":"Publish Top 12 Yachts Blog"})})]}),t.jsxs("section",{className:"rounded-2xl border border-[#1B3A5C]/30 bg-[#0D1B2A]/80 p-6",children:[t.jsx(m,{title:"Voice Copilot",helpText:"Query the Poseidon AI engine directly from here. Ask about leads, bookings, fleet status, or any operational question. Powered by voiceCopilotV1 Cloud Function."}),t.jsxs("div",{className:"flex gap-2",children:[t.jsx("input",{value:C,onChange:e=>P(e.target.value),className:"flex-1 rounded-2xl border border-[#1B3A5C] bg-[#060E1A] px-4 py-2 text-sm text-[#E6EDF3] focus:border-[#C9A962] focus:outline-none"}),t.jsx("button",{type:"button",disabled:N,onClick:async()=>{B(!0),f("");try{const e=await _({sessionId:"swarm-panel",utterance:C});f(typeof e=="string"?e:JSON.stringify(e,null,2))}catch(e){f(A(e))}finally{B(!1)}},className:"rounded-2xl border border-[#0A66C2] px-4 py-2 text-xs font-bold uppercase text-[#C9A962] hover:bg-[#0A66C2]/20 disabled:opacity-60",children:N?"...":"Ask"})]}),k&&t.jsx("pre",{className:"mt-3 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl border border-[#1B3A5C]/20 bg-[#060E1A] p-3 text-xs text-[#7B8FA3]",children:k})]}),t.jsxs("section",{className:"rounded-2xl border border-[#1B3A5C]/30 bg-[#0D1B2A]/80 p-6",children:[t.jsx(m,{title:"Agent Grid",helpText:"All deployed Firestore agents. Each row shows world, target route, and state. Click Run to trigger a manual agent execution for that route.",count:a.length}),t.jsxs("div",{className:"max-h-[400px] overflow-auto",style:{scrollbarWidth:"thin"},children:[t.jsxs("table",{className:"w-full text-xs",children:[t.jsx("thead",{className:"sticky top-0 bg-[#0D1B2A]",children:t.jsxs("tr",{className:"text-[#7B8FA3]",children:[t.jsx("th",{className:"px-2 py-2 text-left",children:"ID"}),t.jsx("th",{className:"px-2 py-2 text-left",children:"World"}),t.jsx("th",{className:"px-2 py-2 text-left",children:"Target"}),t.jsx("th",{className:"px-2 py-2 text-left",children:"State"}),t.jsx("th",{className:"px-2 py-2 text-left",children:"Action"})]})}),t.jsx("tbody",{children:a.slice(0,50).map(e=>t.jsxs("tr",{className:"border-t border-[#1B3A5C]/10 hover:bg-[#112543]/30",children:[t.jsx("td",{className:"px-2 py-2 text-[#E6EDF3] font-mono truncate max-w-[120px]",children:e.id}),t.jsx("td",{className:"px-2 py-2 text-[#7B8FA3]",children:e.world}),t.jsx("td",{className:"px-2 py-2 text-[#E6EDF3]",children:e.targetId}),t.jsx("td",{className:"px-2 py-2",children:t.jsx("span",{className:`rounded-full px-2 py-0.5 text-[10px] font-semibold ${e.state==="ACTIVE"?"bg-emerald-500/10 text-emerald-400":"bg-amber-500/10 text-amber-400"}`,children:e.state})}),t.jsx("td",{className:"px-2 py-2",children:t.jsx("button",{type:"button",onClick:()=>{v(e.id),z({agentId:e.id,taskType:"manual",payload:{}}).finally(()=>v(null))},disabled:w===e.id,className:"rounded-lg border border-[#1B3A5C] px-2 py-1 text-[10px] font-bold text-[#C9A962] hover:bg-[#C9A962]/10 disabled:opacity-50",children:w===e.id?"...":"Run"})})]},e.id))})]}),a.length===0&&t.jsx("p",{className:"py-8 text-center text-sm text-[#4A6580]",children:"No agents deployed yet."})]})]})]})}export{re as default};
