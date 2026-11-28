var Vt=Object.create;var ue=Object.defineProperty;var Bt=Object.getOwnPropertyDescriptor;var Gt=Object.getOwnPropertyNames;var Ht=Object.getPrototypeOf,Jt=Object.prototype.hasOwnProperty;var F=(d,u)=>()=>(d&&(u=d(d=0)),u);var X=(d,u)=>()=>(u||d((u={exports:{}}).exports,u),u.exports),B=(d,u)=>{for(var a in u)ue(d,a,{get:u[a],enumerable:!0})},Wt=(d,u,a,m)=>{if(u&&typeof u=="object"||typeof u=="function")for(let t of Gt(u))!Jt.call(d,t)&&t!==a&&ue(d,t,{get:()=>u[t],enumerable:!(m=Bt(u,t))||m.enumerable});return d};var J=(d,u,a)=>(a=d!=null?Vt(Ht(d)):{},Wt(u||!d||!d.__esModule?ue(a,"default",{value:d,enumerable:!0}):a,d));var Le=X((Ne,de)=>{(function(d,u,a){function m(e){var o=this,i=l();o.next=function(){var s=2091639*o.s0+o.c*23283064365386963e-26;return o.s0=o.s1,o.s1=o.s2,o.s2=s-(o.c=s|0)},o.c=1,o.s0=i(" "),o.s1=i(" "),o.s2=i(" "),o.s0-=i(e),o.s0<0&&(o.s0+=1),o.s1-=i(e),o.s1<0&&(o.s1+=1),o.s2-=i(e),o.s2<0&&(o.s2+=1),i=null}function t(e,o){return o.c=e.c,o.s0=e.s0,o.s1=e.s1,o.s2=e.s2,o}function y(e,o){var i=new m(e),s=o&&o.state,n=i.next;return n.int32=function(){return i.next()*4294967296|0},n.double=function(){return n()+(n()*2097152|0)*11102230246251565e-32},n.quick=n,s&&(typeof s=="object"&&t(s,i),n.state=function(){return t(i,{})}),n}function l(){var e=4022871197,o=function(i){i=String(i);for(var s=0;s<i.length;s++){e+=i.charCodeAt(s);var n=.02519603282416938*e;e=n>>>0,n-=e,n*=e,e=n>>>0,n-=e,e+=n*4294967296}return(e>>>0)*23283064365386963e-26};return o}u&&u.exports?u.exports=y:a&&a.amd?a(function(){return y}):this.alea=y})(Ne,typeof de=="object"&&de,typeof define=="function"&&define)});var Me=X((ze,ge)=>{(function(d,u,a){function m(l){var e=this,o="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var s=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^s^s>>>8},l===(l|0)?e.x=l:o+=l;for(var i=0;i<o.length+64;i++)e.x^=o.charCodeAt(i)|0,e.next()}function t(l,e){return e.x=l.x,e.y=l.y,e.z=l.z,e.w=l.w,e}function y(l,e){var o=new m(l),i=e&&e.state,s=function(){return(o.next()>>>0)/4294967296};return s.double=function(){do var n=o.next()>>>11,g=(o.next()>>>0)/4294967296,c=(n+g)/(1<<21);while(c===0);return c},s.int32=o.next,s.quick=s,i&&(typeof i=="object"&&t(i,o),s.state=function(){return t(o,{})}),s}u&&u.exports?u.exports=y:a&&a.amd?a(function(){return y}):this.xor128=y})(ze,typeof ge=="object"&&ge,typeof define=="function"&&define)});var Ue=X((Fe,me)=>{(function(d,u,a){function m(l){var e=this,o="";e.next=function(){var s=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(s^s<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,l===(l|0)?e.x=l:o+=l;for(var i=0;i<o.length+64;i++)e.x^=o.charCodeAt(i)|0,i==o.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function t(l,e){return e.x=l.x,e.y=l.y,e.z=l.z,e.w=l.w,e.v=l.v,e.d=l.d,e}function y(l,e){var o=new m(l),i=e&&e.state,s=function(){return(o.next()>>>0)/4294967296};return s.double=function(){do var n=o.next()>>>11,g=(o.next()>>>0)/4294967296,c=(n+g)/(1<<21);while(c===0);return c},s.int32=o.next,s.quick=s,i&&(typeof i=="object"&&t(i,o),s.state=function(){return t(o,{})}),s}u&&u.exports?u.exports=y:a&&a.amd?a(function(){return y}):this.xorwow=y})(Fe,typeof me=="object"&&me,typeof define=="function"&&define)});var Be=X((Ve,pe)=>{(function(d,u,a){function m(l){var e=this;e.next=function(){var i=e.x,s=e.i,n,g,c;return n=i[s],n^=n>>>7,g=n^n<<24,n=i[s+1&7],g^=n^n>>>10,n=i[s+3&7],g^=n^n>>>3,n=i[s+4&7],g^=n^n<<7,n=i[s+7&7],n=n^n<<13,g^=n^n<<9,i[s]=g,e.i=s+1&7,g};function o(i,s){var n,g,c=[];if(s===(s|0))g=c[0]=s;else for(s=""+s,n=0;n<s.length;++n)c[n&7]=c[n&7]<<15^s.charCodeAt(n)+c[n+1&7]<<13;for(;c.length<8;)c.push(0);for(n=0;n<8&&c[n]===0;++n);for(n==8?g=c[7]=-1:g=c[n],i.x=c,i.i=0,n=256;n>0;--n)i.next()}o(e,l)}function t(l,e){return e.x=l.x.slice(),e.i=l.i,e}function y(l,e){l==null&&(l=+new Date);var o=new m(l),i=e&&e.state,s=function(){return(o.next()>>>0)/4294967296};return s.double=function(){do var n=o.next()>>>11,g=(o.next()>>>0)/4294967296,c=(n+g)/(1<<21);while(c===0);return c},s.int32=o.next,s.quick=s,i&&(i.x&&t(i,o),s.state=function(){return t(o,{})}),s}u&&u.exports?u.exports=y:a&&a.amd?a(function(){return y}):this.xorshift7=y})(Ve,typeof pe=="object"&&pe,typeof define=="function"&&define)});var He=X((Ge,fe)=>{(function(d,u,a){function m(l){var e=this;e.next=function(){var i=e.w,s=e.X,n=e.i,g,c;return e.w=i=i+1640531527|0,c=s[n+34&127],g=s[n=n+1&127],c^=c<<13,g^=g<<17,c^=c>>>15,g^=g>>>12,c=s[n]=c^g,e.i=n,c+(i^i>>>16)|0};function o(i,s){var n,g,c,C,D,P=[],k=128;for(s===(s|0)?(g=s,s=null):(s=s+"\0",g=0,k=Math.max(k,s.length)),c=0,C=-32;C<k;++C)s&&(g^=s.charCodeAt((C+32)%s.length)),C===0&&(D=g),g^=g<<10,g^=g>>>15,g^=g<<4,g^=g>>>13,C>=0&&(D=D+1640531527|0,n=P[C&127]^=g+D,c=n==0?c+1:0);for(c>=128&&(P[(s&&s.length||0)&127]=-1),c=127,C=512;C>0;--C)g=P[c+34&127],n=P[c=c+1&127],g^=g<<13,n^=n<<17,g^=g>>>15,n^=n>>>12,P[c]=g^n;i.w=D,i.X=P,i.i=c}o(e,l)}function t(l,e){return e.i=l.i,e.w=l.w,e.X=l.X.slice(),e}function y(l,e){l==null&&(l=+new Date);var o=new m(l),i=e&&e.state,s=function(){return(o.next()>>>0)/4294967296};return s.double=function(){do var n=o.next()>>>11,g=(o.next()>>>0)/4294967296,c=(n+g)/(1<<21);while(c===0);return c},s.int32=o.next,s.quick=s,i&&(i.X&&t(i,o),s.state=function(){return t(o,{})}),s}u&&u.exports?u.exports=y:a&&a.amd?a(function(){return y}):this.xor4096=y})(Ge,typeof fe=="object"&&fe,typeof define=="function"&&define)});var We=X((Je,he)=>{(function(d,u,a){function m(l){var e=this,o="";e.next=function(){var s=e.b,n=e.c,g=e.d,c=e.a;return s=s<<25^s>>>7^n,n=n-g|0,g=g<<24^g>>>8^c,c=c-s|0,e.b=s=s<<20^s>>>12^n,e.c=n=n-g|0,e.d=g<<16^n>>>16^c,e.a=c-s|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,l===Math.floor(l)?(e.a=l/4294967296|0,e.b=l|0):o+=l;for(var i=0;i<o.length+20;i++)e.b^=o.charCodeAt(i)|0,e.next()}function t(l,e){return e.a=l.a,e.b=l.b,e.c=l.c,e.d=l.d,e}function y(l,e){var o=new m(l),i=e&&e.state,s=function(){return(o.next()>>>0)/4294967296};return s.double=function(){do var n=o.next()>>>11,g=(o.next()>>>0)/4294967296,c=(n+g)/(1<<21);while(c===0);return c},s.int32=o.next,s.quick=s,i&&(typeof i=="object"&&t(i,o),s.state=function(){return t(o,{})}),s}u&&u.exports?u.exports=y:a&&a.amd?a(function(){return y}):this.tychei=y})(Je,typeof he=="object"&&he,typeof define=="function"&&define)});var Ye=X(()=>{});var Xe=X((Qe,ie)=>{(function(d,u,a){var m=256,t=6,y=52,l="random",e=a.pow(m,t),o=a.pow(2,y),i=o*2,s=m-1,n;function g(S,w,_){var T=[];w=w==!0?{entropy:!0}:w||{};var b=P(D(w.entropy?[S,j(u)]:S??k(),3),T),x=new c(T),q=function(){for(var A=x.g(t),O=e,h=0;A<o;)A=(A+h)*m,O*=m,h=x.g(1);for(;A>=i;)A/=2,O/=2,h>>>=1;return(A+h)/O};return q.int32=function(){return x.g(4)|0},q.quick=function(){return x.g(4)/4294967296},q.double=q,P(j(x.S),u),(w.pass||_||function(A,O,h,r){return r&&(r.S&&C(r,x),A.state=function(){return C(x,{})}),h?(a[l]=A,O):A})(q,b,"global"in w?w.global:this==a,w.state)}function c(S){var w,_=S.length,T=this,b=0,x=T.i=T.j=0,q=T.S=[];for(_||(S=[_++]);b<m;)q[b]=b++;for(b=0;b<m;b++)q[b]=q[x=s&x+S[b%_]+(w=q[b])],q[x]=w;(T.g=function(A){for(var O,h=0,r=T.i,p=T.j,E=T.S;A--;)O=E[r=s&r+1],h=h*m+E[s&(E[r]=E[p=s&p+O])+(E[p]=O)];return T.i=r,T.j=p,h})(m)}function C(S,w){return w.i=S.i,w.j=S.j,w.S=S.S.slice(),w}function D(S,w){var _=[],T=typeof S,b;if(w&&T=="object")for(b in S)try{_.push(D(S[b],w-1))}catch{}return _.length?_:T=="string"?S:S+"\0"}function P(S,w){for(var _=S+"",T,b=0;b<_.length;)w[s&b]=s&(T^=w[s&b]*19)+_.charCodeAt(b++);return j(w)}function k(){try{var S;return n&&(S=n.randomBytes)?S=S(m):(S=new Uint8Array(m),(d.crypto||d.msCrypto).getRandomValues(S)),j(S)}catch{var w=d.navigator,_=w&&w.plugins;return[+new Date,d,_,d.screen,j(u)]}}function j(S){return String.fromCharCode.apply(0,S)}if(P(a.random(),u),typeof ie=="object"&&ie.exports){ie.exports=g;try{n=Ye()}catch{}}else typeof define=="function"&&define.amd?define(function(){return g}):a["seed"+l]=g})(typeof self<"u"?self:Qe,[],Math)});var H=X((wr,Ze)=>{var dn=Le(),gn=Me(),mn=Ue(),pn=Be(),fn=He(),hn=We(),re=Xe();re.alea=dn;re.xor128=gn;re.xorwow=mn;re.xorshift7=pn;re.xor4096=fn;re.tychei=hn;Ze.exports=re});function U(d,u){let a=URL.createObjectURL(d),m=document.createElement("a");m.href=a,m.download=u,document.body.appendChild(m),m.click(),document.body.removeChild(m),URL.revokeObjectURL(a)}var ee=F(()=>{"use strict"});var f,W=F(()=>{"use strict";f=(d,u)=>d[Math.floor(u()*d.length)]});var et={};B(et,{default:()=>yn});import{html as bn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import*as se from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function yn({user:d,weight:u=1}){let a="q-excel-operational-metrics",m="Excel: Operational margin consolidation",t=(0,Ke.default)(`${d.email}#${a}`),y=.37,l=[{canonical:"North America",variants:["NorthAmerica","N. America","N America","North-Am"]},{canonical:"Latin America",variants:["LatAm","Latin-America","LAT AM","LatinAmerica"]},{canonical:"Europe",variants:["EU","Europa","Europe Region","E.U."]},{canonical:"Middle East & Africa",variants:["MEA","MiddleEast&Africa","M. East Africa","Middle East/Africa"]},{canonical:"Asia Pacific",variants:["APAC","Asia-Pacific","AsiaPac","Asia Pacific Region"]}],e=["Fulfillment","Returns","Support","Logistics","Billing","Onboarding"],o=["Ops Control","Warehouse","Customer Care","Payments","Routing","Automation","Partner Success"],i=h=>`${" ".repeat(Math.floor(t()*3))}${h}${" ".repeat(Math.floor(t()*2))}`,s=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),n=h=>{let r=`$${s.format(h)}`;return t()<.5?i(`${r} USD`):t()<.5?i(`USD ${r.replace("$","")}`):i(r)},g=[h=>h.toISOString().split("T")[0],h=>`${String(h.getDate()).padStart(2,"0")}/${String(h.getMonth()+1).padStart(2,"0")}/${h.getFullYear()}`,h=>`${h.toLocaleString("en-US",{month:"short"})} ${String(h.getDate()).padStart(2,"0")}, ${h.getFullYear()}`,h=>`${h.getFullYear()} Q${Math.floor(h.getMonth()/3)+1}`],c=(h,r)=>new Date(h.getTime()+t()*(r.getTime()-h.getTime())),C=[["Record ID","Region","Closing Period","Revenue (reported)","Expense (reported)","Ops Notes","Controller Comments"]],D=[],P=650;for(let h=0;h<P;h++){let r=f(l,t),p=f(e,t),E=f(o,t),$=c(new Date(2023,0,1),new Date(2024,11,31)),R=Math.floor(t()*85e3)+15e3,N=1+t()*.1,I=Math.round(R*N),L=t()>.18,M=I*(.42+t()*.28),v=L?Math.round(M):null,z=`RC-${String(h+1).padStart(5,"0")}`,Z=t()<.5?r.canonical:f(r.variants,t),V=f(g,t)($),Y=`${p}|${E}|${$.getFullYear()}-${String(Math.floor($.getMonth()/3)+1).padStart(2,"0")}`,Q=`${f(["Reviewed via reconciliation workbook","Pending vendor accrual confirmation","Include in true-up journal","Adjust for FX in final submission","Validated by controller team","Cross-check with warehouse logs","Flagged for automation audit"],t)}; ref #${Math.floor(t()*9e3+1e3)}`;C.push([i(z),i(Z),i(V),n(I),v===null?t()<.5?"":"USD TBD":n(v),i(Y),i(Q)]),D.push({region:r.canonical,category:p,team:E,period:$,revenue:I,expense:v})}let k=se.utils.book_new(),j=se.utils.aoa_to_sheet(C);se.utils.book_append_sheet(k,j,"Operational Close");let S=se.write(k,{bookType:"xlsx",type:"array"}),w=new Blob([S],{type:"application/octet-stream"}),_=f(l,t).canonical,T=f(e,t),b=c(new Date(2024,0,1),new Date(2024,9,30)),x=D.filter(({region:h,category:r,period:p})=>h===_&&r===T&&p.getTime()<=b.getTime()).reduce((h,r)=>{let p=r.expense===null?r.revenue*y:r.expense;return h+(r.revenue-p)},0),q=h=>h.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}),A=async h=>{typeof h=="string"&&(h=h.replace(/[,$\s]/g,""));let r=Number(h);if(!Number.isFinite(r))throw new Error("Enter the variance as a number.");if(Math.abs(r-x)>.5)throw new Error("Variance does not match your cleaned workbook.");return!0},O=bn`
    <div class="mb-3">
      <h2 id="closing-the-ops-books-for-orbit-commerce">Closing the Ops Books for Orbit Commerce</h2>
      <p>
        <strong>Orbit Commerce</strong> operates a global fulfillment network. The finance team receives a monthly
        operational close workbook compiled from regional controllers. Because the workbook is stitched together from
        regional submissions, it contains inconsistent region names, mixed date formats, and currency strings in the
        numeric columns. Expense values are occasionally missing when the region has not submitted final vendor
        invoices.
      </p>
      <p>
        You have been asked to consolidate the workbook in Excel. The file includes a single sheet titled
        <code>Operational Close</code> with these columns:
      </p>
      <ul>
        <li><strong>Record ID</strong>: sometimes padded with extra spaces.</li>
        <li>
          <strong>Region</strong>: canonical names such as “North America” or “Asia Pacific”, but also aliases like
          <em>N. America</em> or <em>APAC</em>.
        </li>
        <li>
          <strong>Closing Period</strong>: dates captured as <code>YYYY-MM-DD</code>, <code>DD/MM/YYYY</code>,
          <code>Mon DD, YYYY</code>, or fiscal quarter strings like <code>2024 Q3</code>.
        </li>
        <li>
          <strong>Revenue (reported)</strong> and <strong>Expense (reported)</strong>: strings containing currency
          symbols, spacing variations, or the text <code>USD TBD</code>.
        </li>
        <li><strong>Ops Notes</strong>: pipe-delimited metadata (<code>Category|Team|FiscalQuarter</code>).</li>
        <li><strong>Controller Comments</strong>: free-form notes.</li>
      </ul>
      <h3>What you need to do in Excel</h3>
      <ol>
        <li>Trim whitespace and standardise the region names into their canonical form.</li>
        <li>
          Convert <strong>Closing Period</strong> strings into real dates. Treat a quarter code like
          <code>2024 Q3</code>
          as the final calendar day of that quarter.
        </li>
        <li>
          Clean the numeric columns by stripping currency text and thousands separators. If <strong>Expense</strong> is
          blank or marked <code>USD TBD</code>, fill it as <strong>37% of the reported revenue</strong>.
        </li>
        <li>
          Split the <strong>Ops Notes</strong> column so you can filter by the first component (the operations
          category).
        </li>
        <li>
          Filter the table for the <strong>${T}</strong> category in the
          <strong>${_}</strong> region for records dated on or before
          <strong>${q(b)}</strong>.
        </li>
        <li>
          Compute the <strong>total variance</strong> for the filtered records using <code>Revenue − Expense</code>. The
          result may be negative if expenses exceeded revenue.
        </li>
      </ol>
      <p>
        Download the workbook:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(w,`${a}.xlsx`)}>
          ${a}.xlsx
        </button>
      </p>
      <label for="${a}" class="form-label">
        What is the total variance (in USD) for ${T} in ${_} up to
        ${q(b)}?
      </label>
      <input class="form-control" id="${a}" name="${a}" required />
      <p class="text-muted">Enter a number (e.g. <code>12345.67</code> or <code>-9843.21</code>).</p>
    </div>
  `;return{id:a,title:m,weight:u,question:O,answer:A}}var Ke,tt=F(()=>{"use strict";Ke=J(H(),1);ee();W()});var rt={};B(rt,{default:()=>qn});import{en as vn,Faker as wn}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as xn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function qn({user:d,weight:u=1}){let a="q-editor-incident-tags",m="Editor: Normalise incident tags",t=(0,nt.default)(`${d.email}#${a}`),y=new wn({locale:[vn],seed:Math.round(t()*1e6)}),l=["Critical","High","Medium","Low"],e={Critical:4,High:3,Medium:2,Low:1},o=[{canonical:"SRE",aliases:["Site Reliability","sre","S.R.E.","SRE Team"]},{canonical:"Data Platform",aliases:["DataPlatform","Data-Platform","data platform","Platform (Data)"]},{canonical:"ML Enablement",aliases:["ML Enablement","MachineLearning","ml-enablement","ML Ops"]},{canonical:"Commerce",aliases:["Commerce Ops","commerce","Retail-IT","CommerceIT"]},{canonical:"Payments",aliases:["payments","Gateway","Payments Squad","Payments-OPS"]}],i=[{canonical:"api-error",variants:["API Error","api-error","ApiError","api err","api failure"]},{canonical:"deployment",variants:["Deployment","deploy","Release","release-task","deploy ment"]},{canonical:"latency",variants:["Latency","slow response","LATENCY","slow-response","response lag"]},{canonical:"timeout",variants:["Timeout","time out","request timeout","TIMEOUT","timed out"]},{canonical:"auth",variants:["Authentication","Auth failure","AUTH","auth-error","sign-in issue"]},{canonical:"data-quality",variants:["Data Quality","data-quality","bad data","quality issue","DataQuality"]},{canonical:"integration",variants:["Integration","integration-failure","Partner Integrations","INTG","integration issue"]},{canonical:"billing",variants:["Billing","invoice issue","billing-error","BILLING","billing dispute"]},{canonical:"infrastructure",variants:["Infrastructure","infra","Infrastructure issue","INFRASTRUCTURE","infra-fault"]}],s=720,n=[],g=["escalated via pager","triaged during daily standup","follow-up action pending RCA","validated against observability dashboard","requires partner communication","mitigated by automated rollback"],c=(T=3)=>" ".repeat(Math.floor(t()*T));for(let T=0;T<s;T++){let b=f(o,t),x=f(l,t),q=t(),A=q>.8?"REOPENED":q>.55?"OPEN":q>.25?"CLOSED":"MONITORING",O=new Set;for(;O.size<Math.floor(t()*3)+2;)O.add(f(i,t));let h=Array.from(O).map(I=>f(I.variants,t));t()<.25&&h.push(f(h,t));let r=[",","|",";","/","\u2022"],p=h.map(I=>`${c(2)}${I}${c(2)}`).join(`${c()}${f(r,t)}${c()}`),E=`INC-${String(Math.floor(t()*9e5)+1e5)}`,$=y.internet.email().toLowerCase(),R=y.date.between({from:"2024-01-01T00:00:00.000Z",to:"2024-10-31T23:59:59.999Z"}),N=`${f(g,t)}; impact ${y.number.int({min:50,max:5e3})} sessions`;n.push({canonicalTeam:b.canonical,status:A,severity:x,tags:Array.from(O,I=>I.canonical),text:`${E}${c()}::${c()}team=${f([b.canonical,...b.aliases],t)}${c()}::${c()}severity${c()}=${c()}${x}${t()<.25?c()+"/"+c()+x.toLowerCase():""}${c()}::${c()}status${c()}=${c()}${A}${c()}::${c()}tags${c()}=[${p}]${c()}::${c()}owner${c()}=${c()}${$.split("@")[0]}${c()}::${c()}opened${c()}=${c()}${R.toISOString().slice(0,19).replace("T"," ")}${c()}::${c()}note:${c()}${N}`})}let C=n.map(({text:T})=>`${T}
`).join(`
`),D=new Blob([C],{type:"text/plain"}),P=[];for(let T of o)P.push({team:T.canonical,minSeverity:"High",status:"REOPENED"},{team:T.canonical,minSeverity:"Medium",status:"REOPENED"});let k,j=0;for(;!k||j===0;){k=f(P,t);let T=new Set;for(let b of n){let{canonicalTeam:x,status:q,severity:A,tags:O}=b;if(x===k.team&&q===k.status&&e[A]>=e[k.minSeverity])for(let h of O)T.add(h)}j=T.size}let S=async T=>{let b=Number(T);if(!Number.isFinite(b))throw new Error("Please enter the number of distinct tags.");if(b!==j)throw new Error("That does not match the normalised tag count.");return!0},w=k.minSeverity==="High"?"High or Critical":k.minSeverity==="Medium"?"Medium, High, or Critical":k.minSeverity,_=xn`
    <div class="mb-3">
      <h2 id="incident-tag-normalisation-for-cirrus-platform">Incident tag normalisation for Cirrus Platform</h2>
      <p>
        <strong>Cirrus Platform</strong> operates a distributed data platform and tracks incidents in a plain-text
        export. Analysts copy-paste this log into spreadsheets for reporting, but inconsistent casing, delimiter usage,
        and duplicate tags make the dataset unreliable.
      </p>
      <p>
        You have been asked to clean the raw incident export using a code editor such as Visual Studio Code. The export
        follows a loose pattern:
      </p>
      <pre
        class="bg-light p-3 rounded"
      ><code>INC-241923 :: team=Site Reliability :: severity = Critical/critical :: status = REOPENED :: tags = [api error | AUTH] :: owner = ppatel :: opened = 2024-08-18 03:14:22 :: note: escalated via pager</code></pre>
      <p>The intention is to build a trustworthy tag catalogue for reopened incidents.</p>
      <h3>What you need to do in the editor</h3>
      <ol>
        <li>Trim redundant whitespace and standardise the <code>team=</code> values to their canonical names.</li>
        <li>
          Limit the dataset to incidents where <strong>status is REOPENED</strong> and the
          <strong>team is ${k.team}</strong>.
        </li>
        <li>
          Only keep lines where the severity is at least <strong>${w}</strong>. The file occasionally repeats
          the severity in lower-case—normalise the values before filtering.
        </li>
        <li>
          Extract the values inside <code>tags=[...]</code>. They are separated by commas, pipes, slashes, or bullets
          and may include duplicates with inconsistent casing (“API Error”, “api err”, “api-error”).
        </li>
        <li>
          Convert the tags to lowercase, replace internal spaces with hyphens, and de-duplicate them to obtain canonical
          labels (for example, “API Error” → <code>api-error</code>, “Auth failure” → <code>auth</code>).
        </li>
        <li>Count how many distinct canonical tags appear across the filtered incidents.</li>
      </ol>
      <p>
        Download the incident log:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(D,`${a}.txt`)}>
          ${a}.txt
        </button>
      </p>
      <label for="${a}" class="form-label">
        How many distinct canonical tags appear on ${k.status} incidents handled by ${k.team} with
        severity at least ${w}?
      </label>
      <input class="form-control" id="${a}" name="${a}" type="number" required />
    </div>
  `;return{id:a,title:m,weight:u,question:_,answer:S}}var nt,at=F(()=>{"use strict";nt=J(H(),1);ee();W()});async function be(d){let a=new TextEncoder().encode(d),m=await crypto.subtle.digest("SHA-256",a);return Array.from(new Uint8Array(m)).map(l=>l.toString(16).padStart(2,"0")).join("")}function ot(d){return d.replace(/[a-zA-Z]/g,u=>String.fromCharCode(u.charCodeAt(0)+(u.toLowerCase()<"n"?13:-13)))}var ye=F(()=>{"use strict"});var it={};B(it,{default:()=>En});import{html as Sn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function En({user:d,weight:u=1}){let a="q-shell-log-latency",m="Shell: Filter live traffic logs",t=(0,st.default)(`${d.email}#${a}`),y=[{path:"/api/catalog/items",method:"GET"},{path:"/api/catalog/search",method:"GET"},{path:"/api/orders",method:"POST"},{path:"/api/orders/bulk",method:"POST"},{path:"/api/orders/status",method:"GET"},{path:"/api/shipments",method:"PATCH"},{path:"/api/shipments/label",method:"GET"},{path:"/api/shipments/manifest",method:"POST"},{path:"/download/report",method:"GET"},{path:"/download/invoice",method:"GET"}],l=["use1","use2","euw2","aps1","aps2","saf1"],e=["-","https://console.orbit.example.com","https://partners.orbit.example.com","https://admin.orbit.example.com","https://dash.orbit.example.com"],o=["Mozilla/5.0 (Macintosh; Intel Mac OS X 14_6)","Mozilla/5.0 (Windows NT 10.0; Win64; x64)","curl/8.6.0","OrbitSDK/2.1 (+https://orbit.example.com)","PostmanRuntime/7.40.1"],i=(r,p)=>Math.floor(t()*(p-r+1))+r,s=(r,p)=>new Date(r.getTime()+t()*(p.getTime()-r.getTime())),n=[],g=new Date("2024-04-01T00:00:00Z"),c=new Date("2024-04-30T23:59:59Z"),C=({date:r,method:p,path:E,status:$,bytes:R,latency:N,cluster:I,referer:L,agent:M})=>({date:r,method:p,path:E,status:$,bytes:R,latency:N,cluster:I,referer:L,agent:M}),D=r=>{let p=r??f(y,t),E=s(g,c),$=t(),R;$>.9?R=i(500,504):$>.75?R=i(400,429):R=i(200,299);let N=i(2e3,6e5),I=i(20,1500),L=f(l,t),M=f(e,t),v=f(o,t);return C({date:E,method:p.method,path:p.path,status:R,bytes:N,latency:I,cluster:L,referer:M,agent:v})};for(let r=0;r<12e3;r++)n.push(D());let P=[{method:"GET",pathPrefix:"/api/catalog",cluster:"use1",weekday:"Wednesday",startHour:13,endHour:18,label:"catalog availability checks"},{method:"POST",pathPrefix:"/api/orders",cluster:"euw2",weekday:"Monday",startHour:6,endHour:12,label:"bulk order imports"},{method:"GET",pathPrefix:"/download/report",cluster:"aps1",weekday:"Friday",startHour:2,endHour:7,label:"scheduled finance exports"},{method:"PATCH",pathPrefix:"/api/shipments",cluster:"use1",weekday:"Sunday",startHour:9,endHour:17,label:"shipment status adjustments"}],k=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],j=[];for(let r of P)for(let p=0;p<40;p++){let E=s(g,c),R=k.indexOf(r.weekday)-E.getUTCDay();E.setUTCDate(E.getUTCDate()+R),E.setUTCHours(i(r.startHour,r.endHour-1),i(0,59),i(0,59));let N=y.find(L=>L.method===r.method&&L.path.startsWith(r.pathPrefix)),I=D(N);I.date=E,I.cluster=r.cluster,I.status=i(200,299),j.push(I)}let S=n.concat(j),w=r=>`${r.toISOString().slice(0,19)}Z`,_=S.map(({date:r,method:p,path:E,status:$,bytes:R,latency:N,cluster:I,referer:L,agent:M})=>`${w(r)} ${p} ${E} status=${$} bytes=${R} rt=${N}ms cluster=${I} referer="${L==="-"?"-":L}" agent="${M}"`).join(`
`),T=new Blob([_],{type:"text/plain"}),b=r=>S.filter(({date:p,method:E,path:$,status:R,cluster:N})=>{let I=k[p.getUTCDay()],L=p.getUTCHours();return E===r.method&&$.startsWith(r.pathPrefix)&&N===r.cluster&&R>=200&&R<300&&I===r.weekday&&L>=r.startHour&&L<r.endHour}).length,x,q=0;for(;!x||q===0;)x=f(P,t),q=b(x);let A=await be(String(q)),O=async r=>{if(typeof r!="number"&&typeof r!="string")throw new Error("Enter the number of matching requests.");let p=Number(r);if(!Number.isFinite(p))throw new Error("Please enter a number.");if(await be(String(Math.round(p)))!==A)throw new Error("That count does not match the filtered log output.");return!0},h=Sn`
    <div class="mb-3">
      <h2 id="traffic-audit-for-orbit-commerce">Traffic audit for Orbit Commerce</h2>
      <p>
        Orbit Commerce ingests a consolidated application log that captures every inbound HTTP request. You are on-call
        for the reliability team and must quantify a burst of traffic to verify capacity assumptions. The log format is:
      </p>
      <pre
        class="bg-light p-3 rounded"
      ><code>2024-04-17T14:23:11Z GET /api/catalog/items status=200 bytes=32844 rt=245ms cluster=use1 referer="https://console.orbit.example.com" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 14_6)"</code></pre>
      <p>
        Each line contains the UTC timestamp, HTTP method, request path, status code, response size in bytes, latency in
        milliseconds, cluster label, referer, and user agent.
      </p>
      <h3>Your shell task</h3>
      <ol>
        <li>Download and decompress (if needed) the log file.</li>
        <li>
          Filter for <strong>${x.method}</strong> requests whose path starts with
          <code>${x.pathPrefix}</code>.
        </li>
        <li>
          Restrict the results to the <strong>${x.cluster}</strong> cluster on
          <strong>${x.weekday}</strong>s between <strong>${x.startHour}:00</strong> and
          <strong>${x.endHour}:00</strong> UTC.
        </li>
        <li>Count requests that completed successfully (status codes 200–299).</li>
        <li>Report the exact count.</li>
      </ol>
      <p>
        Download the traffic log:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(T,`${a}.log`)}>
          ${a}.log
        </button>
      </p>
      <label for="${a}" class="form-label">
        How many successful ${x.method} requests for ${x.label} met the filters above?
      </label>
      <input class="form-control" id="${a}" name="${a}" type="number" required />
      <p class="text-muted">
        Use shell tools such as <code>grep</code>, <code>awk</code>, <code>cut</code>, and <code>wc</code>.
      </p>
    </div>
  `;return{id:a,title:m,weight:u,question:h,answer:O}}var st,ct=F(()=>{"use strict";st=J(H(),1);ee();ye();W()});var ut={};B(ut,{default:()=>_n});import{html as jn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function _n({user:d,weight:u=1}){let a="q-shell-log-download-errors",m="Shell: Quantify download failures",t=(0,lt.default)(`${d.email}#${a}`),y=[{path:"/download/report",method:"GET"},{path:"/download/invoice",method:"GET"},{path:"/download/snapshot",method:"GET"},{path:"/download/statement",method:"GET"},{path:"/api/catalog/items",method:"GET"},{path:"/api/orders",method:"POST"},{path:"/api/customers",method:"PATCH"},{path:"/api/shipments/manifest",method:"POST"}],l=["use1","use2","euw2","aps1","aps2","saf1"],e=["-","https://partners.orbit.example.com","https://console.orbit.example.com","https://finance.orbit.example.com","https://dash.orbit.example.com"],o=["Mozilla/5.0 (Windows NT 10.0; Win64; x64)","Mozilla/5.0 (X11; Linux x86_64)","curl/8.6.0","OrbitSync/1.8 (+https://orbit.example.com)","node-fetch/3.3"],i=(r,p)=>Math.floor(t()*(p-r+1))+r,s=(r,p)=>new Date(r.getTime()+t()*(p.getTime()-r.getTime())),n=[],g=new Date("2024-05-01T00:00:00Z"),c=new Date("2024-05-31T23:59:59Z"),C=({date:r,method:p,path:E,status:$,bytes:R,latency:N,cluster:I,referer:L,agent:M})=>({date:r,method:p,path:E,status:$,bytes:R,latency:N,cluster:I,referer:L,agent:M}),D=r=>{let p=r??f(y,t),E=s(g,c),$=t(),R;$>.9?R=i(500,504):$>.6?R=i(400,429):R=i(200,299);let N=i(2e3,9e5),I=i(30,2200),L=f(l,t),M=f(e,t),v=f(o,t);return C({date:E,method:p.method,path:p.path,status:R,bytes:N,latency:I,cluster:L,referer:M,agent:v})};for(let r=0;r<11e3;r++)n.push(D());let P=[{referer:"https://finance.orbit.example.com",cluster:"aps1",pathPrefix:"/download/report",weekendOnly:!0,label:"finance reports from Asia-Pacific"},{referer:"https://partners.orbit.example.com",cluster:"use2",pathPrefix:"/download/invoice",weekendOnly:!1,label:"partner invoice downloads in US East 2"},{referer:"https://console.orbit.example.com",cluster:"euw2",pathPrefix:"/download/statement",weekendOnly:!0,label:"console statements in Europe West 2"}],k=[];for(let r of P)for(let p=0;p<45;p++){let E=s(g,c);if(r.weekendOnly){let I=(t()<.5?6:0)-E.getUTCDay();E.setUTCDate(E.getUTCDate()+I)}E.setUTCHours(i(0,23),i(0,59),i(0,59));let $=y.find(N=>N.method==="GET"&&N.path.startsWith(r.pathPrefix)),R=D($);R.date=E,R.status=t()>.4?i(400,429):i(500,503),R.cluster=r.cluster,R.referer=r.referer,k.push(R)}let j=n.concat(k),S=r=>{let p=r.getUTCDay();return p===0||p===6},w=r=>`${r.toISOString().slice(0,19)}Z`,_=j.map(({date:r,method:p,path:E,status:$,bytes:R,latency:N,cluster:I,referer:L,agent:M})=>`${w(r)} ${p} ${E} status=${$} bytes=${R} rt=${N}ms cluster=${I} referer="${L==="-"?"-":L}" agent="${M}"`).join(`
`),T=new Blob([_],{type:"text/plain"}),b=r=>j.filter(({method:p,path:E,status:$,cluster:R,referer:N,date:I})=>!(p!=="GET"||!E.startsWith(r.pathPrefix)||R!==r.cluster||N!==r.referer||$<400||$>=500||r.weekendOnly&&!S(I))).reduce((p,E)=>p+E.bytes,0),x,q=0;for(;!x||q===0;)x=f(P,t),q=b(x);let A=async r=>{let p=Number(r);if(!Number.isFinite(p))throw new Error("Enter the total number of bytes.");if(Math.round(p)!==q)throw new Error("Total bytes do not match the filtered log output.");return!0},O=x.weekendOnly?"weekend traffic only":"all days",h=jn`
    <div class="mb-3">
      <h2 id="download-error-analysis-for-orbit-commerce">Download error analysis for Orbit Commerce</h2>
      <p>
        Finance and partner teams reported that file downloads occasionally fail. You have been asked to audit the HTTP
        access logs to quantify the impact. Each log line contains timestamp (UTC), method, path, status code, bytes
        transferred, response time, cluster, referer, and user agent.
      </p>
      <h3>Your shell task</h3>
      <ol>
        <li>Download the combined log file.</li>
        <li>
          Filter for <strong>GET</strong> requests whose paths begin with <code>${x.pathPrefix}</code> in the
          <strong>${x.cluster}</strong> cluster.
        </li>
        <li>Keep only requests referred from <strong>${x.referer}</strong> and consider ${O}.</li>
        <li>Count <strong>4xx</strong> client errors and sum the <code>bytes</code> field for those failures.</li>
        <li>Report the total bytes transferred in failed attempts.</li>
      </ol>
      <p>
        Download the traffic log:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(T,`${a}.log`)}>
          ${a}.log
        </button>
      </p>
      <label for="${a}" class="form-label">
        What is the total number of bytes served with 4xx responses for ${x.label}?
      </label>
      <input class="form-control" id="${a}" name="${a}" type="number" required />
      <p class="text-muted">
        Familiar tools: <code>rg</code>, <code>grep</code>, <code>awk</code>, <code>cut</code>, <code>tr</code>,
        <code>paste</code>, <code>bc</code>.
      </p>
    </div>
  `;return{id:a,title:m,weight:u,question:h,answer:A}}var lt,dt=F(()=>{"use strict";lt=J(H(),1);ee();W()});var mt={};B(mt,{default:()=>kn});import{html as Tn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function kn({user:d,weight:u=1}){let a="q-openrefine-supplier-spend",m="OpenRefine: Supplier spend consolidation",t=(0,gt.default)(`${d.email}#${a}`),y=[{canonical:"Astra Supplies",variants:["Astra Supplies","AstraSupply","Astra-Supplies","Astra suppl.","Astra Spp"]},{canonical:"Nova Packaging",variants:["Nova Packaging","Nova Packg.","Nova-Packaging","Novapackaging","NovaPack"]},{canonical:"Lumen Analytics",variants:["Lumen Analytics","Lumen-Analytics","Lumen Analytix","LumenAnalytics","LumenAnalytic"]},{canonical:"Vertex Logistics",variants:["Vertex Logistics","VertexLogistics","Vertex Log.","Vertex-Logistics","Vtx Logistics"]},{canonical:"Helios Robotics",variants:["Helios Robotics","Helios-Robotics","Helios Robotix","HeliosRobotics","HELIOS ROBOTICS"]},{canonical:"Zenith Components",variants:["Zenith Components","Zenith-Components","Zenith Component","ZenithComponents","Zenith Comp."]}],l=["Hardware","Software","Logistics","Professional Services","Facility","Cloud"],e=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),o=[["invoice_id","supplier_name","category","invoice_date","status","amount_usd","comment"]],i=[],s=(w,_)=>new Date(w.getTime()+t()*(_.getTime()-w.getTime())),n=w=>`${" ".repeat(Math.floor(t()*2))}${w}${" ".repeat(Math.floor(t()*2))}`,g=520;for(let w=0;w<g;w++){let _=f(y,t),T=f(l,t),b=t(),x=b>.8?"Pending":b>.65?"On Hold":b>.55?"Rejected":"Approved",q=Math.round((t()*9500+500)*100)/100,A=s(new Date("2024-01-01T00:00:00Z"),new Date("2024-09-30T00:00:00Z")),O=`INV-${String(Math.floor(t()*9e5)+1e5)}`,h=["vendor submitted via portal","match to PO required","price variance escalated","three-way match complete","pending shipping confirmation","requires VAT documentation"],r=t()<.6?`$${e.format(q)}`:`USD ${e.format(q).replace(",",t()<.4?",":", ")}`;o.push([O,n(f(_.variants,t)),n(T),n(A.toISOString().split("T")[0]),n(x),n(r),n(`${f(h,t)}; cost center ${Math.floor(t()*20)+100}`)]),i.push({invoiceId:O,supplier:_.canonical,category:T,status:x,amount:q}),t()<.08&&o.push([O,n(f(_.variants,t)),n(T),n(A.toISOString().split("T")[0]),n(x),n(r),n("duplicate submit; consolidate in close process")])}let c=o.map(w=>w.map(_=>`"${String(_).replace(/"/g,'""')}"`).join(",")).join(`
