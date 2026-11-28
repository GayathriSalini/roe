var ht=Object.create;var K=Object.defineProperty;var ut=Object.getOwnPropertyDescriptor;var mt=Object.getOwnPropertyNames;var gt=Object.getPrototypeOf,ft=Object.prototype.hasOwnProperty;var M=(c,a)=>()=>(c&&(a=c(c=0)),a);var q=(c,a)=>()=>(a||c((a={exports:{}}).exports,a),a.exports),L=(c,a)=>{for(var n in a)K(c,n,{get:a[n],enumerable:!0})},wt=(c,a,n,d)=>{if(a&&typeof a=="object"||typeof a=="function")for(let h of mt(a))!ft.call(c,h)&&h!==n&&K(c,h,{get:()=>a[h],enumerable:!(d=ut(a,h))||d.enumerable});return c};var H=(c,a,n)=>(n=c!=null?ht(gt(c)):{},wt(a||!c||!c.__esModule?K(n,"default",{value:c,enumerable:!0}):n,c));import{unsafeHTML as bt}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as kt}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var se,ce,U,F,Y=M(()=>{"use strict";se="https://tds.s-anand.net",ce=c=>c&&!c.match(/^(https?|mailto):/),U=new kt({renderer:{image(c,a,n){return ce(c)&&(c=`${se}/${c}`),`<img src="${c}" alt="${n}" ${a?`title="${a}"`:""} class="img-fluid" loading="lazy">`},link(c,a,n){return ce(c)&&(c=`${se}/${c.endsWith(".md")?`#/${c.replace(/\.md$/,"")}`:c}`),`<a href="${c}" ${a?`title="${a}"`:""} target="_blank">${n}</a>`}}}),F=c=>bt(U.parse(c))});var be=q((ye,V)=>{(function(c,a,n){function d(e){var o=this,s=r();o.next=function(){var i=2091639*o.s0+o.c*23283064365386963e-26;return o.s0=o.s1,o.s1=o.s2,o.s2=i-(o.c=i|0)},o.c=1,o.s0=s(" "),o.s1=s(" "),o.s2=s(" "),o.s0-=s(e),o.s0<0&&(o.s0+=1),o.s1-=s(e),o.s1<0&&(o.s1+=1),o.s2-=s(e),o.s2<0&&(o.s2+=1),s=null}function h(e,o){return o.c=e.c,o.s0=e.s0,o.s1=e.s1,o.s2=e.s2,o}function p(e,o){var s=new d(e),i=o&&o.state,t=s.next;return t.int32=function(){return s.next()*4294967296|0},t.double=function(){return t()+(t()*2097152|0)*11102230246251565e-32},t.quick=t,i&&(typeof i=="object"&&h(i,s),t.state=function(){return h(s,{})}),t}function r(){var e=4022871197,o=function(s){s=String(s);for(var i=0;i<s.length;i++){e+=s.charCodeAt(i);var t=.02519603282416938*e;e=t>>>0,t-=e,t*=e,e=t>>>0,t-=e,e+=t*4294967296}return(e>>>0)*23283064365386963e-26};return o}a&&a.exports?a.exports=p:n&&n.amd?n(function(){return p}):this.alea=p})(ye,typeof V=="object"&&V,typeof define=="function"&&define)});var ve=q((ke,X)=>{(function(c,a,n){function d(r){var e=this,o="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var i=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^i^i>>>8},r===(r|0)?e.x=r:o+=r;for(var s=0;s<o.length+64;s++)e.x^=o.charCodeAt(s)|0,e.next()}function h(r,e){return e.x=r.x,e.y=r.y,e.z=r.z,e.w=r.w,e}function p(r,e){var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,u=(t+l)/(1<<21);while(u===0);return u},i.int32=o.next,i.quick=i,s&&(typeof s=="object"&&h(s,o),i.state=function(){return h(o,{})}),i}a&&a.exports?a.exports=p:n&&n.amd?n(function(){return p}):this.xor128=p})(ke,typeof X=="object"&&X,typeof define=="function"&&define)});var Se=q((xe,Q)=>{(function(c,a,n){function d(r){var e=this,o="";e.next=function(){var i=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(i^i<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,r===(r|0)?e.x=r:o+=r;for(var s=0;s<o.length+64;s++)e.x^=o.charCodeAt(s)|0,s==o.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function h(r,e){return e.x=r.x,e.y=r.y,e.z=r.z,e.w=r.w,e.v=r.v,e.d=r.d,e}function p(r,e){var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,u=(t+l)/(1<<21);while(u===0);return u},i.int32=o.next,i.quick=i,s&&(typeof s=="object"&&h(s,o),i.state=function(){return h(o,{})}),i}a&&a.exports?a.exports=p:n&&n.amd?n(function(){return p}):this.xorwow=p})(xe,typeof Q=="object"&&Q,typeof define=="function"&&define)});var De=q((Pe,Z)=>{(function(c,a,n){function d(r){var e=this;e.next=function(){var s=e.x,i=e.i,t,l,u;return t=s[i],t^=t>>>7,l=t^t<<24,t=s[i+1&7],l^=t^t>>>10,t=s[i+3&7],l^=t^t>>>3,t=s[i+4&7],l^=t^t<<7,t=s[i+7&7],t=t^t<<13,l^=t^t<<9,s[i]=l,e.i=i+1&7,l};function o(s,i){var t,l,u=[];if(i===(i|0))l=u[0]=i;else for(i=""+i,t=0;t<i.length;++t)u[t&7]=u[t&7]<<15^i.charCodeAt(t)+u[t+1&7]<<13;for(;u.length<8;)u.push(0);for(t=0;t<8&&u[t]===0;++t);for(t==8?l=u[7]=-1:l=u[t],s.x=u,s.i=0,t=256;t>0;--t)s.next()}o(e,r)}function h(r,e){return e.x=r.x.slice(),e.i=r.i,e}function p(r,e){r==null&&(r=+new Date);var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,u=(t+l)/(1<<21);while(u===0);return u},i.int32=o.next,i.quick=i,s&&(s.x&&h(s,o),i.state=function(){return h(o,{})}),i}a&&a.exports?a.exports=p:n&&n.amd?n(function(){return p}):this.xorshift7=p})(Pe,typeof Z=="object"&&Z,typeof define=="function"&&define)});var Ae=q((Ie,ee)=>{(function(c,a,n){function d(r){var e=this;e.next=function(){var s=e.w,i=e.X,t=e.i,l,u;return e.w=s=s+1640531527|0,u=i[t+34&127],l=i[t=t+1&127],u^=u<<13,l^=l<<17,u^=u>>>15,l^=l>>>12,u=i[t]=u^l,e.i=t,u+(s^s>>>16)|0};function o(s,i){var t,l,u,f,b,m=[],P=128;for(i===(i|0)?(l=i,i=null):(i=i+"\0",l=0,P=Math.max(P,i.length)),u=0,f=-32;f<P;++f)i&&(l^=i.charCodeAt((f+32)%i.length)),f===0&&(b=l),l^=l<<10,l^=l>>>15,l^=l<<4,l^=l>>>13,f>=0&&(b=b+1640531527|0,t=m[f&127]^=l+b,u=t==0?u+1:0);for(u>=128&&(m[(i&&i.length||0)&127]=-1),u=127,f=512;f>0;--f)l=m[u+34&127],t=m[u=u+1&127],l^=l<<13,t^=t<<17,l^=l>>>15,t^=t>>>12,m[u]=l^t;s.w=b,s.X=m,s.i=u}o(e,r)}function h(r,e){return e.i=r.i,e.w=r.w,e.X=r.X.slice(),e}function p(r,e){r==null&&(r=+new Date);var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,u=(t+l)/(1<<21);while(u===0);return u},i.int32=o.next,i.quick=i,s&&(s.X&&h(s,o),i.state=function(){return h(o,{})}),i}a&&a.exports?a.exports=p:n&&n.amd?n(function(){return p}):this.xor4096=p})(Ie,typeof ee=="object"&&ee,typeof define=="function"&&define)});var Me=q((Ce,te)=>{(function(c,a,n){function d(r){var e=this,o="";e.next=function(){var i=e.b,t=e.c,l=e.d,u=e.a;return i=i<<25^i>>>7^t,t=t-l|0,l=l<<24^l>>>8^u,u=u-i|0,e.b=i=i<<20^i>>>12^t,e.c=t=t-l|0,e.d=l<<16^t>>>16^u,e.a=u-i|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,r===Math.floor(r)?(e.a=r/4294967296|0,e.b=r|0):o+=r;for(var s=0;s<o.length+20;s++)e.b^=o.charCodeAt(s)|0,e.next()}function h(r,e){return e.a=r.a,e.b=r.b,e.c=r.c,e.d=r.d,e}function p(r,e){var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,u=(t+l)/(1<<21);while(u===0);return u},i.int32=o.next,i.quick=i,s&&(typeof s=="object"&&h(s,o),i.state=function(){return h(o,{})}),i}a&&a.exports?a.exports=p:n&&n.amd?n(function(){return p}):this.tychei=p})(Ce,typeof te=="object"&&te,typeof define=="function"&&define)});var Te=q(()=>{});var $e=q((Ee,z)=>{(function(c,a,n){var d=256,h=6,p=52,r="random",e=n.pow(d,h),o=n.pow(2,p),s=o*2,i=d-1,t;function l(g,w,v){var x=[];w=w==!0?{entropy:!0}:w||{};var y=m(b(w.entropy?[g,S(a)]:g??P(),3),x),k=new u(x),A=function(){for(var D=k.g(h),I=e,T=0;D<o;)D=(D+T)*d,I*=d,T=k.g(1);for(;D>=s;)D/=2,I/=2,T>>>=1;return(D+T)/I};return A.int32=function(){return k.g(4)|0},A.quick=function(){return k.g(4)/4294967296},A.double=A,m(S(k.S),a),(w.pass||v||function(D,I,T,C){return C&&(C.S&&f(C,k),D.state=function(){return f(k,{})}),T?(n[r]=D,I):D})(A,y,"global"in w?w.global:this==n,w.state)}function u(g){var w,v=g.length,x=this,y=0,k=x.i=x.j=0,A=x.S=[];for(v||(g=[v++]);y<d;)A[y]=y++;for(y=0;y<d;y++)A[y]=A[k=i&k+g[y%v]+(w=A[y])],A[k]=w;(x.g=function(D){for(var I,T=0,C=x.i,$=x.j,R=x.S;D--;)I=R[C=i&C+1],T=T*d+R[i&(R[C]=R[$=i&$+I])+(R[$]=I)];return x.i=C,x.j=$,T})(d)}function f(g,w){return w.i=g.i,w.j=g.j,w.S=g.S.slice(),w}function b(g,w){var v=[],x=typeof g,y;if(w&&x=="object")for(y in g)try{v.push(b(g[y],w-1))}catch{}return v.length?v:x=="string"?g:g+"\0"}function m(g,w){for(var v=g+"",x,y=0;y<v.length;)w[i&y]=i&(x^=w[i&y]*19)+v.charCodeAt(y++);return S(w)}function P(){try{var g;return t&&(g=t.randomBytes)?g=g(d):(g=new Uint8Array(d),(c.crypto||c.msCrypto).getRandomValues(g)),S(g)}catch{var w=c.navigator,v=w&&w.plugins;return[+new Date,c,v,c.screen,S(a)]}}function S(g){return String.fromCharCode.apply(0,g)}if(m(n.random(),a),typeof z=="object"&&z.exports){z.exports=l;try{t=Te()}catch{}}else typeof define=="function"&&define.amd?define(function(){return l}):n["seed"+r]=l})(typeof self<"u"?self:Ee,[],Math)});var B=q((Mi,Le)=>{var Tt=be(),Et=ve(),$t=Se(),Lt=De(),Ft=Ae(),Rt=Me(),_=$e();_.alea=Tt;_.xor128=Et;_.xorwow=$t;_.xorshift7=Lt;_.xor4096=Ft;_.tychei=Rt;Le.exports=_});var Re={};L(Re,{default:()=>Bt});import{html as qt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Bt({user:c,weight:a=1}){let n="g-google-sheets-importhtml",d="Import HTML to Google Sheets",h=(0,Fe.default)(c.email),p=Math.floor(h()*40)+1,r=`https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;page=${p};template=results;type=batting`,e,o=async i=>{if(!e){let t=await fetch(`/proxy/${r}`).then(f=>f.text()),u=new DOMParser().parseFromString(t,"text/html");e=0;for(let f of u.querySelectorAll("table"))if(f.querySelectorAll("tr").length>=50){let b=[...f.querySelectorAll("thead th")].map(m=>m.textContent.trim());for(let m of f.querySelectorAll("tbody tr")){let P=[...m.querySelectorAll("td")].map(g=>g.textContent.trim()),S=Object.fromEntries(b.map((g,w)=>[g,P[w]]));e+=parseInt(S[0])}}}if(e!=i)throw new Error("Incorrect number of ducks");return!0},s=qt`
    <div class="mb-3">
      <h2>Sports Analytics for CricketPro</h2>
      <p>
        <strong>CricketPro Insights</strong> is a leading sports analytics firm specializing in providing in-depth
        statistical analysis and insights for cricket teams, coaches, and enthusiasts. Leveraging data from prominent
        sources like ESPN Cricinfo, CricketPro offers actionable intelligence that helps teams optimize player
        performance, strategize game plans, and engage with fans through detailed statistics and visualizations.
      </p>
      <p>
        In the competitive world of cricket, understanding player performance metrics is crucial for team selection,
        game strategy, and player development. However, manually extracting and analyzing batting statistics from
        extensive datasets spread across multiple web pages is time-consuming and prone to errors. To maintain their
        edge and deliver timely insights, CricketPro needs an efficient, automated solution to aggregate and analyze
        player performance data from ESPN Cricinfo&#39;s ODI (One Day International) batting statistics.
      </p>
      <p>
        CricketPro Insights has identified the need to automate the extraction and analysis of ODI batting statistics
        from ESPN Cricinfo to streamline their data processing workflow. The statistics are available on a paginated
        website, with each page containing a subset of player data. By automating this process, CricketPro aims to
        provide up-to-date insights on player performances, such as the number of duck outs (i.e. a score of zero),
        which are pivotal for team assessments and strategic planning.
      </p>
      <p>As part of this initiative, you are tasked with developing a solution that allows CricketPro analysts to:</p>
      <ol>
        <li>
          <strong>Navigate Paginated Data:</strong> Access specific pages of the ODI batting statistics based on varying
          requirements.
        </li>
        <li>
          <strong>Extract Relevant Data:</strong> Use Google Sheets&#39; <code>IMPORTHTML</code> function to pull
          tabular data from ESPN Cricinfo.
        </li>
        <li>
          <strong>Analyze Performance Metrics:</strong> Count the number of ducks (where the player was out for 0 runs)
          each player has, aiding in performance evaluations.
        </li>
      </ol>
      <h2>Your Task</h2>
      <p>
        ESPN Cricinfo has
        <a href="https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;template=results;type=batting"
          >ODI batting stats</a
        >
        for each batsman. The result is paginated across multiple pages. Count the number of ducks in page number
        <code>${p}</code>.
      </p>
      <ol>
        <li>
          <strong>Understanding the Data Source:</strong> ESPN Cricinfo&#39;s
          <a href="https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;template=results;type=batting"
            >ODI batting statistics</a
          >
          are spread across multiple pages, each containing a table of player data. Go to page number
          <code>${p}</code>.
        </li>
        <li>
          <strong>Setting Up Google Sheets:</strong> Utilize Google Sheets&#39; <code>IMPORTHTML</code> function to
          import table data from the URL for page number <code>${p}</code>.
        </li>
        <li>
          <strong>Data Extraction and Analysis:</strong> Pull the relevant table from the assigned page into Google
          Sheets. Locate the column that represents the number of ducks for each player. (It is titled &quot;0&quot;.)
          Sum the values in the &quot;0&quot; column to determine the total number of ducks on that page.
        </li>
      </ol>
      <h2>Impact</h2>
      <p>By automating the extraction and analysis of cricket batting statistics, CricketPro Insights can:</p>
      <ul>
        <li>
          <strong>Enhance Analytical Efficiency:</strong> Reduce the time and effort required to manually gather and
          process player performance data.
        </li>
        <li>
          <strong>Provide Timely Insights:</strong> Deliver up-to-date statistical analyses that aid teams and coaches
          in making informed decisions.
        </li>
        <li>
          <strong>Scalability:</strong> Easily handle large volumes of data across multiple pages, ensuring
          comprehensive coverage of player performances.
        </li>
        <li>
          <strong>Data-Driven Strategies:</strong> Enable the development of data-driven strategies for player
          selection, training focus areas, and game planning.
        </li>
        <li>
          <strong>Client Satisfaction:</strong> Improve service offerings by providing accurate and insightful analytics
          that meet the specific needs of clients in the cricketing world.
        </li>
      </ul>

      <label for="${n}" class="form-label">
        What is the total number of ducks across players on page number <code>${p}</code> of
        <a href="https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;template=results;type=batting"
          >ESPN Cricinfo's ODI batting stats</a
        >?
      </label>
      <input class="form-control" id="${n}" name="${n}" type="number" required />
    </div>
  `;return{id:n,title:d,weight:a,question:s,answer:o}}var Fe,qe=M(()=>{"use strict";Fe=H(B(),1)});function j(c,a,n={verbose:!1},d=""){if(!(c===null&&a===null)){if(c===null||a===null)throw new Error(`At ${d||"root"}: Expected ${c}, but got ${a}`);if(typeof c!="object"&&typeof a!="object"){if(c!==a)throw new Error(`At ${d||"root"}: Values don't match`+(n.verbose?`. Expected: ${JSON.stringify(c)}. Actual: ${JSON.stringify(a)}`:""));return}if(Array.isArray(c)!==Array.isArray(a))throw new Error(`At ${d||"root"}: Type mismatch - one is array, other is object`);if(Array.isArray(c)){if(c.length!==a.length)throw new Error(`At ${d||"root"}: Array length mismatch`+(n.verbose?`. Expected: ${c.length}. Actual: ${a.length}`:""));c.forEach((h,p)=>{j(h,a[p],n,`${d}[${p}]`)})}else{let h=Object.keys(c).sort(),p=Object.keys(a).sort();if(h.length!==p.length)throw new Error(`At ${d||"root"}: Different number of properties`+(n.verbose?`. Expected: ${h.length}. Actual: ${p.length}`:""));for(let r=0;r<h.length;r++)if(h[r]!==p[r])throw new Error(`At ${d||"root"}: Property name mismatch`+(n.verbose?`. Expected: ${JSON.stringify(h[r])}. Actual: ${JSON.stringify(p[r])}`:""));h.forEach(r=>{j(c[r],a[r],n,d?`${d}.${r}`:r)})}}}var ie=M(()=>{"use strict"});var He={};L(He,{default:()=>Ot});import{html as Ht}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ot({user:c,weight:a=1}){let n="q-scrape-imdb-movies",d="Scrape IMDb movies",h=(0,Be.default)(`${c.email}#${n}`),p=0,r=0;for(;r-p<1;)p=Math.floor(h()*7)+2,r=Math.floor(h()*7)+2,p>r&&([r,p]=[p,r]);let e,o=async i=>{let t;try{t=JSON.parse(i)}catch{throw new Error("Submit valid JSON.")}if(!Array.isArray(t))throw new Error("Submit a JSON array.");if(t.length===0)throw new Error("Submit at least one title.");if(t.length>25)throw new Error("Submit up to the first 25 titles only.");if(t.forEach((m,P)=>{let S=`At [${P}]`;if(!m||typeof m!="object"||Array.isArray(m))throw new Error(`${S}: Each item must be an object.`);let g=["id","rating","title","year"],w=Object.keys(m).sort();if(JSON.stringify(w)!==JSON.stringify(g))throw new Error(`${S}: Each item must contain exactly id, title, year, and rating.`);if(typeof m.id!="string"||!/^tt\d+$/.test(m.id))throw new Error(`${S}.id: Expected an IMDb title ID like tt1234567.`);if(typeof m.title!="string"||!m.title.trim())throw new Error(`${S}.title: Expected a non-empty string.`);if(!["string","number"].includes(typeof m.year)||!String(m.year).trim())throw new Error(`${S}.year: Expected a non-empty year.`);let v=Number(m.rating);if(!Number.isFinite(v)||v<p||v>r)throw new Error(`${S}.rating: Expected a rating in the requested range.`)}),!e){let m=await fetch(`/proxy/https://www.imdb.com/search/title/?user_rating=${p},${r}`);if(m.ok)e=await m.text();else throw new Error(`I wasn't able to get the IMDb data to verify. Please try again. Response: ${m.status} ${m.statusText}`)}let b=[...new DOMParser().parseFromString(e,"text/html").querySelectorAll(".ipc-metadata-list-summary-item")].map(m=>{let S=(m.querySelector(".ipc-title-link-wrapper")?.getAttribute("href")??"").match(/(tt\d+)/)?.[1],g=m.querySelector(".ipc-title__text")?.textContent,w=m.querySelector(".dli-title-metadata-item")?.textContent,v=m.querySelector(".ipc-rating-star--rating")?.textContent;return!S||!g||!w||!v?null:{id:S,title:g,year:w,rating:v}}).filter(Boolean).slice(0,25);return b.length>0&&j(b.slice(0,t.length),t,{verbose:!0}),!0},s=Ht`
    <div class="mb-3">
      <h2 id="-case-study-enhancing-content-curation-for-streamflix-streaming-service-">
        <strong>Content Curation for StreamFlix Streaming</strong>
      </h2>
      <p>
        <strong>StreamFlix</strong> is a rapidly growing streaming service aiming to provide a diverse and high-quality
        library of movies, TV shows, etc. to its subscribers. To maintain a competitive edge and ensure customer
        satisfaction, StreamFlix invests heavily in data-driven content curation. By analyzing movie ratings and other
        key metrics, the company seeks to identify films that align with subscriber preferences and emerging viewing
        trends.
      </p>
      <p>
        With millions of titles available on platforms like IMDb, manually sifting through titles to select suitable
        additions to StreamFlix&#39;s catalog is both time-consuming and inefficient. To streamline this process,
        StreamFlix&#39;s data analytics team requires an automated solution to extract and analyze movie data based on
        specific rating criteria.
      </p>
      <p>
        Develop a Python program that interacts with IMDb&#39;s dataset to extract detailed information about titles
        within a specified rating range. The extracted data should include the movie&#39;s unique ID, title, release
        year, and rating. This information will be used to inform content acquisition decisions, ensuring that
        StreamFlix consistently offers high-quality and well-received films to its audience.
      </p>
      <p>
        Imagine you are a data analyst at StreamFlix, responsible for expanding the platform&#39;s movie library. Your
        task is to identify titles that have received favorable ratings on IMDb, ensuring that the selected titles meet
        the company&#39;s quality standards and resonate with subscribers.
      </p>
      <p>To achieve this, you need to:</p>
      <ol>
        <li>
          <strong>Extract Data:</strong> Retrieve movie information from IMDb for all films that have a rating between
          <code>${p}</code> and <code>${r}</code>.
        </li>
        <li>
          <strong>Format Data:</strong> Structure the extracted information into a JSON format containing the following
          fields:
          <ul>
            <li><code>id</code>: The unique identifier for the movie on IMDb.</li>
            <li><code>title</code>: The official title of the movie.</li>
            <li><code>year</code>: The year the movie was released.</li>
            <li><code>rating</code>: The IMDb user rating for the movie.</li>
          </ul>
        </li>
      </ol>
      <h2>Your Task</h2>
      <ol>
        <li>
          <strong>Source:</strong> Utilize IMDb&#39;s advanced web search at
          <a href="https://www.imdb.com/search/title/">https://www.imdb.com/search/title/</a> to access movie data.
        </li>
        <li><strong>Filter:</strong> Filter all titles with a rating between ${p} and ${r}.</li>
        <li>
          <p>
            <strong>Format:</strong> For up to the first 25 titles, extract the necessary details: ID, title, year, and
            rating. The ID of the movie is the part of the URL after <code>tt</code> in the <code>href</code> attribute.
            For example, <a href="https://www.imdb.com/title/tt10078772/"><code>tt10078772</code></a
            >. Organize the data into a JSON structure as follows:
          </p>
          <pre><code class="json">[
  { "id": "tt1234567", "title": "Movie 1", "year": "2021", "rating": "5.8" },
  { "id": "tt7654321", "title": "Movie 2", "year": "2019", "rating": "6.2" },
  // ... more titles
]</code></pre>
        </li>
        <li><strong>Submit:</strong> Submit the JSON data in the text box below.</li>
      </ol>
      <h2>Impact</h2>
      <p>
        By completing this assignment, you&#39;ll simulate a key component of a streaming service&#39;s content
        acquisition strategy. Your work will enable StreamFlix to make informed decisions about which titles to license,
        ensuring that their catalog remains both diverse and aligned with subscriber preferences. This, in turn,
        contributes to improved customer satisfaction and retention, driving the company&#39;s growth and success in a
        competitive market.
      </p>
      <label for="${n}" class="form-label"> What is the JSON data? </label>
      <textarea class="form-control" id="${n}" name="${n}" rows="5" required></textarea>
      <p class="text-muted">
        IMDb search results may differ by region. You may need to manually translate titles. Results may also change
        periodically. You may need to re-run your scraper code.
      </p>
    </div>
  `;return{id:n,title:d,weight:a,question:s,answer:o}}var Be,Oe=M(()=>{"use strict";Be=H(B(),1);ie()});var E,N=M(()=>{"use strict";E=(c,a)=>c[Math.floor(a()*c.length)]});var _e={};L(_e,{default:()=>jt});import{html as _t}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function jt({weight:c=1}){let a="q-wikipedia-outline",n="Wikipedia Outline",d={Afghanistan:"https://en.wikipedia.org/wiki/Afghanistan",Albania:"https://en.wikipedia.org/wiki/Albania",Algeria:"https://en.wikipedia.org/wiki/Algeria",Andorra:"https://en.wikipedia.org/wiki/Andorra",Angola:"https://en.wikipedia.org/wiki/Angola","Antigua and Barbuda":"https://en.wikipedia.org/wiki/Antigua_and_Barbuda",Argentina:"https://en.wikipedia.org/wiki/Argentina",Armenia:"https://en.wikipedia.org/wiki/Armenia",Australia:"https://en.wikipedia.org/wiki/Australia",Austria:"https://en.wikipedia.org/wiki/Austria",Azerbaijan:"https://en.wikipedia.org/wiki/Azerbaijan","The Bahamas":"https://en.wikipedia.org/wiki/The_Bahamas",Bahrain:"https://en.wikipedia.org/wiki/Bahrain",Bangladesh:"https://en.wikipedia.org/wiki/Bangladesh",Barbados:"https://en.wikipedia.org/wiki/Barbados",Belarus:"https://en.wikipedia.org/wiki/Belarus",Belgium:"https://en.wikipedia.org/wiki/Belgium",Belize:"https://en.wikipedia.org/wiki/Belize",Benin:"https://en.wikipedia.org/wiki/Benin",Bhutan:"https://en.wikipedia.org/wiki/Bhutan",Bolivia:"https://en.wikipedia.org/wiki/Bolivia","Bosnia and Herzegovina":"https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina",Botswana:"https://en.wikipedia.org/wiki/Botswana",Brazil:"https://en.wikipedia.org/wiki/Brazil",Brunei:"https://en.wikipedia.org/wiki/Brunei",Bulgaria:"https://en.wikipedia.org/wiki/Bulgaria","Burkina Faso":"https://en.wikipedia.org/wiki/Burkina_Faso",Burundi:"https://en.wikipedia.org/wiki/Burundi",Cambodia:"https://en.wikipedia.org/wiki/Cambodia",Cameroon:"https://en.wikipedia.org/wiki/Cameroon",Canada:"https://en.wikipedia.org/wiki/Canada","Cape Verde":"https://en.wikipedia.org/wiki/Cape_Verde","Central African Republic":"https://en.wikipedia.org/wiki/Central_African_Republic",Chad:"https://en.wikipedia.org/wiki/Chad",Chile:"https://en.wikipedia.org/wiki/Chile",China:"https://en.wikipedia.org/wiki/China",Colombia:"https://en.wikipedia.org/wiki/Colombia",Comoros:"https://en.wikipedia.org/wiki/Comoros","Democratic Republic of the Congo":"https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo","Republic of the Congo":"https://en.wikipedia.org/wiki/Republic_of_the_Congo","Costa Rica":"https://en.wikipedia.org/wiki/Costa_Rica",Croatia:"https://en.wikipedia.org/wiki/Croatia",Cuba:"https://en.wikipedia.org/wiki/Cuba",Cyprus:"https://en.wikipedia.org/wiki/Cyprus","Czech Republic":"https://en.wikipedia.org/wiki/Czech_Republic",Danish_Realm:"https://en.wikipedia.org/wiki/Danish_Realm",Djibouti:"https://en.wikipedia.org/wiki/Djibouti",Dominica:"https://en.wikipedia.org/wiki/Dominica","Dominican Republic":"https://en.wikipedia.org/wiki/Dominican_Republic",Ecuador:"https://en.wikipedia.org/wiki/Ecuador",Egypt:"https://en.wikipedia.org/wiki/Egypt","El Salvador":"https://en.wikipedia.org/wiki/El_Salvador","Equatorial Guinea":"https://en.wikipedia.org/wiki/Equatorial_Guinea",Eritrea:"https://en.wikipedia.org/wiki/Eritrea",Estonia:"https://en.wikipedia.org/wiki/Estonia",Eswatini:"https://en.wikipedia.org/wiki/Eswatini",Ethiopia:"https://en.wikipedia.org/wiki/Ethiopia",Fiji:"https://en.wikipedia.org/wiki/Fiji",Finland:"https://en.wikipedia.org/wiki/Finland",France:"https://en.wikipedia.org/wiki/France",Gabon:"https://en.wikipedia.org/wiki/Gabon","The Gambia":"https://en.wikipedia.org/wiki/The_Gambia",Germany:"https://en.wikipedia.org/wiki/Germany",Ghana:"https://en.wikipedia.org/wiki/Ghana",Greece:"https://en.wikipedia.org/wiki/Greece",Grenada:"https://en.wikipedia.org/wiki/Grenada",Guatemala:"https://en.wikipedia.org/wiki/Guatemala",Guinea:"https://en.wikipedia.org/wiki/Guinea","Guinea-Bissau":"https://en.wikipedia.org/wiki/Guinea-Bissau",Guyana:"https://en.wikipedia.org/wiki/Guyana",Haiti:"https://en.wikipedia.org/wiki/Haiti",Honduras:"https://en.wikipedia.org/wiki/Honduras",Hungary:"https://en.wikipedia.org/wiki/Hungary",Iceland:"https://en.wikipedia.org/wiki/Iceland",India:"https://en.wikipedia.org/wiki/India",Indonesia:"https://en.wikipedia.org/wiki/Indonesia",Iran:"https://en.wikipedia.org/wiki/Iran",Iraq:"https://en.wikipedia.org/wiki/Iraq",Ireland:"https://en.wikipedia.org/wiki/Republic_of_Ireland",Israel:"https://en.wikipedia.org/wiki/Israel",Italy:"https://en.wikipedia.org/wiki/Italy","Ivory Coast":"https://en.wikipedia.org/wiki/Ivory_Coast",Jamaica:"https://en.wikipedia.org/wiki/Jamaica",Japan:"https://en.wikipedia.org/wiki/Japan",Jordan:"https://en.wikipedia.org/wiki/Jordan",Kazakhstan:"https://en.wikipedia.org/wiki/Kazakhstan",Kenya:"https://en.wikipedia.org/wiki/Kenya",Kiribati:"https://en.wikipedia.org/wiki/Kiribati",Kuwait:"https://en.wikipedia.org/wiki/Kuwait",Kyrgyzstan:"https://en.wikipedia.org/wiki/Kyrgyzstan",Laos:"https://en.wikipedia.org/wiki/Laos",Latvia:"https://en.wikipedia.org/wiki/Latvia",Lebanon:"https://en.wikipedia.org/wiki/Lebanon",Lesotho:"https://en.wikipedia.org/wiki/Lesotho",Liberia:"https://en.wikipedia.org/wiki/Liberia",Libya:"https://en.wikipedia.org/wiki/Libya",Liechtenstein:"https://en.wikipedia.org/wiki/Liechtenstein",Lithuania:"https://en.wikipedia.org/wiki/Lithuania",Luxembourg:"https://en.wikipedia.org/wiki/Luxembourg",Madagascar:"https://en.wikipedia.org/wiki/Madagascar",Malawi:"https://en.wikipedia.org/wiki/Malawi",Malaysia:"https://en.wikipedia.org/wiki/Malaysia",Maldives:"https://en.wikipedia.org/wiki/Maldives",Mali:"https://en.wikipedia.org/wiki/Mali",Malta:"https://en.wikipedia.org/wiki/Malta","Marshall Islands":"https://en.wikipedia.org/wiki/Marshall_Islands",Mauritania:"https://en.wikipedia.org/wiki/Mauritania",Mauritius:"https://en.wikipedia.org/wiki/Mauritius",Mexico:"https://en.wikipedia.org/wiki/Mexico","Federated States of Micronesia":"https://en.wikipedia.org/wiki/Federated_States_of_Micronesia",Moldova:"https://en.wikipedia.org/wiki/Moldova",Monaco:"https://en.wikipedia.org/wiki/Monaco",Mongolia:"https://en.wikipedia.org/wiki/Mongolia",Montenegro:"https://en.wikipedia.org/wiki/Montenegro",Morocco:"https://en.wikipedia.org/wiki/Morocco",Mozambique:"https://en.wikipedia.org/wiki/Mozambique",Myanmar:"https://en.wikipedia.org/wiki/Myanmar",Namibia:"https://en.wikipedia.org/wiki/Namibia",Nauru:"https://en.wikipedia.org/wiki/Nauru",Nepal:"https://en.wikipedia.org/wiki/Nepal",Netherlands:"https://en.wikipedia.org/wiki/Kingdom_of_the_Netherlands","New Zealand":"https://en.wikipedia.org/wiki/New_Zealand",Nicaragua:"https://en.wikipedia.org/wiki/Nicaragua",Niger:"https://en.wikipedia.org/wiki/Niger",Nigeria:"https://en.wikipedia.org/wiki/Nigeria","North Korea":"https://en.wikipedia.org/wiki/North_Korea","North Macedonia":"https://en.wikipedia.org/wiki/North_Macedonia",Norway:"https://en.wikipedia.org/wiki/Norway",Oman:"https://en.wikipedia.org/wiki/Oman",Pakistan:"https://en.wikipedia.org/wiki/Pakistan",Palau:"https://en.wikipedia.org/wiki/Palau",Palestine:"https://en.wikipedia.org/wiki/Palestine",Panama:"https://en.wikipedia.org/wiki/Panama","Papua New Guinea":"https://en.wikipedia.org/wiki/Papua_New_Guinea",Paraguay:"https://en.wikipedia.org/wiki/Paraguay",Peru:"https://en.wikipedia.org/wiki/Peru",Philippines:"https://en.wikipedia.org/wiki/Philippines",Poland:"https://en.wikipedia.org/wiki/Poland",Portugal:"https://en.wikipedia.org/wiki/Portugal",Qatar:"https://en.wikipedia.org/wiki/Qatar",Romania:"https://en.wikipedia.org/wiki/Romania",Russia:"https://en.wikipedia.org/wiki/Russia",Rwanda:"https://en.wikipedia.org/wiki/Rwanda","Saint Kitts and Nevis":"https://en.wikipedia.org/wiki/Saint_Kitts_and_Nevis","Saint Lucia":"https://en.wikipedia.org/wiki/Saint_Lucia","Saint Vincent and the Grenadines":"https://en.wikipedia.org/wiki/Saint_Vincent_and_the_Grenadines",Samoa:"https://en.wikipedia.org/wiki/Samoa","San Marino":"https://en.wikipedia.org/wiki/San_Marino","Saudi Arabia":"https://en.wikipedia.org/wiki/Saudi_Arabia",Senegal:"https://en.wikipedia.org/wiki/Senegal",Serbia:"https://en.wikipedia.org/wiki/Serbia",Seychelles:"https://en.wikipedia.org/wiki/Seychelles","Sierra Leone":"https://en.wikipedia.org/wiki/Sierra_Leone",Singapore:"https://en.wikipedia.org/wiki/Singapore",Slovakia:"https://en.wikipedia.org/wiki/Slovakia",Slovenia:"https://en.wikipedia.org/wiki/Slovenia","Solomon Islands":"https://en.wikipedia.org/wiki/Solomon_Islands",Somalia:"https://en.wikipedia.org/wiki/Somalia","South Africa":"https://en.wikipedia.org/wiki/South_Africa","South Korea":"https://en.wikipedia.org/wiki/South_Korea","South Sudan":"https://en.wikipedia.org/wiki/South_Sudan",Spain:"https://en.wikipedia.org/wiki/Spain","Sri Lanka":"https://en.wikipedia.org/wiki/Sri_Lanka",Sudan:"https://en.wikipedia.org/wiki/Sudan",Suriname:"https://en.wikipedia.org/wiki/Suriname",Sweden:"https://en.wikipedia.org/wiki/Sweden",Switzerland:"https://en.wikipedia.org/wiki/Switzerland",Syria:"https://en.wikipedia.org/wiki/Syria",Tajikistan:"https://en.wikipedia.org/wiki/Tajikistan",Tanzania:"https://en.wikipedia.org/wiki/Tanzania",Thailand:"https://en.wikipedia.org/wiki/Thailand",Togo:"https://en.wikipedia.org/wiki/Togo",Tonga:"https://en.wikipedia.org/wiki/Tonga","Trinidad and Tobago":"https://en.wikipedia.org/wiki/Trinidad_and_Tobago",Tunisia:"https://en.wikipedia.org/wiki/Tunisia",Turkey:"https://en.wikipedia.org/wiki/Turkey",Turkmenistan:"https://en.wikipedia.org/wiki/Turkmenistan",Tuvalu:"https://en.wikipedia.org/wiki/Tuvalu",Uganda:"https://en.wikipedia.org/wiki/Uganda",Ukraine:"https://en.wikipedia.org/wiki/Ukraine","United Arab Emirates":"https://en.wikipedia.org/wiki/United_Arab_Emirates","United Kingdom":"https://en.wikipedia.org/wiki/United_Kingdom","United States":"https://en.wikipedia.org/wiki/United_States",Uruguay:"https://en.wikipedia.org/wiki/Uruguay",Uzbekistan:"https://en.wikipedia.org/wiki/Uzbekistan",Vanuatu:"https://en.wikipedia.org/wiki/Vanuatu","Vatican City":"https://en.wikipedia.org/wiki/Vatican_City",Venezuela:"https://en.wikipedia.org/wiki/Venezuela",Vietnam:"https://en.wikipedia.org/wiki/Vietnam",Yemen:"https://en.wikipedia.org/wiki/Yemen",Zambia:"https://en.wikipedia.org/wiki/Zambia",Zimbabwe:"https://en.wikipedia.org/wiki/Zimbabwe"},h=new Map;async function p(i){if(h.has(i))return h.get(i);let t=await fetch(`/proxy/${i}`).then(m=>m.text()),b=[...new DOMParser().parseFromString(t,"text/html").querySelectorAll("h1, h2, h3, h4, h5, h6")].map(m=>[+m.tagName.slice(1),m.textContent]);return h.set(i,b),b}let r,e,o=async i=>{if(i=i.trim(),!i.startsWith("http"))throw new Error("Expected a URL");(!r||e<Date.now()-1e3*60*5)&&(r=E(Object.keys(d),Math.random),e=Date.now());let t=await p(d[r]);return(await fetch(i+"?"+new URLSearchParams({country:r})).then(u=>u.text())).trim().replace(/\n+/g,`
`).split(`
`).filter(u=>u.match(/^#+/)).forEach((u,f)=>{let b=u.match(/^#+/)[0].length,m=u.slice(b).trim();if(t[f][0]!==b)throw new Error(`Heading ${f+1}: Expected level ${t[f][0]} but got ${b}`);if(t[f][1]!==m)throw new Error(`Heading ${f+1}: Expected ${t[f][1]} but got ${m}`)}),!0},s=_t`
    <div class="mb-3">
      <h2 id="a-country-information-api-for-globaledu">A Country Information API for GlobalEdu</h2>
      <p>
        <strong>GlobalEdu Platforms</strong> is a leading provider of educational technology solutions, specializing in
        creating interactive and informative content for students and educators worldwide. Their suite of products
        includes digital textbooks, educational apps, and online learning platforms that aim to make learning more
        engaging and accessible. To enhance their offerings, GlobalEdu Platforms seeks to integrate comprehensive
        country information into their educational tools, enabling users to access structured and easily navigable
        content about various nations.
      </p>
      <p>
        With the vast amount of information available on platforms like Wikipedia, manually curating and organizing
        country-specific data for educational purposes is both time-consuming and inefficient. GlobalEdu Platforms aims
        to automate this process to ensure that their educational materials are up-to-date, accurate, and
        well-structured. The key challenges they face include:
      </p>
      <ol>
        <li>
          <strong>Content Organization:</strong> Presenting information in a structured and hierarchical manner that
          aligns with educational standards.
        </li>
        <li>
          <strong>Scalability:</strong> Handling data for a large number of countries without manual intervention.
        </li>
        <li>
          <strong>Accessibility:</strong> Ensuring that the information is easily accessible from various applications
          and platforms used by educators and students.
        </li>
        <li>
          <strong>Interoperability:</strong> Allowing cross-origin requests to integrate the API seamlessly with
          different front-end applications.
        </li>
      </ol>
      <p>
        To address these challenges, GlobalEdu Platforms has decided to develop a web application that exposes a RESTful
        API. This API will allow their educational tools to fetch and display structured outlines of Wikipedia pages for
        any given country. The application needs to:
      </p>
      <ul>
        <li>Accept a country name as a query parameter.</li>
        <li>Fetch the corresponding Wikipedia page for that country.</li>
        <li>Extract all headings (H1 to H6) from the page.</li>
        <li>Generate a Markdown-formatted outline that reflects the hierarchical structure of the content.</li>
        <li>
          Enable Cross-Origin Resource Sharing (CORS) to allow GET requests from any origin, facilitating seamless
          integration with various educational platforms.
        </li>
      </ul>
      <h2 id="your-task">Your Task</h2>
      <p>
        Write a web application that exposes an API with a single query parameter: <code>?country=</code>. It should
        fetch the Wikipedia page of the country, extracts all headings (H1 to H6), and create a Markdown outline for the
        country. The outline should look like this:
      </p>
      <pre><code class="language-markdown">
## Contents

# Vanuatu

## Etymology

## History

### Prehistory

...</code></pre>
      <ol>
        <li>
          <strong>API Development:</strong> Choose any web framework (e.g., FastAPI) to develop the web application.
          Create an API endpoint (e.g., <code>/api/outline</code>) that accepts a <code>country</code> query parameter.
        </li>
        <li>
          <strong>Fetching Wikipedia Content:</strong> Find out the Wikipedia URL of the country and fetch the
          page&#39;s HTML.
        </li>
        <li>
          <strong>Extracting Headings:</strong> Use an HTML parsing library (e.g., BeautifulSoup, lxml) to parse the
          fetched Wikipedia page. Extract all headings (H1 to H6) from the page, maintaining order.
        </li>
        <li>
          <strong>Generating Markdown Outline:</strong> Convert the extracted headings into a Markdown-formatted
          outline. Headings should begin with <code>#</code>.
        </li>
        <li>
          <strong>Enabling CORS:</strong> Configure the web application to include appropriate CORS headers, allowing
          GET requests from any origin.
        </li>
      </ol>

      <label for="${a}" class="form-label"> What is the URL of your API endpoint? </label>
      <input class="form-control" id="${a}" name="${a}" type="url" required />
      <p class="text-muted">
        We'll check by sending a request to this URL with <code>?country=...</code> passing different countries.
      </p>
    </div>
  `;return{id:a,title:n,weight:c,question:s,answer:o}}var je=M(()=>{"use strict";N()});var Ge,Ne=M(()=>{Ge={"New York":[40.7128,-74.006],"Los Angeles":[34.0522,-118.2437],London:[51.5074,-.1278],Tokyo:[35.6895,139.6917],Osaka:[34.6937,135.5023],Paris:[48.8566,2.3522],"New Delhi":[28.6139,77.209],Sydney:[33.8688,151.2093],Toronto:[43.65107,-79.347015],"Mexico City":[19.432608,-99.133209],Shanghai:[31.2304,121.4737],Dubai:[25.276987,55.296249],Moscow:[55.7558,37.6176],Istanbul:[41.0082,28.9784],Mumbai:[19.076,72.8777],Bangkok:[13.7563,100.5018],"Cape Town":[33.9249,18.4241],Singapore:[1.3521,103.8198],"Hong Kong":[22.3193,114.1694],Barcelona:[41.3851,2.1734],Berlin:[52.52,13.405],Rome:[41.9028,12.4964],Chicago:[41.8781,-87.6298],"Buenos Aires":[34.6037,-58.3816],Madrid:[40.4168,-3.7038],"San Francisco":[37.7749,-122.4194],"Rio de Janeiro":[22.9068,-43.1729],Seoul:[37.5665,126.978],Santiago:[33.4489,-70.6693],Lisbon:[38.7223,-9.1393],Vienna:[48.2082,16.3738],Amsterdam:[52.3676,4.9041],Cairo:[30.0444,31.2357],Jakarta:[6.2088,106.8456],Lagos:[6.5244,3.3792],"Kuala Lumpur":[3.139,101.6869],Vancouver:[49.2827,-123.1207],Manila:[14.5995,120.9842],Athens:[37.9838,23.7275],Warsaw:[52.2297,21.0122],Budapest:[47.4979,19.0402],Helsinki:[60.1695,24.9354],Stockholm:[59.3293,18.0686],Brussels:[50.8503,4.3517],Prague:[50.0755,14.4378],Oslo:[59.9139,10.7522],Zurich:[47.3769,8.5417],"Tel Aviv":[32.0853,34.7818],Doha:[25.276987,51.520008],Dublin:[53.3498,-6.2603],Lima:[12.0464,-77.0428],Bogota:[4.711,-74.0721],Montreal:[45.5017,-73.5673],Miami:[25.7617,-80.1918],Seattle:[47.6062,-122.3321],Boston:[42.3601,-71.0589],Houston:[29.7604,-95.3698],Phoenix:[33.4484,-112.074],Dallas:[32.7767,-96.797],Atlanta:[33.749,-84.388],"San Diego":[32.7157,-117.1611],Caracas:[10.4806,-66.9036],"Sao Paulo":[23.5505,-46.6333],Melbourne:[37.8136,144.9631],Auckland:[36.8485,174.7633],Wellington:[41.2865,174.7762],Perth:[31.9505,115.8605],Brisbane:[27.4698,153.0251],Copenhagen:[55.6761,12.5683],Hanoi:[21.0285,105.8542],"Ho Chi Minh City":[10.8231,106.6297],Taipei:[25.032969,121.565418],Nairobi:[1.286389,36.817223],Accra:[5.603716,-.187],Casablanca:[33.589886,-7.603869],Algiers:[36.737232,3.086472],Kinshasa:[4.441931,15.266293],Kigali:[1.944072,30.061885],"Addis Ababa":[9.005401,38.763611],Luanda:[8.838333,13.234444],"Abu Dhabi":[24.453884,54.377343],Muscat:[23.588,58.3829],Jeddah:[21.2854,39.2376],Riyadh:[24.7136,46.6753],"Kuwait City":[29.3759,47.9774],Tehran:[35.6892,51.389],Karachi:[24.8607,67.0011],Dhaka:[23.8103,90.4125],Lahore:[31.5204,74.3587],Colombo:[6.9271,79.8612],Kathmandu:[27.7172,85.324],Islamabad:[33.6844,73.0479],Tashkent:[41.2995,69.2401],Baku:[40.4093,49.8671],Yerevan:[40.1872,44.5152],Tbilisi:[41.7151,44.8271],Bishkek:[42.8746,74.5698],Kyoto:[35.02107,135.75385],"Nur-Sultan":[51.1655,71.4272],Ulaanbaatar:[47.8864,106.9057],Almaty:[43.2565,76.9283],Beijing:[39.9042,116.4074]}});var ze={};L(ze,{default:()=>Ut});import{html as Gt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ut({user:c,weight:a=1}){let n="q-bbc-weather-api",d="Scrape the BBC Weather API",h=(0,Ue.default)(`${c.email}#${n}`),p=E(Object.keys(Ge),h),r,e,o,s=async t=>{if(r||(r=(await fetch("/proxy/https://locator-service.api.bbci.co.uk/locations?"+new URLSearchParams({api_key:"AGbFAKx58hyjQScCXIYrxuEwJh2W2cmv",stack:"aws",locale:"en",filter:"international","place-types":"settlement,airport,district",order:"importance",s:p,a:!0,format:"json"})).then(f=>f.json())).response.results.results[0].id),!o||Date.now()-e>1800*1e3){let u=await fetch(`/proxy/https://weather-broker-cdn.api.bbci.co.uk/en/forecast/aggregated/${r}`).then(f=>f.json());e=Date.now(),o=Object.fromEntries(u.forecasts.map(f=>[f.summary.report.localDate,f.summary.report.enhancedWeatherDescription]))}let l=JSON.parse(t);return j(o,l,{verbose:!0}),!0},i=Gt`
    <div class="mb-3">
      <h2>Weather Data Integration for AgroTech Insights</h2>
      <p>
        <strong>AgroTech Insights</strong> is a leading agricultural technology company that provides data-driven
        solutions to farmers and agribusinesses. By leveraging advanced analytics and real-time data, AgroTech helps
        optimize crop yields, manage resources efficiently, and mitigate risks associated with adverse weather
        conditions. Accurate and timely weather forecasts are crucial for making informed decisions in agricultural
        planning and management.
      </p>
      <p>
        Farmers and agribusinesses rely heavily on precise weather information to plan planting schedules, irrigation,
        harvesting, and protect crops from extreme weather events. However, accessing and processing weather data from
        multiple sources can be time-consuming and technically challenging. AgroTech Insights seeks to automate the
        extraction and transformation of weather data to provide seamless, actionable insights to its clients.
      </p>
      <p>
        AgroTech Insights has partnered with various stakeholders to enhance its weather forecasting capabilities. One
        of the key requirements is to integrate weather forecast data for specific regions to support crop management
        strategies. For this purpose, AgroTech utilizes the <strong>BBC Weather API</strong>, a reliable source of
        detailed weather information.
      </p>
      <h2>Your Task</h2>
      <p>As part of this initiative, you are tasked with developing a system that automates the following:</p>
      <ol>
        <li>
          <strong>API Integration and Data Retrieval:</strong> Use the BBC Weather API to fetch the weather forecast for
          <code>${p}</code>. Send a GET request to the locator service to obtain the city&#39;s
          <code>locationId</code>. Include necessary query parameters such as API key, locale, filters, and search term
          (<code>city</code>).
        </li>
        <li>
          <strong>Weather Data Extraction:</strong> Retrieve the weather forecast data using the obtained
          <code>locationId</code>. Send a GET request to the weather broker API endpoint with the
          <code>locationId</code>.
        </li>
        <li>
          <strong>Data Transformation:</strong> Extract the <code>localDate</code> and
          <code>enhancedWeatherDescription</code> from each day&#39;s forecast. Iterate through the
          <code>forecasts</code> array in the API response and map each <code>localDate</code> to its corresponding
          <code>enhancedWeatherDescription</code>. Create a JSON object where each key is the <code>localDate</code> and
          the value is the <code>enhancedWeatherDescription</code>.
        </li>
      </ol>
      <p>The output would look like this:</p>
      <pre><code class="lang-json">{
  "2025-01-01": "Sunny with scattered clouds",
  "2025-01-02": "Partly cloudy with a chance of rain",
  "2025-01-03": "Overcast skies",
  // ... additional days
}</code></pre>

      <label for="${n}" class="form-label">
        What is the JSON weather forecast description for <code>${p}</code>?
      </label>
      <textarea rows="6" class="form-control" id="${n}" name="${n}" required></textarea>
    </div>
  `;return{id:n,title:d,weight:a,question:i,answer:s}}var Ue,We=M(()=>{"use strict";Ue=H(B(),1);Ne();ie();N()});var Ke={};L(Ke,{default:()=>Wt});import{html as zt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Wt({user:c,weight:a=1}){let n="q-nominatim-api",d="Find the bounding box of a city",h=[{city:"Delhi",country:"India"},{city:"Shanghai",country:"China"},{city:"Mumbai",country:"India"},{city:"Beijing",country:"China"},{city:"Cairo",country:"Egypt"},{city:"Dhaka",country:"Bangladesh"},{city:"Mexico City",country:"Mexico"},{city:"Karachi",country:"Pakistan"},{city:"Chongqing",country:"China"},{city:"Istanbul",country:"Turkey"},{city:"Buenos Aires",country:"Argentina"},{city:"Kolkata",country:"India"},{city:"Lagos",country:"Nigeria"},{city:"Kinshasa",country:"DR Congo"},{city:"Manila",country:"Philippines"},{city:"Tianjin",country:"China"},{city:"Guangzhou",country:"China"},{city:"Shenzhen",country:"China"},{city:"Lahore",country:"Pakistan"},{city:"Bangalore",country:"India"},{city:"Paris",country:"France"},{city:"Jakarta",country:"Indonesia"},{city:"Chennai",country:"India"},{city:"Lima",country:"Peru"},{city:"Bangkok",country:"Thailand"},{city:"New York City",country:"USA"},{city:"Hyderabad",country:"India"},{city:"Wuhan",country:"China"},{city:"Chengdu",country:"China"},{city:"Nagoya",country:"Japan"},{city:"London",country:"United Kingdom"},{city:"Tehran",country:"Iran"},{city:"Ho Chi Minh City",country:"Vietnam"},{city:"Chicago",country:"USA"},{city:"Luanda",country:"Angola"},{city:"Ahmedabad",country:"India"},{city:"Hangzhou",country:"China"},{city:"Quanzhou",country:"China"},{city:"Shijiazhuang",country:"China"},{city:"Foshan",country:"China"},{city:"Santiago",country:"Chile"},{city:"Riyadh",country:"Saudi Arabia"},{city:"Jeddah",country:"Saudi Arabia"},{city:"Cape Town",country:"South Africa"},{city:"Dar es Salaam",country:"Tanzania"},{city:"Addis Ababa",country:"Ethiopia"},{city:"Khartoum",country:"Sudan"},{city:"Algiers",country:"Algeria"},{city:"Luanda",country:"Angola"},{city:"Harare",country:"Zimbabwe"},{city:"Freetown",country:"Sierra Leone"}],p=(0,Je.default)(`${c.email}#${n}`),{city:r,country:e}=E(h,p),o="https://nominatim.openstreetmap.org/search?"+new URLSearchParams({format:"jsonv2",city:r,country:e}),s=E(["minimum latitude","maximum latitude"],p),i,t=async u=>{i||(i=await fetch(o).then(g=>g.json()));let f=i.filter(g=>g.addresstype==="city").sort((g,w)=>w.importance-g.importance),[b,m]=[f[0].osm_id,f[0].boundingbox],P=("0000"+b).slice(-4),S=s=="minimum latitude"?m[0]:m[1];if(!Number.isFinite(+u))throw new Error(`Expected a number, got ${u}`);if(Math.abs(+u-S)>.001)throw new Error(`Incorrect latitude. Check OSM ID ending with ${P}`);return!0},l=zt`
    <div class="mb-3">
      <h2>Geospatial Data Optimization for UrbanRide</h2>
      <p>
        <strong>UrbanRide</strong> is a leading transportation and logistics company operating in major metropolitan
        areas worldwide. To enhance their service efficiency, optimize route planning, and improve customer
        satisfaction, UrbanRide relies heavily on accurate geospatial data. Precise bounding box information of cities
        helps in defining service zones, managing fleet distribution, and analyzing regional demand patterns.
      </p>
      <p>
        As UrbanRide expands into new cities, the company faces the challenge of accurately delineating service areas
        within these urban environments. Defining the geographical boundaries of a city is crucial for:
      </p>
      <ul>
        <li>
          <strong>Route Optimization:</strong> Ensuring drivers operate within designated zones to minimize transit
          times and fuel consumption.
        </li>
        <li>
          <strong>Fleet Management:</strong> Allocating vehicles effectively across different regions based on demand
          and service coverage.
        </li>
        <li>
          <strong>Market Analysis:</strong> Understanding regional demand to tailor services and promotional efforts
          accordingly.
        </li>
      </ul>
      <p>
        However, manually extracting and verifying bounding box data for each city is time-consuming and prone to
        inconsistencies, especially when dealing with cities that share names across different countries or have
        multiple administrative districts.
      </p>
      <p>
        UrbanRide’s data analytics team needs to automate the extraction of precise bounding box coordinates
        (specifically the minimum and maximum latitude) for various populous cities across different countries. This
        automation ensures consistency, accuracy, and scalability as the company grows its operations.
      </p>
      <p>
        To achieve this, the team utilizes the <strong>Nominatim API</strong>, a geocoding service based on
        OpenStreetMap data, to programmatically retrieve geospatial information. However, challenges arise when cities
        with the same name exist in multiple countries or have multiple entries within the same country. To address
        this, the team must implement a method to select the correct city instance based on specific identifiers (e.g.,
        <code>osm_id</code> patterns).
      </p>
      <h2>Your Task</h2>
      <p>What is the ${s} of the bounding box of the city ${r} in the country ${e} on the Nominatim API?</p>
      <ol>
        <li>
          <strong>API Integration:</strong> Use the Nominatim API to fetch geospatial data for a specified city within a
          country via a GET request to the Nominatim API with parameters for the city and country. Ensure adherence to
          Nominatim’s usage policies, including rate limiting and proper attribution.
        </li>
        <li>
          <strong>Data Retrieval and Filtering:</strong> Parse the JSON response from the API. If multiple results are
          returned (e.g., multiple cities named “Springfield” in different states), filter the results based on the
          provided <code>osm_id</code> ending to select the correct city instance.
        </li>
        <li>
          <strong>Parameter Extraction:</strong> Access the <code>boundingbox</code> attribute. Depending on whether
          you&#39;re looking for the minimum or maximum latitude, extract the corresponding latitude value.
        </li>
      </ol>
      <h2>Impact</h2>
      <p>By automating the extraction and processing of bounding box data, UrbanRide can:</p>
      <ul>
        <li>
          <strong>Optimize Routing:</strong> Enhance route planning algorithms with precise geographical boundaries,
          reducing delivery times and operational costs.
        </li>
        <li>
          <strong>Improve Fleet Allocation:</strong> Allocate vehicles more effectively across defined service zones
          based on accurate city extents.
        </li>
        <li>
          <strong>Enhance Market Analysis:</strong> Gain deeper insights into regional performance, enabling targeted
          marketing and service improvements.
        </li>
        <li>
          <strong>Scale Operations:</strong> Seamlessly integrate new cities into their service network with minimal
          manual intervention, ensuring consistent data quality.
        </li>
      </ul>

      <label for="${n}" class="form-label">
        What is the ${s} of the bounding box of the city ${r} in the country ${e} on the Nominatim API?
      </label>
      <label for="${n}" class="form-label">Value of the ${s}</label>
      <input class="form-control" id="${n}" name="${n}" required />
    </div>
  `;return{id:n,title:d,weight:a,question:l,answer:t}}var Je,Ye=M(()=>{"use strict";Je=H(B(),1);N()});var Xe={};L(Xe,{default:()=>Kt});import{html as Jt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Kt({user:c,weight:a=1}){let n="q-hacker-news-search",d="Search Hacker News",h=(0,Ve.default)(`${c.email}#${n}`),r=E(["Python","JavaScript","Rust","Go","TypeScript","WebAssembly","Kubernetes","Docker","PostgreSQL","SQLite","GPT","LLM","AI","Machine Learning","OpenAI","DeepSeek","WebRTC","Cloudflare","AWS","Linux","Unix","DuckDB","Startup","Funding","Bootstrapping","Indie Hackers","SaaS","Venture Capital","Stripe","Elon Musk","Open Source","Encryption","VPN","Signal","Tor","Privacy","Cybersecurity","Hacker","Ransomware","2FA","Web Scraping","Remote Work","Productivity","Quantum Computing","Side Projects","Text Editor","Self-Hosting","Minimalism","Data Science","Hacker Culture"],h),e=Math.floor(h()*70)+30,o,s=async t=>{if(t=t.trim(),!o){let l=await fetch("/proxy/https://hnrss.org/newest?"+new URLSearchParams({q:r,points:e}));if(!l.ok)throw new Error(`Failed to fetch Hacker News: ${l.status} ${l.statusText}`);let u=await l.text(),m=new DOMParser().parseFromString(u,"text/xml").querySelector("item link");if(!m)throw new Error("No items found");o=m.textContent}if(t!==o)throw new Error("Incorrect link");return!0},i=Jt`
    <div class="mb-3">
      <h2>Media Intelligence for TechInsight Analytics</h2>
      <p>
        <strong>TechInsight Analytics</strong> is a leading market research firm specializing in technology trends and
        media intelligence. The company provides actionable insights to tech companies, startups, and investors by
        analyzing online discussions, news articles, and social media posts. One of their key data sources is
        <strong>Hacker News</strong>, a popular platform where tech enthusiasts and professionals share and discuss the
        latest in technology, startups, and innovation.
      </p>
      <p>
        In the rapidly evolving tech landscape, staying updated with the latest trends and public sentiments is crucial
        for TechInsight Analytics&#39; clients. Manual monitoring of Hacker News posts for specific topics and
        engagement levels is inefficient and error-prone due to the high volume of daily posts. To address this,
        TechInsight seeks to automate the process of identifying and extracting relevant Hacker News posts that mention
        specific technology topics and have garnered significant attention (measured by points).
      </p>
      <p>
        TechInsight Analytics has developed an internal tool that leverages the
        <a href="https://hnrss.github.io/">HNRSS API</a> to fetch the latest Hacker News posts. The tool needs to
        perform the following tasks:
      </p>
      <ol>
        <li>
          <strong>Topic Monitoring:</strong> Continuously monitor Hacker News for posts related to specific technology
          topics, such as &quot;Artificial Intelligence,&quot; &quot;Blockchain,&quot; or &quot;Cybersecurity.&quot;
        </li>
        <li>
          <strong>Engagement Filtering:</strong> Identify posts that have received a minimum number of points (votes) to
          ensure the content is highly engaging and relevant.
        </li>
        <li>
          <strong>Data Extraction:</strong> Extract essential details from the qualifying posts, including the
          post&#39;s link for further analysis and reporting.
        </li>
      </ol>
      <p>To achieve this, the team needs to create a program that:</p>
      <ul>
        <li>Searches Hacker News for the latest posts mentioning a specified topic.</li>
        <li>Filters these posts based on a minimum points threshold.</li>
        <li>Retrieves and returns the link to the most relevant post.</li>
      </ul>
      <h2>Your Task</h2>
      <p>
        Search using the <a href="https://hnrss.github.io/">Hacker News RSS API</a> for the latest Hacker News post
        mentioning <code>${r}</code> and having a minimum of <code>${e}</code> points. What is the link that it
        points to?
      </p>
      <ol>
        <li>
          <strong>Automate Data Retrieval:</strong> Utilize the HNRSS API to fetch the latest Hacker News posts. Use the
          URL relevant to fetching the latest posts, searching for topics and filtering by a minimum number of points.
        </li>
        <li>
          <strong>Extract and Present Data:</strong> Extract the most recent <code>&lt;item&gt;</code> from this result.
          Get the <code>&lt;link&gt;</code> tag inside it.
        </li>
        <li><strong>Share the result:</strong> Type in just the URL in the answer.</li>
      </ol>

      <label for="${n}" class="form-label">
        What is the link to the latest Hacker News post mentioning <code>${r}</code> having at least ${e} points?
      </label>
      <input class="form-control" id="${n}" name="${n}" type="url" required />
    </div>
  `;return{id:n,title:d,weight:a,question:i,answer:s}}var Ve,Qe=M(()=>{"use strict";Ve=H(B(),1);N()});var et={};L(et,{default:()=>Vt});import{html as Yt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Vt({user:c,weight:a=3}){let n="q-find-newest-github-user",d="Find newest GitHub user",h=["London","Bangalore","Tokyo","Berlin","Toronto","Paris","Beijing","Mumbai","Delhi","Chennai","Hyderabad","Singapore","Shanghai","Boston","Chicago","Basel","Seattle","Moscow","Sydney","Melbourne","Dublin","Austin","Zurich","Stockholm","Barcelona"],p=(0,Ze.default)(`${c.email}#${n}`),r=h[Math.floor(p()*h.length)],e=(Math.floor(p()*15)+5)*10,o=Yt`
    <h2>Emerging Developer Talent for CodeConnect</h2>
    <p>
      <strong>CodeConnect</strong> is an innovative recruitment platform that specializes in matching high-potential
      tech talent with forward-thinking companies. As the demand for skilled software developers grows, CodeConnect is
      committed to staying ahead of trends by leveraging data-driven insights to identify emerging developers—especially
      those who demonstrate strong community influence on platforms like GitHub.
    </p>
    <p>
      For CodeConnect, a key objective is to tap into regional talent pools to support local hiring initiatives and
      foster diversity within tech teams. One specific challenge is identifying developers in major tech hubs (such as
      Shanghai) who not only have established GitHub profiles but also show early signs of influence, as indicated by
      their follower counts.
    </p>
    <p>
      However, with millions of developers on GitHub and constantly evolving profiles, manually filtering through the
      data is impractical. CodeConnect needs an automated solution that:
    </p>
    <ol>
      <li>
        <strong>Filters Developer Profiles:</strong> Retrieves GitHub users based on location and a minimum follower
        threshold (e.g., over 60 followers) to focus on those with some level of social proof.
      </li>
      <li>
        <strong>Identifies the Newest Talent:</strong> Determines the most recent GitHub user in the selected group,
        providing insight into new emerging talent.
      </li>
      <li>
        <strong>Standardizes Data:</strong> Returns the account creation date in a standardized ISO 8601 format,
        ensuring consistent reporting across the organization.
      </li>
    </ol>
    <p>
      The recruitment team at CodeConnect is launching a new initiative aimed at hiring young, promising developers in
      Shanghai—a city known for its vibrant tech community. To support this initiative, the team has commissioned a
      project to use the GitHub API to find all users located in Shanghai with more than 60 followers. From this
      filtered list, they need to identify the newest account based on the profile creation date. This information will
      help the team target outreach efforts to developers who have recently joined the platform and may be eager to
      explore new career opportunities.
    </p>
    <h2>Your Task</h2>
    <p>
      Using the <a href="https://docs.github.com/en/rest">GitHub API</a>, find all users located in the city
      <code>${r}</code> with over <code>${e}</code> followers.
    </p>
    <p>When was the newest user's GitHub profile created?</p>
    <ol>
      <li>
        <strong>API Integration and Data Retrieval:</strong> Leverage GitHub’s search endpoints to query users by
        location and filter them by follower count.
      </li>
      <li>
        <strong>Data Processing:</strong> From the returned list of GitHub users, isolate those profiles that meet the
        specified criteria.
      </li>
      <li>
        <strong>Sort and Format:</strong> Identify the &quot;newest&quot; user by comparing the
        <code>created_at</code> dates provided in the user profile data. Format the account creation date in the ISO
        8601 standard (e.g., &quot;2024-01-01T00:00:00Z&quot;).
      </li>
    </ol>
    <h2>Impact</h2>
    <p>By automating this data retrieval and filtering process, CodeConnect gains several strategic advantages:</p>
    <ul>
      <li>
        <strong>Targeted Recruitment:</strong> Quickly identify new, promising talent in key regions, allowing for more
        focused and timely recruitment campaigns.
      </li>
      <li>
        <strong>Competitive Intelligence:</strong> Stay updated on emerging trends within local developer communities
        and adjust talent acquisition strategies accordingly.
      </li>
      <li>
        <strong>Efficiency:</strong> Automating repetitive data collection tasks frees up time for recruiters to focus
        on engagement and relationship-building.
      </li>
      <li>
        <strong>Data-Driven Decisions:</strong> Leverage standardized and reliable data to support strategic business
        decisions in recruitment and market research.
      </li>
    </ul>
    <div class="mb-3">
      <label for="${n}" class="form-label"
        >Enter the date (ISO 8601, e.g. "2024-01-01T00:00:00Z") when the newest user joined GitHub.</label
      >
      <input class="form-control" id="${n}" name="${n}" />
      <p class="text-muted">
        Search using <code>location:</code> and <code>followers:</code> filters, sort by <code>joined</code> descending,
        fetch the first <code>url</code>, and enter the <code>created_at</code> field. Ignore ultra-new users who JUST
        joined, i.e. after <code>${new Date().toLocaleString()}</code>.
      </p>
    </div>
  `,s;return{id:n,title:d,weight:a,question:o,answer:async t=>{if(!s){let l=await fetch(`https://api.github.com/search/users?q=location:${r}+followers:%3E=${e}&sort=joined&order=desc`).then(f=>f.json());s=(await fetch(l.items[0].url).then(f=>f.json())).created_at}return t==s}}}var Ze,tt=M(()=>{"use strict";Ze=H(B(),1)});var it={};L(it,{default:()=>Zt});import{html as Xt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{parse as Qt}from"https://cdn.jsdelivr.net/npm/yaml/+esm";async function Zt({user:c,weight:a=1}){let n="q-scheduled-github-actions",d="Create a Scheduled GitHub Action",h=async r=>{let e=r.match(/https:\/\/github\.com\/([^/]+)\/([^/]+)/);if(!e)throw new Error("URL does not match https://github.com/<user>/<repo>");let[,o,s]=e,i=`https://api.github.com/repos/${o}/${s}/actions/runs`,{workflow_runs:t}=await fetch(i).then(y=>y.json());if(!t?.length)throw new Error("No workflow runs found");let l=t[0],u=`https://api.github.com/repos/${o}/${s}/contents/.github/workflows`,f=await fetch(u).then(y=>y.json());if(!f?.length)throw new Error("No workflow files found");let b=!1;for(let y of f){let k=await fetch(y.download_url).then(D=>D.text()),A=Qt(k);for(let D of A?.on?.schedule??[]){let I=D.cron.trim().split(/\s+/);I[0]!="*"&&I[1]!="*"&&I[2]=="*"&&I[3]=="*"&&I[4]=="*"&&(b=!0)}}if(!b)throw new Error("No daily scheduled triggers found in workflows");let{jobs:m}=await fetch(l.jobs_url).then(y=>y.json()),P=!1,S=`https://api.github.com/repos/${o}/${s}/commits`,g=await fetch(S).then(y=>y.json()),w=new Date(l.created_at),v=new Date(l.updated_at),x=g.some(y=>{let k=new Date(y.commit.author.date);return k>=w&&k<=new Date(v.getTime()+5*6e4)});for(let{steps:y}of m)for(let{name:k}of y)k.includes(c.email)&&(P=!0);if(!P)throw new Error(`Latest run does ${l.html_url} not include ${c.email} in the name`);if(!x)throw new Error(`Latest workflow run was at ${v.toLocaleString()} but there was no commit to the repo after that within 5 minutes`);return!0},p=Xt`
    <div class="mb-3">
      <h2>Automating Repository Updates for DevSync</h2>
      <p>
        <strong>DevSync Solutions</strong> is a mid-sized software development company specializing in collaborative
        tools for remote teams. With a growing client base and an expanding portfolio of projects, DevSync emphasizes
        efficient workflow management and robust version control practices to maintain high-quality software delivery.
      </p>
      <p>
        As part of their commitment to maintaining seamless and transparent development processes, DevSync has
        identified the need to implement automated daily updates to their GitHub repositories. These updates serve
        multiple purposes:
      </p>
      <ol>
        <li>
          <strong>Activity Tracking:</strong> Ensuring that each repository reflects daily activity helps in monitoring
          project progress and team engagement.
        </li>
        <li>
          <strong>Automated Documentation:</strong> Regular commits can be used to update status files, logs, or
          documentation without manual intervention.
        </li>
        <li>
          <strong>Backup and Recovery:</strong> Automated commits provide an additional layer of backup, ensuring that
          changes are consistently recorded.
        </li>
        <li>
          <strong>Compliance and Auditing:</strong> Maintaining a clear commit history aids in compliance with industry
          standards and facilitates auditing processes.
        </li>
      </ol>
      <p>
        Manually managing these daily commits is inefficient and prone to human error, especially as the number of
        repositories grows. To address this, DevSync seeks to automate the process using GitHub Actions, ensuring
        consistency, reliability, and scalability across all projects.
      </p>
      <p>
        DevSync&#39;s DevOps team has decided to standardize the implementation of GitHub Actions across all company
        repositories. The objective is to create a scheduled workflow that runs once daily, adds a commit to the
        repository, and ensures that these actions are consistently tracked and verifiable.
      </p>
      <p>
        As a junior developer or DevOps engineer at DevSync, you are tasked with setting up this automation for a
        specific repository. This exercise will not only enhance your understanding of GitHub Actions but also
        contribute to the company&#39;s streamlined workflow management.
      </p>

      <h2>Your Task</h2>
      <p>
        Create a scheduled <a href="https://github.com/features/actions">GitHub action</a> that runs daily and adds a
        commit to your repository. The workflow should:
      </p>

      <ul>
        <li>
          Use <code>schedule</code> with <code>cron</code> syntax to run <strong>once per day</strong> (must use
          specific hours/minutes, not wildcards)
        </li>
        <li>Include a step with your email <code>${c.email}</code> in its name</li>
        <li>Create a commit in each run</li>
        <li>Be located in <code>.github/workflows/</code> directory</li>
      </ul>
      <p>After creating the workflow:</p>
      <ul>
        <li>Trigger the workflow and wait for it to complete</li>
        <li>Ensure it appears as the <strong>most recent action</strong> in your repository</li>
        <li>Verify that it creates a commit during or within 5 minutes of the workflow run</li>
      </ul>
      <p>
        <label for="${n}" class="form-label">
          Enter your repository URL (format: <code>https://github.com/USER/REPO</code>):
        </label>
        <input class="form-control" id="${n}" name="${n}" />
      </p>
    </div>
  `;return{id:n,title:d,weight:a,question:p,answer:h}}var at=M(()=>{"use strict"});function W(c,a){let n=URL.createObjectURL(c),d=document.createElement("a");d.href=n,d.download=a,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(n)}var ae=M(()=>{"use strict"});var nt={};L(nt,{default:()=>ii});import{html as ei}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function ti(c,a){return window[a]?window[a]:new Promise((n,d)=>{let h=document.createElement("script");h.src=c,h.onload=()=>n(window[a]),h.onerror=()=>d(new Error(`Failed to load script: ${c}`)),document.head.appendChild(h)})}async function ii({user:c,weight:a=1}){let n="q-extract-tables-from-pdf",d="Extract tables from PDF",h=(0,ot.default)(`${c.email}#${n}`),[p,r]=[100,30],[e,o,s,i,t]=[100,20,100,50,5],l=["Maths","Physics","English","Economics","Biology"],u=Array.from({length:p},()=>Array.from({length:r},()=>l.map(()=>Math.floor(h()*90)+10))),f=await ti("https://cdn.jsdelivr.net/npm/pdfkit@0.16.0/js/pdfkit.standalone.js","PDFDocument"),b=new f({margin:50}),m=[];b.on("data",m.push.bind(m)),Array.from({length:p}).forEach((C,$)=>{$>0&&b.addPage(),b.text(`Student marks - Group ${$+1}`,{align:"center",underline:!0}),l.forEach((R,J)=>{let G=i+J*s;b.rect(G,e,s,o).stroke(),b.text(R,G+t,e+t)}),u[$].forEach((R,J)=>{let G=e+(J+1)*o;R.forEach((dt,pt)=>{let oe=i+pt*s;b.rect(oe,G,s,o).stroke(),b.text(dt,oe+t,G+t)})})});let P=new Promise(C=>{b.on("end",()=>{C(new Blob(m,{type:"application/pdf"}))})});b.end();let S=await P,g=Math.max(1,Math.floor(h()*p-20)),w=Math.min(p,g+Math.floor(h()*20)+20),v=E(l,h),x=E(l,h),y=Math.floor(h()*70)+10,k=l.indexOf(v),A=l.indexOf(x),I=u.slice(g-1,w).flat().filter(C=>C[A]>=y).map(C=>C[k]).reduce((C,$)=>C+$,0),T=ei`
    <div class="mb-3">
      <h2>Academic Performance Analysis for EduAnalytics</h2>
      <p>
        <strong>EduAnalytics Corp.</strong> is a leading educational technology company that partners with schools and
        educational institutions to provide data-driven insights into student performance. By leveraging advanced
        analytics and reporting tools, EduAnalytics helps educators identify trends, improve teaching strategies, and
        enhance overall student outcomes. One of their key offerings is the
        <strong>Performance Insight Dashboard</strong>, which aggregates and analyzes student marks across various
        subjects and demographic groups.
      </p>
      <p>
        EduAnalytics has recently onboarded <strong>Greenwood High School</strong>, a large educational institution
        aiming to optimize its teaching methods and improve student performance in core subjects. Greenwood High School
        conducts annual assessments in multiple subjects, and the results are compiled into detailed PDF reports each
        semester. However, manually extracting and analyzing this data is time-consuming and prone to errors, especially
        given the volume of data and the need for timely insights.
      </p>
      <p>
        To address this, EduAnalytics plans to automate the data extraction and analysis process, enabling Greenwood
        High School to receive precise and actionable reports without the delays associated with manual processing.
      </p>
      <p>
        As part of this initiative, you are a data analyst at EduAnalytics assigned to develop a module that processes
        PDF reports containing student marks. Each PDF, named in the format <code>xxx.pdf</code>, includes a
        comprehensive table listing student performances across various subjects, along with their respective groups.
      </p>
      <p><strong>Greenwood High School</strong> has specific analytical needs, such as:</p>
      <ul>
        <li>
          <strong>Subject Performance Analysis:</strong> Understanding how students perform in different subjects to
          identify areas needing improvement.
        </li>
        <li>
          <strong>Group-Based Insights:</strong> Analyzing performance across different student groups to ensure
          equitable educational support.
        </li>
        <li>
          <strong>Threshold-Based Reporting:</strong> Focusing on students who meet or exceed certain performance
          thresholds to tailor advanced programs or interventions.
        </li>
      </ul>
      <h2>Your Task</h2>
      <p>
        This file,
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>W(S,`${n}.pdf`)}>
          ${n}.pdf
        </button>
        contains a table of student marks in Maths, Physics, English, Economics, and Biology.
      </p>
      <p>
        Calculate the total <code>${v}</code> marks of students who scored <code>${y}</code> or more marks in
        <code>${x}</code> in groups <code>${g}-${w}</code> (including both groups).
      </p>
      <ol>
        <li>
          <strong>Data Extraction:</strong>: Retrieve the PDF file containing the student marks table and use PDF
          parsing libraries (e.g., <code>Tabula</code>, <code>Camelot</code>, or <code>PyPDF2</code>) to accurately
          extract the table data into a workable format (e.g., CSV, Excel, or a DataFrame).
        </li>
        <li>
          <strong>Data Cleaning and Preparation:</strong> Convert marks to numerical data types to facilitate accurate
          calculations.
        </li>
        <li>
          <strong>Data Filtering:</strong> Identify students who have scored marks between <code>${y}</code> and
          <code>${x}</code> in groups <code>${g}-${w}</code> (including both groups).
        </li>
        <li>
          <strong>Calculation:</strong> Sum the marks of the filtered students to obtain the total marks for this
          specific cohort.
        </li>
      </ol>
      <p>
        By automating the extraction and analysis of student marks, EduAnalytics empowers Greenwood High School to make
        informed decisions swiftly. This capability enables the school to:
      </p>
      <ul>
        <li>
          <strong>Identify Performance Trends:</strong> Quickly spot areas where students excel or need additional
          support.
        </li>
        <li>
          <strong>Allocate Resources Effectively:</strong> Direct teaching resources and interventions to groups and
          subjects that require attention.
        </li>
        <li>
          <strong>Enhance Reporting Efficiency:</strong> Reduce the time and effort spent on manual data processing,
          allowing educators to focus more on teaching and student engagement.
        </li>
        <li>
          <strong>Support Data-Driven Strategies:</strong> Use accurate and timely data to shape educational strategies
          and improve overall student outcomes.
        </li>
      </ul>

      <label for="${n}" class="form-label">
        What is the total <code>${v}</code> marks of students who scored <code>${y}</code> or more marks in
        <code>${x}</code> in groups <code>${g}-${w}</code> (including both groups)?
      </label>
      <input class="form-control" id="${n}" name="${n}" type="number" required />
    </div>
  `;return{id:n,title:d,weight:a,question:T,answer:I}}var ot,rt=M(()=>{"use strict";ot=H(B(),1);ae();N()});var ct={};L(ct,{default:()=>pi});import{en as ai,Faker as oi}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{jsPDF as ni}from"https://cdn.jsdelivr.net/npm/jspdf@2/+esm";import{html as ri}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{format as si}from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/+esm";import ci from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/plugins/markdown.mjs";function li(c){let a=new oi({locale:[ai],seed:c}),n=["header","list","paragraph","code","table","blockquote","link"],d=a.number.int({min:10,max:30}),h="";for(let p=0;p<d;p++)switch(a.helpers.arrayElement(n)){case"header":{let e=a.number.int({min:1,max:6});h+=`${"#".repeat(e)} ${a.lorem.sentence(a.number.int({min:2,max:6})).slice(0,-1)}

`;break}case"list":{let e=a.helpers.arrayElement(["-","*","+"]),o=a.number.int({min:2,max:5});for(let s=0;s<o;s++)h+=`${e} ${a.lorem.words(a.number.int({min:2,max:5}))}
`;h+=`
`;break}case"paragraph":{h+=`${a.lorem.paragraph()}

`;break}case"code":{let e=a.helpers.arrayElement(["javascript","python","bash",""]),o=a.lorem.lines(a.number.int({min:1,max:5}));h+="```"+e+`
`+o+"\n```\n\n";break}case"table":{let e=a.number.int({min:2,max:5}),o=a.number.int({min:2,max:5}),s="| "+a.lorem.words(e).split(" ").join(" | ")+` |
`,i="| "+":---|".repeat(e)+`
`,t="";for(let l=0;l<o;l++)t+="| "+a.lorem.words(e).split(" ").join(" | ")+` |
`;h+=s+i+t+`
`;break}case"blockquote":{h+=`> ${a.lorem.sentence()}

`;break}case"link":{h+=`[${a.lorem.words(2)}](${a.internet.url()})

`;break}default:break}return h.trim()}async function di(c){let a=new ni({format:"a4",unit:"px"});return a.setFontSize(8),new Promise(n=>{a.html(U.parse(c),{callback:d=>n(new Blob([d.output("blob")],{type:"application/pdf"})),margin:[10,10,10,10],width:720,windowWidth:1920})})}async function pi({user:c,weight:a=1}){let n="q-pdf-to-markdown",d="Convert a PDF to Markdown",h=(0,st.default)(`${c.email}#${n}`),p,r;if(!p){let s=li(Math.round(h()*1e6));p=await si(s,{parser:"markdown",plugins:[ci]}),r=await di(s)}let e=async s=>{let i=U.parse(p),t=U.parse(s),l=new DOMParser,u=l.parseFromString(i,"text/html"),f=l.parseFromString(t,"text/html");[{type:"headings",selector:"h1, h2, h3, h4, h5, h6"},{type:"links",selector:"a"},{type:"tables",selector:"td"},{type:"images",selector:"img"},{type:"lists",selector:"ul, ol"},{type:"paragraphs",selector:"p"},{type:"code",selector:"pre"},{type:"blockquote",selector:"blockquote"}].forEach(({type:k,selector:A})=>{let D=u.querySelectorAll(A).length;if(D>0){let I=f.querySelectorAll(A).length;if(console.log(k,A,I,D),I==0)throw new Error(`Missing ${k}`)}});let m=p.toLowerCase().match(/\b\w+\b/g)||[],P=s.toLowerCase().match(/\b\w+\b/g)||[],S=new Set(m),g=new Set(P),w=[...new Set(m.filter(k=>!g.has(k)))],v=[...new Set(P.filter(k=>!S.has(k)))],x=m.length-m.filter(k=>!g.has(k)).length,y=P.length-P.filter(k=>!S.has(k)).length;if(x/m.length<.95)throw new Error(`Words like ${w.slice(0,3).join(", ")} are missing (or not separated as words)`);if(y/P.length<.95)throw new Error(`Words like ${v.slice(0,3).join(", ")} aren't in the original`);return!0},o=ri`
    <div class="mb-3">
      <h2 id="digital-documentation-transformation-for-edudocs-inc-">
        Digital Documentation Transformation for EduDocs Inc.
      </h2>
      <p>
        <strong>EduDocs Inc.</strong> is a leading provider of educational resources and documentation management
        solutions for academic institutions. With a growing client base comprising universities, colleges, and online
        learning platforms, EduDocs emphasizes the importance of accessible, well-formatted digital documentation. To
        maintain high standards and streamline their content delivery, EduDocs continually seeks to enhance its
        documentation workflows and ensure consistency across all materials.
      </p>
      <p>
        EduDocs manages a vast repository of educational materials, including course syllabi, lecture notes, research
        papers, and administrative documents. These materials are often provided by clients in various formats,
        predominantly PDF, which poses challenges for content reuse, editing, and integration into digital platforms.
      </p>
      <p>
        Manually converting PDF documents to Markdown is time-consuming and prone to errors, especially when dealing
        with large volumes of documents. Additionally, ensuring that the converted Markdown adheres to consistent
        formatting standards is crucial for maintaining the professional quality of EduDocs&#39; deliverables.
      </p>
      <p>
        To address these challenges, EduDocs aims to automate and standardize the conversion of PDF documents to
        Markdown format, ensuring that all Markdown files are consistently formatted using Prettier 3.4.2. This
        initiative will improve efficiency, reduce manual effort, and enhance the overall quality of the documentation
        provided to clients.
      </p>
      <h2>Your Task</h2>
      <p>
        As part of the <strong>Documentation Transformation Project</strong>, you are a junior developer at EduDocs
        tasked with developing a streamlined workflow for converting PDF files to Markdown and ensuring their consistent
        formatting. This project is critical for supporting EduDocs&#39; commitment to delivering high-quality,
        accessible educational resources to its clients.
      </p>
      <p>
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>W(r,`${n}.pdf`)}>
          ${n}.pdf
        </button>
        has the contents of a sample document.
      </p>
      <ol>
        <li>
          <strong>Convert the PDF to Markdown:</strong> Extract the content from the PDF file. Accurately convert the
          extracted content into Markdown format, preserving the structure and formatting as much as possible.
        </li>
        <li><strong>Format the Markdown:</strong> Use Prettier version 3.4.2 to format the converted Markdown file.</li>
        <li>
          <strong>Submit the Formatted Markdown:</strong> Provide the final, formatted Markdown file as your submission.
        </li>
      </ol>
      <h2>Impact</h2>
      <p>
        By completing this exercise, you will contribute to EduDocs Inc.&#39;s mission of providing high-quality,
        accessible educational resources. Automating the PDF to Markdown conversion and ensuring consistent formatting:
      </p>
      <ul>
        <li>
          <strong>Enhances Productivity:</strong> Reduces the time and effort required to prepare documentation for
          clients.
        </li>
        <li>
          <strong>Improves Quality:</strong> Ensures all documents adhere to standardized formatting, enhancing
          readability and professionalism.
        </li>
        <li>
          <strong>Supports Scalability:</strong> Enables EduDocs to handle larger volumes of documentation without
          compromising on quality.
        </li>
        <li>
          <strong>Facilitates Integration:</strong> Makes it easier to integrate Markdown-formatted documents into
          various digital platforms and content management systems.
        </li>
      </ul>

      <label for="${n}" class="form-label">
        What is the markdown content of the PDF, formatted with prettier@3.4.2?
      </label>
      <textarea rows="8" class="form-control" id="${n}" name="${n}" required></textarea>
      <p class="text-muted">
        It is <em>very hard</em> to get the correct Markdown output from a PDF. Any method you use will likely require
        manual corrections. To make it easy, this question only checks a few basic things.
      </p>
    </div>
  `;return{id:n,title:d,weight:a,question:o,answer:e}}var st,lt=M(()=>{"use strict";st=H(B(),1);ae();Y()});import{html as O,render as yt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var ne=(c,a)=>`${c} ${c==1?"mark":"marks"}`+(a===void 0?"":` \xB7 Bonus: ${a} ${a==1?"mark":"marks"}`);function re(c,a){let n=O`<ol class="mt-3">
    ${c.map(({id:p,title:r,weight:e,bonus:o})=>O`<li><a href="#h${p}">${r}</a> (${ne(e,o)})</li>`)}
  </ol>`,d=[O`<h1 class="display-6">Questions</h1>`,n,...c.map(({id:p,title:r,weight:e,bonus:o,bonusMessage:s,question:i,help:t},l)=>(t&&!Array.isArray(t)&&(t=[t]),O`
        <details class="card my-5" data-question="${p}" id="h${p}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${l+1}</span>
            <span class="flex-grow-1">${r} (${ne(e,o)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${o===void 0?"":O`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${s||(o?O`Students who attempted it will receive <strong>${o} bonus ${o==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:O`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${t?t.map(u=>O`<div class="card-body border-bottom">${u}</div>`):""}
          <div class="card-body">${i}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${p}">Check</button>
          </div>
        </details>
      `))],h={index:n,questions:d};for(let[p,r]of a)yt(h[r],p)}Y();var le=`## BBC Weather location ID with Python

[![BBC Weather location API with Python](https://i.ytimg.com/vi_webp/IafLrvnamAw/sddefault.webp)](https://youtu.be/IafLrvnamAw)

You'll learn how to get the location ID of any city from the BBC Weather API -- as a precursor to scraping weather data -- covering:

- **Understanding API Calls**: Learn how backend API calls work when searching for a city on the BBC weather website.
- **Inspecting Web Interactions**: Use the browser's inspect element feature to track API calls and understand the network activity.
- **Extracting Location IDs**: Identify and extract the location ID from the API response using Python.
- **Using Python Libraries**: Import and use requests, json, and urlencode libraries to make API calls and process responses.
- **Constructing API URLs**: Create structured API URLs dynamically with constant prefixes and query parameters using urlencode.
- **Building Functions**: Develop a Python function that accepts a city name, constructs the API call, and returns the location ID.

To open the browser Developer Tools on Chrome, Edge, or Firefox, you can:

- Right-click on the page and select "Inspect" to open the developer tools
- OR: Press \`F12\`
- OR: Press \`Ctrl+Shift+I\` on Windows
- OR: Press \`Cmd+Opt+I\` on Mac

Here are links and references:

- [BBC Location ID scraping - Notebook](https://colab.research.google.com/drive/1-iV-tbtRicKR_HXWeu4Hi5aXJCV3QdQp)
- [BBC Weather - Palo Alto (location ID: 5380748)](https://www.bbc.com/weather/5380748)
- [BBC Locator Service - Los Angeles](https://locator-service.api.bbci.co.uk/locations?api_key=AGbFAKx58hyjQScCXIYrxuEwJh2W2cmv&stack=aws&locale=en&filter=international&place-types=settlement%2Cairport%2Cdistrict&order=importance&s=los%20angeles&a=true&format=json)
- Learn about the [\`requests\` package](https://docs.python-requests.org/en/latest/user/quickstart/). Watch [Python Requests Tutorial: Request Web Pages, Download Images, POST Data, Read JSON, and More](https://youtu.be/tb8gHvYlCFs)

## BBC Weather data with Python

[![Scrape BBC weather with Python](https://i.ytimg.com/vi_webp/Uc4DgQJDRoI/sddefault.webp)](https://youtu.be/Uc4DgQJDRoI)

You'll learn how to scrape the live weather data of a city from the BBC Weather API, covering:

- **Introduction to Web Scraping**: Understand the basics of web scraping and its legality.
- **Libraries Overview**: Learn the importance of [\`requests\`](https://docs.python-requests.org/en/latest/user/quickstart/) and [\`BeautifulSoup\`](https://beautiful-soup-4.readthedocs.io/).
- **Fetching HTML**: Use [\`requests\`](https://docs.python-requests.org/en/latest/user/quickstart/) to fetch HTML content from a web page.
- **Parsing HTML**: Utilize [\`BeautifulSoup\`](https://beautiful-soup-4.readthedocs.io/) to parse and navigate the HTML content.
- **Identifying Data**: Inspect HTML elements to locate specific data (e.g., high and low temperatures).
- **Extracting Data**: Extract relevant data using [\`BeautifulSoup\`](https://beautiful-soup-4.readthedocs.io/)'s \`find_all()\` function.
- **Data Cleanup**: Clean extracted data to remove unwanted elements.
- **Post-Processing**: Use regular expressions to split large strings into meaningful parts.
- **Data Structuring**: Combine extracted data into a structured pandas DataFrame.
- **Handling Special Characters**: Replace unwanted characters for better data manipulation.
- **Saving Data**: Save the cleaned data into CSV and Excel formats.

Here are links and references:

- [BBC Weather scraping - Notebook](https://colab.research.google.com/drive/1-gkMzE-TKe3U_yh1v0NPn4TM687H2Hcf)
- [BBC Locator Service - Mumbai](https://locator-service.api.bbci.co.uk/locations?api_key=AGbFAKx58hyjQScCXIYrxuEwJh2W2cmv&stack=aws&locale=en&filter=international&place-types=settlement%2Cairport%2Cdistrict&order=importance&s=mumbai&a=true&format=json)
- [BBC Weather - Mumbai (location ID: 1275339)](https://www.bbc.com/weather/1275339)
- [BBC Weather API - Mumbai (location ID: 1275339)](https://weather-broker-cdn.api.bbci.co.uk/en/forecast/aggregated/1275339)
- Learn about the [\`json\` package](https://docs.python.org/3/library/json.html). Watch [Python Tutorial: Working with JSON Data using the json Module](https://youtu.be/9N6a-VLBa2I)
- Learn about the [\`BeautifulSoup\` package](https://beautiful-soup-4.readthedocs.io/). Watch [Python Tutorial: Web Scraping with BeautifulSoup and Requests](https://youtu.be/ng2o98k983k)
- Learn about the [\`pandas\` package](https://pandas.pydata.org/pandas-docs/stable/user_guide/10min.html). Watch
  - [Python Pandas Tutorial (Part 1): Getting Started with Data Analysis - Installation and Loading Data](https://youtu.be/ZyhVh-qRZPA)
  - [Python Pandas Tutorial (Part 2): DataFrame and Series Basics - Selecting Rows and Columns](https://youtu.be/zmdjNSmRXF4)
- Learn about the [\`re\` package](https://docs.python.org/3/library/re.html). Watch [Python Tutorial: re Module - How to Write and Match Regular Expressions (Regex)](https://youtu.be/K8L6KVGG-7o)
- Learn about the [\`datetime\` package](https://docs.python.org/3/library/datetime.html). Watch [Python Tutorial: Datetime Module - How to work with Dates, Times, Timedeltas, and Timezones](https://youtu.be/eirjjyP2qcQ)
`;var de=`## Converting PDFs to Markdown

PDF documents are ubiquitous in academic, business, and technical contexts, but extracting and repurposing their content can be challenging. This tutorial explores various command-line tools for converting PDFs to Markdown format, with a focus on preserving structure and formatting suitable for different use cases, including preparation for Large Language Models (LLMs).

Use Cases:

- **LLM training and fine-tuning**: Create clean text data from PDFs for AI model training
- **Knowledge base creation**: Transform PDFs into searchable, editable markdown documents
- **Content repurposing**: Convert academic papers and reports for web publication
- **Data extraction**: Pull structured content from PDF documents for analysis
- **Accessibility**: Convert PDFs to more accessible formats for screen readers
- **Citation and reference management**: Extract bibliographic information from academic papers
- **Documentation conversion**: Transform technical PDFs into maintainable documentation

### PyMuPDF4LLM

[PyMuPDF4LLM](https://pymupdf.readthedocs.io/en/latest/pymupdf4llm/) is a specialized component of the PyMuPDF library that generates Markdown specifically formatted for Large Language Models. It produces high-quality markdown with good preservation of document structure. It's specifically optimized for producing text that works well with LLMs, removing irrelevant formatting while preserving semantic structure. Requires PyTorch, which adds dependencies but enables more advanced processing capabilities.

PyMuPDF4LLM uses [MuPDF](https://mupdf.com/) as its PDF parsing engine. [PyMuPDF](https://pymupdf.readthedocs.io/) is emerging as a strong default for PDF text extraction due to its accuracy and performance in handling complex PDF structures.

\`\`\`bash
PYTHONUTF8=1 uv run --with pymupdf4llm python -c 'import pymupdf4llm; h = open("pymupdf4llm.md", "w"); h.write(pymupdf4llm.to_markdown("$FILE.pdf"))'
\`\`\`

- \`PYTHONUTF8=1\`: Forces Python to use UTF-8 encoding regardless of system locale
- \`uv run --with pymupdf4llm\`: Uses uv package manager to run Python with the pymupdf4llm package
- \`python -c '...'\`: Executes Python code directly from the command line
- \`import pymupdf4llm\`: Imports the PDF-to-Markdown module
- \`h = open("pymupdf4llm.md", "w")\`: Creates a file to write the markdown output
- \`h.write(pymupdf4llm.to_markdown("$FILE.pdf"))\`: Converts the PDF to markdown and writes to file

### Markitdown

[![Microsoft MarkItDown - Convert Files and Office Documents to Markdown - Install Locally (9 min)](https://i.ytimg.com/vi/v65Oyddfxeg/sddefault.jpg)](https://youtu.be/v65Oyddfxeg)

[Markitdown](https://github.com/microsoft/markitdown) is Microsoft's tool for converting various document formats to Markdown, including PDFs, DOCX, XLSX, PPTX, and ZIP files. It's a versatile multi-format converter that handles PDFs via PDFMiner, DOCX via Mammoth, XLSX via Pandas, and PPTX via Python-PPTX. Good for batch processing of mixed document types. The quality of PDF conversion is generally good but may struggle with complex layouts or heavily formatted documents.

\`\`\`bash
PYTHONUTF8=1 uvx markitdown $FILE.pdf > markitdown.md
\`\`\`

- \`PYTHONUTF8=1\`: Forces Python to use UTF-8 encoding
- \`uvx markitdown\`: Runs the markitdown tool via the uv package manager
- \`$FILE.pdf\`: The input PDF file
- \`> markitdown.md\`: Redirects output to a markdown file

### Unstructured

[Unstructured](https://unstructured.io/) is rapidly becoming the de facto library for parsing over 40 different file types. It is excellent for extracting text and tables from diverse document formats. Particularly useful for generating clean content to pass to LLMs. Strong community support and actively maintained.

### GROBID

If you specifically need to parse references from text-native PDFs or reliably OCR'ed ones, [GROBID](https://github.com/kermitt2/grobid) remains the de facto choice. It excels at extracting structured bibliographic information with high accuracy.

\`\`\`bash
# Start GROBID service
docker run -t --rm -p 8070:8070 lfoppiano/grobid:0.7.2

# Process PDF with curl
curl -X POST -F "input=@paper.pdf" localhost:8070/api/processFulltextDocument > references.tei.xml
\`\`\`

### Mistral OCR API

[Mistral OCR](https://mistral.ai/news/mistral-ocr) offers an end-to-end cloud API that preserves both text and layout, making it easier to isolate specific sections like References. It shows the most promise currently, though it requires post-processing.

### Azure AI Document Intelligence API

For enterprise users already in the Microsoft ecosystem, [Azure AI Document Intelligence](https://azure.microsoft.com/en-us/products/ai-services/ai-document-intelligence) provides excellent raw OCR with enterprise SLAs. May require custom model training or post-processing to match GROBID's reference extraction capabilities.

### Other libraries

[Docling](https://github.com/DS4SD/docling) is IBM's document understanding library that supports PDF conversion. It can be challenging to install, particularly on Windows and some Linux distributions. Offers advanced document understanding capabilities beyond simple text extraction.

[MegaParse](https://github.com/QuivrHQ/MegaParse) takes a comprehensive approach using LibreOffice, Pandoc, Tesseract OCR, and other tools. It has Robust handling of different document types but requires an OpenAI API key for some features. Good for complex documents but has significant dependencies.

## Comparison of PDF-to-Markdown Tools

| Tool         | Strengths                                | Weaknesses                   | Best For                             |
| ------------ | ---------------------------------------- | ---------------------------- | ------------------------------------ |
| PyMuPDF4LLM  | Structure preservation, LLM optimization | Requires PyTorch             | AI training data, semantic structure |
| Markitdown   | Multi-format support, simple usage       | Less precise layout handling | Batch processing, mixed documents    |
| Unstructured | Wide format support, active development  | Can be resource-intensive    | Production pipelines, integration    |
| GROBID       | Reference extraction excellence          | Narrower use case            | Academic papers, citations           |
| Docling      | Advanced document understanding          | Installation difficulties    | Research applications                |
| MegaParse    | Comprehensive approach                   | Requires OpenAI API          | Complex documents, OCR needs         |

How to pick:

- **Need LLM-ready content?** PyMuPDF4LLM is specifically designed for this
- **Working with multiple document formats?** Markitdown handles diverse inputs
- **Extracting academic references?** GROBID remains the standard
- **Building a production pipeline?** Unstructured offers the best integration options
- **Handling complex layouts?** Consider commercial OCR like Mistral or Azure Document Intelligence

The optimal approach depends on your specific requirements regarding accuracy, structure preservation, and the intended use of the extracted content.

## Tips for Optimal PDF Conversion

1. **Pre-process PDFs** when possible:

   \`\`\`bash
   # Optimize a PDF for text extraction first
   ocrmypdf --optimize 3 --skip-text input.pdf optimized.pdf
   \`\`\`

2. **Try multiple tools** on the same document to compare results:

3. **Handle scanned PDFs** appropriately:

   \`\`\`bash
   # For scanned documents, run OCR first
   ocrmypdf --force-ocr input.pdf ocr_ready.pdf
   PYTHONUTF8=1 uvx markitdown ocr_ready.pdf > markitdown.md
   \`\`\`

4. **Consider post-processing** for better results:

   \`\`\`bash
   # Simple post-processing example
   sed -i 's/\\([A-Z]\\)\\./\\1\\.\\n/g' output.md  # Add line breaks after sentences
   \`\`\`
`;var pe=`## Nominatim API with Python

[![Nominatim Open Street Map with Python](https://i.ytimg.com/vi_webp/f0PZ-pphAXE/sddefault.webp)](https://youtu.be/f0PZ-pphAXE)

You'll learn how to get the latitude and longitude of any city from the Nominatim API.

- **Introduction to Nominatim**: Understand how Nominatim, from OpenStreetMap, works similarly to Google Maps for geocoding.
- **Installation and Import**: Learn to install and import [geopy](https://geopy.readthedocs.io/) and [nominatim](https://nominatim.org/).
- **Using the Locator**: Create a locator object using Nominatim and set up a user agent.
- **Geocoding an Address**: Use \`locator.geocode\` to input an address (e.g., Eiffel Tower) and fetch geocoded data.
- **Extracting Data**: Access detailed information like latitude, longitude, bounding box, and accurate address from the JSON response.
- **Classifying Locations**: Identify the type of place (e.g., tourism, university) using the response data.
- **Practical Example**: Geocode "IIT Madras" and retrieve its full address, type (university), and other relevant information.

Here are links and references:

- [Geocoding using Nominatim - Notebook](https://colab.research.google.com/drive/1-vvP-UyMjHgBqc-hdsUhm3Bsbgi7oO6g)
- Learn about the [\`geocoders\` module in the \`geopy\` package](https://geopy.readthedocs.io/)
- Learn about the [\`nominatim\` package](https://nominatim.org/release-docs/develop/api/Overview/)
- If you get a HTTP Error 403 from Nominatim, use your email ID or your name instead of "myGeocoder" in \`Nominatim(user_agent="myGeocoder")\`
`;var he=`## Scheduled Scraping with GitHub Actions

GitHub Actions provides an excellent platform for running web scrapers on a schedule. This tutorial shows how to automate data collection from websites using GitHub Actions workflows.

### Key Concepts

- **Scheduling**: Use [cron syntax](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule) to run scrapers at specific times
- **Dependencies**: Install required packages like \`httpx\`, \`lxml\`
- **Data Storage**: Save scraped data to files and commit back to the repository
- **Error Handling**: Implement robust error handling for network issues and HTML parsing
- **Rate Limiting**: Respect website terms of service and implement delays between requests

Here's a sample \`scrape.py\` that scrapes the IMDb Top 250 movies using httpx and lxml:

\`\`\`python
import json
import httpx
from datetime import datetime, UTC
from lxml import html
from typing import List, Dict


def scrape_imdb() -> List[Dict[str, str]]:
    """Scrape IMDb Top 250 movies using httpx and lxml.

    Returns:
        List of dictionaries containing movie title, year, and rating.
    """
    headers = {"User-Agent": "Mozilla/5.0 (compatible; IMDbBot/1.0)"}
    response = httpx.get("https://www.imdb.com/chart/top/", headers=headers)
    response.raise_for_status()

    tree = html.fromstring(response.text)
    movies = []

    for item in tree.cssselect(".ipc-metadata-list-summary-item"):
        title = (
            item.cssselect(".ipc-title__text")[0].text_content()
            if item.cssselect(".ipc-title__text")
            else None
        )
        year = (
            item.cssselect(".cli-title-metadata span")[0].text_content()
            if item.cssselect(".cli-title-metadata span")
            else None
        )
        rating = (
            item.cssselect(".ipc-rating-star")[0].text_content()
            if item.cssselect(".ipc-rating-star")
            else None
        )

        if title and year and rating:
            movies.append({"title": title, "year": year, "rating": rating})

    return movies


# Scrape data and save with timestamp
now = datetime.now(UTC)
with open(f"imdb-top250-{now.strftime('%Y-%m-%d')}.json", "a") as f:
    f.write(json.dumps({"timestamp": now.isoformat(), "movies": scrape_imdb()}) + "\\n")
\`\`\`

Here's a sample \`.github/workflows/imdb-top250.yml\` that runs the scraper daily and saves the data:

\`\`\`yaml
name: Scrape IMDb Top 250

on:
  schedule:
    # Runs at 00:00 UTC every day
    - cron: "0 0 * * *"
  workflow_dispatch: # Allow manual triggers

jobs:
  scrape-imdb:
    runs-on: ubuntu-latest
    permissions:
      contents: write

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Install uv
        uses: astral-sh/setup-uv@v5

      - name: Run scraper
        run: | # python
          uv run --with httpx,lxml,cssselect python scrape.py

      - name: Commit and push changes
        run: |
          git config --local user.email "github-actions[bot]@users.noreply.github.com"
          git config --local user.name "github-actions[bot]"
          git add *.json
          git commit -m "Update IMDb Top 250 data [skip ci]" || exit 0
          git push
\`\`\`

### Best Practices

1. **Cache Dependencies**: Use GitHub's caching to speed up package installation
2. **Handle Errors**: Implement retries and error logging
3. **Rate Limiting**: Add delays between requests to avoid overwhelming servers
4. **Data Validation**: Verify scraped data structure before saving
5. **Monitoring**: Set up notifications for workflow failures

### Tools and Resources

- [httpx](https://www.python-httpx.org/): Async HTTP client
- [GitHub Actions Marketplace](https://github.com/marketplace?type=actions)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

### Video Tutorials

[![How to run Github Actions on a Schedule](https://i.ytimg.com/vi_webp/eJG86J200nM/sddefault.webp)](https://youtu.be/eJG86J200nM)
`;var ue=`## Scraping emarketer

In this live scraping session, we explore a real-life scenario where Straive had to scrape data from emarketer.com for a demo. This is a fairly realistic and representative way of how one might go about scraping a website.

[![Live scraping session](https://i.ytimg.com/vi_webp/ZzUsDE1XjhE/sddefault.webp)](https://youtu.be/ZzUsDE1XjhE)

You'll learn:

- **Scraping**: How to extract data from web pages, including constructing URLs, fetching page content, and parsing HTML using packages like [\`lxml\`](https://lxml.de/) and [\`httpx\`](https://www.python-httpx.org/).
- **Caching**: Implementing a caching strategy to avoid redundant data fetching for efficiency and reliability.
- **Error Handling and Debugging**: Practical tips for troubleshooting, such as using liberal print statements, breakpoints for in-depth debugging, and the concept of "rubber duck debugging" to clarify problems.
- **LLMs**: Benefits of Gemini / ChatGPT for code suggestions and troubleshooting.
- **Real-World Application**: How quick proofs of concept to showcase capabilities to clients, emphasizing practice over theory.
`;var me=`## Scraping IMDb with JavaScript

[![Scraping the IMDb with Browser JavaScript](https://i.ytimg.com/vi_webp/YVIKZqZIcCo/sddefault.webp)](https://youtu.be/YVIKZqZIcCo)

You'll learn how to scrape the [IMDb Top 250 movies](https://www.imdb.com/chart/top) directly in the browser using JavaScript on the Chrome DevTools, covering:

- **Access Developer Tools**: Use F12 or right-click > Inspect to open developer tools in Chrome or Edge.
- **Inspect Elements**: Identify and inspect HTML elements using the Elements tab.
- **Query Selectors**: Use \`document.querySelectorAll\` and \`document.querySelector\` to find elements by CSS class.
- **Extract Text Content**: Retrieve text content from elements using JavaScript.
- **Functional Programming**: Apply [map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
  and [arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
  for concise data processing.
- **Data Structuring**: Collect and format data into an array of arrays.
- **Copying Data**: Use the copy function to transfer data to the clipboard.
- **Convert to Spreadsheet**: Use online tools to convert JSON data to CSV or Excel format.
- **Text Manipulation**: Perform text splitting and cleaning in Excel for final data formatting.

Here are links and references:

- [IMDB Top 250 movies](https://www.imdb.com/chart/top/)
- [Learn about Chrome Devtools](https://developer.chrome.com/docs/devtools/overview/)
`;var ge=`## Scraping PDFs with Tabula

[![Scrape PDFs with Tabula Python library](https://i.ytimg.com/vi_webp/yDoKlKyxClQ/sddefault.webp)](https://youtu.be/yDoKlKyxClQ)

You'll learn how to scrape tables from PDFs using the \`tabula\` Python library, covering:

- **Import Libraries**: Use Beautiful Soup for URL parsing and Tabula for extracting tables from PDFs.
- **Specify Save Location**: Mount Google Drive to save scraped PDFs.
- **Identify PDF URLs**: Parse the given URL to identify and select all PDF links.
- **Download PDFs**: Loop through identified links, saving each PDF to the specified location.
- **Extract Tables**: Use Tabula to read tabular content from the downloaded PDFs.
- **Control Extraction Area**: Specify page and area coordinates to accurately extract tables, avoiding extraneous text.
- **Save Extracted Data**: Convert the extracted table data into structured formats like CSV for further analysis.

Here are links and references:

- [PDF Scraping - Notebook](https://colab.research.google.com/drive/102Fv2Ji0J4mvao3mCse52E7Th8bZiuyf)
- Learn about the [\`tabula\` package](https://tabula-py.readthedocs.io/en/latest/tabula.html)
- Learn about the [\`pandas\` package](https://pandas.pydata.org/pandas-docs/stable/user_guide/10min.html). [Video](https://youtu.be/vmEHCJofslg)
`;var fe=`## Scraping with Excel

[![Weather Scraping with Excel: Get the Data](https://i.ytimg.com/vi_webp/OCl6UdpmzRQ/sddefault.webp)](https://youtu.be/OCl6UdpmzRQ)

You'll learn how to [import tables on the web using Excel](https://support.microsoft.com/en-au/office/import-data-from-the-web-b13eed81-33fe-410d-9247-1747269c28e4), covering:

- **Data Import from Web**: Use the query feature in Excel to scrape data from websites.
- **Establishing Web Connections**: Connect Excel to a web page using a URL.
- **Using Query Editor**: Navigate the query editor to view and manage web data tables.
- **Loading Data**: Load data from the web into Excel for further manipulation.
- **Data Transformation**: Remove unnecessary columns and transform data as needed.
- **Applying Transformations**: Track applied steps in the sequence for reproducibility.
- **Refreshing Data**: Refresh the imported data to get the latest updates from the web.

Here are links used in the video:

- [Chennai Weather Forecast](https://www.timeanddate.com/weather/india/chennai/ext)
- [Excel Scraping Workbook](https://docs.google.com/spreadsheets/d/1a12ApZMD6CTiKRyO4RuauOO8IdYgACRL/view)

If you use Excel on Mac, the process is a bit different. See [Importing External Data Into Excel on Mac](https://youtu.be/PuqVoVNWF20).
`;var we=`## Scraping with Google Sheets

[![Scraping with Google Sheets](https://i.ytimg.com/vi_webp/eYQEk7XJM7s/sddefault.webp)](https://youtu.be/eYQEk7XJM7s)

You'll learn how to [import tables on the web using Google Sheets's \`=IMPORTHTML()\` formula](https://support.google.com/docs/answer/3093339?hl=en), covering:

- **Import HTML Formula**: Use =IMPORTHTML(URL, "query", index) to fetch tables or lists from a web page.
- **Granting Access**: Allow access for formulas to fetch data from external sources.
- **Checking Imported Data**: Verify if the imported table matches the data on the web page.
- **Handling Errors**: Understand common issues and how to resolve them.
- **Sorting Data**: Copy imported data as values and sort it within Google Sheets.
- **Freezing Rows**: Use frozen rows to maintain headers while sorting.
- **Live Formulas**: Learn how web data updates automatically when the source changes.
- **Other Import Functions**: IMPORTXML, IMPORTFEED, IMPORTRANGE, and IMPORTDATA for advanced data fetching options.

Here are links used in the video:

- [Google sheet used in the video](https://docs.google.com/spreadsheets/d/1Qp_YTh1-hJHxjMWE_GofkvLIKgEdKxb6NFImpId3z9o/view)
- [\`IMPORTHTML()\`](https://support.google.com/docs/answer/3093339)
- [\`IMPORTXML()\`](https://support.google.com/docs/answer/3093342)
- [Demographics of India](https://en.wikipedia.org/wiki/Demographics_of_India)
- [List of highest grossing Indian films](https://en.wikipedia.org/wiki/List_of_highest-grossing_Indian_films)
`;async function wa(c,a){let n=[{...await Promise.resolve().then(()=>(qe(),Re)).then(d=>d.default({user:c,weight:1})),help:[F(fe),F(we)]},{...await Promise.resolve().then(()=>(Oe(),He)).then(d=>d.default({user:c,weight:1})),help:F(me)},{...await Promise.resolve().then(()=>(je(),_e)).then(d=>d.default({user:c,weight:1})),help:F(ue)},{...await Promise.resolve().then(()=>(We(),ze)).then(d=>d.default({user:c,weight:1})),help:F(le)},{...await Promise.resolve().then(()=>(Ye(),Ke)).then(d=>d.default({user:c,weight:1})),help:F(pe)},{...await Promise.resolve().then(()=>(Qe(),Xe)).then(d=>d.default({user:c,weight:1}))},{...await Promise.resolve().then(()=>(tt(),et)).then(d=>d.default({user:c,weight:1}))},{...await Promise.resolve().then(()=>(at(),it)).then(d=>d.default({user:c,weight:1})),help:F(he)},{...await Promise.resolve().then(()=>(rt(),nt)).then(d=>d.default({user:c,weight:1})),help:F(ge)},{...await Promise.resolve().then(()=>(lt(),ct)).then(d=>d.default({user:c,weight:1})),help:F(de)}];return re(n,a),Object.fromEntries(n.map(({id:d,...h})=>[d,h]))}export{wa as questions};
