var le=Object.create;var Y=Object.defineProperty;var de=Object.getOwnPropertyDescriptor;var ue=Object.getOwnPropertyNames;var he=Object.getPrototypeOf,me=Object.prototype.hasOwnProperty;var A=(c,l)=>()=>(c&&(l=c(c=0)),l);var O=(c,l)=>()=>(l||c((l={exports:{}}).exports,l),l.exports),D=(c,l)=>{for(var n in l)Y(c,n,{get:l[n],enumerable:!0})},fe=(c,l,n,d)=>{if(l&&typeof l=="object"||typeof l=="function")for(let h of ue(l))!me.call(c,h)&&h!==n&&Y(c,h,{get:()=>l[h],enumerable:!(d=de(l,h))||d.enumerable});return c};var L=(c,l,n)=>(n=c!=null?le(he(c)):{},fe(l||!c||!c.__esModule?Y(n,"default",{value:c,enumerable:!0}):n,c));var ut={};D(ut,{default:()=>ye});import{html as ge}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ye({weight:c=1}){let l="q-fastapi-proxy",n="Write a FastAPI proxy server",d=async m=>{if(!m)throw new Error("URL is required");let a=String(Math.floor(Math.random()*1e5)),t=new URLSearchParams({url:`https://httpbin.org/get?x=${a}`});if((await fetch(m+"?"+t.toString()).then(s=>s.json()))?.args?.x!==a)throw new Error("Incorrect response");return!0},h=ge`
    <div class="mb-3">
      <p>
        Write a FastAPI proxy server that serves the data from the given URL but also adds a CORS header
        <code>Access-Control-Allow-Origin: *</code> to the response.
      </p>
      <p>
        For example, if your API URL endpoint is <code>http://127.0.0.1:8000/api</code>, then a request to
        <code>http://127.0.0.1:8000/api?url=https%3A%2F%2Fexample.com%2F%3Fkey%3Dvalue</code> should return the data
        from <code>https://example.com/?key=value</code> but with the CORS header.
      </p>
      <p><strong>Note:</strong> Keep your server running for the duration of the exam.</p>
      <label for="${l}" class="form-label"> What is your FastAPI Proxy URL endpoint? </label>
      <input class="form-control" id="${l}" name="${l}" type="url" required />
      <p class="text-muted">
        We'll check by sending a request to this URL with <code>?url=...</code> check if the response matches the data.
      </p>
    </div>
  `;return{id:l,title:n,weight:c,question:h,answer:d}}var ht=A(()=>{"use strict"});var ft=O((mt,V)=>{(function(c,l,n){function d(t){var o=this,s=a();o.next=function(){var r=2091639*o.s0+o.c*23283064365386963e-26;return o.s0=o.s1,o.s1=o.s2,o.s2=r-(o.c=r|0)},o.c=1,o.s0=s(" "),o.s1=s(" "),o.s2=s(" "),o.s0-=s(t),o.s0<0&&(o.s0+=1),o.s1-=s(t),o.s1<0&&(o.s1+=1),o.s2-=s(t),o.s2<0&&(o.s2+=1),s=null}function h(t,o){return o.c=t.c,o.s0=t.s0,o.s1=t.s1,o.s2=t.s2,o}function m(t,o){var s=new d(t),r=o&&o.state,e=s.next;return e.int32=function(){return s.next()*4294967296|0},e.double=function(){return e()+(e()*2097152|0)*11102230246251565e-32},e.quick=e,r&&(typeof r=="object"&&h(r,s),e.state=function(){return h(s,{})}),e}function a(){var t=4022871197,o=function(s){s=String(s);for(var r=0;r<s.length;r++){t+=s.charCodeAt(r);var e=.02519603282416938*t;t=e>>>0,e-=t,e*=t,t=e>>>0,e-=t,t+=e*4294967296}return(t>>>0)*23283064365386963e-26};return o}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.alea=m})(mt,typeof V=="object"&&V,typeof define=="function"&&define)});var gt=O((pt,Z)=>{(function(c,l,n){function d(a){var t=this,o="";t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var r=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^r^r>>>8},a===(a|0)?t.x=a:o+=a;for(var s=0;s<o.length+64;s++)t.x^=o.charCodeAt(s)|0,t.next()}function h(a,t){return t.x=a.x,t.y=a.y,t.z=a.z,t.w=a.w,t}function m(a,t){var o=new d(a),s=t&&t.state,r=function(){return(o.next()>>>0)/4294967296};return r.double=function(){do var e=o.next()>>>11,i=(o.next()>>>0)/4294967296,u=(e+i)/(1<<21);while(u===0);return u},r.int32=o.next,r.quick=r,s&&(typeof s=="object"&&h(s,o),r.state=function(){return h(o,{})}),r}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xor128=m})(pt,typeof Z=="object"&&Z,typeof define=="function"&&define)});var bt=O((yt,_)=>{(function(c,l,n){function d(a){var t=this,o="";t.next=function(){var r=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^(r^r<<1))|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,a===(a|0)?t.x=a:o+=a;for(var s=0;s<o.length+64;s++)t.x^=o.charCodeAt(s)|0,s==o.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function h(a,t){return t.x=a.x,t.y=a.y,t.z=a.z,t.w=a.w,t.v=a.v,t.d=a.d,t}function m(a,t){var o=new d(a),s=t&&t.state,r=function(){return(o.next()>>>0)/4294967296};return r.double=function(){do var e=o.next()>>>11,i=(o.next()>>>0)/4294967296,u=(e+i)/(1<<21);while(u===0);return u},r.int32=o.next,r.quick=r,s&&(typeof s=="object"&&h(s,o),r.state=function(){return h(o,{})}),r}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xorwow=m})(yt,typeof _=="object"&&_,typeof define=="function"&&define)});var xt=O((wt,tt)=>{(function(c,l,n){function d(a){var t=this;t.next=function(){var s=t.x,r=t.i,e,i,u;return e=s[r],e^=e>>>7,i=e^e<<24,e=s[r+1&7],i^=e^e>>>10,e=s[r+3&7],i^=e^e>>>3,e=s[r+4&7],i^=e^e<<7,e=s[r+7&7],e=e^e<<13,i^=e^e<<9,s[r]=i,t.i=r+1&7,i};function o(s,r){var e,i,u=[];if(r===(r|0))i=u[0]=r;else for(r=""+r,e=0;e<r.length;++e)u[e&7]=u[e&7]<<15^r.charCodeAt(e)+u[e+1&7]<<13;for(;u.length<8;)u.push(0);for(e=0;e<8&&u[e]===0;++e);for(e==8?i=u[7]=-1:i=u[e],s.x=u,s.i=0,e=256;e>0;--e)s.next()}o(t,a)}function h(a,t){return t.x=a.x.slice(),t.i=a.i,t}function m(a,t){a==null&&(a=+new Date);var o=new d(a),s=t&&t.state,r=function(){return(o.next()>>>0)/4294967296};return r.double=function(){do var e=o.next()>>>11,i=(o.next()>>>0)/4294967296,u=(e+i)/(1<<21);while(u===0);return u},r.int32=o.next,r.quick=r,s&&(s.x&&h(s,o),r.state=function(){return h(o,{})}),r}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xorshift7=m})(wt,typeof tt=="object"&&tt,typeof define=="function"&&define)});var $t=O((vt,et)=>{(function(c,l,n){function d(a){var t=this;t.next=function(){var s=t.w,r=t.X,e=t.i,i,u;return t.w=s=s+1640531527|0,u=r[e+34&127],i=r[e=e+1&127],u^=u<<13,i^=i<<17,u^=u>>>15,i^=i>>>12,u=r[e]=u^i,t.i=e,u+(s^s>>>16)|0};function o(s,r){var e,i,u,f,p,v=[],y=128;for(r===(r|0)?(i=r,r=null):(r=r+"\0",i=0,y=Math.max(y,r.length)),u=0,f=-32;f<y;++f)r&&(i^=r.charCodeAt((f+32)%r.length)),f===0&&(p=i),i^=i<<10,i^=i>>>15,i^=i<<4,i^=i>>>13,f>=0&&(p=p+1640531527|0,e=v[f&127]^=i+p,u=e==0?u+1:0);for(u>=128&&(v[(r&&r.length||0)&127]=-1),u=127,f=512;f>0;--f)i=v[u+34&127],e=v[u=u+1&127],i^=i<<13,e^=e<<17,i^=i>>>15,e^=e>>>12,v[u]=i^e;s.w=p,s.X=v,s.i=u}o(t,a)}function h(a,t){return t.i=a.i,t.w=a.w,t.X=a.X.slice(),t}function m(a,t){a==null&&(a=+new Date);var o=new d(a),s=t&&t.state,r=function(){return(o.next()>>>0)/4294967296};return r.double=function(){do var e=o.next()>>>11,i=(o.next()>>>0)/4294967296,u=(e+i)/(1<<21);while(u===0);return u},r.int32=o.next,r.quick=r,s&&(s.X&&h(s,o),r.state=function(){return h(o,{})}),r}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xor4096=m})(vt,typeof et=="object"&&et,typeof define=="function"&&define)});var At=O((kt,nt)=>{(function(c,l,n){function d(a){var t=this,o="";t.next=function(){var r=t.b,e=t.c,i=t.d,u=t.a;return r=r<<25^r>>>7^e,e=e-i|0,i=i<<24^i>>>8^u,u=u-r|0,t.b=r=r<<20^r>>>12^e,t.c=e=e-i|0,t.d=i<<16^e>>>16^u,t.a=u-r|0},t.a=0,t.b=0,t.c=-1640531527,t.d=1367130551,a===Math.floor(a)?(t.a=a/4294967296|0,t.b=a|0):o+=a;for(var s=0;s<o.length+20;s++)t.b^=o.charCodeAt(s)|0,t.next()}function h(a,t){return t.a=a.a,t.b=a.b,t.c=a.c,t.d=a.d,t}function m(a,t){var o=new d(a),s=t&&t.state,r=function(){return(o.next()>>>0)/4294967296};return r.double=function(){do var e=o.next()>>>11,i=(o.next()>>>0)/4294967296,u=(e+i)/(1<<21);while(u===0);return u},r.int32=o.next,r.quick=r,s&&(typeof s=="object"&&h(s,o),r.state=function(){return h(o,{})}),r}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.tychei=m})(kt,typeof nt=="object"&&nt,typeof define=="function"&&define)});var jt=O(()=>{});var qt=O((St,G)=>{(function(c,l,n){var d=256,h=6,m=52,a="random",t=n.pow(d,h),o=n.pow(2,m),s=o*2,r=d-1,e;function i(g,b,$){var x=[];b=b==!0?{entropy:!0}:b||{};var w=v(p(b.entropy?[g,S(l)]:g??y(),3),x),j=new u(x),q=function(){for(var C=j.g(h),P=t,E=0;C<o;)C=(C+E)*d,P*=d,E=j.g(1);for(;C>=s;)C/=2,P/=2,E>>>=1;return(C+E)/P};return q.int32=function(){return j.g(4)|0},q.quick=function(){return j.g(4)/4294967296},q.double=q,v(S(j.S),l),(b.pass||$||function(C,P,E,k){return k&&(k.S&&f(k,j),C.state=function(){return f(j,{})}),E?(n[a]=C,P):C})(q,w,"global"in b?b.global:this==n,b.state)}function u(g){var b,$=g.length,x=this,w=0,j=x.i=x.j=0,q=x.S=[];for($||(g=[$++]);w<d;)q[w]=w++;for(w=0;w<d;w++)q[w]=q[j=r&j+g[w%$]+(b=q[w])],q[j]=b;(x.g=function(C){for(var P,E=0,k=x.i,T=x.j,B=x.S;C--;)P=B[k=r&k+1],E=E*d+B[r&(B[k]=B[T=r&T+P])+(B[T]=P)];return x.i=k,x.j=T,E})(d)}function f(g,b){return b.i=g.i,b.j=g.j,b.S=g.S.slice(),b}function p(g,b){var $=[],x=typeof g,w;if(b&&x=="object")for(w in g)try{$.push(p(g[w],b-1))}catch{}return $.length?$:x=="string"?g:g+"\0"}function v(g,b){for(var $=g+"",x,w=0;w<$.length;)b[r&w]=r&(x^=b[r&w]*19)+$.charCodeAt(w++);return S(b)}function y(){try{var g;return e&&(g=e.randomBytes)?g=g(d):(g=new Uint8Array(d),(c.crypto||c.msCrypto).getRandomValues(g)),S(g)}catch{var b=c.navigator,$=b&&b.plugins;return[+new Date,c,$,c.screen,S(l)]}}function S(g){return String.fromCharCode.apply(0,g)}if(v(n.random(),l),typeof G=="object"&&G.exports){G.exports=i;try{e=jt()}catch{}}else typeof define=="function"&&define.amd?define(function(){return i}):n["seed"+a]=i})(typeof self<"u"?self:St,[],Math)});var I=O((en,Ct)=>{var be=ft(),we=gt(),xe=bt(),ve=xt(),$e=$t(),ke=At(),z=qt();z.alea=be;z.xor128=we;z.xorwow=xe;z.xorshift7=ve;z.xor4096=$e;z.tychei=ke;Ct.exports=z});async function M(c){let n=new TextEncoder().encode(c),d=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(d)).map(a=>a.toString(16).padStart(2,"0")).join("")}var U=A(()=>{"use strict"});var Et,ot,Ae,rt=A(()=>{"use strict";Et=(c,l,n)=>Ae([...c],n).slice(0,l),ot=(c,l)=>c[Math.floor(l()*c.length)],Ae=function(c,l){for(let n=c.length-1;n>0;n--){let d=Math.floor(l()*(n+1));[c[n],c[d]]=[c[d],c[n]]}return c}});var Tt={};D(Tt,{default:()=>Se});import{html as je}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Se({user:c,weight:l=1}){let n="q-stackoverflow-common-tags",d="Find common tags on StackOverflow",h=["javascript","python","java","php","android","html","jquery","css","ios","sql","mysql","r","reactjs","node.js","arrays","c","json","ruby-on-rails","sql-server","swift","django","angular","objective-c","excel","pandas","angularjs","regex","typescript","ruby","linux","ajax","iphone","vba","xml","laravel","spring","database","wordpress","string","flutter","postgresql","mongodb","wpf","windows","amazon-web-services"],m=(0,Pt.default)(`${c.email}#${n}`),[a,t]=Et(h,2,m),o=y=>`https://api.stackexchange.com/2.3/tags/${y}/related?site=stackoverflow&pagesize=20`,s=await fetch(o(a)).then(y=>y.json()),r=await fetch(o(t)).then(y=>y.json()),e={};for(let y of s.items)e[y.name]=(e[y.name]||0)+y.count;for(let y of r.items)e[y.name]=(e[y.name]||0)+y.count;let u=Object.entries(e).sort((y,S)=>S[1]-y[1]).find(([y])=>![a,t].includes(y))[0],f=await M(u),p=async y=>{if(await M(y.trim())!==f)throw new Error("Incorrect tag");return!0},v=je`
    <div class="mb-3">
      <p>
        The <a href="https://api.stackexchange.com/">StackOverflow API</a> lets you find all tags related to a given
        tag. Associated with each tag is a common question count -- the number of questions tagged with that tag
        <em>and</em> your tag.
      </p>
      <p>
        Find the tag that whose common question count with tag <code>${a}</code> + common question count with tag
        <code>${t}</code> is the highest.
      </p>
      <label for="${n}" class="form-label">
        Which tag is associated most with <code>${a}</code> and <code>${t}</code>?
      </label>
      <input class="form-control" id="${n}" name="${n}" required />
      <p class="text-muted">
        Find the tags related to <code>${a}</code> and to <code>${t}</code>. Add the counts and enter largest tag.
      </p>
    </div>
  `;return{id:n,title:d,weight:l,question:v,answer:p}}var Pt,Dt=A(()=>{"use strict";Pt=L(I(),1);U();rt()});function W(c,l){let n=URL.createObjectURL(c),d=document.createElement("a");d.href=n,d.download=l,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(n)}var N=A(()=>{"use strict"});var It,Bt=A(()=>{"use strict";It=(c,l,n)=>{let d=Array.from({length:c},(m,a)=>({studentId:a+1,class:`${Math.floor(n()*12)+1}${String.fromCharCode(65+Math.floor(n()*26))}`})),h=d.flatMap(m=>Array.from({length:Math.floor(n()*l)+1},(a,t)=>({studentId:m.studentId,subject:`Subject #${t+1}`})));return{students:d,subjects:h}}});var Lt={};D(Lt,{default:()=>Pe});import qe from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Ce}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{groupBy as Ee}from"https://cdn.jsdelivr.net/npm/lodash-es@4/+esm";async function Pe({user:c,weight:l=1}){let n="q-least-unique-subjects-from-csv",d="Least unique subjects from CSV",h=(0,Ot.default)(`${c.email}#${n}`),{students:m,subjects:a}=It(2e3,400,h),t=new qe;t.file("students.csv",`studentId,class
`+m.map(f=>`${f.studentId},${f.class}`).join(`
`)),t.file("subjects.csv",`studentId,subject
`+a.map(f=>`${f.studentId},${f.subject}`).join(`
`));let o=await t.generateAsync({type:"blob"}),s=Ce`
    <p>
      Download and unzip
      <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>W(o,`${n}.zip`)}>
        ${n}.zip</button
      >. It has 2 files:
    </p>
    <ol>
      <li>
        <code>students.csv</code> has 2 columns:
        <ol>
          <li>studentId: A unique identifier for each student</li>
          <li>class: The class (including section) of the student</li>
        </ol>
      </li>
      <li>
        <code>subjects.csv</code> has 2 columns:
        <ol>
          <li>studentId: The identifier for each student</li>
          <li>subject: The name of the subject they have chosen</li>
        </ol>
      </li>
    </ol>
    <div class="mb-3">
      <label for="${n}" class="form-label"
        >What are the least number of subjects any class has taken up? List the 3 lowest count of subjects in
        order.</label
      >
      <input class="form-control" id="${n}" name="${n}" />
      <p class="text-muted">
        Find the number of <em>unique</em> subjects in each class. Then calculate the minimum of those. Sort in
        ascending order. List the first 3 values separated by commas, without spaces (e.g. <code>45,45,48</code>)
      </p>
    </div>
  `,r=Object.fromEntries(m.map(f=>[f.studentId,f.class])),e=Ee(a,f=>r[f.studentId]),u=Object.entries(e).map(([,f])=>new Set(f.map(p=>p.subject)).size).sort((f,p)=>f-p).slice(0,3).join(",");return{id:n,title:d,weight:l,question:s,answer:u}}var Ot,Mt=A(()=>{"use strict";Ot=L(I(),1);N();Bt()});var Wt={};D(Wt,{default:()=>Ie});import{html as Te}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function De(c,l){return window[l]?window[l]:new Promise((n,d)=>{let h=document.createElement("script");h.src=c,h.onload=()=>n(window[l]),h.onerror=()=>d(new Error(`Failed to load script: ${c}`)),document.head.appendChild(h)})}async function Ie({user:c,weight:l=1}){let n="q-extract-tables-from-pdf",d="Extract tables from PDF",h=(0,Rt.default)(`${c.email}#${n}`),[m,a]=[100,30],[t,o,s,r,e]=[100,20,100,50,5],i=["Maths","Physics","English","Economics","Biology"],u=Array.from({length:m},()=>Array.from({length:a},()=>i.map(()=>Math.floor(h()*90)+10))),f=await De("https://cdn.jsdelivr.net/npm/pdfkit@0.16.0/js/pdfkit.standalone.js","PDFDocument"),p=new f({margin:50}),v=[];p.on("data",v.push.bind(v)),Array.from({length:m}).forEach((k,T)=>{T>0&&p.addPage(),p.text(`Student marks - Group ${T+1}`,{align:"center",underline:!0}),i.forEach((B,Q)=>{let H=r+Q*s;p.rect(H,t,s,o).stroke(),p.text(B,H+e,t+e)}),u[T].forEach((B,Q)=>{let H=t+(Q+1)*o;B.forEach((ie,ce)=>{let ct=r+ce*s;p.rect(ct,H,s,o).stroke(),p.text(ie,ct+e,H+e)})})});let y=new Promise(k=>{p.on("end",()=>{k(new Blob(v,{type:"application/pdf"}))})});p.end();let S=await y,g=Math.max(1,Math.floor(h()*m-20)),b=Math.min(m,g+Math.floor(h()*20)+20),$=ot(i,h),x=ot(i,h),w=Math.floor(h()*70)+10,j=i.indexOf($),q=i.indexOf(x),P=u.slice(g-1,b).flat().filter(k=>k[q]>=w).map(k=>k[j]).reduce((k,T)=>k+T,0),E=Te`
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
        Calculate the total <code>${$}</code> marks of students who scored <code>${w}</code> or more marks in
        <code>${x}</code> in groups <code>${g}-${b}</code> (including both groups).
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
          <strong>Data Filtering:</strong> Identify students who have scored marks between <code>${w}</code> and
          <code>${x}</code> in groups <code>${g}-${b}</code> (including both groups).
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
        What is the total <code>${$}</code> marks of students who scored <code>${w}</code> or more marks in
        <code>${x}</code> in groups <code>${g}-${b}</code> (including both groups)?
      </label>
      <input class="form-control" id="${n}" name="${n}" type="number" required />
    </div>
  `;return{id:n,title:d,weight:l,question:E,answer:P}}var Rt,Ft=A(()=>{"use strict";Rt=L(I(),1);N();rt()});var Ht={};D(Ht,{default:()=>Re});import*as F from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.17.0/+esm";import{html as X}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Re({user:c,weight:l=1}){let n="q-duckdb-sales-over-time",d="DuckDB: Sales Over Time",h=(0,zt.default)(`${c.email}#${n}`),m=await J.connect(),a=Array.from({length:1e4},()=>({timestamp:new Date(Date.UTC(2024,0,1)-Math.floor(h()*8*86400)*1e3),category:h()<.33?"Electronics":h()<.66?"Clothing":"Home Goods",amount:parseFloat((h()*100).toFixed(2))}));await J.registerFileText("sales.json",JSON.stringify(a)),await m.insertJSONFromPath("sales.json",{name:"sales"}),await m.close();let t=[],o=["hour",...new Set(a.map(e=>e.category))];for(let e of a){let i=e.timestamp.getUTCHours(),u=e.category,f=t[i]=t[i]||{};f.hour=i,f[u]=(f[u]||0)+e.amount}let s=X`
    <p>
      You are connected to a DuckDB database with a table called <code>sales</code> containing 10,000 rows of data with
      3 columns.
    </p>
    <ul>
      <li><code>timestamp</code>: When the sale occurred (for the week starting on 2024-01-01 UTC).</li>
      <li><code>category</code>: Category of product sold (e.g. "Electronics", "Clothing", ...).</li>
      <li><code>amount</code>: The sale value as a number (e.g. <code>12.34</code>).</li>
    </ul>

    <p>Write the DuckDB SQL query to find the total sales amounts for each product category, pivoted by hour:</p>
    <ul>
      <li>Aggregate total sales amounts into hourly intervals (UTC) and pivot the data.</li>
      <li>
        Show total sales amount per category per hour (filling missing combinations with zeros), to the nearest integer.
      </li>
      <li>Order rows chronologically by hour and columns in any order.</li>
    </ul>

    <details class="my-3">
      <summary>The result should look like this:</summary>
      <table class="table table-bordered">
        <thead>
          <tr>
            ${o.map(e=>X`<th>${e}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${Object.entries(t).map(([,e])=>X`<tr>
                ${o.map(i=>X`<td>${Math.round(e[i]??0,0)}</td>`)}
              </tr>`)}
        </tbody>
      </table>
    </details>

    <div class="mb-3">
      <label for="${n}" class="form-label"
        >What is the DuckDB SQL query to find the total sales amounts for each product category, pivoted by hour?</label
      >
      <textarea class="form-control font-monospace text-bg-dark" rows="6" id="${n}" name="${n}"></textarea>
      <p class="text-muted">
        We compare your response to the expected result by rounding the values to the nearest integer.
      </p>
    </div>
  `;return{id:n,title:d,weight:l,question:s,answer:async e=>{let i=await J.connect(),u=await i.query(e);await i.close();let f=u.toArray().map(p=>p.toJSON());if(console.table(f),t.length!==f.length)throw new Error(`Expected ${t.length} rows, got ${f.length}. See console for your response.`);for(let[p,v]of t.entries())for(let[,y]of o.entries()){let S=Math.round(v[y]??0),g=Math.round(Number(f[p][y]));if(S!==g)throw new Error(`Row ${p}, Col ${y}: Expected ${S}, got ${g}. See console for your response.`)}return!0}}}var zt,Be,at,Oe,Le,Me,J,Ut=A(async()=>{"use strict";zt=L(I(),1),Be=F.getJsDelivrBundles(),at=await F.selectBundle(Be),Oe=URL.createObjectURL(new Blob([`importScripts("${at.mainWorker}");`],{type:"text/javascript"})),Le=new Worker(Oe),Me=new F.ConsoleLogger,J=new F.AsyncDuckDB(Me,Le);await J.instantiate(at.mainModule,at.pthreadWorker)});function st(c){return Array.from({length:Math.floor(c()*10)+1},()=>Nt[Math.floor(c()*Nt.length)]).join("")}var Nt,Gt=A(()=>{"use strict";Nt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var Jt={};D(Jt,{default:()=>ze});import We from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Fe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ze({user:c,weight:l=1}){let n="q-move-rename-files",d="Move and rename files",h=(0,Xt.default)(`${c.email}#${n}`),m=new We,a=new Set;for(let i=0;i<3;i++){let u=st(h).toLowerCase();for(let f=0;f<10;f++){let p=`${st(h)}.txt`.toLowerCase();a.has(p)||(a.add(p),m.file(`${u}/${p}`,"x"))}}let t=await m.generateAsync({type:"blob"}),o=[...new Set([...a].map(i=>`${i.replace(/[0-9]/g,u=>(parseInt(u)+1)%10)}:x
`))].sort().join(""),s=await M(o),r=i=>i.trim().split(/\s+/).at(0)===s,e=Fe`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>W(t,`${n}.zip`)}>
          ${n}.zip
        </button>
        and extract it. Use <code>mv</code> to move all files under folders into an empty folder. Then rename all files
        replacing each digit with the next. 1 becomes 2, 9 becomes 0, <code>a1b9c.txt</code> becomes
        <code>a2b0c.txt</code>.
      </p>

      <label for="${n}" class="form-label">
        What does running <code>grep . * | LC_ALL=C sort | sha256sum</code> in <code>bash</code> on that folder show?
      </label>
      <input class="form-control" id="${n}" name="${n}" />
    </div>
  `;return{id:n,title:d,weight:l,question:e,answer:r}}var Xt,Kt=A(()=>{"use strict";Xt=L(I(),1);N();U();Gt()});var Yt={};D(Yt,{default:()=>Ue});import{html as He}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ue({user:c,weight:l=1}){let n="q-llm-embeddings",d="LLM Embeddings",h=(0,Qt.default)(`${c.email}#${n}`),m=[`Dear user, please verify your transaction code ${Math.floor(h()*1e5)} sent to ${c.email}`,`Dear user, please verify your transaction code ${Math.floor(h()*1e5)} sent to ${c.email}`],a=async o=>{let s=JSON.parse(o);if(s.model!=="text-embedding-3-small")throw new Error("Model must be text-embedding-3-small");if(s.input?.[0]!=m[0])throw new Error("The first input does not match the first text exactly");if(s.input?.[1]!=m[1])throw new Error("The second input does not match the second text exactly");return!0},t=He`
    <p>
      <strong>SecurePay</strong>, a leading fintech startup, has implemented an innovative feature to detect and prevent
      fraudulent activities in real time. As part of its security suite, the system analyzes personalized transaction
      messages by converting them into embeddings. These embeddings are compared against known patterns of legitimate
      and fraudulent messages to flag unusual activity.
    </p>
    <p>
      Imagine you are working on the SecurePay team as a junior developer tasked with integrating the text embeddings
      feature into the fraud detection module. When a user initiates a transaction, the system sends a personalized
      verification message to the user's registered email address. This message includes the user's email address and a
      unique transaction code (a randomly generated number). Here are 2 verification messages:
    </p>
    <pre><code>${m[0]}</code></pre>
    <pre><code>${m[1]}</code></pre>
    <p>
      The goal is to capture this message, convert it into a meaningful embedding using OpenAI's
      <code>text-embedding-3-small</code> model, and subsequently use the embedding in a machine learning model to
      detect anomalies.
    </p>
    <p>
      Your task is to write the JSON body for a POST request that will be sent to the OpenAI API endpoint to obtain the
      text embedding for the 2 given personalized transaction verification messages above. This will be sent to the
      endpoint
      <code>https://api.openai.com/v1/embeddings</code>.
    </p>

    <div class="mb-3">
      <label for="${n}" class="form-label">Write your JSON body here:</label>
      <textarea class="form-control font-monospace text-bg-dark" rows="6" id="${n}" name="${n}"></textarea>
    </div>
  `;return{id:n,title:d,weight:l,question:t,answer:a}}var Qt,Vt=A(()=>{"use strict";Qt=L(I(),1)});var _t={};D(_t,{default:()=>Ne});import{html as K}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ne({user:c,weight:l=2}){let n="q-region-containing-point",d="Region Containing Point",h=(0,Zt.default)(`${c.email}#${n}`),{cities:m,regions:a,groups:t}=await fetch("data-cities-regions.json").then(i=>i.json()),{points:o,hash:s}=t[Math.floor(h()*t.length)],r=K`
    <p>
      You are the operations manager for World Courier. You have divided your business across ${a.length}
      franchisees, giving each a region. All couriers from inside the franchisee's region must be picked up by that
      franchisee.
    </p>
    <p>You have new requests from these latitudes and longitudes:</p>
    <table class="table">
      <thead>
        <tr>
          <th>Latitude</th>
          <th>Longitude</th>
        </tr>
      </thead>
      <tbody>
        ${o.map(([i,u])=>K`<tr>
              <td>${i}</td>
              <td>${u}</td>
            </tr>`)}
      </tbody>
    </table>

    <details class="my-3">
      <summary>Here are the franchisee numbers and the cities that mark their region's boundary.</summary>
      <table class="table">
        <thead>
          <tr>
            <th>Franchisee</th>
            <th>Cities [Latitude, Longitude]</th>
          </tr>
        </thead>
        <tbody>
          ${a.map((i,u)=>K`<tr>
                <td>${u+1}</td>
                <td>${i.map(f=>K`<div>${f} ${JSON.stringify(m[f])}</div>`)}</td>
              </tr>`)}
        </tbody>
      </table>
    </details>

    <p>Any point inside a region is served by the corresponding franchisee.</p>
    <p>Assume the Earth is flat.</p>
    <p>Write the answer as a sequence of franchisee numbers separated by commas (e.g. "20,9,12,12,3").</p>
    <input class="form-control" id="${n}" name="${n}" />
    <p class="text-muted">
      The franchisee numbers should be in the order of the pickup points. We strip spaces around the commas or
      franchisee numbers before checking. It's OK if multiple points fall into the same franchisee region.
    </p>
  `;return{id:n,title:d,weight:l,question:r,answer:async i=>{let u=i.split(",").map(f=>f.trim()).join(",");return s===await M(u)}}}var Zt,te=A(()=>{"use strict";Zt=L(I(),1);U()});var ne={};D(ne,{default:()=>Ge});import{html as it}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ge({user:c,weight:l=2}){let n="q-shortest-path-between-cities",d="Shortest Path Between Cities",h=(0,ee.default)(`${c.email}#${n}`),{cities:m,links:a,answers:t}=await fetch("data-cities-shortest-paths.json").then(f=>f.json()),{city1:o,city2:s,length:r,hash:e}=t[Math.floor(h()*t.length)],i=it`
    <p>
      You are the operations manager for World Courier. You are trying to find the shortest path between
      <code>${o}</code> and <code>${s}</code>.
    </p>
    <p>
      World Courier has a fleet of aircraft that can fly directly between specific cities. The distance between two
      cities is the <a href="https://pypi.org/project/haversine/">Haversine distance</a>.
    </p>

    <p>What is the sequence of cities that you should fly to minimize the total distance traveled?</p>

    <details class="my-3">
      <summary>Here are the flight connections between cities provided by World Courier:</summary>
      <table class="table">
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
          </tr>
        </thead>
        <tbody>
          ${a.map(([f,p])=>it`<tr>
                <td>${f}</td>
                <td>${p}</td>
              </tr>`)}
        </tbody>
      </table>
    </details>

    <details class="my-3">
      <summary>Here is a list of cities with their latitude and longitude.</summary>
      <table class="table">
        <thead>
          <tr>
            <th>City</th>
            <th>Latitude</th>
            <th>Longitude</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(m).map(([f,[p,v]])=>it`<tr>
                <td>${f}</td>
                <td>${p}</td>
                <td>${v}</td>
              </tr>`)}
        </tbody>
      </table>
    </details>

    <p>Write the answer as a sequence of cities separated by commas.</p>
    <input class="form-control" id="${n}" name="${n}" />
    <p class="text-muted">
      The cities should be in the order you would fly them. We strip spaces around the commas or city names before
      checking.
    </p>
  `;return{id:n,title:d,weight:l,question:i,answer:async f=>{let p=f.split(",").map(v=>v.trim()).join(",");if(e===await M(p))return!0;throw new Error(`Incorrect. Hint: There are ${r} cities in the shortest path.`)}}}var ee,oe=A(()=>{"use strict";ee=L(I(),1);U()});var ae={};D(ae,{default:()=>Ke});import{html as Xe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleCorrelation as Je}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";async function Ke({user:c,weight:l=1.5}){let n="q-calculate-correlation",d="Calculate correlation",h=(0,re.default)(`${c.email}#${n}`),m=h()*2-1,a=Array.from({length:1e4},()=>{let s=h()*1e3,r=h()*200-100;return{A:Math.floor(s),B:Math.floor(s*m+r)}}),t=Je(a.map(s=>s.A),a.map(s=>s.B)).toFixed(3),o=Xe`
    <p>
      Download
      <button
        class="btn btn-sm btn-outline-primary"
        type="button"
        @click=${()=>W(new Blob([JSON.stringify(a)],{type:"application/json"}),`${n}.json`)}
      >
        ${n}.json
      </button>
      . It contains an array of objects, each with 2 numerical columns: A and B.
    </p>
    <div class="mb-3">
      <label for="${n}" class="form-label">What is the Pearson correlation coefficient between columns A and B?</label>
      <input class="form-control" id="${n}" name="${n}" />
      <p class="text-muted">
        Calculate the sample correlation coefficient using Python, Excel, or JavaScript. The data doesn't have any
        missing values. Write the answer rounded to 3 decimal places, e.g.
        <code>-0.769</code>.
      </p>
    </div>
  `;return{id:n,title:d,weight:l,question:o,answer:t}}var re,se=A(()=>{"use strict";re=L(I(),1);N()});import{html as R,render as pe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var lt=(c,l)=>`${c} ${c==1?"mark":"marks"}`+(l===void 0?"":` \xB7 Bonus: ${l} ${l==1?"mark":"marks"}`);function dt(c,l){let n=R`<ol class="mt-3">
    ${c.map(({id:m,title:a,weight:t,bonus:o})=>R`<li><a href="#h${m}">${a}</a> (${lt(t,o)})</li>`)}
  </ol>`,d=[R`<h1 class="display-6">Questions</h1>`,n,...c.map(({id:m,title:a,weight:t,bonus:o,bonusMessage:s,question:r,help:e},i)=>(e&&!Array.isArray(e)&&(e=[e]),R`
        <details class="card my-5" data-question="${m}" id="h${m}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${i+1}</span>
            <span class="flex-grow-1">${a} (${lt(t,o)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${o===void 0?"":R`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${s||(o?R`Students who attempted it will receive <strong>${o} bonus ${o==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:R`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${e?e.map(u=>R`<div class="card-body border-bottom">${u}</div>`):""}
          <div class="card-body">${r}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${m}">Check</button>
          </div>
        </details>
      `))],h={index:n,questions:d};for(let[m,a]of l)pe(h[a],m)}async function Bn(c,l){c.email=`roe-${c.email}`;let n=[await Promise.resolve().then(()=>(ht(),ut)).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(Dt(),Tt)).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(Mt(),Lt)).then(d=>d.default({user:c})),await Promise.resolve().then(()=>(Ft(),Wt)).then(d=>d.default({user:c,weight:1})),await Ut().then(()=>Ht).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(Kt(),Jt)).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(Vt(),Yt)).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(te(),_t)).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(oe(),ne)).then(d=>d.default({user:c,weight:1})),await Promise.resolve().then(()=>(se(),ae)).then(d=>d.default({user:c,weight:1}))];return dt(n,l),Object.fromEntries(n.map(({id:d,...h})=>[d,h]))}export{Bn as questions};