`),C=new Blob([c],{type:"text/csv"}),D=f(y,t).canonical,P=f(l,t),k=i.filter(({supplier:w,category:_,status:T})=>w===D&&_===P&&T==="Approved").reduce((w,_)=>w+_.amount,0),j=async w=>{typeof w=="string"&&(w=w.replace(/[,\s$]/g,""));let _=Number(w);if(!Number.isFinite(_))throw new Error("Please enter the supplier spend in USD.");if(Math.abs(_-k)>.1)throw new Error("Spend total does not match the cleaned dataset.");return!0},S=Tn`
    <div class="mb-3">
      <h2 id="supplier-spend-normalisation-for-orbit-commerce">Supplier spend normalisation for Orbit Commerce</h2>
      <p>
        The procurement operations team exported invoices from their ERP into CSV, but supplier names appear with many
        variations (punctuation differences, abbreviations, inconsistent casing) and duplicates exist where invoices
        were resubmitted. To complete the month-end spend reconciliation you must clean the data using OpenRefine.
      </p>
      <h3>Dataset fields</h3>
      <ul>
        <li><strong>invoice_id</strong>: may be duplicated when vendors resubmitted paperwork.</li>
        <li><strong>supplier_name</strong>: inconsistent casing, punctuation, or abbreviations.</li>
        <li><strong>category</strong>: spend category.</li>
        <li><strong>invoice_date</strong>: ISO date string.</li>
        <li><strong>status</strong>: Approved, Pending, Rejected, or On Hold.</li>
        <li><strong>amount_usd</strong>: currency text with USD prefixes, symbols, or spacing issues.</li>
        <li><strong>comment</strong>: free-form notes.</li>
      </ul>
      <h3>Workflow in OpenRefine</h3>
      <ol>
        <li>Import the CSV and trim whitespace on textual columns.</li>
        <li>
          Cluster <strong>supplier_name</strong> using key collision and nearest-neighbour methods, merging variants
          into canonical names.
        </li>
        <li>
          Remove duplicate invoices by <strong>invoice_id</strong>, keeping the row that contains the cleanest notes
          (you can use facets to pick the first entry).
        </li>
        <li>
          Clean <strong>amount_usd</strong> by stripping currency strings and converting to numbers (e.g. via GREL:
          <code>cells["amount_usd"].value.replace(/[^0-9.]/, "")</code>).
        </li>
        <li>
          Filter rows to <strong>${D}</strong> in the <strong>${P}</strong> category with
          status <strong>Approved</strong>.
        </li>
        <li>Compute the total spend in USD.</li>
      </ol>
      <p>
        Download the invoice export:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(C,`${a}.csv`)}>
          ${a}.csv
        </button>
      </p>
      <label for="${a}" class="form-label">
        What is the total Approved spend (USD) for ${D} in the ${P} category after cleaning?
      </label>
      <input class="form-control" id="${a}" name="${a}" required />
    </div>
  `;return{id:a,title:m,weight:u,question:S,answer:j}}var gt,pt=F(()=>{"use strict";gt=J(H(),1);ee();W()});var ht={};B(ht,{default:()=>$n});import{html as Cn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function $n({user:d,weight:u=1}){let a="q-json-sensor-rollup",m="JSON: Sensor roll-up analytics",t=(0,ft.default)(`${d.email}#${a}`),y=["Plant-01","Plant-02","Plant-03","Lab-East","Lab-West","Depot-North","Depot-South"],l=["boiler","compressor","chiller","condenser","exchange","pump"],e=["ok","warning","maintenance","offline"],o=[],i=[],s=(b,x)=>Math.floor(t()*(x-b+1))+b,n=(b,x,q=2)=>{let A=10**q;return Math.round((b+t()*(x-b))*A)/A},g=(b,x)=>new Date(b.getTime()+t()*(x.getTime()-b.getTime())),c=new Date("2024-06-01T00:00:00Z"),C=new Date("2024-08-31T23:59:59Z"),D=480;for(let b=0;b<D;b++){let x=f(y,t),q=f(l,t),A=`${q}-${String(s(1,18)).padStart(3,"0")}`,O=g(c,C),h=f(e,t),r=n(45,95,2),p=t()<.25,E=p?Math.round((r*9/5+32)*100)/100:r,$=p?"F":"C",R=n(95,125,2),N=n(25,85,1),I={x:n(.05,.6,3),y:n(.05,.6,3),z:n(.05,.6,3)},L={site:x,device:A,captured_at:O.toISOString(),status:h,metrics:{temperature:{value:E,unit:$},pressure:{value:R,unit:"kPa"},vibration:I},environmental:{humidity:{value:N,unit:"%"},airflow:n(18,40,2)},notes:{operator:`shift-${s(1,5)}`,calibration_due:g(new Date("2024-09-01T00:00:00Z"),new Date("2024-12-31T00:00:00Z")).toISOString()}};o.push({site:x,deviceType:q,capturedAt:O,status:h,temperatureC:r,temperatureUnit:$,skip:h==="maintenance"||h==="offline",payload:L}),i.push(JSON.stringify(L))}let P=new Blob([i.join(`
