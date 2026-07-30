import{j as e}from"./ui-primitives-CVFCcFQB.js";import{r as o}from"./vendor-DG6wWiwi.js";import{i as u,aS as p,bf as f,aC as x,aa as g}from"./icons-CBVPaFaW.js";const l=[{id:"msa-charter",title:"Master Services Agreement (MSA)",category:"Charter Operations",lastUpdated:new Date().toISOString(),content:`# MASTER SERVICES AGREEMENT (MSA) FOR LUXURY YACHT CHARTER

This Master Services Agreement ("Agreement") is entered into by and between Luxury Marine Life ("Company") and the undersigned Client ("Client").

## 1. SERVICES PROVIDED
Company agrees to provide luxury yacht charter services, including vessel operations, crew services, and optional add-ons (e.g., catering, water sports equipment) as selected by Client in a fully executed Addendum or Charter Contract.

## 2. BOOKING AND PAYMENT TERMS
- **Deposit**: A non-refundable deposit of fifty percent (50%) of the total charter fee is required to secure the vessel.
- **Balance**: The remaining balance, plus any Advanced Provisioning Allowance (APA), is due no later than thirty (30) days prior to the charter commencement date.
- **Payments**: All payments must be made in USD via wire transfer, approved cryptocurrency, or major credit card. Escrow holds are subject to the Trust Engine security protocols.

## 3. CANCELLATION POLICY
- If Client cancels more than 30 days prior to departure, the deposit is forfeited.
- If Client cancels within 30 days of departure, 100% of the charter fee is forfeited.
- If weather conditions (as determined by the Captain) restrict the voyage, the Company may offer an alternative date or partial refund, at its sole discretion, observing standard maritime safety guidelines.

## 4. VESSEL RULES & LIABILITY
- **Zero Tolerance**: The use or possession of illegal substances is strictly prohibited. Violation will result in immediate termination of the charter without refund.
- **Liability**: Client assumes all risks associated with boarding and utilizing the vessel and associated toys. Company is not liable for personal injury, loss of property, or death, except where caused by gross negligence.

## 5. GOVERNING LAW
This Agreement shall be governed by and construed in accordance with the Maritime Law of the United States and the State of Florida.
`},{id:"terms-conditions",title:"Platform Terms & Conditions",category:"General",lastUpdated:new Date().toISOString(),content:`# LUXURY MARINE LIFE TERMS & CONDITIONS

Welcome to Luxury Marine Life. By accessing our platform, app, or booking our services, you agree to these Terms and Conditions.

## 1. ACCEPTANCE OF TERMS
These terms govern your access to the Sovereign Cloud booking engine, AI agents, and all related services provided by Luxury Marine Life.

## 2. ELIGIBILITY
You must be at least 21 years of age to book a yacht charter or utilize our premium services.

## 3. SMART ESCROW AND TRANSACTIONS
- Transactions utilizing our Trust Engine are final once escrow conditions are met. 
- You agree to comply with all KYC/AML requirements prior to large-scale transactions or crypto-based bookings.

## 4. INTELLECTUAL PROPERTY
All branding, Sovereign AI infrastructure, visual assets, and proprietary code (including Poseidon AI and our Trust Engine) are the exclusive property of Delray Wannemacher and Luxury Marine Life. Unauthorized reproduction or use is strictly prohibited.

## 5. DATA PRIVACY & SOVEREIGN CLOUD
We value your privacy. Data handled by the Sovereign Cloud is encrypted and never sold to third parties. We comply strictly with global data protection frameworks where applicable.

## 6. MODIFICATIONS
We reserve the right to update these terms at any time. Continued use of the platform constitutes acceptance of the new terms.
`},{id:"brokerage-rules",title:"Affiliate & Brokerage Rules",category:"Partnerships",lastUpdated:new Date().toISOString(),content:`# BROKERAGE & AFFILIATE RULES OF ENGAGEMENT

These rules apply to all registered affiliates, brokers, and lead partners utilizing the Luxury Marine Life lead routing pipeline.

## 1. COMMISSIONS
- **Standard Tier**: Affiliates earn a fixed percentage (as designated in your Dashboard) of the net charter fee (excluding taxes, APA, and gratuities).
- **Payout**: Commissions are paid within 14 days of the successful conclusion of the charter.

## 2. LEAD OWNERSHIP
- Leads generated via a unique affiliate link or QR code are tracked persistently.
- Lifetime attribution rules apply only if expressly stipulated in the broker's specific tier contract.

## 3. REPRESENTATION
Brokers must accurately represent Luxury Marine Life's suite of services. Use of the "Standard Equipment" phrasing and adherence to the "Elite Luxury" brand tone is mandatory. Misrepresentation of the fleet capabilities, pricing, or safety standards is grounds for immediate termination.

## 4. BRAND GUIDELINES
- Brokers may not run paid ads on trademarked terms (e.g., "Luxury Marine Life", "First Look Equities").
- All marketing material must comply with the Miami Convergence standard of high-fidelity luxury content.

## 5. TERMINATION
Luxury Marine Life reserves the right to terminate brokerage access if the partner engages in fraudulent bookings, spam, or brand-damaging behavior.
`}];function v(){const[i,c]=o.useState(""),[r,d]=o.useState(l[0]),n=l.filter(t=>t.title.toLowerCase().includes(i.toLowerCase())||t.category.toLowerCase().includes(i.toLowerCase())),m=()=>{navigator.clipboard.writeText(r.content)},h=()=>{const t=new Blob([r.content],{type:"text/markdown"}),a=URL.createObjectURL(t),s=document.createElement("a");s.href=a,s.download=`${r.id}.md`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)};return e.jsxs("div",{className:"flex h-[calc(100vh-16rem)] flex-col gap-6 lg:flex-row",children:[e.jsx("div",{className:"flex w-full flex-col gap-4 lg:w-1/3 xl:w-1/4",children:e.jsxs("div",{className:"rounded-2xl border border-white/5 bg-zinc-900/50 p-4",children:[e.jsxs("div",{className:"mb-4 flex items-center gap-2",children:[e.jsx(u,{className:"h-5 w-5 text-emerald-400"}),e.jsx("h2",{className:"text-lg font-medium text-zinc-100",children:"Legal Vault"})]}),e.jsxs("div",{className:"relative mb-4",children:[e.jsx(p,{className:"absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"}),e.jsx("input",{type:"text",placeholder:"Search templates...",value:i,onChange:t=>c(t.target.value),className:"w-full rounded-xl border border-white/10 bg-black/20 py-2 pl-9 pr-4 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/50"})]}),e.jsxs("div",{className:"flex flex-col gap-2 overflow-y-auto",children:[n.map(t=>e.jsxs("button",{onClick:()=>d(t),className:`flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-all ${r.id===t.id?"border-emerald-500/30 bg-emerald-500/10":"border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"}`,children:[e.jsx("span",{className:"text-sm font-medium text-zinc-200",children:t.title}),e.jsx("span",{className:"text-[10px] uppercase tracking-wider text-zinc-500",children:t.category})]},t.id)),n.length===0&&e.jsx("p",{className:"text-center text-sm text-zinc-500 py-4",children:"No templates found."})]})]})}),e.jsxs("div",{className:"flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/50",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 p-4 sm:p-6 bg-zinc-900/80",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"rounded-xl border border-white/10 bg-white/[0.03] p-2",children:e.jsx(f,{className:"h-5 w-5 text-zinc-400"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-medium text-zinc-100",children:r.title}),e.jsxs("p",{className:"text-[11px] uppercase tracking-wider text-zinc-500",children:[r.category," · Last updated ",new Date(r.lastUpdated).toLocaleDateString()]})]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:m,className:"flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.08]",children:[e.jsx(x,{className:"h-3.5 w-3.5"}),e.jsx("span",{className:"hidden sm:inline",children:"Copy"})]}),e.jsxs("button",{onClick:h,className:"flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20",children:[e.jsx(g,{className:"h-3.5 w-3.5"}),e.jsx("span",{className:"hidden sm:inline",children:"Download MD"})]})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8",children:e.jsx("div",{className:"prose prose-invert max-w-4xl prose-headings:font-light prose-p:text-zinc-400 prose-li:text-zinc-400 prose-strong:text-zinc-200",children:r.content.split(`
`).map((t,a)=>t.startsWith("# ")?e.jsx("h1",{className:"text-2xl mb-6",children:t.replace("# ","")},a):t.startsWith("## ")?e.jsx("h2",{className:"text-xl mt-8 mb-4 border-b border-white/10 pb-2",children:t.replace("## ","")},a):t.startsWith("- ")?e.jsx("li",{className:"ml-4 mb-2",children:t.replace("- ","")},a):t.trim()===""?e.jsx("br",{},a):e.jsx("p",{className:"mb-4",children:t},a))})})]})]})}export{v as default};
