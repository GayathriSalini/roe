var Pt=Object.create;var Y=Object.defineProperty;var It=Object.getOwnPropertyDescriptor;var Ct=Object.getOwnPropertyNames;var Dt=Object.getPrototypeOf,At=Object.prototype.hasOwnProperty;var A=(c,n)=>()=>(c&&(n=c(c=0)),n);var _=(c,n)=>()=>(n||c((n={exports:{}}).exports,n),n.exports),E=(c,n)=>{for(var a in n)Y(c,a,{get:n[a],enumerable:!0})},Mt=(c,n,a,d)=>{if(n&&typeof n=="object"||typeof n=="function")for(let u of Ct(n))!At.call(c,u)&&u!==a&&Y(c,u,{get:()=>n[u],enumerable:!(d=It(n,u))||d.enumerable});return c};var F=(c,n,a)=>(a=c!=null?Pt(Dt(c)):{},Mt(n||!c||!c.__esModule?Y(a,"default",{value:c,enumerable:!0}):a,c));import{unsafeHTML as Et}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as $t}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var se,ce,O,$,G=A(()=>{"use strict";se="https://tds.s-anand.net",ce=c=>c&&!c.match(/^(https?|mailto):/),O=new $t({renderer:{image(c,n,a){return ce(c)&&(c=`${se}/${c}`),`<img src="${c}" alt="${a}" ${n?`title="${n}"`:""} class="img-fluid" loading="lazy">`},link(c,n,a){return ce(c)&&(c=`${se}/${c.endsWith(".md")?`#/${c.replace(/\.md$/,"")}`:c}`),`<a href="${c}" ${n?`title="${n}"`:""} target="_blank">${a}</a>`}}}),$=c=>Et(O.parse(c))});var xe=_((ve,V)=>{(function(c,n,a){function d(e){var o=this,s=r();o.next=function(){var i=2091639*o.s0+o.c*23283064365386963e-26;return o.s0=o.s1,o.s1=o.s2,o.s2=i-(o.c=i|0)},o.c=1,o.s0=s(" "),o.s1=s(" "),o.s2=s(" "),o.s0-=s(e),o.s0<0&&(o.s0+=1),o.s1-=s(e),o.s1<0&&(o.s1+=1),o.s2-=s(e),o.s2<0&&(o.s2+=1),s=null}function u(e,o){return o.c=e.c,o.s0=e.s0,o.s1=e.s1,o.s2=e.s2,o}function h(e,o){var s=new d(e),i=o&&o.state,t=s.next;return t.int32=function(){return s.next()*4294967296|0},t.double=function(){return t()+(t()*2097152|0)*11102230246251565e-32},t.quick=t,i&&(typeof i=="object"&&u(i,s),t.state=function(){return u(s,{})}),t}function r(){var e=4022871197,o=function(s){s=String(s);for(var i=0;i<s.length;i++){e+=s.charCodeAt(i);var t=.02519603282416938*e;e=t>>>0,t-=e,t*=e,e=t>>>0,t-=e,e+=t*4294967296}return(e>>>0)*23283064365386963e-26};return o}n&&n.exports?n.exports=h:a&&a.amd?a(function(){return h}):this.alea=h})(ve,typeof V=="object"&&V,typeof define=="function"&&define)});var Pe=_((Se,X)=>{(function(c,n,a){function d(r){var e=this,o="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var i=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^i^i>>>8},r===(r|0)?e.x=r:o+=r;for(var s=0;s<o.length+64;s++)e.x^=o.charCodeAt(s)|0,e.next()}function u(r,e){return e.x=r.x,e.y=r.y,e.z=r.z,e.w=r.w,e}function h(r,e){var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,p=(t+l)/(1<<21);while(p===0);return p},i.int32=o.next,i.quick=i,s&&(typeof s=="object"&&u(s,o),i.state=function(){return u(o,{})}),i}n&&n.exports?n.exports=h:a&&a.amd?a(function(){return h}):this.xor128=h})(Se,typeof X=="object"&&X,typeof define=="function"&&define)});var Ce=_((Ie,Q)=>{(function(c,n,a){function d(r){var e=this,o="";e.next=function(){var i=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(i^i<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,r===(r|0)?e.x=r:o+=r;for(var s=0;s<o.length+64;s++)e.x^=o.charCodeAt(s)|0,s==o.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function u(r,e){return e.x=r.x,e.y=r.y,e.z=r.z,e.w=r.w,e.v=r.v,e.d=r.d,e}function h(r,e){var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,p=(t+l)/(1<<21);while(p===0);return p},i.int32=o.next,i.quick=i,s&&(typeof s=="object"&&u(s,o),i.state=function(){return u(o,{})}),i}n&&n.exports?n.exports=h:a&&a.amd?a(function(){return h}):this.xorwow=h})(Ie,typeof Q=="object"&&Q,typeof define=="function"&&define)});var Ae=_((De,Z)=>{(function(c,n,a){function d(r){var e=this;e.next=function(){var s=e.x,i=e.i,t,l,p;return t=s[i],t^=t>>>7,l=t^t<<24,t=s[i+1&7],l^=t^t>>>10,t=s[i+3&7],l^=t^t>>>3,t=s[i+4&7],l^=t^t<<7,t=s[i+7&7],t=t^t<<13,l^=t^t<<9,s[i]=l,e.i=i+1&7,l};function o(s,i){var t,l,p=[];if(i===(i|0))l=p[0]=i;else for(i=""+i,t=0;t<i.length;++t)p[t&7]=p[t&7]<<15^i.charCodeAt(t)+p[t+1&7]<<13;for(;p.length<8;)p.push(0);for(t=0;t<8&&p[t]===0;++t);for(t==8?l=p[7]=-1:l=p[t],s.x=p,s.i=0,t=256;t>0;--t)s.next()}o(e,r)}function u(r,e){return e.x=r.x.slice(),e.i=r.i,e}function h(r,e){r==null&&(r=+new Date);var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,p=(t+l)/(1<<21);while(p===0);return p},i.int32=o.next,i.quick=i,s&&(s.x&&u(s,o),i.state=function(){return u(o,{})}),i}n&&n.exports?n.exports=h:a&&a.amd?a(function(){return h}):this.xorshift7=h})(De,typeof Z=="object"&&Z,typeof define=="function"&&define)});var Te=_((Me,ee)=>{(function(c,n,a){function d(r){var e=this;e.next=function(){var s=e.w,i=e.X,t=e.i,l,p;return e.w=s=s+1640531527|0,p=i[t+34&127],l=i[t=t+1&127],p^=p<<13,l^=l<<17,p^=p>>>15,l^=l>>>12,p=i[t]=p^l,e.i=t,p+(s^s>>>16)|0};function o(s,i){var t,l,p,g,w,m=[],P=128;for(i===(i|0)?(l=i,i=null):(i=i+"\0",l=0,P=Math.max(P,i.length)),p=0,g=-32;g<P;++g)i&&(l^=i.charCodeAt((g+32)%i.length)),g===0&&(w=l),l^=l<<10,l^=l>>>15,l^=l<<4,l^=l>>>13,g>=0&&(w=w+1640531527|0,t=m[g&127]^=l+w,p=t==0?p+1:0);for(p>=128&&(m[(i&&i.length||0)&127]=-1),p=127,g=512;g>0;--g)l=m[p+34&127],t=m[p=p+1&127],l^=l<<13,t^=t<<17,l^=l>>>15,t^=t>>>12,m[p]=l^t;s.w=w,s.X=m,s.i=p}o(e,r)}function u(r,e){return e.i=r.i,e.w=r.w,e.X=r.X.slice(),e}function h(r,e){r==null&&(r=+new Date);var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,p=(t+l)/(1<<21);while(p===0);return p},i.int32=o.next,i.quick=i,s&&(s.X&&u(s,o),i.state=function(){return u(o,{})}),i}n&&n.exports?n.exports=h:a&&a.amd?a(function(){return h}):this.xor4096=h})(Me,typeof ee=="object"&&ee,typeof define=="function"&&define)});var $e=_((Ee,te)=>{(function(c,n,a){function d(r){var e=this,o="";e.next=function(){var i=e.b,t=e.c,l=e.d,p=e.a;return i=i<<25^i>>>7^t,t=t-l|0,l=l<<24^l>>>8^p,p=p-i|0,e.b=i=i<<20^i>>>12^t,e.c=t=t-l|0,e.d=l<<16^t>>>16^p,e.a=p-i|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,r===Math.floor(r)?(e.a=r/4294967296|0,e.b=r|0):o+=r;for(var s=0;s<o.length+20;s++)e.b^=o.charCodeAt(s)|0,e.next()}function u(r,e){return e.a=r.a,e.b=r.b,e.c=r.c,e.d=r.d,e}function h(r,e){var o=new d(r),s=e&&e.state,i=function(){return(o.next()>>>0)/4294967296};return i.double=function(){do var t=o.next()>>>11,l=(o.next()>>>0)/4294967296,p=(t+l)/(1<<21);while(p===0);return p},i.int32=o.next,i.quick=i,s&&(typeof s=="object"&&u(s,o),i.state=function(){return u(o,{})}),i}n&&n.exports?n.exports=h:a&&a.amd?a(function(){return h}):this.tychei=h})(Ee,typeof te=="object"&&te,typeof define=="function"&&define)});var Le=_(()=>{});var Fe=_((qe,W)=>{(function(c,n,a){var d=256,u=6,h=52,r="random",e=a.pow(d,u),o=a.pow(2,h),s=o*2,i=d-1,t;function l(f,y,v){var x=[];y=y==!0?{entropy:!0}:y||{};var b=m(w(y.entropy?[f,S(n)]:f??P(),3),x),k=new p(x),D=function(){for(var I=k.g(u),C=e,T=0;I<o;)I=(I+T)*d,C*=d,T=k.g(1);for(;I>=s;)I/=2,C/=2,T>>>=1;return(I+T)/C};return D.int32=function(){return k.g(4)|0},D.quick=function(){return k.g(4)/4294967296},D.double=D,m(S(k.S),n),(y.pass||v||function(I,C,T,M){return M&&(M.S&&g(M,k),I.state=function(){return g(k,{})}),T?(a[r]=I,C):I})(D,b,"global"in y?y.global:this==a,y.state)}function p(f){var y,v=f.length,x=this,b=0,k=x.i=x.j=0,D=x.S=[];for(v||(f=[v++]);b<d;)D[b]=b++;for(b=0;b<d;b++)D[b]=D[k=i&k+f[b%v]+(y=D[b])],D[k]=y;(x.g=function(I){for(var C,T=0,M=x.i,R=x.j,H=x.S;I--;)C=H[M=i&M+1],T=T*d+H[i&(H[M]=H[R=i&R+C])+(H[R]=C)];return x.i=M,x.j=R,T})(d)}function g(f,y){return y.i=f.i,y.j=f.j,y.S=f.S.slice(),y}function w(f,y){var v=[],x=typeof f,b;if(y&&x=="object")for(b in f)try{v.push(w(f[b],y-1))}catch{}return v.length?v:x=="string"?f:f+"\0"}function m(f,y){for(var v=f+"",x,b=0;b<v.length;)y[i&b]=i&(x^=y[i&b]*19)+v.charCodeAt(b++);return S(y)}function P(){try{var f;return t&&(f=t.randomBytes)?f=f(d):(f=new Uint8Array(d),(c.crypto||c.msCrypto).getRandomValues(f)),S(f)}catch{var y=c.navigator,v=y&&y.plugins;return[+new Date,c,v,c.screen,S(n)]}}function S(f){return String.fromCharCode.apply(0,f)}if(m(a.random(),n),typeof W=="object"&&W.exports){W.exports=l;try{t=Le()}catch{}}else typeof define=="function"&&define.amd?define(function(){return l}):a["seed"+r]=l})(typeof self<"u"?self:qe,[],Math)});var L=_((ia,Re)=>{var Gt=xe(),Wt=Pe(),Jt=Ce(),Kt=Ae(),Yt=Te(),Vt=$e(),j=Fe();j.alea=Gt;j.xor128=Wt;j.xorwow=Jt;j.xorshift7=Kt;j.xor4096=Yt;j.tychei=Vt;Re.exports=j});var _e={};E(_e,{default:()=>Qt});import{html as Xt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Qt({user:c,weight:n=1}){let a="g-google-sheets-importhtml",d="Import HTML to Google Sheets",u=(0,He.default)(c.email),h=Math.floor(u()*40)+1,r=`https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;page=${h};template=results;type=batting`,e,o=async i=>{if(!e){let t=await fetch(`/proxy/${r}`).then(g=>g.text()),p=new DOMParser().parseFromString(t,"text/html");e=0;for(let g of p.querySelectorAll("table"))if(g.querySelectorAll("tr").length>=50){let w=[...g.querySelectorAll("thead th")].map(m=>m.textContent.trim());for(let m of g.querySelectorAll("tbody tr")){let P=[...m.querySelectorAll("td")].map(f=>f.textContent.trim()),S=Object.fromEntries(w.map((f,y)=>[f,P[y]]));e+=parseInt(S[0])}}}if(e!=i)throw new Error("Incorrect number of ducks");return!0},s=Xt`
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
        <code>${h}</code>.
      </p>
      <ol>
        <li>
          <strong>Understanding the Data Source:</strong> ESPN Cricinfo&#39;s
          <a href="https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;template=results;type=batting"
            >ODI batting statistics</a
          >
          are spread across multiple pages, each containing a table of player data. Go to page number
          <code>${h}</code>.
        </li>
        <li>
          <strong>Setting Up Google Sheets:</strong> Utilize Google Sheets&#39; <code>IMPORTHTML</code> function to
          import table data from the URL for page number <code>${h}</code>.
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

      <label for="${a}" class="form-label">
        What is the total number of ducks across players on page number <code>${h}</code> of
        <a href="https://stats.espncricinfo.com/stats/engine/stats/index.html?class=2;template=results;type=batting"
          >ESPN Cricinfo's ODI batting stats</a
        >?
      </label>
      <input class="form-control" id="${a}" name="${a}" type="number" required />
    </div>
  `;return{id:a,title:d,weight:n,question:s,answer:o}}var He,Be=A(()=>{"use strict";He=F(L(),1)});function U(c,n,a={verbose:!1},d=""){if(!(c===null&&n===null)){if(c===null||n===null)throw new Error(`At ${d||"root"}: Expected ${c}, but got ${n}`);if(typeof c!="object"&&typeof n!="object"){if(c!==n)throw new Error(`At ${d||"root"}: Values don't match`+(a.verbose?`. Expected: ${JSON.stringify(c)}. Actual: ${JSON.stringify(n)}`:""));return}if(Array.isArray(c)!==Array.isArray(n))throw new Error(`At ${d||"root"}: Type mismatch - one is array, other is object`);if(Array.isArray(c)){if(c.length!==n.length)throw new Error(`At ${d||"root"}: Array length mismatch`+(a.verbose?`. Expected: ${c.length}. Actual: ${n.length}`:""));c.forEach((u,h)=>{U(u,n[h],a,`${d}[${h}]`)})}else{let u=Object.keys(c).sort(),h=Object.keys(n).sort();if(u.length!==h.length)throw new Error(`At ${d||"root"}: Different number of properties`+(a.verbose?`. Expected: ${u.length}. Actual: ${h.length}`:""));for(let r=0;r<u.length;r++)if(u[r]!==h[r])throw new Error(`At ${d||"root"}: Property name mismatch`+(a.verbose?`. Expected: ${JSON.stringify(u[r])}. Actual: ${JSON.stringify(h[r])}`:""));u.forEach(r=>{U(c[r],n[r],a,d?`${d}.${r}`:r)})}}}var ie=A(()=>{"use strict"});var je={};E(je,{default:()=>ei});import{html as Zt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ei({user:c,weight:n=1}){let a="q-scrape-imdb-movies",d="Scrape IMDb movies",u=(0,Oe.default)(`${c.email}#${a}`),h=0,r=0;for(;r-h<1;)h=Math.floor(u()*7)+2,r=Math.floor(u()*7)+2,h>r&&([r,h]=[h,r]);let e,o=async i=>{let t;try{t=JSON.parse(i)}catch{throw new Error("Submit valid JSON.")}if(!Array.isArray(t))throw new Error("Submit a JSON array.");if(t.length===0)throw new Error("Submit at least one title.");if(t.length>25)throw new Error("Submit up to the first 25 titles only.");if(t.forEach((m,P)=>{let S=`At [${P}]`;if(!m||typeof m!="object"||Array.isArray(m))throw new Error(`${S}: Each item must be an object.`);let f=["id","rating","title","year"],y=Object.keys(m).sort();if(JSON.stringify(y)!==JSON.stringify(f))throw new Error(`${S}: Each item must contain exactly id, title, year, and rating.`);if(typeof m.id!="string"||!/^tt\d+$/.test(m.id))throw new Error(`${S}.id: Expected an IMDb title ID like tt1234567.`);if(typeof m.title!="string"||!m.title.trim())throw new Error(`${S}.title: Expected a non-empty string.`);if(!["string","number"].includes(typeof m.year)||!String(m.year).trim())throw new Error(`${S}.year: Expected a non-empty year.`);let v=Number(m.rating);if(!Number.isFinite(v)||v<h||v>r)throw new Error(`${S}.rating: Expected a rating in the requested range.`)}),!e){let m=await fetch(`/proxy/https://www.imdb.com/search/title/?user_rating=${h},${r}`);if(m.ok)e=await m.text();else throw new Error(`I wasn't able to get the IMDb data to verify. Please try again. Response: ${m.status} ${m.statusText}`)}let w=[...new DOMParser().parseFromString(e,"text/html").querySelectorAll(".ipc-metadata-list-summary-item")].map(m=>{let S=(m.querySelector(".ipc-title-link-wrapper")?.getAttribute("href")??"").match(/(tt\d+)/)?.[1],f=m.querySelector(".ipc-title__text")?.textContent,y=m.querySelector(".dli-title-metadata-item")?.textContent,v=m.querySelector(".ipc-rating-star--rating")?.textContent;return!S||!f||!y||!v?null:{id:S,title:f,year:y,rating:v}}).filter(Boolean).slice(0,25);return w.length>0&&U(w.slice(0,t.length),t,{verbose:!0}),!0},s=Zt`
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
          <code>${h}</code> and <code>${r}</code>.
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
        <li><strong>Filter:</strong> Filter all titles with a rating between ${h} and ${r}.</li>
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
      <label for="${a}" class="form-label"> What is the JSON data? </label>
      <textarea class="form-control" id="${a}" name="${a}" rows="5" required></textarea>
      <p class="text-muted">
        IMDb search results may differ by region. You may need to manually translate titles. Results may also change
        periodically. You may need to re-run your scraper code.
      </p>
    </div>
  `;return{id:a,title:d,weight:n,question:s,answer:o}}var Oe,Ue=A(()=>{"use strict";Oe=F(L(),1);ie()});var q,z=A(()=>{"use strict";q=(c,n)=>c[Math.floor(n()*c.length)]});var ze={};E(ze,{default:()=>ii});import{html as ti}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ii({weight:c=1}){let n="q-wikipedia-outline",a="Wikipedia Outline",d={Afghanistan:"https://en.wikipedia.org/wiki/Afghanistan",Albania:"https://en.wikipedia.org/wiki/Albania",Algeria:"https://en.wikipedia.org/wiki/Algeria",Andorra:"https://en.wikipedia.org/wiki/Andorra",Angola:"https://en.wikipedia.org/wiki/Angola","Antigua and Barbuda":"https://en.wikipedia.org/wiki/Antigua_and_Barbuda",Argentina:"https://en.wikipedia.org/wiki/Argentina",Armenia:"https://en.wikipedia.org/wiki/Armenia",Australia:"https://en.wikipedia.org/wiki/Australia",Austria:"https://en.wikipedia.org/wiki/Austria",Azerbaijan:"https://en.wikipedia.org/wiki/Azerbaijan","The Bahamas":"https://en.wikipedia.org/wiki/The_Bahamas",Bahrain:"https://en.wikipedia.org/wiki/Bahrain",Bangladesh:"https://en.wikipedia.org/wiki/Bangladesh",Barbados:"https://en.wikipedia.org/wiki/Barbados",Belarus:"https://en.wikipedia.org/wiki/Belarus",Belgium:"https://en.wikipedia.org/wiki/Belgium",Belize:"https://en.wikipedia.org/wiki/Belize",Benin:"https://en.wikipedia.org/wiki/Benin",Bhutan:"https://en.wikipedia.org/wiki/Bhutan",Bolivia:"https://en.wikipedia.org/wiki/Bolivia","Bosnia and Herzegovina":"https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina",Botswana:"https://en.wikipedia.org/wiki/Botswana",Brazil:"https://en.wikipedia.org/wiki/Brazil",Brunei:"https://en.wikipedia.org/wiki/Brunei",Bulgaria:"https://en.wikipedia.org/wiki/Bulgaria","Burkina Faso":"https://en.wikipedia.org/wiki/Burkina_Faso",Burundi:"https://en.wikipedia.org/wiki/Burundi",Cambodia:"https://en.wikipedia.org/wiki/Cambodia",Cameroon:"https://en.wikipedia.org/wiki/Cameroon",Canada:"https://en.wikipedia.org/wiki/Canada","Cape Verde":"https://en.wikipedia.org/wiki/Cape_Verde","Central African Republic":"https://en.wikipedia.org/wiki/Central_African_Republic",Chad:"https://en.wikipedia.org/wiki/Chad",Chile:"https://en.wikipedia.org/wiki/Chile",China:"https://en.wikipedia.org/wiki/China",Colombia:"https://en.wikipedia.org/wiki/Colombia",Comoros:"https://en.wikipedia.org/wiki/Comoros","Democratic Republic of the Congo":"https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo","Republic of the Congo":"https://en.wikipedia.org/wiki/Republic_of_the_Congo","Costa Rica":"https://en.wikipedia.org/wiki/Costa_Rica",Croatia:"https://en.wikipedia.org/wiki/Croatia",Cuba:"https://en.wikipedia.org/wiki/Cuba",Cyprus:"https://en.wikipedia.org/wiki/Cyprus","Czech Republic":"https://en.wikipedia.org/wiki/Czech_Republic",Danish_Realm:"https://en.wikipedia.org/wiki/Danish_Realm",Djibouti:"https://en.wikipedia.org/wiki/Djibouti",Dominica:"https://en.wikipedia.org/wiki/Dominica","Dominican Republic":"https://en.wikipedia.org/wiki/Dominican_Republic",Ecuador:"https://en.wikipedia.org/wiki/Ecuador",Egypt:"https://en.wikipedia.org/wiki/Egypt","El Salvador":"https://en.wikipedia.org/wiki/El_Salvador","Equatorial Guinea":"https://en.wikipedia.org/wiki/Equatorial_Guinea",Eritrea:"https://en.wikipedia.org/wiki/Eritrea",Estonia:"https://en.wikipedia.org/wiki/Estonia",Eswatini:"https://en.wikipedia.org/wiki/Eswatini",Ethiopia:"https://en.wikipedia.org/wiki/Ethiopia",Fiji:"https://en.wikipedia.org/wiki/Fiji",Finland:"https://en.wikipedia.org/wiki/Finland",France:"https://en.wikipedia.org/wiki/France",Gabon:"https://en.wikipedia.org/wiki/Gabon","The Gambia":"https://en.wikipedia.org/wiki/The_Gambia",Germany:"https://en.wikipedia.org/wiki/Germany",Ghana:"https://en.wikipedia.org/wiki/Ghana",Greece:"https://en.wikipedia.org/wiki/Greece",Grenada:"https://en.wikipedia.org/wiki/Grenada",Guatemala:"https://en.wikipedia.org/wiki/Guatemala",Guinea:"https://en.wikipedia.org/wiki/Guinea","Guinea-Bissau":"https://en.wikipedia.org/wiki/Guinea-Bissau",Guyana:"https://en.wikipedia.org/wiki/Guyana",Haiti:"https://en.wikipedia.org/wiki/Haiti",Honduras:"https://en.wikipedia.org/wiki/Honduras",Hungary:"https://en.wikipedia.org/wiki/Hungary",Iceland:"https://en.wikipedia.org/wiki/Iceland",India:"https://en.wikipedia.org/wiki/India",Indonesia:"https://en.wikipedia.org/wiki/Indonesia",Iran:"https://en.wikipedia.org/wiki/Iran",Iraq:"https://en.wikipedia.org/wiki/Iraq",Ireland:"https://en.wikipedia.org/wiki/Republic_of_Ireland",Israel:"https://en.wikipedia.org/wiki/Israel",Italy:"https://en.wikipedia.org/wiki/Italy","Ivory Coast":"https://en.wikipedia.org/wiki/Ivory_Coast",Jamaica:"https://en.wikipedia.org/wiki/Jamaica",Japan:"https://en.wikipedia.org/wiki/Japan",Jordan:"https://en.wikipedia.org/wiki/Jordan",Kazakhstan:"https://en.wikipedia.org/wiki/Kazakhstan",Kenya:"https://en.wikipedia.org/wiki/Kenya",Kiribati:"https://en.wikipedia.org/wiki/Kiribati",Kuwait:"https://en.wikipedia.org/wiki/Kuwait",Kyrgyzstan:"https://en.wikipedia.org/wiki/Kyrgyzstan",Laos:"https://en.wikipedia.org/wiki/Laos",Latvia:"https://en.wikipedia.org/wiki/Latvia",Lebanon:"https://en.wikipedia.org/wiki/Lebanon",Lesotho:"https://en.wikipedia.org/wiki/Lesotho",Liberia:"https://en.wikipedia.org/wiki/Liberia",Libya:"https://en.wikipedia.org/wiki/Libya",Liechtenstein:"https://en.wikipedia.org/wiki/Liechtenstein",Lithuania:"https://en.wikipedia.org/wiki/Lithuania",Luxembourg:"https://en.wikipedia.org/wiki/Luxembourg",Madagascar:"https://en.wikipedia.org/wiki/Madagascar",Malawi:"https://en.wikipedia.org/wiki/Malawi",Malaysia:"https://en.wikipedia.org/wiki/Malaysia",Maldives:"https://en.wikipedia.org/wiki/Maldives",Mali:"https://en.wikipedia.org/wiki/Mali",Malta:"https://en.wikipedia.org/wiki/Malta","Marshall Islands":"https://en.wikipedia.org/wiki/Marshall_Islands",Mauritania:"https://en.wikipedia.org/wiki/Mauritania",Mauritius:"https://en.wikipedia.org/wiki/Mauritius",Mexico:"https://en.wikipedia.org/wiki/Mexico","Federated States of Micronesia":"https://en.wikipedia.org/wiki/Federated_States_of_Micronesia",Moldova:"https://en.wikipedia.org/wiki/Moldova",Monaco:"https://en.wikipedia.org/wiki/Monaco",Mongolia:"https://en.wikipedia.org/wiki/Mongolia",Montenegro:"https://en.wikipedia.org/wiki/Montenegro",Morocco:"https://en.wikipedia.org/wiki/Morocco",Mozambique:"https://en.wikipedia.org/wiki/Mozambique",Myanmar:"https://en.wikipedia.org/wiki/Myanmar",Namibia:"https://en.wikipedia.org/wiki/Namibia",Nauru:"https://en.wikipedia.org/wiki/Nauru",Nepal:"https://en.wikipedia.org/wiki/Nepal",Netherlands:"https://en.wikipedia.org/wiki/Kingdom_of_the_Netherlands","New Zealand":"https://en.wikipedia.org/wiki/New_Zealand",Nicaragua:"https://en.wikipedia.org/wiki/Nicaragua",Niger:"https://en.wikipedia.org/wiki/Niger",Nigeria:"https://en.wikipedia.org/wiki/Nigeria","North Korea":"https://en.wikipedia.org/wiki/North_Korea","North Macedonia":"https://en.wikipedia.org/wiki/North_Macedonia",Norway:"https://en.wikipedia.org/wiki/Norway",Oman:"https://en.wikipedia.org/wiki/Oman",Pakistan:"https://en.wikipedia.org/wiki/Pakistan",Palau:"https://en.wikipedia.org/wiki/Palau",Palestine:"https://en.wikipedia.org/wiki/Palestine",Panama:"https://en.wikipedia.org/wiki/Panama","Papua New Guinea":"https://en.wikipedia.org/wiki/Papua_New_Guinea",Paraguay:"https://en.wikipedia.org/wiki/Paraguay",Peru:"https://en.wikipedia.org/wiki/Peru",Philippines:"https://en.wikipedia.org/wiki/Philippines",Poland:"https://en.wikipedia.org/wiki/Poland",Portugal:"https://en.wikipedia.org/wiki/Portugal",Qatar:"https://en.wikipedia.org/wiki/Qatar",Romania:"https://en.wikipedia.org/wiki/Romania",Russia:"https://en.wikipedia.org/wiki/Russia",Rwanda:"https://en.wikipedia.org/wiki/Rwanda","Saint Kitts and Nevis":"https://en.wikipedia.org/wiki/Saint_Kitts_and_Nevis","Saint Lucia":"https://en.wikipedia.org/wiki/Saint_Lucia","Saint Vincent and the Grenadines":"https://en.wikipedia.org/wiki/Saint_Vincent_and_the_Grenadines",Samoa:"https://en.wikipedia.org/wiki/Samoa","San Marino":"https://en.wikipedia.org/wiki/San_Marino","Saudi Arabia":"https://en.wikipedia.org/wiki/Saudi_Arabia",Senegal:"https://en.wikipedia.org/wiki/Senegal",Serbia:"https://en.wikipedia.org/wiki/Serbia",Seychelles:"https://en.wikipedia.org/wiki/Seychelles","Sierra Leone":"https://en.wikipedia.org/wiki/Sierra_Leone",Singapore:"https://en.wikipedia.org/wiki/Singapore",Slovakia:"https://en.wikipedia.org/wiki/Slovakia",Slovenia:"https://en.wikipedia.org/wiki/Slovenia","Solomon Islands":"https://en.wikipedia.org/wiki/Solomon_Islands",Somalia:"https://en.wikipedia.org/wiki/Somalia","South Africa":"https://en.wikipedia.org/wiki/South_Africa","South Korea":"https://en.wikipedia.org/wiki/South_Korea","South Sudan":"https://en.wikipedia.org/wiki/South_Sudan",Spain:"https://en.wikipedia.org/wiki/Spain","Sri Lanka":"https://en.wikipedia.org/wiki/Sri_Lanka",Sudan:"https://en.wikipedia.org/wiki/Sudan",Suriname:"https://en.wikipedia.org/wiki/Suriname",Sweden:"https://en.wikipedia.org/wiki/Sweden",Switzerland:"https://en.wikipedia.org/wiki/Switzerland",Syria:"https://en.wikipedia.org/wiki/Syria",Tajikistan:"https://en.wikipedia.org/wiki/Tajikistan",Tanzania:"https://en.wikipedia.org/wiki/Tanzania",Thailand:"https://en.wikipedia.org/wiki/Thailand",Togo:"https://en.wikipedia.org/wiki/Togo",Tonga:"https://en.wikipedia.org/wiki/Tonga","Trinidad and Tobago":"https://en.wikipedia.org/wiki/Trinidad_and_Tobago",Tunisia:"https://en.wikipedia.org/wiki/Tunisia",Turkey:"https://en.wikipedia.org/wiki/Turkey",Turkmenistan:"https://en.wikipedia.org/wiki/Turkmenistan",Tuvalu:"https://en.wikipedia.org/wiki/Tuvalu",Uganda:"https://en.wikipedia.org/wiki/Uganda",Ukraine:"https://en.wikipedia.org/wiki/Ukraine","United Arab Emirates":"https://en.wikipedia.org/wiki/United_Arab_Emirates","United Kingdom":"https://en.wikipedia.org/wiki/United_Kingdom","United States":"https://en.wikipedia.org/wiki/United_States",Uruguay:"https://en.wikipedia.org/wiki/Uruguay",Uzbekistan:"https://en.wikipedia.org/wiki/Uzbekistan",Vanuatu:"https://en.wikipedia.org/wiki/Vanuatu","Vatican City":"https://en.wikipedia.org/wiki/Vatican_City",Venezuela:"https://en.wikipedia.org/wiki/Venezuela",Vietnam:"https://en.wikipedia.org/wiki/Vietnam",Yemen:"https://en.wikipedia.org/wiki/Yemen",Zambia:"https://en.wikipedia.org/wiki/Zambia",Zimbabwe:"https://en.wikipedia.org/wiki/Zimbabwe"},u=new Map;async function h(i){if(u.has(i))return u.get(i);let t=await fetch(`/proxy/${i}`).then(m=>m.text()),w=[...new DOMParser().parseFromString(t,"text/html").querySelectorAll("h1, h2, h3, h4, h5, h6")].map(m=>[+m.tagName.slice(1),m.textContent]);return u.set(i,w),w}let r,e,o=async i=>{if(i=i.trim(),!i.startsWith("http"))throw new Error("Expected a URL");(!r||e<Date.now()-1e3*60*5)&&(r=q(Object.keys(d),Math.random),e=Date.now());let t=await h(d[r]);return(await fetch(i+"?"+new URLSearchParams({country:r})).then(p=>p.text())).trim().replace(/\n+/g,`
`).split(`
`).filter(p=>p.match(/^#+/)).forEach((p,g)=>{let w=p.match(/^#+/)[0].length,m=p.slice(w).trim();if(t[g][0]!==w)throw new Error(`Heading ${g+1}: Expected level ${t[g][0]} but got ${w}`);if(t[g][1]!==m)throw new Error(`Heading ${g+1}: Expected ${t[g][1]} but got ${m}`)}),!0},s=ti`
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

      <label for="${n}" class="form-label"> What is the URL of your API endpoint? </label>
      <input class="form-control" id="${n}" name="${n}" type="url" required />
      <p class="text-muted">
        We'll check by sending a request to this URL with <code>?country=...</code> passing different countries.
      </p>
    </div>
  `;return{id:n,title:a,weight:c,question:s,answer:o}}var Ne=A(()=>{"use strict";z()});var We,Ge=A(()=>{We={"New York":[40.7128,-74.006],"Los Angeles":[34.0522,-118.2437],London:[51.5074,-.1278],Tokyo:[35.6895,139.6917],Osaka:[34.6937,135.5023],Paris:[48.8566,2.3522],"New Delhi":[28.6139,77.209],Sydney:[33.8688,151.2093],Toronto:[43.65107,-79.347015],"Mexico City":[19.432608,-99.133209],Shanghai:[31.2304,121.4737],Dubai:[25.276987,55.296249],Moscow:[55.7558,37.6176],Istanbul:[41.0082,28.9784],Mumbai:[19.076,72.8777],Bangkok:[13.7563,100.5018],"Cape Town":[33.9249,18.4241],Singapore:[1.3521,103.8198],"Hong Kong":[22.3193,114.1694],Barcelona:[41.3851,2.1734],Berlin:[52.52,13.405],Rome:[41.9028,12.4964],Chicago:[41.8781,-87.6298],"Buenos Aires":[34.6037,-58.3816],Madrid:[40.4168,-3.7038],"San Francisco":[37.7749,-122.4194],"Rio de Janeiro":[22.9068,-43.1729],Seoul:[37.5665,126.978],Santiago:[33.4489,-70.6693],Lisbon:[38.7223,-9.1393],Vienna:[48.2082,16.3738],Amsterdam:[52.3676,4.9041],Cairo:[30.0444,31.2357],Jakarta:[6.2088,106.8456],Lagos:[6.5244,3.3792],"Kuala Lumpur":[3.139,101.6869],Vancouver:[49.2827,-123.1207],Manila:[14.5995,120.9842],Athens:[37.9838,23.7275],Warsaw:[52.2297,21.0122],Budapest:[47.4979,19.0402],Helsinki:[60.1695,24.9354],Stockholm:[59.3293,18.0686],Brussels:[50.8503,4.3517],Prague:[50.0755,14.4378],Oslo:[59.9139,10.7522],Zurich:[47.3769,8.5417],"Tel Aviv":[32.0853,34.7818],Doha:[25.276987,51.520008],Dublin:[53.3498,-6.2603],Lima:[12.0464,-77.0428],Bogota:[4.711,-74.0721],Montreal:[45.5017,-73.5673],Miami:[25.7617,-80.1918],Seattle:[47.6062,-122.3321],Boston:[42.3601,-71.0589],Houston:[29.7604,-95.3698],Phoenix:[33.4484,-112.074],Dallas:[32.7767,-96.797],Atlanta:[33.749,-84.388],"San Diego":[32.7157,-117.1611],Caracas:[10.4806,-66.9036],"Sao Paulo":[23.5505,-46.6333],Melbourne:[37.8136,144.9631],Auckland:[36.8485,174.7633],Wellington:[41.2865,174.7762],Perth:[31.9505,115.8605],Brisbane:[27.4698,153.0251],Copenhagen:[55.6761,12.5683],Hanoi:[21.0285,105.8542],"Ho Chi Minh City":[10.8231,106.6297],Taipei:[25.032969,121.565418],Nairobi:[1.286389,36.817223],Accra:[5.603716,-.187],Casablanca:[33.589886,-7.603869],Algiers:[36.737232,3.086472],Kinshasa:[4.441931,15.266293],Kigali:[1.944072,30.061885],"Addis Ababa":[9.005401,38.763611],Luanda:[8.838333,13.234444],"Abu Dhabi":[24.453884,54.377343],Muscat:[23.588,58.3829],Jeddah:[21.2854,39.2376],Riyadh:[24.7136,46.6753],"Kuwait City":[29.3759,47.9774],Tehran:[35.6892,51.389],Karachi:[24.8607,67.0011],Dhaka:[23.8103,90.4125],Lahore:[31.5204,74.3587],Colombo:[6.9271,79.8612],Kathmandu:[27.7172,85.324],Islamabad:[33.6844,73.0479],Tashkent:[41.2995,69.2401],Baku:[40.4093,49.8671],Yerevan:[40.1872,44.5152],Tbilisi:[41.7151,44.8271],Bishkek:[42.8746,74.5698],Kyoto:[35.02107,135.75385],"Nur-Sultan":[51.1655,71.4272],Ulaanbaatar:[47.8864,106.9057],Almaty:[43.2565,76.9283],Beijing:[39.9042,116.4074]}});var Ke={};E(Ke,{default:()=>ni});import{html as oi}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ni({user:c,weight:n=1}){let a="q-bbc-weather-api",d="Scrape the BBC Weather API",u=(0,Je.default)(`${c.email}#${a}`),h=q(Object.keys(We),u),r,e,o,s=async t=>{if(r||(r=(await fetch("/proxy/https://locator-service.api.bbci.co.uk/locations?"+new URLSearchParams({api_key:"AGbFAKx58hyjQScCXIYrxuEwJh2W2cmv",stack:"aws",locale:"en",filter:"international","place-types":"settlement,airport,district",order:"importance",s:h,a:!0,format:"json"})).then(g=>g.json())).response.results.results[0].id),!o||Date.now()-e>1800*1e3){let p=await fetch(`/proxy/https://weather-broker-cdn.api.bbci.co.uk/en/forecast/aggregated/${r}`).then(g=>g.json());e=Date.now(),o=Object.fromEntries(p.forecasts.map(g=>[g.summary.report.localDate,g.summary.report.enhancedWeatherDescription]))}let l=JSON.parse(t);return U(o,l,{verbose:!0}),!0},i=oi`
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
          <code>${h}</code>. Send a GET request to the locator service to obtain the city&#39;s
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

      <label for="${a}" class="form-label">
        What is the JSON weather forecast description for <code>${h}</code>?
      </label>
      <textarea rows="6" class="form-control" id="${a}" name="${a}" required></textarea>
    </div>
  `;return{id:a,title:d,weight:n,question:i,answer:s}}var Je,Ye=A(()=>{"use strict";Je=F(L(),1);Ge();ie();z()});var Xe={};E(Xe,{default:()=>si});import{html as ri}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function si({user:c,weight:n=1}){let a="q-nominatim-api",d="Find the bounding box of a city",u=[{city:"Delhi",country:"India"},{city:"Shanghai",country:"China"},{city:"Mumbai",country:"India"},{city:"Beijing",country:"China"},{city:"Cairo",country:"Egypt"},{city:"Dhaka",country:"Bangladesh"},{city:"Mexico City",country:"Mexico"},{city:"Karachi",country:"Pakistan"},{city:"Chongqing",country:"China"},{city:"Istanbul",country:"Turkey"},{city:"Buenos Aires",country:"Argentina"},{city:"Kolkata",country:"India"},{city:"Lagos",country:"Nigeria"},{city:"Kinshasa",country:"DR Congo"},{city:"Manila",country:"Philippines"},{city:"Tianjin",country:"China"},{city:"Guangzhou",country:"China"},{city:"Shenzhen",country:"China"},{city:"Lahore",country:"Pakistan"},{city:"Bangalore",country:"India"},{city:"Paris",country:"France"},{city:"Jakarta",country:"Indonesia"},{city:"Chennai",country:"India"},{city:"Lima",country:"Peru"},{city:"Bangkok",country:"Thailand"},{city:"New York City",country:"USA"},{city:"Hyderabad",country:"India"},{city:"Wuhan",country:"China"},{city:"Chengdu",country:"China"},{city:"Nagoya",country:"Japan"},{city:"London",country:"United Kingdom"},{city:"Tehran",country:"Iran"},{city:"Ho Chi Minh City",country:"Vietnam"},{city:"Chicago",country:"USA"},{city:"Luanda",country:"Angola"},{city:"Ahmedabad",country:"India"},{city:"Hangzhou",country:"China"},{city:"Quanzhou",country:"China"},{city:"Shijiazhuang",country:"China"},{city:"Foshan",country:"China"},{city:"Santiago",country:"Chile"},{city:"Riyadh",country:"Saudi Arabia"},{city:"Jeddah",country:"Saudi Arabia"},{city:"Cape Town",country:"South Africa"},{city:"Dar es Salaam",country:"Tanzania"},{city:"Addis Ababa",country:"Ethiopia"},{city:"Khartoum",country:"Sudan"},{city:"Algiers",country:"Algeria"},{city:"Luanda",country:"Angola"},{city:"Harare",country:"Zimbabwe"},{city:"Freetown",country:"Sierra Leone"}],h=(0,Ve.default)(`${c.email}#${a}`),{city:r,country:e}=q(u,h),o="https://nominatim.openstreetmap.org/search?"+new URLSearchParams({format:"jsonv2",city:r,country:e}),s=q(["minimum latitude","maximum latitude"],h),i,t=async p=>{i||(i=await fetch(o).then(f=>f.json()));let g=i.filter(f=>f.addresstype==="city").sort((f,y)=>y.importance-f.importance),[w,m]=[g[0].osm_id,g[0].boundingbox],P=("0000"+w).slice(-4),S=s=="minimum latitude"?m[0]:m[1];if(!Number.isFinite(+p))throw new Error(`Expected a number, got ${p}`);if(Math.abs(+p-S)>.001)throw new Error(`Incorrect latitude. Check OSM ID ending with ${P}`);return!0},l=ri`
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

      <label for="${a}" class="form-label">
        What is the ${s} of the bounding box of the city ${r} in the country ${e} on the Nominatim API?
      </label>
      <label for="${a}" class="form-label">Value of the ${s}</label>
      <input class="form-control" id="${a}" name="${a}" required />
    </div>
  `;return{id:a,title:d,weight:n,question:l,answer:t}}var Ve,Qe=A(()=>{"use strict";Ve=F(L(),1);z()});var et={};E(et,{default:()=>li});import{html as ci}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function li({user:c,weight:n=1}){let a="q-hacker-news-search",d="Search Hacker News",u=(0,Ze.default)(`${c.email}#${a}`),r=q(["Python","JavaScript","Rust","Go","TypeScript","WebAssembly","Kubernetes","Docker","PostgreSQL","SQLite","GPT","LLM","AI","Machine Learning","OpenAI","DeepSeek","WebRTC","Cloudflare","AWS","Linux","Unix","DuckDB","Startup","Funding","Bootstrapping","Indie Hackers","SaaS","Venture Capital","Stripe","Elon Musk","Open Source","Encryption","VPN","Signal","Tor","Privacy","Cybersecurity","Hacker","Ransomware","2FA","Web Scraping","Remote Work","Productivity","Quantum Computing","Side Projects","Text Editor","Self-Hosting","Minimalism","Data Science","Hacker Culture"],u),e=Math.floor(u()*70)+30,o,s=async t=>{if(t=t.trim(),!o){let l=await fetch("/proxy/https://hnrss.org/newest?"+new URLSearchParams({q:r,points:e}));if(!l.ok)throw new Error(`Failed to fetch Hacker News: ${l.status} ${l.statusText}`);let p=await l.text(),m=new DOMParser().parseFromString(p,"text/xml").querySelector("item link");if(!m)throw new Error("No items found");o=m.textContent}if(t!==o)throw new Error("Incorrect link");return!0},i=ci`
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

      <label for="${a}" class="form-label">
        What is the link to the latest Hacker News post mentioning <code>${r}</code> having at least ${e} points?
      </label>
      <input class="form-control" id="${a}" name="${a}" type="url" required />
    </div>
  `;return{id:a,title:d,weight:n,question:i,answer:s}}var Ze,tt=A(()=>{"use strict";Ze=F(L(),1);z()});var at={};E(at,{default:()=>pi});import{html as di}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function pi({user:c,weight:n=3}){let a="q-find-newest-github-user",d="Find newest GitHub user",u=["London","Bangalore","Tokyo","Berlin","Toronto","Paris","Beijing","Mumbai","Delhi","Chennai","Hyderabad","Singapore","Shanghai","Boston","Chicago","Basel","Seattle","Moscow","Sydney","Melbourne","Dublin","Austin","Zurich","Stockholm","Barcelona"],h=(0,it.default)(`${c.email}#${a}`),r=u[Math.floor(h()*u.length)],e=(Math.floor(h()*15)+5)*10,o=di`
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
      <label for="${a}" class="form-label"
        >Enter the date (ISO 8601, e.g. "2024-01-01T00:00:00Z") when the newest user joined GitHub.</label
      >
      <input class="form-control" id="${a}" name="${a}" />
      <p class="text-muted">
        Search using <code>location:</code> and <code>followers:</code> filters, sort by <code>joined</code> descending,
        fetch the first <code>url</code>, and enter the <code>created_at</code> field. Ignore ultra-new users who JUST
        joined, i.e. after <code>${new Date().toLocaleString()}</code>.
      </p>
    </div>
  `,s;return{id:a,title:d,weight:n,question:o,answer:async t=>{if(!s){let l=await fetch(`https://api.github.com/search/users?q=location:${r}+followers:%3E=${e}&sort=joined&order=desc`).then(g=>g.json());s=(await fetch(l.items[0].url).then(g=>g.json())).created_at}return t==s}}}var it,ot=A(()=>{"use strict";it=F(L(),1)});var nt={};E(nt,{default:()=>mi});import{html as hi}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{parse as ui}from"https://cdn.jsdelivr.net/npm/yaml/+esm";async function mi({user:c,weight:n=1}){let a="q-scheduled-github-actions",d="Create a Scheduled GitHub Action",u=async r=>{let e=r.match(/https:\/\/github\.com\/([^/]+)\/([^/]+)/);if(!e)throw new Error("URL does not match https://github.com/<user>/<repo>");let[,o,s]=e,i=`https://api.github.com/repos/${o}/${s}/actions/runs`,{workflow_runs:t}=await fetch(i).then(b=>b.json());if(!t?.length)throw new Error("No workflow runs found");let l=t[0],p=`https://api.github.com/repos/${o}/${s}/contents/.github/workflows`,g=await fetch(p).then(b=>b.json());if(!g?.length)throw new Error("No workflow files found");let w=!1;for(let b of g){let k=await fetch(b.download_url).then(I=>I.text()),D=ui(k);for(let I of D?.on?.schedule??[]){let C=I.cron.trim().split(/\s+/);C[0]!="*"&&C[1]!="*"&&C[2]=="*"&&C[3]=="*"&&C[4]=="*"&&(w=!0)}}if(!w)throw new Error("No daily scheduled triggers found in workflows");let{jobs:m}=await fetch(l.jobs_url).then(b=>b.json()),P=!1,S=`https://api.github.com/repos/${o}/${s}/commits`,f=await fetch(S).then(b=>b.json()),y=new Date(l.created_at),v=new Date(l.updated_at),x=f.some(b=>{let k=new Date(b.commit.author.date);return k>=y&&k<=new Date(v.getTime()+5*6e4)});for(let{steps:b}of m)for(let{name:k}of b)k.includes(c.email)&&(P=!0);if(!P)throw new Error(`Latest run does ${l.html_url} not include ${c.email} in the name`);if(!x)throw new Error(`Latest workflow run was at ${v.toLocaleString()} but there was no commit to the repo after that within 5 minutes`);return!0},h=hi`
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
        <label for="${a}" class="form-label">
          Enter your repository URL (format: <code>https://github.com/USER/REPO</code>):
        </label>
        <input class="form-control" id="${a}" name="${a}" />
      </p>
    </div>
  `;return{id:a,title:d,weight:n,question:h,answer:u}}var rt=A(()=>{"use strict"});function J(c,n){let a=URL.createObjectURL(c),d=document.createElement("a");d.href=a,d.download=n,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(a)}var ae=A(()=>{"use strict"});var ct={};E(ct,{default:()=>wi});import{html as gi}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function fi(c,n){return window[n]?window[n]:new Promise((a,d)=>{let u=document.createElement("script");u.src=c,u.onload=()=>a(window[n]),u.onerror=()=>d(new Error(`Failed to load script: ${c}`)),document.head.appendChild(u)})}async function wi({user:c,weight:n=1}){let a="q-extract-tables-from-pdf",d="Extract tables from PDF",u=(0,st.default)(`${c.email}#${a}`),[h,r]=[100,30],[e,o,s,i,t]=[100,20,100,50,5],l=["Maths","Physics","English","Economics","Biology"],p=Array.from({length:h},()=>Array.from({length:r},()=>l.map(()=>Math.floor(u()*90)+10))),g=await fi("https://cdn.jsdelivr.net/npm/pdfkit@0.16.0/js/pdfkit.standalone.js","PDFDocument"),w=new g({margin:50}),m=[];w.on("data",m.push.bind(m)),Array.from({length:h}).forEach((M,R)=>{R>0&&w.addPage(),w.text(`Student marks - Group ${R+1}`,{align:"center",underline:!0}),l.forEach((H,K)=>{let N=i+K*s;w.rect(N,e,s,o).stroke(),w.text(H,N+t,e+t)}),p[R].forEach((H,K)=>{let N=e+(K+1)*o;H.forEach((xt,St)=>{let oe=i+St*s;w.rect(oe,N,s,o).stroke(),w.text(xt,oe+t,N+t)})})});let P=new Promise(M=>{w.on("end",()=>{M(new Blob(m,{type:"application/pdf"}))})});w.end();let S=await P,f=Math.max(1,Math.floor(u()*h-20)),y=Math.min(h,f+Math.floor(u()*20)+20),v=q(l,u),x=q(l,u),b=Math.floor(u()*70)+10,k=l.indexOf(v),D=l.indexOf(x),C=p.slice(f-1,y).flat().filter(M=>M[D]>=b).map(M=>M[k]).reduce((M,R)=>M+R,0),T=gi`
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
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>J(S,`${a}.pdf`)}>
          ${a}.pdf
        </button>
        contains a table of student marks in Maths, Physics, English, Economics, and Biology.
      </p>
      <p>
        Calculate the total <code>${v}</code> marks of students who scored <code>${b}</code> or more marks in
        <code>${x}</code> in groups <code>${f}-${y}</code> (including both groups).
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
          <strong>Data Filtering:</strong> Identify students who have scored marks between <code>${b}</code> and
          <code>${x}</code> in groups <code>${f}-${y}</code> (including both groups).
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

      <label for="${a}" class="form-label">
        What is the total <code>${v}</code> marks of students who scored <code>${b}</code> or more marks in
        <code>${x}</code> in groups <code>${f}-${y}</code> (including both groups)?
      </label>
      <input class="form-control" id="${a}" name="${a}" type="number" required />
    </div>
  `;return{id:a,title:d,weight:n,question:T,answer:C}}var st,lt=A(()=>{"use strict";st=F(L(),1);ae();z()});var pt={};E(pt,{default:()=>Ci});import{en as yi,Faker as bi}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{jsPDF as ki}from"https://cdn.jsdelivr.net/npm/jspdf@2/+esm";import{html as vi}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{format as xi}from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/+esm";import Si from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/plugins/markdown.mjs";function Pi(c){let n=new bi({locale:[yi],seed:c}),a=["header","list","paragraph","code","table","blockquote","link"],d=n.number.int({min:10,max:30}),u="";for(let h=0;h<d;h++)switch(n.helpers.arrayElement(a)){case"header":{let e=n.number.int({min:1,max:6});u+=`${"#".repeat(e)} ${n.lorem.sentence(n.number.int({min:2,max:6})).slice(0,-1)}

`;break}case"list":{let e=n.helpers.arrayElement(["-","*","+"]),o=n.number.int({min:2,max:5});for(let s=0;s<o;s++)u+=`${e} ${n.lorem.words(n.number.int({min:2,max:5}))}
`;u+=`
`;break}case"paragraph":{u+=`${n.lorem.paragraph()}

`;break}case"code":{let e=n.helpers.arrayElement(["javascript","python","bash",""]),o=n.lorem.lines(n.number.int({min:1,max:5}));u+="```"+e+`
`+o+"\n```\n\n";break}case"table":{let e=n.number.int({min:2,max:5}),o=n.number.int({min:2,max:5}),s="| "+n.lorem.words(e).split(" ").join(" | ")+` |
`,i="| "+":---|".repeat(e)+`
`,t="";for(let l=0;l<o;l++)t+="| "+n.lorem.words(e).split(" ").join(" | ")+` |
`;u+=s+i+t+`
`;break}case"blockquote":{u+=`> ${n.lorem.sentence()}

`;break}case"link":{u+=`[${n.lorem.words(2)}](${n.internet.url()})

`;break}default:break}return u.trim()}async function Ii(c){let n=new ki({format:"a4",unit:"px"});return n.setFontSize(8),new Promise(a=>{n.html(O.parse(c),{callback:d=>a(new Blob([d.output("blob")],{type:"application/pdf"})),margin:[10,10,10,10],width:720,windowWidth:1920})})}async function Ci({user:c,weight:n=1}){let a="q-pdf-to-markdown",d="Convert a PDF to Markdown",u=(0,dt.default)(`${c.email}#${a}`),h,r;if(!h){let s=Pi(Math.round(u()*1e6));h=await xi(s,{parser:"markdown",plugins:[Si]}),r=await Ii(s)}let e=async s=>{let i=O.parse(h),t=O.parse(s),l=new DOMParser,p=l.parseFromString(i,"text/html"),g=l.parseFromString(t,"text/html");[{type:"headings",selector:"h1, h2, h3, h4, h5, h6"},{type:"links",selector:"a"},{type:"tables",selector:"td"},{type:"images",selector:"img"},{type:"lists",selector:"ul, ol"},{type:"paragraphs",selector:"p"},{type:"code",selector:"pre"},{type:"blockquote",selector:"blockquote"}].forEach(({type:k,selector:D})=>{let I=p.querySelectorAll(D).length;if(I>0){let C=g.querySelectorAll(D).length;if(console.log(k,D,C,I),C==0)throw new Error(`Missing ${k}`)}});let m=h.toLowerCase().match(/\b\w+\b/g)||[],P=s.toLowerCase().match(/\b\w+\b/g)||[],S=new Set(m),f=new Set(P),y=[...new Set(m.filter(k=>!f.has(k)))],v=[...new Set(P.filter(k=>!S.has(k)))],x=m.length-m.filter(k=>!f.has(k)).length,b=P.length-P.filter(k=>!S.has(k)).length;if(x/m.length<.95)throw new Error(`Words like ${y.slice(0,3).join(", ")} are missing (or not separated as words)`);if(b/P.length<.95)throw new Error(`Words like ${v.slice(0,3).join(", ")} aren't in the original`);return!0},o=vi`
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
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>J(r,`${a}.pdf`)}>
          ${a}.pdf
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

      <label for="${a}" class="form-label">
        What is the markdown content of the PDF, formatted with prettier@3.4.2?
      </label>
      <textarea rows="8" class="form-control" id="${a}" name="${a}" required></textarea>
      <p class="text-muted">
        It is <em>very hard</em> to get the correct Markdown output from a PDF. Any method you use will likely require
        manual corrections. To make it easy, this question only checks a few basic things.
      </p>
    </div>
  `;return{id:a,title:d,weight:n,question:o,answer:e}}var dt,ht=A(()=>{"use strict";dt=F(L(),1);ae();G()});var mt={};E(mt,{default:()=>Mi});import{html as Di}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Mi({user:c,weight:n=1}){let a="q-crawl-html",d="Count crawled HTML files",u=(0,ut.default)(`${c.email}#${a}`),h=Math.floor(u()*16),r=h+10+Math.floor(u()*(26-h-10)),e=String.fromCharCode(65+h),o=String.fromCharCode(65+r),s,i=async l=>/^-?\d+$/.test(l)?(s||(s=Object.entries(Ai).reduce((p,[g,w])=>{let m=g.toUpperCase();return m>=e&&m<=o?p+w:p},0)),parseInt(l,10)===s):!1,t=Di`
    <div class="mb-3">
      <p>
        <strong>SiteScout</strong> collects competitor pages for market research. Its crawler stores HTML files in
        alphabetized folders. Estimate workload by counting how many files fall between letters
        <code>${e}</code> and <code>${o}</code>.
      </p>
      <p>
        Crawl <code>https://sanand0.github.io/tdsdata/crawl_html/</code>. How many HTML files begin with letters from
        <code>${e}</code> to <code>${o}</code>?
      </p>
      <label for="${a}" class="form-label">Number of files</label>
      <input class="form-control" id="${a}" name="${a}" />
    </div>
  `;return{id:a,title:d,weight:n,question:t,answer:i}}var ut,Ai,gt=A(()=>{"use strict";ut=F(L(),1),Ai={t:9,n:4,s:12,i:3,w:8,e:7,a:6,p:10,f:8,m:7,h:5,c:3,y:1,o:7,v:3,r:3,d:4,l:2,b:2,q:1,u:1}});var wt={};E(wt,{default:()=>Ei});import{html as Ti}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ei({user:c,weight:n=1}){let a="q-html-to-md-table",d="Convert HTML table to Markdown",u=(0,ft.default)(`${c.email}#${a}`),h=Math.floor(u()*50)+1,r,e=async s=>{if(!r){let l=`/proxy/https://sanand0.github.io/tdsdata/html_table/${h}.html`,p=await fetch(l).then(w=>w.text());r=[...new DOMParser().parseFromString(p,"text/html").querySelectorAll("tr")].map(w=>[...w.children].map(m=>m.textContent.trim()))}let i=O.lexer(s).find(l=>l.type==="table");if(!i)throw new Error("Markdown table not found");let t=[i.header,...i.rows];if(t.length!==r.length)throw new Error(`Expected ${r.length} rows, got ${t.length}`);for(let l=0;l<r.length;l++){let p=t[l];if(p.length!==r[l].length)throw new Error(`Row ${l+1}: expected ${r[l].length} columns, got ${p.length}`);for(let g=0;g<p.length;g++){let w=p[g].text.trim(),m=r[l][g];if(w!==m)throw new Error(`Row ${l+1} Col ${g+1}: expected '${m}' but got '${w}'`)}}return!0},o=Ti`
    <div class="mb-3">
      <p>
        <strong>TableNinja</strong> aggregates monthly HTML reports from various teams. Analysts convert these tables to
        Markdown for easier reviews and version control.
      </p>
      <p>
        Each analyst receives a different report. Convert
        <code>https://sanand0.github.io/tdsdata/html_table/${h}.html</code> to Markdown and ensure every cell matches.
      </p>
      <label for="${a}" class="form-label">Paste only the Markdown table</label>
      <textarea class="form-control font-monospace" id="${a}" name="${a}" rows="4"></textarea>
    </div>
  `;return{id:a,title:d,weight:n,question:o,answer:e}}var ft,yt=A(()=>{"use strict";ft=F(L(),1);G()});var kt={};E(kt,{default:()=>Fi});import{unsafeHTML as $i}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{html as Li}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{generate as qi}from"https://sanand0.github.io/tdsdata/js_table/table.js";async function Fi({user:c,weight:n=1}){let a="q-playwright-table",d="Sum table values with Playwright",u=(0,bt.default)(`${c.email}#${a}`),h=Math.floor(u()*90),r=Array.from({length:10},(t,l)=>h+l).map(t=>t.toString()),e,o=async t=>/^\d+$/.test(t)?(e||(e=r.reduce((l,p)=>l+qi(p,50,10).reduce((g,w)=>g+w.reduce((m,P)=>m+P,0),0),0)),parseInt(t,10)===e):!1,s=r.map(t=>`<li><a href="https://sanand0.github.io/tdsdata/js_table/?seed=${t}" target="_blank">Seed ${t}</a></li>`).join(""),i=Li`
    <div class="mb-3">
      <p>
        <strong>DataDash</strong> validates generated reports by sampling numeric tables. QA engineers scrape several
        tables and verify aggregated metrics.
      </p>
      <p>Visit each link below, compute the sum of all numbers in all tables, and enter the total:</p>
      <ul class="small">
        ${$i(s)}
      </ul>
      <label for="${a}" class="form-label">Total sum</label>
      <input class="form-control" id="${a}" name="${a}" />
    </div>
  `;return{id:a,title:d,weight:n,question:i,answer:o}}var bt,vt=A(()=>{"use strict";bt=F(L(),1)});import{html as B,render as Tt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var ne=(c,n)=>`${c} ${c==1?"mark":"marks"}`+(n===void 0?"":` \xB7 Bonus: ${n} ${n==1?"mark":"marks"}`);function re(c,n){let a=B`<ol class="mt-3">
    ${c.map(({id:h,title:r,weight:e,bonus:o})=>B`<li><a href="#h${h}">${r}</a> (${ne(e,o)})</li>`)}
  </ol>`,d=[B`<h1 class="display-6">Questions</h1>`,a,...c.map(({id:h,title:r,weight:e,bonus:o,bonusMessage:s,question:i,help:t},l)=>(t&&!Array.isArray(t)&&(t=[t]),B`
        <details class="card my-5" data-question="${h}" id="h${h}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${l+1}</span>
            <span class="flex-grow-1">${r} (${ne(e,o)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${o===void 0?"":B`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${s||(o?B`Students who attempted it will receive <strong>${o} bonus ${o==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:B`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${t?t.map(p=>B`<div class="card-body border-bottom">${p}</div>`):""}
          <div class="card-body">${i}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${h}">Check</button>
          </div>
        </details>
      `))],u={index:a,questions:d};for(let[h,r]of n)Tt(u[r],h)}G();var le=`## BBC Weather location ID with Python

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
`;var de=`## Converting HTML to Markdown

When working with web content, converting HTML files to plain text or Markdown is a common requirement for content extraction, analysis, and preservation. For example:

- **Content analysis**: Extract clean text from HTML for natural language processing
- **Data mining**: Strip formatting to focus on the actual content
- **Offline reading**: Convert web pages to readable formats for e-readers or offline consumption
- **Content migration**: Move content between different CMS platforms
- **SEO analysis**: Extract headings, content structure, and text for optimization
- **Archive creation**: Store web content in more compact, preservation-friendly formats
- **Accessibility**: Convert content to formats that work better with screen readers

This tutorial covers both converting existing HTML files and combining web crawling with HTML-to-text conversion in a single workflow -- all using the command line.

### defuddle-cli

[defuddle-cli](https://github.com/kepano/defuddle-cli) specializes in HTML - Markdown conversion. It's a bit slow and not very customizable but produces clean Markdown that preserves structure, links, and basic formatting. Best for content where preserving the document structure is important.

\`\`\`bash
find . -name '*.html' -exec npx --package defuddle-cli -y defuddle parse {} --md -o {}.md \\;
\`\`\`

- \`find . -name '*.html'\`: Finds all HTML files in the current directory and subdirectories
- \`-exec ... \\;\`: Executes the following command for each file found
- \`npx --package defuddle-cli -y\`: Installs and runs defuddle-cli without prompting
- \`defuddle parse {} --md\`: Parses the HTML file (represented by \`{}\`) and converts to markdown
- \`-o {}.md\`: Outputs to a file with the original name plus .md extension

### Pandoc

[Pandoc](https://pandoc.org/) is a bit slow and highly customizable, preserving almost all formatting elements, leading to verbose markdown. Best for academic or documentation conversion where precision matters.

Pandoc can convert from many other formats (such as Word, PDF, LaTeX, etc.) to Markdown and vice versa, making it one of most popular and versatile document converters.

[![How to Convert a Word Document to Markdown for Free using Pandoc (12 min)](https://i.ytimg.com/vi/HPSK7q13-40/sddefault.jpg)](https://youtu.be/HPSK7q13-40)

\`\`\`bash
find . -name '*.html' -exec pandoc -f html -t markdown_strict -o {}.md {} \\;
\`\`\`

- \`find . -name '*.html'\`: Finds all HTML files in the current directory and subdirectories
- \`-exec ... \\;\`: Executes the following command for each file found
- \`pandoc\`: The Swiss Army knife of document conversion
- \`-f html -t markdown_strict\`: Convert from HTML format to strict markdown
- \`-o {}.md {}\`: Output to a markdown file, with the input file as the last argument

### Lynx

[Lynx](https://lynx.invisible-island.net/) is fast and generates text (not Markdown) with minimal formatting. Lynx renders the HTML as it would appear in a text browser, preserving basic structure but losing complex formatting. Best for quick content extraction or when processing large numbers of files.

\`\`\`bash
find . -type f -name '*.html' -exec sh -c 'for f; do lynx -dump -nolist "$f" > "\${f%.html}.txt"; done' _ {} +
\`\`\`

- \`find . -type f -name '*.html'\`: Finds all HTML files in the current directory and subdirectories
- \`-exec sh -c '...' _ {} +\`: Executes a shell command with batched files for efficiency
- \`for f; do ... done\`: Loops through each file in the batch
- \`lynx -dump -nolist "$f"\`: Uses the lynx text browser to render HTML as plain text
  - \`-dump\`: Output the rendered page to stdout
  - \`-nolist\`: Don't include the list of links at the end
- \`> "\${f%.html}.txt"\`: Save output to a .txt file with the same base name

### w3m

[w3m](https://w3m.sourceforge.net/) is very slow processing with minimal formatting. w3m tends to be more thorough in its rendering than lynx but takes considerably longer. It supports basic JavaScript processing, making it better at handling modern websites with dynamic content. Best for cases where you need slightly better rendering than lynx, particularly for complex layouts and tables, and when some JavaScript processing is beneficial.

\`\`\`bash
find . -type f -name '*.html' \\
  -exec sh -c 'for f; do \\
      w3m -dump -T text/html -cols 80 -no-graph "$f" > "\${f%.html}.md"; \\
    done' _ {} +
\`\`\`

- \`find . -type f -name '*.html'\`: Finds all HTML files in the current directory and subdirectories
- \`-exec sh -c '...' _ {} +\`: Executes a shell command with batched files for efficiency
- \`for f; do ... done\`: Loops through each file in the batch
- \`w3m -dump -T text/html -cols 80 -no-graph "$f"\`: Uses the w3m text browser to render HTML
  - \`-dump\`: Output the rendered page to stdout
  - \`-T text/html\`: Specify input format as HTML
  - \`-cols 80\`: Set output width to 80 columns
  - \`-no-graph\`: Don't show graphic characters for tables and frames
- \`> "\${f%.html}.md"\`: Save output to a .md file with the same base name

### Comparison

| Approach     | Speed     | Format Quality | Preservation                       | Best For                        |
| ------------ | --------- | -------------- | ---------------------------------- | ------------------------------- |
| defuddle-cli | Slow      | High           | Good structure and links           | Content migration, publishing   |
| pandoc       | Slow      | Very High      | Almost everything                  | Academic papers, documentation  |
| lynx         | Fast      | Low            | Basic structure only               | Quick extraction, large batches |
| w3m          | Very Slow | Medium-Low     | Basic structure with better tables | Improved readability over lynx  |

### Optimize Batch Processing

1. **Process in parallel**: Use GNU Parallel for multi-core processing:

   \`\`\`bash
   find . -name "*.html" | parallel "pandoc -f html -t markdown_strict -o {}.md {}"
   \`\`\`

2. **Filter files before processing**:

   \`\`\`bash
   find . -name "*.html" -type f -size -1M -exec pandoc -f html -t markdown {} -o {}.md \\;
   \`\`\`

3. **Customize output format** with additional parameters:

   \`\`\`bash
   # For pandoc, preserve line breaks but simplify other formatting
   find . -name "*.html" -exec pandoc -f html -t markdown --wrap=preserve --atx-headers {} -o {}.md \\;
   \`\`\`

4. **Handle errors gracefully**:

   \`\`\`bash
   find . -name "*.html" -exec sh -c 'for f; do pandoc -f html -t markdown "$f" -o "\${f%.html}.md" 2>/dev/null || echo "Failed: $f" >> conversion_errors.log; done' _ {} +
   \`\`\`

### Choosing the Right Tool

- **Need speed with minimal formatting?** Use the lynx approach
- **Need precise, complete conversion?** Use pandoc
- **Need a balance of structure and cleanliness?** Try defuddle-cli
- **Working with complex tables?** w3m might render them better

Remember that the best approach depends on your specific use case, volume of files, and how you intend to use the converted text.

### Combined Crawling and Conversion

Sometimes you need to both crawl a website and convert its content to markdown or text in a single workflow, like [Crawl4AI](#crawl4ai) or [markdown-crawler](#markdown-crawler).

1. **For research/data collection**: Use a specialized crawler (like Crawl4AI) with post-processing conversion
2. **For simple website archiving**: Markdown-crawler provides a convenient all-in-one solution
3. **For high-quality conversion**: Use wget/wget2 for crawling followed by pandoc for conversion
4. **For maximum speed**: Combine wget with lynx in a pipeline

### Crawl4AI

[Crawl4AI](https://github.com/unclecode/crawl4ai) is designed for single-page extraction with high-quality content processing. Crawl4AI is optimized for AI training data extraction, focusing on clean, structured content rather than complete site preservation. It excels at removing boilerplate content and preserving the main article text.

\`\`\`bash
uv venv
source .venv/bin/activate.fish
uv pip install crawl4ai
crawl4ai-setup
\`\`\`

- \`uv venv\`: Creates a Python virtual environment using uv (a faster alternative to virtualenv)
- \`source .venv/bin/activate.fish\`: Activates the virtual environment (fish shell syntax)
- \`uv pip install crawl4ai\`: Installs the crawl4ai package
- \`crawl4ai-setup\`: Initializes crawl4ai's required dependencies

### markdown-crawler

[markdown-crawler](https://pypi.org/project/markdown-crawler/) combines web crawling with markdown conversion in one tool. It's efficient for bulk processing but tends to produce lower-quality markdown conversion compared to specialized converters like pandoc or defuddle. Best for projects where quantity and integration are more important than perfect formatting.

\`\`\`bash
uv venv
source .venv/bin/activate.fish
uv pip install markdown-crawler
markdown-crawler -t 5 -d 3 -b ./markdown https://study.iitm.ac.in/ds/
\`\`\`

- \`uv venv\` and activation: Same as above
- \`uv pip install markdown-crawler\`: Installs the markdown-crawler package
- \`markdown-crawler\`: Runs the crawler with these options:
  - \`-t 5\`: Sets 5 threads for parallel crawling
  - \`-d 3\`: Limits crawl depth to 3 levels
  - \`-b ./markdown\`: Sets the base output directory
  - Final argument is the starting URL
`;var pe=`## Converting PDFs to Markdown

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
`;var he=`## Crawling with the CLI

Since websites are a common source of data, we often download entire websites (crawling) and then process them offline.

Web crawling is essential in many data-driven scenarios:

- **Data mining and analysis**: Gathering structured data from multiple pages for market research, competitive analysis, or academic research
- **Content archiving**: Creating offline copies of websites for preservation or backup purposes
- **SEO analysis**: Analyzing site structure, metadata, and content to improve search rankings
- **Legal compliance**: Capturing website content for regulatory or compliance documentation
- **Website migration**: Creating a complete copy before moving to a new platform or design
- **Offline access**: Downloading educational resources, documentation, or reference materials for use without internet connection

The most commonly used tool for fetching websites is [\`wget\`](https://www.gnu.org/software/wget/). It is pre-installed in many UNIX distributions and easy to install.

[![Scraping Websites using Wget (8 min)](https://i.ytimg.com/vi/pLfH5TZBGXo/sddefault.jpg)](https://youtu.be/pLfH5TZBGXo)

To crawl the [IIT Madras Data Science Program website](https://study.iitm.ac.in/ds/) for example, you could run:

\`\`\`bash
wget \\
  --recursive \\
  --level=3 \\
  --no-parent \\
  --convert-links \\
  --adjust-extension \\
  --compression=auto \\
  --accept html,htm \\
  --directory-prefix=./ds \\
  https://study.iitm.ac.in/ds/
\`\`\`

Here's what each option does:

- \`--recursive\`: Enables recursive downloading (following links)
- \`--level=3\`: Limits recursion depth to 3 levels from the initial URL
- \`--no-parent\`: Restricts crawling to only URLs below the initial directory
- \`--convert-links\`: Converts all links in downloaded documents to work locally
- \`--adjust-extension\`: Adds proper extensions to files (.html, .jpg, etc.) based on MIME types
- \`--compression=auto\`: Automatically handles compressed content (gzip, deflate)
- \`--accept html,htm\`: Only downloads files with these extensions
- \`--directory-prefix=./ds\`: Saves all downloaded files to the specified directory

[wget2](https://gitlab.com/gnuwget/wget2) is a better version of \`wget\` and supports HTTP2, parallel connections, and only updates modified sites. The syntax is (mostly) the same.

\`\`\`bash
wget2 \\
  --recursive \\
  --level=3 \\
  --no-parent \\
  --convert-links \\
  --adjust-extension \\
  --compression=auto \\
  --accept html,htm \\
  --directory-prefix=./ds \\
  https://study.iitm.ac.in/ds/
\`\`\`

There are popular free and open-source alternatives to Wget:

### Wpull

[Wpull](https://github.com/ArchiveTeam/wpull) is a wget\u2010compatible Python crawler that supports on-disk resumption, WARC output, and PhantomJS integration.

\`\`\`bash
uvx wpull \\
  --recursive \\
  --level=3 \\
  --no-parent \\
  --convert-links \\
  --adjust-extension \\
  --compression=auto \\
  --accept html,htm \\
  --directory-prefix=./ds \\
  https://study.iitm.ac.in/ds/
\`\`\`

### HTTrack

[HTTrack](https://www.httrack.com/html/fcguide.html) is dedicated website\u2010mirroring tool with rich filtering and link\u2010conversion options.

\`\`\`bash
httrack "https://study.iitm.ac.in/ds/" \\
  -O "./ds" \\
  "+*.study.iitm.ac.in/ds/*" \\
  -r3
\`\`\`

### Robots.txt

\`robots.txt\` is a standard file found in a website's root directory that specifies which parts of the site should not be accessed by web crawlers. It's part of the Robots Exclusion Protocol, an ethical standard for web crawling.

**Why it's important**:

- **Server load protection**: Prevents excessive traffic that could overload servers
- **Privacy protection**: Keeps sensitive or private content from being indexed
- **Legal compliance**: Respects website owners' rights to control access to their content
- **Ethical web citizenship**: Shows respect for website administrators' wishes

**How to override robots.txt restrictions**:

- **wget, wget2**: Use \`-e robots=off\`
- **httrack**: Use \`-s0\`
- **wpull**: Use \`--no-robots\`

**When to override robots.txt (use with discretion)**:

Only bypass \`robots.txt\` when:

- You have explicit permission from the website owner
- You're crawling your own website
- The content is publicly accessible and your crawling won't cause server issues
- You're conducting authorized security testing

Remember that bypassing \`robots.txt\` without legitimate reason may:

- Violate terms of service
- Lead to IP banning
- Result in legal consequences in some jurisdictions
- Cause reputation damage to your organization

Always use the minimum necessary crawling speed and scope, and consider contacting website administrators for permission when in doubt.
`;var ue=`## Nominatim API with Python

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
`;var me=`## Scheduled Scraping with GitHub Actions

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
`;var ge=`## Scraping emarketer

In this live scraping session, we explore a real-life scenario where Straive had to scrape data from emarketer.com for a demo. This is a fairly realistic and representative way of how one might go about scraping a website.

[![Live scraping session](https://i.ytimg.com/vi_webp/ZzUsDE1XjhE/sddefault.webp)](https://youtu.be/ZzUsDE1XjhE)

You'll learn:

- **Scraping**: How to extract data from web pages, including constructing URLs, fetching page content, and parsing HTML using packages like [\`lxml\`](https://lxml.de/) and [\`httpx\`](https://www.python-httpx.org/).
- **Caching**: Implementing a caching strategy to avoid redundant data fetching for efficiency and reliability.
- **Error Handling and Debugging**: Practical tips for troubleshooting, such as using liberal print statements, breakpoints for in-depth debugging, and the concept of "rubber duck debugging" to clarify problems.
- **LLMs**: Benefits of Gemini / ChatGPT for code suggestions and troubleshooting.
- **Real-World Application**: How quick proofs of concept to showcase capabilities to clients, emphasizing practice over theory.
`;var fe=`## Scraping IMDb with JavaScript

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
`;var we=`## Scraping PDFs with Tabula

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
`;var ye=`## Scraping with Excel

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
`;var be=`## Scraping with Google Sheets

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
`;var ke=`## Web Scraping with Playwright in Python

Scrape JavaScript\u2011heavy sites effortlessly with Playwright.

[![\u{1F916} Playwright: Advanced Web Scraping in Python (14 min)](https://i.ytimg.com/vi_webp/biFzRHk4xpY/sddefault.webp)](https://youtu.be/biFzRHk4xpY) ([youtube.com](https://www.youtube.com/watch?v=biFzRHk4xpY))

Playwright offers:

- **JavaScript rendering**: Executes page scripts so you scrape only after content appears. ([playwright.dev](https://playwright.dev/python/docs/intro))
- **Headless & headed modes**: Run without UI or in a real browser for debugging. ([playwright.dev](https://playwright.dev/python/docs/intro))
- **Auto\u2011waiting & retry**: Built\u2011in locators reduce flakiness. ([playwright.dev](https://playwright.dev/python/docs/locators))
- **Multi\u2011browser support**: Chromium, Firefox, WebKit\u2014all from one API. ([playwright.dev](https://playwright.dev/python/docs/intro))

### Example: Scraping a JS\u2011Rendered Site

We\u2019ll scrape [Quotes to Scrape (JS)](https://quotes.toscrape.com/js/)\u2014a site that loads quotes via JavaScript, so a simple \`requests\` call gets only an empty shell ([quotes.toscrape.com](https://quotes.toscrape.com/js/)). Playwright runs the scripts and gives us the real content:

\`\`\`python
# /// script
# dependencies = ["playwright"]
# ///

from playwright.sync_api import sync_playwright


def scrape_quotes():
    with sync_playwright() as p:
        # Channel is optional. Use "chrome", "msedge", "chrome-beta", "msedge-beta", "msedge-dev"
        browser = p.chromium.launch(headless=True, channel="chrome")
        page = browser.new_page()
        page.goto("https://quotes.toscrape.com/js/")
        quotes = page.query_selector_all(".quote")
        for q in quotes:
            text = q.query_selector(".text").inner_text()
            author = q.query_selector(".author").inner_text()
            print(f"{text} \u2014 {author}")
        browser.close()


if __name__ == "__main__":
    scrape_quotes()
\`\`\`

Save as \`scraper.py\` and run:

\`\`\`bash
uv run scraper.py
\`\`\`

You\u2019ll see each quote plus author printed\u2014fetched only after the JS executes.

First-time setup: install browsers once via:

\`\`\`bash
uv run python -m playwright install
\`\`\`
`;async function Za(c,n){let a=[{...await Promise.resolve().then(()=>(Be(),_e)).then(d=>d.default({user:c,weight:.25})),help:[$(ye),$(be)]},{...await Promise.resolve().then(()=>(Ue(),je)).then(d=>d.default({user:c,weight:1})),help:$(fe)},{...await Promise.resolve().then(()=>(Ne(),ze)).then(d=>d.default({user:c,weight:.5})),help:$(ge)},{...await Promise.resolve().then(()=>(Ye(),Ke)).then(d=>d.default({user:c,weight:.5})),help:$(le)},{...await Promise.resolve().then(()=>(Qe(),Xe)).then(d=>d.default({user:c,weight:.5})),help:$(ue)},{...await Promise.resolve().then(()=>(tt(),et)).then(d=>d.default({user:c,weight:.5}))},{...await Promise.resolve().then(()=>(ot(),at)).then(d=>d.default({user:c,weight:.75}))},{...await Promise.resolve().then(()=>(rt(),nt)).then(d=>d.default({user:c,weight:1})),help:$(me)},{...await Promise.resolve().then(()=>(lt(),ct)).then(d=>d.default({user:c,weight:1})),help:$(we)},{...await Promise.resolve().then(()=>(ht(),pt)).then(d=>d.default({user:c,weight:1})),help:$(pe)},{...await Promise.resolve().then(()=>(gt(),mt)).then(d=>d.default({user:c,weight:1})),help:$(he)},{...await Promise.resolve().then(()=>(yt(),wt)).then(d=>d.default({user:c,weight:1})),help:$(de)},{...await Promise.resolve().then(()=>(vt(),kt)).then(d=>d.default({user:c,weight:1})),help:$(ke)}];return re(a,n),Object.fromEntries(a.map(({id:d,...u})=>[d,u]))}export{Za as questions};