`)],{type:"application/jsonl"}),k={},j=[];for(;!j.length;){k.site=f(y,t),k.deviceType=f(l,t);let b=g(c,C),x=new Date(b.getTime()+s(5,15)*24*60*60*1e3);k.start=b<C?b:c,k.end=x<C?x:C,j=o.filter(({site:q,deviceType:A,capturedAt:O,skip:h})=>q===k.site&&A===k.deviceType&&!h&&O.getTime()>=k.start.getTime()&&O.getTime()<=k.end.getTime())}let S=j.reduce((b,x)=>b+x.temperatureC,0)/j.length,w=async b=>{typeof b=="string"&&(b=b.replace(/[^\d.-]/g,""));let x=Number(b);if(!Number.isFinite(x))throw new Error("Enter the average temperature in \xB0C.");if(Math.abs(x-S)>.05)throw new Error("Average temperature does not match cleaned data.");return!0},_=b=>b.toISOString().replace(".000Z","Z").replace(/T/," "),T=Cn`
    <div class="mb-3">
      <h2 id="sensor-rollup-for-thermal-watch">Sensor roll-up for ThermalWatch</h2>
      <p>
        ThermalWatch aggregates IoT telemetry from industrial plants. Each device emits a JSON document per minute with
        nested metrics. Operators need a cleaned dataset to monitor temperature drift by equipment type and site.
      </p>
      <p>
        Unfortunately, older firmware reports some temperatures in Fahrenheit while the newer firmware uses Celsius, and
        maintenance events are logged even when the sensor is offline. You must build a script (or use tools such as
        <code>jq</code>, <code>ijson</code>, or pandas) to compute a normalised average temperature for a specific
        device family.
      </p>
      <h3>Steps</h3>
      <ol>
        <li>Stream the JSONL file to avoid loading it fully into memory.</li>
        <li>
          Filter to <strong>${k.site}</strong> and devices whose id starts with
          <strong>${k.deviceType}</strong>.
        </li>
        <li>
          Restrict the time window to <strong>${_(k.start)} UTC</strong> through
          <strong>${_(k.end)} UTC</strong>.
        </li>
        <li>Exclude records where <code>status</code> is <code>maintenance</code> or <code>offline</code>.</li>
        <li>Convert all temperature readings to Celsius before aggregating.</li>
        <li>Compute the average temperature to two decimal places.</li>
      </ol>
      <p>
        Download the sensor feed:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(P,`${a}.jsonl`)}>
          ${a}.jsonl
        </button>
      </p>
      <label for="${a}" class="form-label">
        What is the average temperature in °C for ${k.deviceType} devices at ${k.site} within the
        specified window?
      </label>
      <input class="form-control" id="${a}" name="${a}" required />
      <p class="text-muted">Round to two decimal places.</p>
    </div>
  `;return{id:a,title:m,weight:u,question:T,answer:w}}var ft,bt=F(()=>{"use strict";ft=J(H(),1);ee();W()});var vt={};B(vt,{default:()=>On});import{en as An,Faker as Dn}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as In}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function On({user:d,weight:u=1}){let a="q-json-customer-flatten",m="JSON: Flatten nested customer orders",t=(0,yt.default)(`${d.email}#${a}`),y=new Dn({locale:[An],seed:Math.round(t()*1e6)}),l=["North America","Europe","Asia Pacific","Latin America"],e=["Enterprise","Growth","SMB"],o=["Marketplace","Direct","Reseller","App"],i=["Analytics","Security","Collaboration","Commerce","Infrastructure"],s=[],n=[],g=(q,A)=>Math.floor(t()*(A-q+1))+q,c=(q,A)=>new Date(q.getTime()+t()*(A.getTime()-q.getTime())),C=new Date("2024-01-01T00:00:00Z"),D=new Date("2024-09-30T23:59:59Z"),P=180;for(let q=0;q<P;q++){let A=f(l,t),O=f(e,t),h=`CUST-${String(g(1e5,999999))}`,r=[],p=g(1,5);for(let $=0;$<p;$++){let R=`ORD-${String(g(1e5,999999))}`,N=c(C,D).toISOString(),I=f(o,t),L=[],M=g(1,4);for(let v=0;v<M;v++){let z=f(i,t),Z=g(1,12),V=g(250,4500);L.push({sku:`SKU-${String(g(1e3,9999))}`,category:z,channel:I,quantity:Z,unit_price:V,discount_pct:t()<.35?g(5,20):0})}r.push({order_id:R,order_date:N,channel:I,items:L})}let E={customer_id:h,company:y.company.name(),region:A,segment:O,orders:r};s.push(E),n.push(JSON.stringify(E))}let k=new Blob([n.join(`
`)],{type:"application/jsonl"}),j={region:f(l,t),category:f(i,t),channel:f(o,t)},S=c(C,D),w=new Date(S.getTime()+g(20,60)*24*60*60*1e3);j.start=S,j.end=w<D?w:D;let _=0;if(s.forEach(q=>{q.region===j.region&&q.orders.forEach(A=>{let O=new Date(A.order_date);O<j.start||O>j.end||A.items.forEach(h=>{h.category===j.category&&h.channel===j.channel&&(_+=h.quantity)})})}),_===0){let q=f(s,t),A=f(q.orders,t),O=f(A.items,t);j.region=q.region,j.category=O.category,j.channel=O.channel;let h=new Date(A.order_date);j.start=new Date(h.getTime()-10080*60*1e3),j.end=new Date(h.getTime()+336*60*60*1e3),_=0,s.forEach(r=>{r.region===j.region&&r.orders.forEach(p=>{let E=new Date(p.order_date);E<j.start||E>j.end||p.items.forEach($=>{$.category===j.category&&$.channel===j.channel&&(_+=$.quantity)})})})}let T=async q=>{let A=Number(q);if(!Number.isFinite(A))throw new Error("Enter the total quantity.");if(A!==_)throw new Error("Quantity does not match the flattened dataset.");return!0},b=q=>q.toISOString().split("T")[0],x=In`
    <div class="mb-3">
      <h2 id="customer-order-flattening-for-slingshot">Customer order flattening for Slingshot Cloud</h2>
      <p>
        Slingshot Cloud combines marketplace, reseller, and direct orders into JSON records per customer. Each line in
        the JSONL export contains a customer with nested orders and line items. To answer a product analytics request
        you must flatten these objects.
      </p>
      <h3>Goal</h3>
      <p>
        Compute the total quantity of <strong>${j.category}</strong> items sold through the
        <strong>${j.channel}</strong> channel to customers in <strong>${j.region}</strong> between
        <strong>${b(j.start)}</strong> and <strong>${b(j.end)}</strong>.
      </p>
      <h3>Recommended workflow</h3>
      <ol>
        <li>Read the JSONL stream (use Python <code>ijson</code>, <code>jq</code>, or Node streams).</li>
        <li>Explode the <code>orders</code> array, emitting one row per <code>order.items</code> element.</li>
        <li>Filter by region, channel, category, and order date.</li>
        <li>Sum the <code>quantity</code> field.</li>
      </ol>
      <p>
        Download the customer order feed:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>U(k,`${a}.jsonl`)}>
          ${a}.jsonl
        </button>
      </p>
      <label for="${a}" class="form-label"> What is the total quantity matching the criteria above? </label>
      <input class="form-control" id="${a}" name="${a}" type="number" required />
    </div>
  `;return{id:a,title:m,weight:u,question:x,answer:T}}var yt,wt=F(()=>{"use strict";yt=J(H(),1);ee();W()});var St={};B(St,{default:()=>Mn});import*as te from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm";import{html as Rn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Mn({user:d,weight:u=1}){let a="q-duckdb-inventory-turnover",m="DuckDB: Inventory turnover diagnostics",t=(0,xt.default)(`${d.email}#${a}`),y=await qt.connect(),l=["RTP-1","RTP-2","AMS-1","SIN-2","LHR-1","DFW-3"],e=["Electronics","Spare Parts","Perishables","Packaging","Calibration","Finished Goods"],o=[];e.forEach((r,p)=>{for(let E=0;E<8;E++)o.push({sku:`SKU-${p+1}${String(E).padStart(2,"0")}`,category:r})});let i=["INBOUND","OUTBOUND","ADJUSTMENT"],s=["add","remove"],n=["normal","cycle_count","scrap","vendor_return"];await y.query(`
    CREATE TABLE inventory_movements (
      movement_id VARCHAR,
      sku VARCHAR,
      location VARCHAR,
      movement_type VARCHAR,
      quantity INTEGER,
      unit_cost DECIMAL(10,2),
      adjustment_direction VARCHAR,
      quality_flag VARCHAR,
      movement_date DATE
    );
  `),await y.query(`
    CREATE TABLE sku_attributes (
      sku VARCHAR,
      category VARCHAR,
      safety_stock INTEGER,
      lead_time_days INTEGER
    );
  `);let g=[],c=[],C=(r,p)=>Math.floor(t()*(p-r+1))+r,D=(r,p)=>new Date(r.getTime()+t()*(p.getTime()-r.getTime())),P=new Date("2024-01-01T00:00:00Z"),k=new Date("2024-07-31T00:00:00Z");o.forEach(({sku:r,category:p})=>{c.push({sku:r,category:p,safety_stock:C(40,160),lead_time_days:C(7,35)})});for(let r of c)await y.query(`INSERT INTO sku_attributes VALUES ('${r.sku}', '${r.category}', ${r.safety_stock}, ${r.lead_time_days});`);let j=720;for(let r=0;r<j;r++){let p=f(o,t),E=f(l,t),$=f(i,t),R=C(5,140),N=Math.round((t()*120+25)*100)/100,I=$==="ADJUSTMENT"?f(s,t):null,L=$==="ADJUSTMENT"?f(n,t):"normal",M=D(P,k),v={movement_id:`MV-${String(r+1).padStart(4,"0")}`,sku:p.sku,category:p.category,location:E,movement_type:$,quantity:R,unit_cost:N,adjustment_direction:I,quality_flag:L,movement_date:M};g.push(v),await y.query(`INSERT INTO inventory_movements VALUES (
        '${v.movement_id}',
        '${v.sku}',
        '${v.location}',
        '${v.movement_type}',
        ${v.quantity},
        ${v.unit_cost},
        ${v.adjustment_direction?`'${v.adjustment_direction}'`:"NULL"},
        '${v.quality_flag}',
        '${v.movement_date.toISOString().split("T")[0]}'
      );`)}let S=f(l,t),w=f(e,t),_=D(P,k),T=new Date(_.getTime()+C(30,70)*24*60*60*1e3),b=g.filter(r=>r.location===S&&r.category===w&&r.movement_date>=_&&r.movement_date<=T);if(!b.length||!b.some(r=>r.movement_type==="INBOUND")){let r=f(g,t);r.location=S,r.category=w}let x=()=>{let r=g.filter(v=>v.location===S&&v.category===w&&v.movement_date>=_&&v.movement_date<=T),p=r.filter(v=>v.movement_type==="INBOUND"),E=r.filter(v=>v.movement_type==="OUTBOUND"),$=r.filter(v=>v.movement_type==="ADJUSTMENT"),R=new Set(r.map(v=>v.sku)),N=p.reduce((v,z)=>v+z.quantity,0),I=E.reduce((v,z)=>v+z.quantity,0),L=$.reduce((v,z)=>v+(z.adjustment_direction==="remove"?-z.quantity:z.quantity),0),M=N===0?0:p.reduce((v,z)=>v+z.quantity*z.unit_cost,0)/N;return{sku_count:R.size,total_inbound:N,total_outbound:I,adjustment_net:L,net_quantity:N-I+L,avg_inbound_unit_cost:M}},q=x();(q.total_inbound===0||q.sku_count===0)&&(q=x());let A=async r=>{try{let E=(await y.query(r)).toArray().map(I=>I.toJSON());if(E.length!==1)throw new Error("Query should return exactly one row.");let $=E[0],R=["sku_count","total_inbound","total_outbound","net_quantity","avg_inbound_unit_cost"];for(let I of R)if(!(I in $))throw new Error(`Missing column: ${I}`);let N=.01;if(Number($.sku_count)!==q.sku_count)throw new Error("Incorrect sku_count.");if(Number($.total_inbound)!==q.total_inbound)throw new Error("Incorrect total_inbound.");if(Number($.total_outbound)!==q.total_outbound)throw new Error("Incorrect total_outbound.");if(Number($.net_quantity)!==q.net_quantity)throw new Error("Incorrect net_quantity.");if(Math.abs(Number($.avg_inbound_unit_cost)-q.avg_inbound_unit_cost)>N)throw new Error("avg_inbound_unit_cost outside tolerance.");return!0}catch(p){throw new Error(`Query error: ${p.message}`)}},O=r=>r.toISOString().split("T")[0],h=Rn`
    <div class="mb-3">
      <h2 id="inventory-turnover-review">Inventory turnover review for Orbit Fulfillment</h2>
      <p>
        The supply chain analytics team needs to summarise warehouse movements for targeted audits. You have access to a
        DuckDB instance pre-loaded with two tables:
      </p>
      <ul>
        <li>
          <strong>inventory_movements</strong>: movement_id, sku, location, movement_type, quantity, unit_cost,
          adjustment_direction, quality_flag, movement_date
        </li>
        <li><strong>sku_attributes</strong>: sku, category, safety_stock, lead_time_days</li>
      </ul>
      <p>
        Build a DuckDB query that focuses on <strong>${w}</strong> SKUs in the
        <strong>${S}</strong> warehouse between <strong>${O(_)}</strong> and
        <strong>${O(T)}</strong> (inclusive).
      </p>
      <h3>Your query must return exactly one row with these columns:</h3>
      <ul>
        <li><code>sku_count</code>: count of distinct SKUs.</li>
        <li><code>total_inbound</code>: sum of inbound quantities.</li>
        <li><code>total_outbound</code>: sum of outbound quantities.</li>
        <li>
          <code>net_quantity</code>: inbound − outbound ± adjustments (treat
          <code>adjustment_direction = 'remove'</code> as negative).
        </li>
        <li>
          <code>avg_inbound_unit_cost</code>: weighted average unit cost of inbound movements in the window (0 if none).
        </li>
      </ul>
      <p>
        Ignore adjustment rows where <code>quality_flag = 'scrap'</code>; they represent write-offs already accounted
        for elsewhere. Feel free to use CTEs to structure your answer.
      </p>
      <label for="${a}" class="form-label">Enter a DuckDB SQL query that returns the required metrics:</label>
      <textarea class="form-control font-monospace text-bg-dark" rows="10" id="${a}" name="${a}"></textarea>
      <p class="text-muted">Open the browser console to inspect query output.</p>
    </div>
  `;return{id:a,title:m,weight:u,question:h,answer:A}}var xt,Pn,ve,Nn,Ln,zn,qt,Et=F(async()=>{"use strict";xt=J(H(),1);W();Pn=te.getJsDelivrBundles(),ve=await te.selectBundle(Pn),Nn=URL.createObjectURL(new Blob([`importScripts("${ve.mainWorker}");`],{type:"text/javascript"})),Ln=new Worker(Nn),zn=new te.ConsoleLogger,qt=new te.AsyncDuckDB(zn,Ln);await qt.instantiate(ve.mainModule,ve.pthreadWorker)});var Tt={};B(Tt,{default:()=>Wn});import*as ne from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm";import{en as Fn,Faker as Un}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as Vn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Wn({user:d,weight:u=1}){let a="q-duckdb-engagement-cohorts",m="DuckDB: Engagement cohort analysis",t=(0,jt.default)(`${d.email}#${a}`),y=new Un({locale:[Fn],seed:Math.round(t()*1e6)}),l=await _t.connect();await l.query(`
    CREATE TABLE user_profiles (
      user_id VARCHAR,
      signup_date DATE,
      cohort_month DATE,
      country VARCHAR,
      plan VARCHAR
    );
  `),await l.query(`
    CREATE TABLE user_events (
      user_id VARCHAR,
      event_date DATE,
      event_type VARCHAR,
      minutes_spent INTEGER,
      feature VARCHAR
    );
  `);let e=["United States","Canada","Germany","United Kingdom","India","Australia","Singapore"],o=["Free","Professional","Enterprise"],i=["session","workflow_run","export","collaboration","admin_action"],s=["dashboard","automation","insights","api","billing","governance"],n=(v,z)=>Math.floor(t()*(z-v+1))+v,g=(v,z)=>new Date(v.getTime()+t()*(z.getTime()-v.getTime())),c=[],C=[],D=new Date("2023-11-01T00:00:00Z"),P=new Date("2024-05-31T23:59:59Z"),k=520;for(let v=0;v<k;v++){let z=g(D,P),Z=new Date(Date.UTC(z.getUTCFullYear(),z.getUTCMonth(),1)),V=`user_${y.string.alphanumeric({length:10}).toLowerCase()}`,Y={user_id:V,signup_date:z,cohort_month:Z,country:f(e,t),plan:f(o,t)};c.push(Y),await l.query(`INSERT INTO user_profiles VALUES (
        '${Y.user_id}',
        '${Y.signup_date.toISOString().split("T")[0]}',
        '${Y.cohort_month.toISOString().split("T")[0]}',
        '${Y.country}',
        '${Y.plan}'
      );`);let ae=n(1,6);for(let Q=0;Q<ae;Q++){let le=new Date(Date.UTC(2023,10+Q,1));if(le>new Date("2024-08-01T00:00:00Z"))break;let Ft=n(3,12);for(let xe=0;xe<Ft;xe++){let Ut=new Date(Date.UTC(le.getUTCFullYear(),le.getUTCMonth(),n(1,28))),oe={user_id:V,event_date:Ut,event_type:f(i,t),minutes_spent:n(2,90),feature:f(s,t)};C.push(oe),await l.query(`INSERT INTO user_events VALUES (
            '${oe.user_id}',
            '${oe.event_date.toISOString().split("T")[0]}',
            '${oe.event_type}',
            ${oe.minutes_spent},
            '${oe.feature}'
          );`)}}}let j=Array.from(new Set(c.map(v=>v.cohort_month.toISOString().split("T")[0]))).map(v=>new Date(v)),S=f(j,t),w=f(o,t),_=f(e,t),T=new Date(Date.UTC(2024,n(4,7),1)),b=()=>new Set(c.filter(v=>v.cohort_month.getTime()===S.getTime()&&v.plan===w&&v.country===_).map(v=>v.user_id)),x=b();x.size===0&&(_=c[n(0,c.length-1)].country,x=b());let q=T,A=new Date(Date.UTC(q.getUTCFullYear(),q.getUTCMonth()+1,1)),O=new Set,h=0,r=0;C.forEach(v=>{x.has(v.user_id)&&(v.event_date<q||v.event_date>=A||v.event_type==="session"&&(O.add(v.user_id),h+=1,r+=v.minutes_spent))});let p=x.size,E=O.size,$=E===0?0:h/E,R=E===0?0:r/E,N=p===0?0:E/p,I=async v=>{try{let Z=(await l.query(v)).toArray().map(Q=>Q.toJSON());if(Z.length!==1)throw new Error("Query should return exactly one row.");let V=Z[0],Y=["cohort_users","retained_users","active_rate","avg_sessions_per_user","avg_minutes_per_user"];for(let Q of Y)if(!(Q in V))throw new Error(`Missing column ${Q}`);let ae=.01;if(Number(V.cohort_users)!==p)throw new Error("Incorrect cohort_users.");if(Number(V.retained_users)!==E)throw new Error("Incorrect retained_users.");if(Math.abs(Number(V.active_rate)-N)>ae)throw new Error("active_rate out of tolerance.");if(Math.abs(Number(V.avg_sessions_per_user)-$)>ae)throw new Error("avg_sessions_per_user out of tolerance.");if(Math.abs(Number(V.avg_minutes_per_user)-R)>ae)throw new Error("avg_minutes_per_user out of tolerance.");return!0}catch(z){throw new Error(`Query error: ${z.message}`)}},L=v=>v.toLocaleDateString("en-US",{year:"numeric",month:"long",timeZone:"UTC"}),M=Vn`
    <div class="mb-3">
      <h2 id="engagement-cohort-analysis">Engagement cohort analysis for Prism Analytics</h2>
      <p>Prism Analytics wants to understand activation for specific cohorts. You have two DuckDB tables:</p>
      <ul>
        <li><strong>user_profiles</strong>: user_id, signup_date, cohort_month (first of month), country, plan</li>
        <li><strong>user_events</strong>: user_id, event_date, event_type, minutes_spent, feature</li>
      </ul>
      <p>
        Build a query for the <strong>${L(S)}</strong> cohort of
        <strong>${w}</strong> users in <strong>${_}</strong>. Measure engagement during
        <strong>${L(T)}</strong>.
      </p>
      <h3>Your result must include exactly one row with:</h3>
      <ul>
        <li><code>cohort_users</code>: number of users in the cohort (after filtering by plan and country).</li>
        <li><code>retained_users</code>: users with at least one <code>session</code> event in the target month.</li>
        <li><code>active_rate</code>: retained_users ÷ cohort_users.</li>
        <li><code>avg_sessions_per_user</code>: average session events per retained user.</li>
        <li><code>avg_minutes_per_user</code>: average minutes across session events per retained user.</li>
      </ul>
      <p>Ignore users who churned before the month—they simply won't have events.</p>
      <label for="${a}" class="form-label">Enter a DuckDB SQL query that returns the required metrics:</label>
      <textarea class="form-control font-monospace text-bg-dark" rows="10" id="${a}" name="${a}"></textarea>
      <p class="text-muted">You can inspect the result in the browser console when you check your answer.</p>
    </div>
  `;return{id:a,title:m,weight:u,question:M,answer:I}}var jt,Bn,we,Gn,Hn,Jn,_t,kt=F(async()=>{"use strict";jt=J(H(),1);W();Bn=ne.getJsDelivrBundles(),we=await ne.selectBundle(Bn),Gn=URL.createObjectURL(new Blob([`importScripts("${we.mainWorker}");`],{type:"text/javascript"})),Hn=new Worker(Gn),Jn=new ne.ConsoleLogger,_t=new ne.AsyncDuckDB(Jn,Hn);await _t.instantiate(we.mainModule,we.pthreadWorker)});var $t={};B($t,{default:()=>Qn});import{html as Yn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Qn({user:d,weight:u=1}){let a="q-dbt-operations-dashboard",m="dbt: Operations performance mart",t=(0,Ct.default)(`${d.email}#${a}`),l=f([{name:"fulfillment",metrics:["delayed_shipments","ontime_percentage","avg_transit_days"],businessTerms:["shipment","carrier","warehouse","delivery","transit"]},{name:"inventory",metrics:["stockouts","avg_days_on_hand","cycle_accuracy"],businessTerms:["inventory","sku","cycle","stock","warehouse"]},{name:"returns",metrics:["rma_volume","percent_refunded","avg_processing_hours"],businessTerms:["return","rma","refund","restock","inspection"]},{name:"support",metrics:["sla_breaches","avg_handle_minutes","first_contact_resolution"],businessTerms:["ticket","agent","sla","queue","contact"]}],t),e=f(l.metrics,t),o=f(["daily","weekly"],t),i=f([14,30,45],t),n=f(["mart model","intermediate model"],t),g={"mart model":[{name:"uses_ref",pattern:/{{\s*ref\(/i,message:"Mart models should use {{ ref() }} for dependencies."},{name:"group_by",pattern:/\bgroup\s+by\b/i,message:"Mart models require grouping for aggregations."},{name:"order_by",pattern:/\border\s+by\b/i,message:"Mart models should order results for BI friendliness."}],"intermediate model":[{name:"uses_ref",pattern:/{{\s*ref\(/i,message:"Intermediate models should source data via {{ ref() }}."},{name:"cte",pattern:/\bwith\b/i,message:"Intermediate models should be structured with CTEs."}]},c={delayed_shipments:["case","delay","interval","count"],ontime_percentage:["count","case","%","ratio"],avg_transit_days:["avg","date_diff","datediff"],stockouts:["count","stockout","zero","quantity"],avg_days_on_hand:["avg","days_on_hand","inventory"],cycle_accuracy:["count","cycle","accuracy"],rma_volume:["count","rma"],percent_refunded:["sum","refund","amount"],avg_processing_hours:["avg","hour","timestamp"],sla_breaches:["case","sla","breach"],avg_handle_minutes:["avg","handle","minute"],first_contact_resolution:["count","resolution","first"]},C={daily:[/date_trunc\s*\(\s*'day'/i,/\b::date\b/i],weekly:[/date_trunc\s*\(\s*'week'/i,/\bextract\s*\(\s*week/i]},D=f(l.businessTerms,t),P=async j=>{let S=j.trim();if(!S)throw new Error("Provide a dbt SQL model.");if(!S.includes("{{"))throw new Error("Use Jinja templating ({{ }}) for dbt models.");for(let{pattern:_,message:T}of g[n])if(!_.test(S))throw new Error(T);if(!S.match(C[o][0])&&!S.match(C[o][1]))throw new Error(`Include ${o} date handling (e.g. date_trunc('${o}', ...) or EXTRACT).`);let w=c[e]||[];if(!w.some(_=>S.toLowerCase().includes(_.toLowerCase())))throw new Error(`Include logic related to ${e} (patterns like ${w.join(", ")}).`);if(!S.toLowerCase().includes(D.toLowerCase()))throw new Error(`Reference domain concepts such as "${D}" for the ${l.name} flow.`);if(!/where\s+.+\bdate\b.+(>=|between)/i.test(S))throw new Error(`Filter the dataset for the last ${i} days.`);if(!/select/i.test(S)||!/from/i.test(S))throw new Error("SQL must include SELECT and FROM clauses.");if(!/coalesce|ifnull|0\)/i.test(S))throw new Error("Handle missing values using COALESCE/IFNULL.");if(!/{{\s*config\s*\(/i.test(S))throw new Error("Add a {{ config(...) }} block to declare materialization and freshness.");return!0},k=Yn`
    <div class="mb-3">
      <h2 id="operations-performance-mart">Operations performance mart for Orbit Ops</h2>
      <p>
        Orbit Ops uses dbt to publish dashboards for operational leaders. You have been asked to build a
        <strong>${n}</strong> that powers the <strong>${l.name}</strong> dashboards. The team focuses
        on <strong>${e.replace("_"," ")}</strong> at a <strong>${o}</strong> grain covering the last
        <strong>${i} days</strong>.
      </p>
      <h3>Data sources</h3>
      <p>
        Upstream models expose staging tables (e.g. <code>stg_shipments</code>, <code>stg_returns</code>) with clean
        column names. You will build on top of these using {{ ref() }} and Jinja templating.
      </p>
      <h3>Your dbt model must:</h3>
      <ul>
        <li>Use <code>{{ config(...) }}</code> to declare materialization and freshness metadata.</li>
        <li>Reference upstream models via <code>{{ ref() }}</code> (and <code>{{ source() }}</code> if needed).</li>
        <li>Filter rows to the last ${i} days relative to <code>current_date</code>.</li>
        <li>Aggregate results at ${o} grain (use <code>date_trunc</code> or similar).</li>
        <li>
          Compute business-ready metrics for ${e.replace("_"," ")}; include logic referencing
          "${D}" and other domain terms.
        </li>
        <li>Handle NULLs with <code>coalesce</code> / <code>ifnull</code>.</li>
        <li>Return columns ready for BI consumption, ordered by date.</li>
      </ul>
      <p>
        Write your dbt SQL (with Jinja) below. You can assume a warehouse dialect compatible with Snowflake/BigQuery.
      </p>
      <label for="${a}" class="form-label">Paste your dbt model:</label>
      <textarea class="form-control font-monospace text-bg-dark" rows="12" id="${a}" name="${a}"></textarea>
      <p class="text-muted">Your answer is validated for structure and domain coverage.</p>
    </div>
  `;return{id:a,title:m,weight:u,question:k,answer:P}}var Ct,At=F(()=>{"use strict";Ct=J(H(),1);W()});var It={};B(It,{default:()=>Kn});import{diffWords as Xn}from"https://cdn.jsdelivr.net/npm/diff@7/+esm";import{html as Zn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Kn({user:d,weight:u=1}){let a="q-transcribe-tech-talk",m="Transcribe a reliability tech talk",t=(0,Dt.default)(`${d.email}#${a}`),y=Math.floor(t()*35)+18,l=Math.floor(t()*(ce.length-y-1)),e=l+y,o=ce[l][0],i=ce[e][1],s=ce.slice(l,e+1).map(([,,c])=>c).join(`
`),n=async c=>{let D=Xn(ot(s),c,{ignoreCase:!0}).filter(({added:k,removed:j})=>k||j).reduce((k,j)=>k+(j.count||0),0),P=Math.ceil(y/4);if(D>P)throw new Error(`Detected ${D} differences; expected at most ${P}.`);return!0},g=Zn`
    <div class="mb-3">
      <h2 id="transcribe-reliability-review">Transcribe a reliability review segment</h2>
      <p>
        You're assisting the <strong>Orbit Ops</strong> media team. They recorded a public YouTube talk on incident
        postmortems and want the transcript for a highlight reel. Focus on the portion of the talk between
        <strong>${o}</strong> and <strong>${i}</strong> seconds.
      </p>
      <ol>
        <li>Download the video audio (or use <code>yt-dlp</code> to clip the required timestamps).</li>
        <li>
          Generate a transcript with tools like <code>ffmpeg</code> + <code>whisper</code> or
          <code>faster-whisper</code>.
        </li>
        <li>Lightly proofread to correct technical vocabulary.</li>
      </ol>
      <p>
        Video link:
        <a href="https://youtu.be/NRntuOJu4ok" target="_blank" rel="noopener">Mystery Story Audiobook</a>
        (Orbit Ops used this track for their narration exercise).
      </p>
      <label for="${a}" class="form-label"> Paste the transcript for ${o}–${i} seconds: </label>
      <textarea class="form-control" rows="8" id="${a}" name="${a}"></textarea>
      <p class="text-muted">Minor punctuation differences are fine; keep spelling accurate.</p>
    </div>
  `;return{id:a,title:m,weight:u,question:g,answer:n}}var Dt,ce,Ot=F(()=>{"use strict";Dt=J(H(),1);ye();ce=[[.1,2.9," Zvpebjnirf unq n cvengvat tnzr bs ivrjvat ryrcunagf."],[3.2,7.4," Gubhtu V pnerq gung ryrzrag, zl uhzna zrzbel oryvrirq nyfb va ubyqvat anzrf naq fgehpngvat frevbhfybjf."],[7.8,12.4," Gung'f ubj guvf pbzcyrgryl snyvmrq ynfg cneg bs gur cnegvphyne punenpgvpnyyl naq fubg zrnaf."],[12.8,17.2," Gbb znal cnegf bs gur pbeare unir orra fhccbfrq ol gung iruvpyr, tvirvat vg n cynva yvggyr culfvpny srzbe."],[17.9,22.1," Gung'f ubj Zvenaqn nyfb sbhaq uvzfrys va cebprff, nzbat gur nzbatyrff pnhtug naq pbapbeqvat yvarf."],[22.4,28.1," N jurry bs pbapbeqvat naq qernzf yvxr n jbeq ynaq vaibyirq gung tenagrq zrzcbarf bs n qbpgbef cnevfvat vagb pbzcyrgr vagryerq qernzf."],[28.6,32.7," Vg'f na byq tnzr, naq V whfg gubhtu bs nyy gur gvzr gung vagebqhprf ybat gubhtu gubhtu jnf gung vagrerfgvir."],[33.2,38.8," Gung jnf jul uvf fghql bs orpnhfr ur fnvq gung jr jrer tbvat gb qrpvzny fcrnx naq qb n anzr yvar bs rirelguvat."],[39.1,44.2," Ohg jr'er shyy bs pbzzhavpngvba fxvyyf naq hallraqvat gur bcrengvbaf zl fghzc yvarf ner abj arneyl fbzrbar ryfr'f."],[45,49.6," V'z tbvat gb or rkcrpgrq gb or yvxr n punenpg."],[50.1,53.6," V gbbx hc zl ovgpu naq fcraqyl hfrq vg nf n freire."],[54.1,57.1," Gung'f jul V tbg gb guvf frpgvba bs gur fgbel."],[57.7,60.9," Vg vf gur yhpxyl cynpr gung orpnhfr V'z abg fubbgvat n ebg gufebhg nzovgvbaf nf zl oynpx pbzcnegzragynaq."],[61.7,64.6," Gung vf ubj V pna or gung fghql bs qryvirevat encrf naq pbapbeqvat arneyl rirelguvat ol gjvgpuvat."],[65,71.1," Nyfb V'z tbvat gb fnl gung fvapr V jnf na ryrzrag, V jnf tbbq ng fvtavsvpnag jnl naq pbzzragf."],[71.7,76.9," N ybg bs gung jnf vapyhqvat pbzcyrgr naljurer, naq gung vf yvxr n uvag gb guvf srpgvyr."],[77.4,81.6," Gurer jnf fbzrbar jub nez orpbzr yvxr n tyvccvat vf nzbat vhfryrk naq sbyybjvat."],[82.2,86.9," Gung vf ubj qrzengvbaf npghnyyl fzryyf, qnex naq pbzcyvpngvir yvxr n zrzbel."],[87.4,92.3," Ohg Vg'f nyzbfg yvxr V pna or pbearnqvat gur frpgvba gb zr qrpvqrq ol ubj gur zrzbel uvagf."],[93,97.3," Vg vf gehz gb fnl gung gurz ner n fbat bs vapyhqvat vaqvivqhnyf jub arrq beqre naq pbzcyrgr naq sbetbggra."],[97.8,103," Vg vf ubj jr tvir gjb puncgre bs encrf naq jbhyq or yvxr V arire fubg vg, naq gung vf n fvzcyr frperg."],[103.4,107.7," Vg vf cebivqrq nf gubhtu gur fhzzvgf jrer ubfcvgnyyl ubfgnag naq gung jrarrq bs yhpx naq pbapbeqvat."],[108.2,111.9," Jurern vf qrgnz ng gvzr naq orqre gb zhygvcyr, naq gung vf ubj V tbg gb guvf cneg bs gur cerfragvat."],[112.5,116.4," Gung vf jul gurer jnf n gebhoyr bs yrff guna ione fubpxf naq gung vf ubj V erprvirq gurz vaebbgvat."],[117,119.8," Fbzr ivrjref bs ebg-sythf jrer orvat zevped naq gung vf gung fhccbfrqyl vapyhqvat n uvqqra cebcregl."],[120.2,124.4," Ur jvyy or hfryrff, ohg ur vf qbvat vg orsber gurl unir gb qrpvqr."],[125.1,129.7," Juvpu zrnaf gung jr unir na vzcbffvoyr vapyhqvpngvba bs n fhccbfrq bhg pbzchgre punatr."],[130.2,134.1," Gung vf ubj gurl qrpvqrq gb ghea gur cerfragvat vagb n urebafba gbhg npgvbaf."],[134.7,138.5," Gurl baebnpu vg nf vg vf n cebtenz bs n ubhfr, naq V unir gb or zber pnyphyngvir."],[139,143.9," Ovgf naq nengure arire gbyq zr gur xvyyref jrer fgebat, naq gung vf ubj V oryvrir gung vg unq orra pbeerpgvir."],[144.4,147.9," Gung vf jul gurer jrer whfg gjb zrzbel naq tbbq zragverf bs orvat n FVOO."],[148.4,153.1," Gur fcryyf naq qvfpbhagf jrer rapelcgrq ba gurz naq gung vf jung V jbhyq yvxr gb qrpvqr."],[153.6,156.7," Vg vf nyzbfg yvxr V jbhyq xabj gung V pna tb qrpvqrq gb oryvrs gung gurer jrer ulc."],[157.3,160.8," Ohg Vg'f ubj jr svaq bhg jurer gur cebcurpl vf ubarfgvpny."],[161.4,165.8," Vg vf cebivqrq nf 'raq bs gur enpr' naq gung vf jul jr unq gb ernq bire gur qernzf."],[166.3,169.6," Sbe zr V arire oryvrirq V jbhyq erprvir n pbzr naq gung vf ubj V fcrpvsvpnyyl oryvrir gung vg vf zber guna gung."],[170.2,175.6," Rqzhaq unf orra erfgvat naq gung vf ubj V tbg vagb vagebqhpg naq ornhgvshy fcrnxvat."],[176.1,181," Vg vf jul jr frr gung gurer ner ivrjref gung frg hc bhg gung ner tbvat gb or pbeerpgvir."],[181.6,186.2," Vg vf abg cerggl naq V zrna gubhtu jr'er tbvat gb or ybpngvat n tenaq naq yvir ernygl."],[186.8,188.8," Vg vf ubj jr frr n qrprag vagb pbafgnapr naq gung vf ubj gubfr qenpbaqf ner fgehpx."],[189.3,192.5," Gung vf jul gurl gura fnl 'jr fubhyq yvir ernyyl' naq gung vf ubj gurl pbhagre n fgebat uvag."],[193,197.3," Vg vf nyfb abg n fcrpvsvpnyyl whfg cnpxntrq cowbivf pncnoyr, vg'f rira zber guna gung."],[197.8,202.4," Vg vf ubj Ur tbg onpx gb uvf ortvaavat naq ohg jbaqre jurer ur whfg zhygvcyr qnl ryfrf."],[203,206.6," Ur arire oheaf uvzfrys naq gung vf abg gung V zrna "],[207.1,211.8," Vg vf fpernzvat sbe uryzrag naq vf abg fher vs ur punenpgf pbafvqrevat gur erfrnepu nal znalvegf."],[212.3,215.9," Gung vf abg nf ybat nf gb fgbc n cneg bs zl gubhtug naq gung vf jul V jbhyq abg xor."],[216.4,220.4," Vg vf ubj V ercrngrqyl qrpvqrq gb gnyx gb hfryrff gung uvf fghql vf tbbq."],[221,225.6," Gurl tb onpx naq gnyx nobhg gung fznyy cnva naq gung vf jul gurer vf fbzrbar jub jbhyq qb abjurerq."],[226.2,230.3," Vg vf qbphzrag naq fgebat naq gung vf abg ubj V qb obgu n ubyyl naq vs V nz orvat nqiragher."],[230.8,235," Gung vf ubj V'f tbvat gb or ornhgvshy naq qrpvqrq naq or yvxr gung vf na nqinagntr."],[235.5,240.2," Gung vf ubj jr pna cbvag vg bhg naq gung vf jul jr znl unir gb or pbafvqrerq jvguqnl."],[240.8,244.6," Gung vf jul jr frr naljurer gung vf abg yvxr nabgure npphenpl be cbffvoyr cnegvpny fgengrtf."],[245.1,248.6," Vg vf ubj V fnl gung vg vf pyrire naq gung vf jul jr'er tbvat gb or qevirvat n ybat, ybat jnl."],[249.2,253.3," Gung vf ubj ur vfa'g tbvat gb or fghpx naq gung vf jul jr arrq gb zrrg uvz va gur znprl."],[253.9,255.9," Vg vf ubj zber naq zber yriryf bs fghql ner orvat cebivqrq vagb uvf pbzcyrgrq pevgre."],[256.2,259.8," Gung vf jul jr'er cerfragvat guvf gubhtu vg vf abg fcrpvsvpnyyl uvzfrys ohg vf."],[260.3,264.4," Naq gung vf ubj gur fgbel raqf jvgu gur jnaq zrnaf bs nhtarryl pbafvqref naq fgbentrq gubhtugf."],[264.9,269.2," Vg vf naljnl pqnf naq qrnqf naq gung vf ubj gurer vf n trareny fgnvef bs vzcyrzrag."],[269.8,275," Gung vf ubj jr frr gung gurer vf ab ybatre naljurer naq gung vg vf na nyybpxrq cneg."],[275.6,279.1," Vg vf abj vapyhqvat n gehfg naq gung vf jul jr erprvir gubfr gvzr naq gung vf ubj jr frr."],[279.7,283.1," Gung vf ubj jr erdhver gb znxr n cnegvpny uvqqra naq gung vf jul jr pna frr uvz whfg fgneqvat."],[283.7,286.9," Gung vf ubj V oryvrir gung jr znl unir gb erfcbaq naq gung vf ubj jr'er tbvat gb or whfg."],[287.5,292.6," Gung vf abg abjser bs lbhe fuvsg naq gung vf ubj jr gnyx nobhg svyrq fgbentvat naq uvqqra eryngvbaf."],[293.1,297.4," Vg vf ubj gurer vf n vzcbffvoyr zlfgrevbhf naq gung vf ubj gurer ner shgherf jurer jr pbafvqre."],[298,301.6," Gung vf ubj jr'yy or tbbq naq fbyir gur dhnyvsvpngvbaf naq gung vf ubj jr pna pbaprea vg."],[302.1,305.6," Gung vf ubj jr'er tbvat gb or jrag naq gung vf ubj gurer vf naljurer jr pna znxr nal."],[306.2,309.2," Gung vf abg yrsg gb qvr naq gung vf ubj jr pna qrpvqr gung V qvqa'g."],[309.8,313.4," Gung vf jul gurer ner ab genafyngvbaf naq gung vf ubj nalbar jbhyq."],[313.9,318.2," Gung vf ubj V oryvrir gung V'z fher vs jr pna ernyyl qb naljurer naq gung vf ubj jr pna abg."],[318.7,321.9," Vg vf ubj V oryvrir gung jr xvyyvat guvf nsgre nalbgure yrnfg."],[322.5,327.6," Vg vf ubj jr frr gung gurer vf abg naljurer gung gung vf abg gung rira vs jr fnl gung."],[328.2,333," Gung vf uhzna naq cebcregnaq naq gung vf jul jr'arr gung qrfpevorq ol uvf pbearq naq uvf."],[333.5,337.4," Vg vf ubj jr'er ghgohyyvat naq gung vf jul jr znvayl qb abg ernyyl yvgrenyyl fnl nalguvat."],[338,341.8," Vg vf ubj jr vgfperqvat naq gung vf jul jr pna gnxr vg oryvriryl nf."],[342.3,346.2," Vg vf ubj jr'yy znxr fher gung gurer vf naljurer gung vf abg nafjreyrq ol yvxr na."],[346.8,351.6," Vg vf ubj jr or gung V oryvrir jr pna abg pbafvqre naljnl ohg gb or gbb rzcgl."],[352.2,356.1," Vg vf ubj V pbagnva gb oryvrir gung gurer vf naljurer naljnl."],[356.6,360.8," Vg vf ubj jr'er tbvat gb or eryngvir naq gung vf abg rira naljurer."],[361.3,364.9," Vg vf ubj jr pna ynaq ba n tybony gung vf qrpvqrq ol."],[365.5,370.4," Vg vf ubj jr frr gung gurer vf abg nalbgure cynpr."],[370.9,374.8," Vg vf ubj jr vf abg vqqryl rira yvxr gung jr pna abg qb naljurer fhpu."],[375.4,378.9," Vg vf ubj jr pna yvir n ybat ybat yvgrenyyl nf ybat nf jr qb abg yvxr gung."],[379.5,383.4," Vg vf ubj jr vf gubhtu gung vf abg naljurer vf abg nal guvat."],[383.9,389.2," Vg vf ubj jr orpnhfr gung vf abj naq gung vf jurer jr znl pnhfr orvat gung."],[389.8,394.7," Vg vf ubj jr vf tbbq naq gung vf gubhtu jr vf abg nal bgure guvat."],[395.2,399," Vg vf ubj jr vf arire vatengrq naq gung vf gubhtu jr oryvrir abg nal bgure."],[399.5,403.8," Vg vf ubj jr fgnl rivy naq gung vf gubhtu jr oryvrir abg nalbgure rzcgl."],[404.4,408.6," Vg vf ubj jr unir gb znxr n rzcgl naq gung vf gubhtu jr vf abg nalbgure bapr."],[409.2,413.1," Vg vf ubj jr vf abg ba gung zvqqyr naq gung vf gubhtu jr vf."],[413.7,417.4," Vg vf ubj jr vf abg bhg gurer naq gung vf gubhtu jr vf abj."],[418,422.1," Vg vf ubj jr vf abj naq gung vf gubhtu jr vf abg nalbgure."]]});var Rt,Pt,Nt=F(()=>{"use strict";Rt=d=>new Promise((u,a)=>{let m=new Image;m.onload=()=>u(m),m.onerror=a,m.src=d}),Pt=d=>{let u=document.createElement("canvas"),a=u.getContext("2d");return u.width=d.width,u.height=d.height,a.drawImage(d,0,0),a.getImageData(0,0,u.width,u.height).data}});var zt={};B(zt,{default:()=>er});import{html as Lt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function er({weight:d=1}){let u="q-image-jigsaw",a="Reconstruct an image",m={"0,0":"2,1","0,1":"1,1","0,2":"4,1","0,3":"0,3","0,4":"0,1","1,0":"1,4","1,1":"2,0","1,2":"2,4","1,3":"4,2","1,4":"2,2","2,0":"0,0","2,1":"3,2","2,2":"4,3","2,3":"3,0","2,4":"3,4","3,0":"1,0","3,1":"2,3","3,2":"3,3","3,3":"4,4","3,4":"0,2","4,0":"3,1","4,1":"1,2","4,2":"1,3","4,3":"0,4","4,4":"4,0"},t=await fetch("jigsaw.webp").then(C=>C.blob()),y=await createImageBitmap(t),l=5,e=y.width/l,o=y.height/l,i=document.createElement("canvas");i.width=y.width,i.height=y.height;let s=i.getContext("2d");Object.entries(m).forEach(([C,D])=>{let[P,k]=C.split(",").map(Number),[j,S]=D.split(",").map(Number),w=k*e,_=P*o,T=S*e,b=j*o;s.drawImage(y,w,_,e,o,T,b,e,o)});let n=s.getImageData(0,0,i.width,i.height).data,g=async()=>{let C=document.getElementById(u);if(!C.files.length)throw new Error("No image uploaded");let D=C.files[0],P=await Rt(URL.createObjectURL(D)),k;try{k=Pt(P)}catch(j){throw new Error(`Could not process image. Is it a browser-supported image? ${j.message}`)}if(!n.every((j,S)=>j===k[S]))throw new Error("Image pixels do not match the original");return!0},c=Lt`
    <div class="mb-3">
      <h2 id="image-reconstruction-for-forensic-analysis">Image Reconstruction for Forensic Analysis</h2>
      <p>
        <strong>PixelGuard Solutions</strong> is a digital forensics firm specializing in the recovery and analysis of
        visual evidence for law enforcement and corporate investigations. One of their recurring challenges involves
        reconstructing damaged or deliberately scrambled images to reveal hidden details critical to solving cases.
      </p>
      <p>
        In a recent investigation, law enforcement received an anonymous tip involving a scrambled image that appeared
        to contain sensitive information. The image had been deliberately cut into 25 (5x5) pieces and rearranged to
        obfuscate its content. Recovering the original image was essential for uncovering evidence related to the case.
      </p>
      <p>
        PixelGuard&#39;s forensic team extracted the scrambled pieces and obtained a mapping file that specifies the
        transformation from the original (row, col) positions to the new positions. However, the team now needs to
        reassemble the image according to this mapping to restore its original appearance.
      </p>
      <h2 id="your-task">Your Task</h2>
      <p>
        As a digital forensics analyst at PixelGuard Solutions, your task is to reconstruct the original image from its
        scrambled pieces. You are provided with:
      </p>
      <ul>
        <li>The 25 individual image pieces (put together as a single image).</li>
        <li>
          A mapping file detailing the original (row, col) position for each piece and its current (row, col) location.
        </li>
      </ul>
      <p>
        Your reconstructed image will be critical evidence in the investigation. Once assembled, the image must be
        uploaded to the secure case management system for further analysis by the investigative team.
      </p>
      <ol>
        <li>
          <strong>Understand the Mapping:</strong> Review the provided mapping file that shows how each piece&#39;s
          original coordinates (row, col) relate to its current scrambled position.
        </li>
        <li>
          <strong>Reassemble the Image:</strong> Using the mapping, reassemble the 5x5 grid of image pieces to
          reconstruct the original image. You may use an image processing library (e.g., Python&#39;s Pillow,
          ImageMagick, or a similar tool) to automate the reconstruction process.
        </li>
        <li>
          <strong>Output the Reconstructed Image:</strong> Save the reassembled image in a lossless format (e.g., PNG or
          WEBP). Upload the reconstructed image to the secure case management system as required by PixelGuard’s
          workflow.
        </li>
      </ol>
      <p>By accurately reconstructing the scrambled image, PixelGuard Solutions will:</p>
      <ul>
        <li>
          <strong>Reveal Critical Evidence:</strong> Provide investigators with a clear view of the original image,
          which may contain important details related to the case.
        </li>
        <li>
          <strong>Enhance Analytical Capabilities:</strong> Enable further analysis and digital enhancements that can
          lead to breakthroughs in the investigation.
        </li>
        <li>
          <strong>Maintain Chain of Custody:</strong> Ensure that the reconstruction process is documented and reliable,
          supporting the admissibility of the evidence in court.
        </li>
        <li>
          <strong>Improve Operational Efficiency:</strong> Demonstrate the effectiveness of automated image
          reconstruction techniques in forensic investigations.
        </li>
      </ul>

      <p>Here is the image. It is a 500x500 pixel image that has been cut into 25 (5x5) pieces:</p>
      <p><img src="jigsaw.webp" /></p>
      <p>Here is the mapping of each piece:</p>
      <table class="table table-sm">
        <thead>
          <tr>
            <th>Original Row</th>
            <th>Original Column</th>
            <th>Scrambled Row</th>
            <th>Scrambled Column</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(m).map(([C,D])=>Lt`<tr>
                <td>${D.split(",")[0]}</td>
                <td>${D.split(",")[1]}</td>
                <td>${C.split(",")[0]}</td>
                <td>${C.split(",")[1]}</td>
              </tr>`)}
        </tbody>
      </table>
      <label for="${u}" class="form-label">
        Upload the reconstructed image by moving the pieces from the scrambled position to the original position:
      </label>
      <input class="form-control" id="${u}" name="${u}" type="file" accept="image/*" />
    </div>
  `;return{id:u,title:a,weight:d,question:c,answer:g}}var Mt=F(()=>{"use strict";Nt()});import{html as K,render as Yt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var qe=(d,u)=>`${d} ${d==1?"mark":"marks"}`+(u===void 0?"":` \xB7 Bonus: ${u} ${u==1?"mark":"marks"}`);function Se(d,u){let a=K`<ol class="mt-3">
    ${d.map(({id:y,title:l,weight:e,bonus:o})=>K`<li><a href="#h${y}">${l}</a> (${qe(e,o)})</li>`)}
  </ol>`,m=[K`<h1 class="display-6">Questions</h1>`,a,...d.map(({id:y,title:l,weight:e,bonus:o,bonusMessage:i,question:s,help:n},g)=>(n&&!Array.isArray(n)&&(n=[n]),K`
        <details class="card my-5" data-question="${y}" id="h${y}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${g+1}</span>
            <span class="flex-grow-1">${l} (${qe(e,o)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${o===void 0?"":K`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${i||(o?K`Students who attempted it will receive <strong>${o} bonus ${o==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:K`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${n?n.map(c=>K`<div class="card-body border-bottom">${c}</div>`):""}
          <div class="card-body">${s}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${y}">Check</button>
          </div>
        </details>
      `))],t={index:a,questions:m};for(let[y,l]of u)Yt(t[l],y)}import{unsafeHTML as Qt}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as Xt}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var Ee="https://tds.s-anand.net",je=d=>d&&!d.match(/^(https?|mailto):/),Zt=new Xt({renderer:{image(d,u,a){return je(d)&&(d=`${Ee}/${d}`),`<img src="${d}" alt="${a}" ${u?`title="${u}"`:""} class="img-fluid" loading="lazy">`},link(d,u,a){return je(d)&&(d=`${Ee}/${d.endsWith(".md")?`#/${d.replace(/\.md$/,"")}`:d}`),`<a href="${d}" ${u?`title="${u}"`:""} target="_blank">${a}</a>`}}}),G=d=>Qt(Zt.parse(d));var _e=`## Cleaning Data with OpenRefine

[![Cleaning data with OpenRefine](https://i.ytimg.com/vi_webp/zxEtfHseE84/sddefault.webp)](https://youtu.be/zxEtfHseE84)

This session covers the use of OpenRefine for data cleaning, focusing on resolving entity discrepancies:

- **Data Upload and Project Creation**: Import data into OpenRefine and create a new project for analysis.
- **Faceting Data**: Use text facets to group similar entries and identify frequency of address crumbs.
- **Clustering Methodology**: Apply clustering algorithms to merge similar entries with minor differences, such as punctuation.
- **Manual and Automated Clustering**: Learn to merge clusters manually or in one go, trusting the system's clustering accuracy.
- **Entity Resolution**: Clean and save the data by resolving multiple versions of the same entity using Open Refine.

Here are links used in the video:

- [OpenRefine software](https://openrefine.org)
- [Dataset for OpenRefine](https://drive.google.com/file/d/1ccu0Xxk8UJUa2Dz4lihmvzhLjvPy42Ai/view)
`;var Te=`## Data Aggregation in Excel

[![Data aggregation in Excel](https://i.ytimg.com/vi_webp/NkpT0dDU8Y4/sddefault.webp)](https://youtu.be/NkpT0dDU8Y4)

You'll learn data aggregation and visualization techniques in Excel, covering:

- **Data Cleanup**: Remove empty columns and rows with missing values.
- **Creating Excel Tables**: Convert raw data into tables for easier manipulation and formula application.
- **Date Manipulation**: Extract week, month, and year from date columns using Excel functions (WEEKNUM, TEXT).
- **Color Scales**: Apply color scales to visualize clusters and trends in data over time.
- **Pivot Tables**: Create pivot tables to aggregate data by location and date, summarizing values weekly and monthly.
- **Sparklines**: Use sparklines to visualize trends within pivot tables, making data patterns more apparent.
- **Data Bars**: Implement data bars for graphical illustrations of numerical columns, showing trends and waves.

Here are links used in the video:

- [COVID-19 data Excel file - raw data](https://docs.google.com/spreadsheets/d/14HLgSmME95q--6lcBv9pUstqHL183wTd/view)
`;var ke=`## Data Cleansing in Excel

[![Clean up data in Excel](https://i.ytimg.com/vi_webp/7du7xkqeu4s/sddefault.webp)](https://youtu.be/7du7xkqeu4s)

You'll learn basic but essential data cleaning techniques in Excel, covering:

- **Find and Replace**: Use Ctrl+H to replace or remove specific terms (e.g., removing "[more]" from country names).
- **Changing Data Formats**: Convert columns from general to numerical format.
- **Removing Extra Spaces**: Use the TRIM function to clean up unnecessary spaces in text.
- **Identifying and Removing Blank Cells**: Highlight and delete entire rows with blank cells using the "Go To Special" function.
- **Removing Duplicates**: Use the "Remove Duplicates" feature to eliminate duplicate entries, demonstrated with country names.

Here are links used in the video:

- [List of Largest Cities Excel file](https://docs.google.com/spreadsheets/d/1jl8tHGoxmIba4J78aJVfT9jtZv7lfCbV/view)
`;var Ce=`## Data Preparation in DuckDB

[![DuckDB](https://i.ytimg.com/vi_webp/fZj6kTwXN1U/sddefault.webp)](https://www.youtube.com/watch?v=Fg8n-O0dhrI&list=PLw2SS5iImhEThtiGNPiNenOr2tVvLj6H7&index=2)

DuckDB's SQL engine can handle large files quickly. Below are common cleaning tasks using the DuckDB CLI.

### Create a Sample Dataset

Let's create a sample dataset that mimics real business data patterns - incomplete customer records, time-series orders, and regional variations. Before working with messy production data, you need a controlled environment to test data cleaning techniques. This sample represents common e-commerce scenarios: missing customer info (20% of orders), seasonal patterns (15-day cycles), and geographic segmentation that drive business decisions like inventory placement and marketing campaigns.

\`\`\`bash
duckdb sample.duckdb <<'SQL'
CREATE OR REPLACE TABLE orders AS
SELECT
  seq AS order_id,
  CASE WHEN seq % 5 = 0 THEN NULL ELSE 'Customer ' || seq END AS customer,
  date '2025-01-01' + CAST(seq % 15 AS INTEGER) AS order_date,
  CASE WHEN seq % 3 = 0 THEN 'Widget ' || seq ELSE 'Gadget ' || seq END AS product,
  round(random()*1000, 2) AS amount,
  CASE WHEN seq % 4 = 0 THEN 'EU' ELSE 'US' END AS region
FROM range(1, 50) tbl(seq);
SQL
\`\`\`

### Create a Messy CSV

Let's also simulate real-world data export issues - unescaped quotes, missing delimiters, and malformed records that break standard CSV parsers. Data rarely arrives clean. Export systems fail, manual data entry introduces errors, and third-party integrations send malformed files. Learning to handle corrupted CSV files prevents hours of debugging and ensures your data pipeline doesn't break when inevitably receiving bad data from vendors, APIs, or legacy systems.

\`\`\`bash
cat <<'EOF' > messy_orders.csv
order_id,customer,order_date,product,amount,region
1,Customer 1,2025-01-01,Widget 1,100,US
"2,Customer 2,2025-01-02,Gadget 2,200,US
3,Customer 3,2025-01-03,Gadget 3,300,EU
EOF
\`\`\`

### Create a Big CSV

Next, we'll create a large dataset to practice memory-efficient processing techniques that handle files too big to fit in RAM. When working with millions of customer records, transaction logs, or sensor data, traditional tools crash or run out of memory. DuckDB's streaming capabilities let you process 100GB+ files on laptops by reading data in chunks, making big data analysis accessible without expensive infrastructure.

\`\`\`bash
duckdb sample.duckdb <<'SQL'
COPY (SELECT seq AS id, random() AS val FROM range(100000)) TO 'big.csv';
SQL
\`\`\`

### Exploratory Data Analysis

We need to examine our data structure and quality before making business decisions. Every data analysis starts with understanding what you have - missing values can skew customer segmentation, outliers affect revenue forecasting, and data types determine which analytical techniques work. Quick EDA prevents costly mistakes like launching marketing campaigns based on incomplete customer data or setting prices using corrupted transaction amounts.

\`\`\`sql
-- Preview and get stats
SELECT * FROM orders LIMIT 5;
DESCRIBE orders;
SELECT COUNT(*) AS n, AVG(amount) AS avg_amount FROM orders;
\`\`\`

### Converting Data to Other Formats

Let's export cleaned data to formats optimized for different business needs. Analytics teams need Parquet for fast querying, APIs require JSON for web integration, and executives want CSV for Excel compatibility. Format conversion ensures your cleaned data reaches every stakeholder in their preferred format, enabling faster decision-making across departments without forcing everyone to learn SQL.

\`\`\`sql
COPY (SELECT * FROM orders) TO 'orders.json' (FORMAT JSON);
COPY (SELECT * FROM orders) TO 'orders.parquet' (FORMAT PARQUET);
\`\`\`

### Reading Messy CSV

We need to handle corrupted files that would normally crash your data pipeline. Real-world CSV files from vendors, legacy systems, or manual exports often contain malformed rows that break standard parsers. Instead of spending hours manually fixing files or losing critical business data, DuckDB's error handling lets you salvage usable records while identifying problem areas for follow-up with data providers.

\`\`\`sql
-- Skip bad lines while loading
SELECT *
FROM read_csv_auto('messy_orders.csv', ignore_errors=true);
\`\`\`

### Handling Missing Values

It's important to address incomplete data that could lead to wrong business conclusions. Missing customer names prevent personalized marketing, absent transaction amounts skew revenue calculations, and incomplete addresses block shipping. Rather than excluding entire records and losing valuable information, strategic imputation preserves data for analysis while clearly marking assumptions made during the cleaning process.

\`\`\`sql
-- Replace null customer names
SELECT COALESCE(customer, 'Unknown') AS customer FROM orders;
\`\`\`

### String Operations

It's common to standardize text data that comes from multiple sources with inconsistent formatting. Product names from different suppliers use varying cases, customer entries have extra spaces, and imported data contains mixed formatting. Clean, consistent strings enable accurate grouping for inventory management, prevent duplicate customer records, and ensure search functionality works properly across your application.

\`\`\`sql
SELECT DISTINCT TRIM(LOWER(product)) AS clean_product FROM orders;
\`\`\`

### Date Parsing and Conversion

Typically, we transform dates into different formats that enable time-based business analysis. Raw date strings from different systems use various formats that prevent proper sorting and filtering. Converting to standard formats enables monthly sales reporting, seasonal trend analysis, and time-based customer segmentation - critical for inventory planning, marketing campaigns, and financial forecasting.

\`\`\`sql
SELECT order_id, STRFTIME(order_date, '%Y-%m') AS order_month FROM orders;
\`\`\`

### Conditional Logic and Binning

A common task is to categorize continuous data into meaningful business segments that drive decision-making. Converting exact dollar amounts into price tiers enables targeted marketing (premium vs budget customers), inventory classification (high/medium/low value items), and commission structures. This segmentation forms the foundation for personalized pricing, customer targeting, and performance analysis.

\`\`\`sql
SELECT
  order_id,
  CASE WHEN amount > 700 THEN 'high' WHEN amount > 300 THEN 'medium' ELSE 'low' END AS price_band
FROM orders;
\`\`\`

### Regex Search and Replace

We often need to clean complex text patterns that simple string operations can't handle. Product descriptions contain multiple spaces, phone numbers have inconsistent formatting, and addresses mix abbreviations with full words. Regular expressions fix these patterns systematically, ensuring consistent data quality for customer communications, shipping integrations, and search functionality.

\`\`\`sql
SELECT REGEXP_REPLACE(product, '\\\\s+', ' ', 'g') AS tidy_product FROM orders;
\`\`\`

### Working with Multiple Formats

Let's combine data from different sources that use various file formats. Modern businesses receive data as CSV exports, JSON from APIs, and Parquet from data warehouses. Rather than maintaining separate processing pipelines, DuckDB's format flexibility lets you join orders from your CSV exports with customer data from JSON APIs and inventory levels from Parquet files in a single query.

\`\`\`sql
CREATE TABLE json_orders AS SELECT * FROM read_json_auto('orders.json');
CREATE TABLE parquet_orders AS SELECT * FROM read_parquet('orders.parquet');
SELECT * FROM orders UNION ALL SELECT * FROM parquet_orders;
\`\`\`

### Processing in Chunks

We handle massive datasets that exceed available memory by processing them in manageable segments. When analyzing years of transaction logs, customer behavior data, or sensor readings, loading everything at once crashes systems. Chunk processing enables analysis of terabyte-scale datasets on standard hardware, making enterprise-level data analysis accessible for fraud detection, customer lifetime value calculations, and operational analytics.

\`\`\`sql
SELECT * FROM read_csv_auto('big.csv') LIMIT 1000 OFFSET 0;
SELECT * FROM read_csv_auto('big.csv') LIMIT 1000 OFFSET 1000;
\`\`\`

### Filtering Rows and Dropping Columns

We'll focus analysis on relevant data subsets while removing sensitive or unnecessary information. Business analysis rarely needs all data - marketing teams want current customers, finance needs profitable regions, and product managers focus on active items. Efficient filtering reduces processing time, protects sensitive data (removing PII columns), and ensures analysis focuses on business-relevant subsets rather than getting lost in comprehensive but unfocused datasets.

\`\`\`sql
SELECT order_id, amount FROM orders WHERE region = 'US';
SELECT * EXCLUDE region FROM orders;
\`\`\`

### Derived Columns

Now, let's create new business metrics from existing data that drive key performance indicators. Raw transaction amounts become profit margins with tax calculations, customer regions enable territory-based analysis, and dates support seasonal comparisons. These derived metrics power executive dashboards, sales team performance tracking, and automated business rules without requiring manual calculations or separate reporting tools.

\`\`\`sql
SELECT *, amount * 0.1 AS tax, UPPER(region) AS region_code FROM orders;
\`\`\`

### Summaries and Pivots

A big part of data preparation is to transform detailed transaction data into executive-level insights that inform strategic decisions. Converting thousands of individual orders into regional sales summaries, customer segment performance, and product category trends enables quick identification of growth opportunities, underperforming markets, and inventory optimization needs. These aggregations become the foundation for board presentations, budget planning, and strategic initiatives.

\`\`\`sql
-- Aggregation
SELECT region, COUNT(*) AS n_orders, SUM(amount) AS total FROM orders GROUP BY region;

-- Pivot by region
SELECT *
FROM orders
PIVOT(COUNT(*) FOR region IN ('US', 'EU'));
\`\`\`

Useful links:

- [DuckDB Documentation](https://duckdb.org/docs/)
- [SQL Functions](https://duckdb.org/docs/sql/functions/overview)
- [DuckDB Extensions](https://duckdb.org/docs/extensions/overview)
`;var $e=`## Data Preparation in the Editor

[![Data preparation in the editor](https://i.ytimg.com/vi_webp/99lYu43L9uM/sddefault.webp)](https://youtu.be/99lYu43L9uM)

You'll learn how to use a text editor [Visual Studio Code](https://code.visualstudio.com/) to process and clean data, covering:

- **Format** JSON files
- **Find all** and multiple cursors to extract specific fields
- **Sort** lines
- **Delete duplicate** lines
- **Replace** text with multiple cursors

Here are the links used in the video:

- [City-wise product sales JSON](https://drive.google.com/file/d/1VEnKChf4i04iKsQfw0MwoJlfkOBGQ65B/view?usp=drive_link)
`;var Ae=`## Data Transformation in Excel

[![Data transformation in Excel](https://i.ytimg.com/vi_webp/gR2IY5Naja0/sddefault.webp)](https://youtu.be/gR2IY5Naja0)

You'll learn data transformation techniques in Excel, covering:

- **Calculating Ratios**: Compute metro area to city area and metro population to city population ratios.
- **Using Pivot Tables**: Create pivot tables to aggregate data and identify outliers.
- **Filtering Data**: Apply filters in pivot tables to analyze specific subsets of data.
- **Counting Data Occurrences**: Use pivot tables to count the frequency of specific entries.
- **Creating Charts**: Generate charts from pivot table data to visualize distributions and outliers.

Here are links used in the video:

- [List of Largest Cities Excel file](https://docs.google.com/spreadsheets/d/1jl8tHGoxmIba4J78aJVfT9jtZv7lfCbV/view)
`;var De=`## Data Transformation with dbt

[![Data Transformation with dbt](https://i.ytimg.com/vi_webp/5rNquRnNb4E/sddefault.webp)](https://youtu.be/5rNquRnNb4E)

You'll learn how to transform data using dbt (data build tool), covering:

- **dbt Fundamentals**: Understand what dbt is and how it brings software engineering practices to data transformation
- **Project Setup**: Learn how to initialize a dbt project, configure your warehouse connection, and structure your models
- **Models and Materialization**: Create your first dbt models and understand different materialization strategies (view, table, incremental)
- **Testing and Documentation**: Implement data quality tests and auto-generate documentation for your data models
- **Jinja Templating**: Use Jinja for dynamic SQL generation, making your transformations more maintainable and reusable
- **References and Dependencies**: Learn how to reference other models and manage model dependencies
- **Sources and Seeds**: Configure source data connections and manage static reference data
- **Macros and Packages**: Create reusable macros and leverage community packages to extend functionality
- **Incremental Models**: Optimize performance by only processing new or changed data
- **Deployment and Orchestration**: Set up dbt Cloud or integrate with Airflow for production deployment

Here's a minimal dbt model example, \`models/staging/stg_customers.sql\`:

\`\`\`sql
with source as (
    select * from {{ source('raw', 'customers') }}
),

renamed as (
    select
        id as customer_id,
        first_name,
        last_name,
        email,
        created_at
    from source
)

select * from renamed
\`\`\`

Tools and Resources:

- [dbt Core](https://github.com/dbt-labs/dbt-core) - The open-source transformation tool
- [dbt Cloud](https://www.getdbt.com/product/dbt-cloud) - Hosted platform for running dbt
- [dbt Packages](https://hub.getdbt.com/) - Reusable modules from the community
- [dbt Documentation](https://docs.getdbt.com/) - Comprehensive guides and references
- [Jaffle Shop](https://github.com/dbt-labs/jaffle_shop) - Example dbt project for learning
- [dbt Slack Community](https://www.getdbt.com/community/) - Active community for support and discussions

Watch this dbt Fundamentals Course (90 min):

[![dbt Fundamentals Course](https://i.ytimg.com/vi_webp/5rNquRnNb4E/sddefault.webp)](https://youtu.be/5rNquRnNb4E)
`;var Ie=`## Extracting Audio and Transcripts

## Media Processing: FFmpeg

[FFmpeg](https://ffmpeg.org/) is the standard command-line tool for processing video and audio files. It's essential for data scientists working with media files for:

- Extracting audio/video for machine learning
- Converting formats for web deployment
- Creating visualizations and presentations
- Processing large media datasets

Basic Operations:

\`\`\`bash
# Basic conversion
ffmpeg -i input.mp4 output.avi

# Extract audio
ffmpeg -i input.mp4 -vn output.mp3

# Convert format without re-encoding
ffmpeg -i input.mkv -c copy output.mp4

# High quality encoding (crf: 0-51, lower is better)
ffmpeg -i input.mp4 -preset slower -crf 18 output.mp4
\`\`\`

Common Data Science Tasks:

\`\`\`bash
# Extract frames for computer vision
ffmpeg -i input.mp4 -vf "fps=1" frames_%04d.png    # 1 frame per second
ffmpeg -i input.mp4 -vf "select='eq(n,0)'" -vframes 1 first_frame.jpg

# Create video from image sequence
ffmpeg -r 1/5 -i img%03d.png -c:v libx264 -vf fps=25 output.mp4

# Extract audio for speech recognition
ffmpeg -i input.mp4 -ar 16000 -ac 1 audio.wav      # 16kHz mono

# Trim video/audio for training data
ffmpeg -ss 00:01:00 -i input.mp4 -t 00:00:30 -c copy clip.mp4
\`\`\`

Processing Multiple Files:

\`\`\`bash
# Concatenate videos (first create files.txt with list of files)
echo "file 'input1.mp4'
file 'input2.mp4'" > files.txt
ffmpeg -f concat -i files.txt -c copy output.mp4

# Batch process with shell loop
for f in *.mp4; do
    ffmpeg -i "$f" -vn "audio/\${f%.mp4}.wav"
done
\`\`\`

Data Analysis Features:

\`\`\`bash
# Get media file information
ffprobe -v quiet -print_format json -show_format -show_streams input.mp4

# Display frame metadata
ffprobe -v quiet -print_format json -show_frames input.mp4

# Generate video thumbnails
ffmpeg -i input.mp4 -vf "thumbnail" -frames:v 1 thumb.jpg
\`\`\`

Watch this introduction to FFmpeg (12 min):

[![FFmpeg in 12 Minutes](https://i.ytimg.com/vi_webp/MPV7JXTWPWI/sddefault.webp)](https://youtu.be/MPV7JXTWPWI)

Tools:

- [FFmpeg Explorer](https://ffmpeg.lav.io/): Interactive command builder
- [FFmpeg Commander](https://github.com/alfg/ffmpeg-commander): Visual FFmpeg command generator
- [FFmpeg Buddy](https://evanhahn.github.io/ffmpeg-buddy/): Simple command generator

Tips:

1. Use \`-c copy\` when possible to avoid re-encoding
2. Monitor progress with \`-progress pipe:1\`
3. Use \`-hide_banner\` to reduce output verbosity
4. Test commands with small clips first
5. Use hardware acceleration when available (-hwaccel auto)

Error Handling:

\`\`\`bash
# Validate file before processing
ffprobe input.mp4 2>&1 | grep "Invalid"

# Fail fast on errors during batch processing
ffmpeg -xerror -i input.mp4 output.mp4

# Get detailed error information
ffmpeg -v error -i input.mp4 2>&1 | grep -A2 "Error"
\`\`\`

<!-- Assessment: Share output of \`ffprobe -v quiet -print_format json -show_format {video}\` -->
<!-- Assessment: Share output of \`ffmpeg -i {video} -vf "select='eq(n,0)'" -vframes 1 {email}.jpg\` -->

## Media tools: yt-dlp

[yt-dlp](https://github.com/yt-dlp/yt-dlp) is a feature-rich command-line tool for downloading audio/video from thousands of sites. It's particularly useful for extracting audio and transcripts from videos.

Install using your package manager:

\`\`\`bash
# macOS
brew install yt-dlp

# Linux
curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o ~/.local/bin/yt-dlp
chmod a+rx ~/.local/bin/yt-dlp

# Windows
winget install yt-dlp
\`\`\`

Common operations for extracting audio and transcripts:

\`\`\`bash
# Download audio only at lowest quality suitable for speech
yt-dlp -f "ba[abr<50]/worstaudio" \\
       --extract-audio \\
       --audio-format mp3 \\
       --audio-quality 32k \\
       "https://www.youtube.com/watch?v=VIDEO_ID"

# Download auto-generated subtitles
yt-dlp --write-auto-sub \\
       --skip-download \\
       --sub-format "srt" \\
       "https://www.youtube.com/watch?v=VIDEO_ID"

# Download both audio and subtitles with custom output template
yt-dlp -f "ba[abr<50]/worstaudio" \\
       --extract-audio \\
       --audio-format mp3 \\
       --audio-quality 32k \\
       --write-auto-sub \\
       --sub-format "srt" \\
       -o "%(title)s.%(ext)s" \\
       "https://www.youtube.com/watch?v=VIDEO_ID"

# Download entire playlist's audio
yt-dlp -f "ba[abr<50]/worstaudio" \\
       --extract-audio \\
       --audio-format mp3 \\
       --audio-quality 32k \\
       -o "%(playlist_index)s-%(title)s.%(ext)s" \\
       "https://www.youtube.com/playlist?list=PLAYLIST_ID"
\`\`\`

For Python integration:

\`\`\`python
# /// script
# requires-python = ">=3.9"
# dependencies = ["yt-dlp"]
# ///

import yt_dlp


def download_audio(url: str) -> None:
    """Download audio at speech-optimized quality."""
    ydl_opts = {
        "format": "ba[abr<50]/worstaudio",
        "postprocessors": [
            {"key": "FFmpegExtractAudio", "preferredcodec": "mp3", "preferredquality": "32"}
        ],
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        ydl.download([url])


# Example usage
download_audio("https://www.youtube.com/watch?v=VIDEO_ID")
\`\`\`

Tools:

- [ffmpeg](https://ffmpeg.org/): Required for audio extraction and conversion
- [whisper](https://github.com/openai/whisper): Can be used with yt-dlp for speech-to-text
- [gallery-dl](https://github.com/mikf/gallery-dl): Alternative for image-focused sites

Note: Always respect copyright and terms of service when downloading content.

## Whisper transcription

[Faster Whisper](https://github.com/SYSTRAN/faster-whisper) is a highly optimized implementation of OpenAI's [Whisper model](https://github.com/openai/whisper), offering up to 4x faster transcription while using less memory.

You can install it via:

- \`pip install faster-whisper\`
- [Download Windows Standalone](https://github.com/Purfview/whisper-standalone-win/releases)

Here's a basic CLI example:

\`\`\`bash
faster-whisper "video.mp4" --model medium --language en
\`\`\`

Here's my recommendation for transcribing videos. This saves the output in JSON as well as SRT format in the source directory.

\`\`\`bash
faster-whisper-xxl --print_progress --output_dir source --batch_recursive \\
                   --check_files --standard --output_format json srt \\
                   --model medium --language en $FILE
\`\`\`

- \`--model\`: The OpenAI Whisper model to use. You can choose from:
  - \`tiny\`: Fastest but least accurate
  - \`base\`: Good for simple audio
  - \`small\`: Balanced speed/accuracy
  - \`medium\`: Recommended default
  - \`large-v3\`: Most accurate but slowest
- \`--output_format\`: The output format to use. You can pick multiple formats from:
  - \`json\`: Has the most detailed information including timing, text, quality, etc.
  - \`srt\`: A popular subtitle format. You can use this in YouTube, for example.
  - \`vtt\`: A modern subtitle format.
  - \`txt\`: Just the text transcript
- \`--output_dir\`: The directory to save the output files. \`source\` indicates the source directory, i.e. where the input \`$FILE\` is
- \`--language\`: The language of the input file. If you don't specify it, it analyzes the first 30 seconds to auto-detect. You can speed it up by specifying it.

Run \`faster-whisper-xxl --help\` for more options.

## Gemini transcription

The [Gemini](https://gemini.google.com/) models from Google are notable in two ways:

1. They have a _huge_ input context window. Gemini 2.0 Flash can accept 1M tokens, for example.
2. They can handle audio input.

This allows us to use Gemini to transcribe audio files.

LLMs are not good at transcribing audio _faithfully_. They tend to correct errors and meander from what was said. But they are intelligent. That enables a few powerful workflows. Here are some examples:

1. **Transcribe into other languages**. Gemini will handle the transcription and translation in a single step.
2. **Summarize audio transcripts**. For example, convert a podcast into a tutorial, or a meeting recording into actions.
3. **Legal Proceeding Analysis**. Extract case citations, dates, and other details from a legal debate.
4. **Medical Consultation Summary**. Extract treatments, medications, details of next visit, etc. from a medical consultation.

Here's how to use Gemini to transcribe audio files.

1. Get a [Gemini API key](https://aistudio.google.com/app/apikey) from Google AI Studio.
2. Set the \`GEMINI_API_KEY\` environment variable to the API key.
3. Set the \`MP3_FILE\` environment variable to the path of the MP3 file you want to transcribe.
4. Run this code:
   \`\`\`bash
   curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-002:streamGenerateContent?alt=sse \\
     -H "X-Goog-API-Key: $GEMINI_API_KEY" \\
     -H "Content-Type: application/json" \\
     -d "$(cat << EOF
   {
     "contents": [
       {
         "role": "user",
         "parts": [
           {
             "inline_data": {
               "mime_type": "audio/mp3",
               "data": "$(base64 --wrap=0 $MP3_FILE)"
             }
           },
           {"text": "Transcribe this"}
         ]
       }
     ]
   }
   EOF
   )"
   \`\`\`
`;var Oe=`## Parsing JSON

JSON is everywhere\u2014APIs, logs, configuration files\u2014and its nested or large structure can challenge memory and processing. In this tutorial, we'll explore tools to flatten, stream, and query JSON data efficiently.

For example, we'll often need to process a multi-gigabyte log file from a web service where each record is a JSON object.

[![JSON Parsing in Python](https://i.ytimg.com/vi/1lxrb_ezP-g/sddefault.jpg)](https://youtu.be/1lxrb_ezP-g)

This requires us to handle complex nested structures, large files that don't fit in memory, or extract specific fields. Here are the key tools and techniques for efficient JSON parsing:

| Tool                                        | Extract from JSON...   | Why                                                               |
| ------------------------------------------- | ---------------------- | ----------------------------------------------------------------- |
| [jq](#command-line-json-processing-with-jq) | JSON in the shell      | Quick data exploration and pipeline processing                    |
| [JMESPath](#jmespath-queries)               | JSON in Python         | Handle complex queries with a clean syntax                        |
| [ijson](#streaming-with-ijson)              | JSON streams in Python | Parse streaming/large JSON files memory-efficiently               |
| [Pandas](#pandas-json-columns)              | JSON columns in Python | Fast analysis of structured data                                  |
| [SQL JSON](#sql-json-functions)             | JSON in databases      | Combine structured and semi-structured data                       |
| [DuckDB](#duckdb-json-processing)           | JSON anywhere          | Fast analysis of JSON files / databases without loading to memory |

**Examples:**

- Use Pandas when you need to transform API responses into a DataFrame for further analysis.
- Leverage ijson when dealing with huge JSON logs where memory is at a premium.
- Apply jq for quick, iterative exploration directly in your terminal.

Practice with these resources:

- [JSONPath Online Evaluator](https://jsonpath.com/): Test JSON queries
- [jq play](https://jqplay.org/): Interactive jq query testing
- [DuckDB JSON Tutorial](https://duckdb.org/docs/data/json): Learn DuckDB JSON functions

### Command-line JSON Processing with jq

[jq](https://jqlang.org/) is a versatile command-line tool for slicing, filtering, and transforming JSON. It excels in quick data exploration and can be integrated into shell scripts for automated data pipelines.

**Example:** Sifting through server logs in JSON Lines format to extract error messages or aggregate metrics without launching a full-scale ETL process.

\`\`\`bash
# Extract specific fields from JSONL
cat data.jsonl | jq -c 'select(.type == "user") | {id, name}'

# Transform JSON structure
cat data.json | jq '.items[] | {name: .name, count: .details.count}'

# Filter and aggregate
cat events.jsonl | jq -s 'group_by(.category) | map({category: .[0].category, count: length})'
\`\`\`

### JMESPath Queries

[JMESPath](https://jmespath.org/) offers a declarative query language to extract and transform data from nested JSON structures without needing verbose code. It's a neat alternative when you want to quickly pull out specific values or filter collections based on conditions.

**Example:** Extracting user emails or filtering out inactive records from a complex JSON payload received from a cloud service.

\`\`\`python
import jmespath

# Example queries
data = {
    "locations": [
        {"name": "Seattle", "state": "WA", "info": {"population": 737015}},
        {"name": "Portland", "state": "OR", "info": {"population": 652503}},
    ]
}

# Find all cities with population > 700000
cities = jmespath.search("locations[?info.population > \`700000\`].name", data)
\`\`\`

### Streaming with ijson

Loading huge JSON files all at once can quickly exhaust system memory. [ijson](https://pypi.org/project/ijson/) lets you stream and process JSON incrementally. This method is ideal when your JSON file is too large or when you only need to work with part of the data.

**Example:** Processing a continuous feed from an API that returns a large JSON array, such as sensor data or event logs, while filtering on the fly.

\`\`\`python
import ijson


def process_large_json(filepath: str) -> list:
    """Process a large JSON file without loading it entirely into memory."""
    results = []

    with open(filepath, "rb") as file:
        # Stream objects under the 'items' key
        parser = ijson.items(file, "items.item")
        for item in parser:  # ijson yields items synchronously
            if item.get("value", 0) > 100:  # Process conditionally
                results.append(item)

    return results
\`\`\`

### Pandas JSON Columns

[Pandas](https://pandas.pydata.org/) makes it easy to work with tabular data that includes JSON strings. When you receive API data where one column holds nested JSON, flattening these structures lets you analyze and visualize the data using familiar DataFrame operations.

**Example:** Flattening customer records stored as nested JSON in a CSV file to extract demographic details and spending patterns.

\`\`\`python
import json
import pandas as pd

# Parse JSON strings in a column, expand to columns
df = pd.DataFrame({"json_col": ['{"name": "Alice", "age": 30}', '{"name": "Bob", "age": 25}']})
expanded = pd.json_normalize(df["json_col"].apply(json.loads))

# Normalize nested JSON from another dataframe column
df = pd.read_csv("data.csv")
df_normalized = pd.json_normalize(
    df["nested_json"].apply(json.loads),
    record_path=["items"],  # List of nested objects to unpack
    meta=["id", "timestamp"],  # Keep these columns from parent
)
\`\`\`

### SQL JSON Functions

[SQL](https://en.wikipedia.org/wiki/SQL:2016) supports built-in JSON functions allow you to query and manipulate JSON stored within relational databases.
These are implemented by most popular databases, including
[SQLite](https://www.sqlite.org/json1.html),
[PostgreSQL](https://www.postgresql.org/docs/current/functions-json.html), and
[MySQL](https://dev.mysql.com/doc/refman/8.4/en/json-function-reference.html).
This is especially handy when you have a hybrid data model, combining structured tables with semi-structured JSON columns.

**Example:** An application that stores user settings or application logs as JSON in a SQLite database, enabling quick lookups and modifications without external JSON parsing libraries.

\`\`\`sql
SELECT
    json_extract(data, '$.name') as name,
    json_extract(data, '$.details.age') as age
FROM users
WHERE json_extract(data, '$.active') = true
\`\`\`

### DuckDB JSON Processing

[DuckDB](https://duckdb.org/) shines when analyzing JSON/JSONL files directly, making it a powerful tool for data analytics without the overhead of loading entire datasets into memory. Its SQL-like syntax simplifies exploratory analysis on nested data.

**Example:** Performing ad-hoc analytics on streaming JSON logs from a web service, such as calculating average response times or aggregating user behavior metrics.

\`\`\`sql
SELECT
    json_extract_string(data, '$.user.name') as name,
    avg(json_extract_float(data, '$.metrics.value')) as avg_value
FROM read_json_auto('data/*.jsonl')
GROUP BY 1
HAVING avg_value > 100
\`\`\`
`;var Re=`## Splitting Text in Excel

[![Convert text-to-columns in Excel](https://i.ytimg.com/vi_webp/fQeADnqiOAg/sddefault.webp)](https://youtu.be/fQeADnqiOAg)

You'll learn how to transform a single-column data set into multiple, organized columns based on specific delimiters using the "Text to Columns" feature.

Here are links used in the video:

- [US Senate Legislation - Votes](https://www.senate.gov/legislative/votes_new.htm)
`;var Pe=`## Transforming Images

### Image Processing with PIL (Pillow)

[![Python Tutorial: Image Manipulation with Pillow (16 min)](https://i.ytimg.com/vi_webp/6Qs3wObeWwc/sddefault.webp)](https://youtu.be/6Qs3wObeWwc)

[Pillow](https://pypi.org/project/pillow/) is Python's leading library for image processing, offering powerful tools for editing, analyzing, and generating images. It handles various formats (PNG, JPEG, GIF, etc.) and provides operations from basic resizing to complex filters.

Here's a minimal example showing common operations:

\`\`\`python
# /// script
# requires-python = ">=3.11"
# dependencies = ["Pillow"]
# ///

from PIL import Image, ImageEnhance, ImageFilter


async def process_image(path: str) -> Image.Image:
    """Process an image with basic enhancements."""
    with Image.open(path) as img:
        # Convert to RGB to ensure compatibility
        img = img.convert("RGB")

        # Resize maintaining aspect ratio
        img.thumbnail((800, 800))

        # Apply enhancements
        img = ImageEnhance.Contrast(img).enhance(1.2)

        return img.filter(ImageFilter.SHARPEN)


if __name__ == "__main__":
    import asyncio

    img = asyncio.run(process_image("input.jpg"))
    img.save("output.jpg", quality=85)
\`\`\`

Key features and techniques you'll learn:

- **Image Loading and Saving**: Handle various formats with automatic conversion
- **Basic Operations**: Resize, rotate, crop, and flip images
- **Color Manipulation**: Adjust brightness, contrast, and color balance
- **Filters and Effects**: Apply blur, sharpen, and other visual effects
- **Drawing**: Add text, shapes, and overlays to images
- **Batch Processing**: Handle multiple images efficiently
- **Memory Management**: Process large images without memory issues

### Basic Image Operations

Common operations for resizing, cropping, and rotating images:

\`\`\`python
from PIL import Image


async def transform_image(path: str, size: tuple[int, int], rotation: float = 0) -> Image.Image:
    """Transform image with basic operations."""
    with Image.open(path) as img:
        # Resize with anti-aliasing
        img = img.resize(size, Image.LANCZOS)

        # Rotate around center
        if rotation:
            img = img.rotate(rotation, expand=True)

        # Auto-crop empty edges
        img = img.crop(img.getbbox())

        return img
\`\`\`

### Color and Enhancement

Adjust image appearance with built-in enhancement tools:

\`\`\`python
from PIL import ImageEnhance, ImageOps


async def enhance_image(
    img: Image.Image, brightness: float = 1.0, contrast: float = 1.0, saturation: float = 1.0
) -> Image.Image:
    """Apply color enhancements to image."""
    enhancers = [
        (ImageEnhance.Brightness, brightness),
        (ImageEnhance.Contrast, contrast),
        (ImageEnhance.Color, saturation),
    ]

    for Enhancer, factor in enhancers:
        if factor != 1.0:
            img = Enhancer(img).enhance(factor)

    return img
\`\`\`

### Filters and Effects

Apply visual effects and filters to images:

\`\`\`python
from PIL import ImageFilter


def apply_effects(img: Image.Image) -> Image.Image:
    """Apply various filters and effects."""
    effects = {
        "blur": ImageFilter.GaussianBlur(radius=2),
        "sharpen": ImageFilter.SHARPEN,
        "edge": ImageFilter.FIND_EDGES,
        "emboss": ImageFilter.EMBOSS,
    }

    return {name: img.filter(effect) for name, effect in effects.items()}
\`\`\`

### Drawing and Text

Add text, shapes, and overlays to images:

\`\`\`python
from PIL import Image, ImageDraw, ImageFont


async def add_watermark(img: Image.Image, text: str, font_size: int = 30) -> Image.Image:
    """Add text watermark to image."""
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype("arial.ttf", font_size)

    # Calculate text size and position
    text_bbox = draw.textbbox((0, 0), text, font=font)
    text_width = text_bbox[2] - text_bbox[0]
    text_height = text_bbox[3] - text_bbox[1]

    # Position text at bottom-right
    x = img.width - text_width - 10
    y = img.height - text_height - 10

    # Add text with shadow
    draw.text((x + 2, y + 2), text, font=font, fill="black")
    draw.text((x, y), text, font=font, fill="white")

    return img
\`\`\`

### Memory-Efficient Processing

Handle large images without loading them entirely into memory:

\`\`\`python
from PIL import Image
import os


async def process_large_images(input_dir: str, output_dir: str, max_size: tuple[int, int]) -> None:
    """Process multiple large images efficiently."""
    os.makedirs(output_dir, exist_ok=True)

    for filename in os.listdir(input_dir):
        if not filename.lower().endswith((".png", ".jpg", ".jpeg")):
            continue

        input_path = os.path.join(input_dir, filename)
        output_path = os.path.join(output_dir, filename)

        with Image.open(input_path) as img:
            # Process in chunks using thumbnail
            img.thumbnail(max_size)
            img.save(output_path, optimize=True)
\`\`\`

Practice with these resources:

- [Pillow Documentation](https://pillow.readthedocs.io/): Complete API reference
- [Python Image Processing Tutorial](https://realpython.com/image-processing-with-the-python-pillow-library/): In-depth guide
- [Sample Images Dataset](https://www.kaggle.com/datasets/jessicali9530/celeba-dataset): Test images for practice

Watch these tutorials for hands-on demonstrations:

[![Image Processing Tutorial for beginners with Python PIL in 30 mins](https://i.ytimg.com/vi_webp/dkp4wUhCwR4/sddefault.webp)](https://youtu.be/dkp4wUhCwR4)

### Image Processing with ImageMagick

[ImageMagick](https://imagemagick.org/) is a powerful command-line tool for image manipulation, offering features beyond what's possible with Python libraries. It's particularly useful for:

- Batch processing large image collections
- Complex image transformations
- High-quality format conversion
- Creating image thumbnails
- Adding text and watermarks

Basic Operations:

\`\`\`bash
# Format conversion
convert input.png output.jpg

# Resize image (maintains aspect ratio)
convert input.jpg -resize 800x600 output.jpg

# Compress image quality
convert input.jpg -quality 85 output.jpg

# Rotate image
convert input.jpg -rotate 90 output.jpg
\`\`\`

Common Data Science Tasks:

\`\`\`bash
# Create thumbnails for dataset preview
convert input.jpg -thumbnail 200x200^ -gravity center -extent 200x200 thumb.jpg

# Normalize image for ML training
convert input.jpg -normalize -strip output.jpg

# Extract dominant colors
convert input.jpg -colors 5 -unique-colors txt:

# Generate image statistics
identify -verbose input.jpg | grep -E "Mean|Standard|Kurtosis"
\`\`\`

Batch Processing:

\`\`\`bash
# Convert all images in a directory
mogrify -format jpg *.png

# Resize multiple images
mogrify -resize 800x600 -path output/ *.jpg

# Add watermark to images
for f in *.jpg; do
    convert "$f" -gravity southeast -draw "text 10,10 'Copyright'" "watermarked/$f"
done
\`\`\`

Advanced Features:

\`\`\`bash
# Apply image effects
convert input.jpg -blur 0x3 blurred.jpg
convert input.jpg -sharpen 0x3 sharp.jpg
convert input.jpg -edge 1 edges.jpg

# Create image montage
montage *.jpg -geometry 200x200+2+2 montage.jpg

# Extract image channels
convert input.jpg -separate channels_%d.jpg

# Composite images
composite overlay.png -gravity center base.jpg output.jpg
\`\`\`

Watch this ImageMagick tutorial (16 min):

[![ImageMagick Introduction (16 min)](https://i.ytimg.com/vi_webp/wjcBOoReYc0/sddefault.webp)](https://youtu.be/wjcBOoReYc0)

Tools:

- [Fred's ImageMagick Scripts](http://www.fmwconcepts.com/imagemagick/): Useful script collection
- [ImageMagick Online Studio](https://magickstudio.imagemagick.org/): Visual command builder

Tips:

1. Use \`-strip\` to remove metadata and reduce file size
2. Monitor memory usage with \`-limit memory 1GB\`
3. Use \`-define\` for format-specific options
4. Process in parallel with \`-parallel\`
5. Use \`-monitor\` to track progress

Error Handling:

\`\`\`bash
# Check image validity
identify -regard-warnings input.jpg

# Get detailed error information
convert input.jpg output.jpg 2>&1 | grep -i "error"

# Set resource limits
convert -limit memory 1GB -limit map 2GB input.jpg output.jpg
\`\`\`

For Python integration:

\`\`\`python
# /// script
# requires-python = ">=3.9"
# dependencies = ["Wand"]
# ///

from wand.image import Image


async def process_image(path: str) -> None:
    """Process image with ImageMagick via Wand."""
    with Image(filename=path) as img:
        # Basic operations
        img.resize(800, 600)
        img.normalize()

        # Apply effects
        img.sharpen(radius=0, sigma=3)

        # Save with compression
        img.save(filename="output.jpg")
\`\`\`

Note: Always install ImageMagick before using the Wand Python binding.
`;async function wa(d,u){let a=[{...await Promise.resolve().then(()=>(tt(),et)).then(m=>m.default({user:d,weight:1})),help:[G(ke),G(Ae),G(Re),G(Te)]},{...await Promise.resolve().then(()=>(at(),rt)).then(m=>m.default({user:d,weight:.5})),help:G($e)},{...await Promise.resolve().then(()=>(ct(),it)).then(m=>m.default({user:d,weight:1}))},{...await Promise.resolve().then(()=>(dt(),ut)).then(m=>m.default({user:d,weight:.5}))},{...await Promise.resolve().then(()=>(pt(),mt)).then(m=>m.default({user:d,weight:1})),help:G(_e)},{...await Promise.resolve().then(()=>(bt(),ht)).then(m=>m.default({user:d,weight:1})),help:G(Oe)},{...await Promise.resolve().then(()=>(wt(),vt)).then(m=>m.default({user:d,weight:1}))},{...await Et().then(()=>St).then(m=>m.default({user:d,weight:1})),help:G(Ce)},{...await kt().then(()=>Tt).then(m=>m.default({user:d,weight:1}))},{...await Promise.resolve().then(()=>(At(),$t)).then(m=>m.default({user:d,weight:1})),help:G(De)},{...await Promise.resolve().then(()=>(Ot(),It)).then(m=>m.default({user:d,weight:1})),help:G(Ie)},{...await Promise.resolve().then(()=>(Mt(),zt)).then(m=>m.default({user:d,weight:1})),help:G(Pe)}];return Se(a,u),Object.fromEntries(a.map(({id:m,...t})=>[m,t]))}export{wa as questions};
