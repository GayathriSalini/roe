var zt=Object.create;var Y=Object.defineProperty;var Wt=Object.getOwnPropertyDescriptor;var Vt=Object.getOwnPropertyNames;var Ht=Object.getPrototypeOf,Ft=Object.prototype.hasOwnProperty;var w=(o,i)=>()=>(o&&(i=o(o=0)),i);var M=(o,i)=>()=>(i||o((i={exports:{}}).exports,i),i.exports),v=(o,i)=>{for(var t in i)Y(o,t,{get:i[t],enumerable:!0})},Yt=(o,i,t,l)=>{if(i&&typeof i=="object"||typeof i=="function")for(let p of Vt(i))!Ft.call(o,p)&&p!==t&&Y(o,p,{get:()=>i[p],enumerable:!(l=Wt(i,p))||l.enumerable});return o};var T=(o,i,t)=>(t=o!=null?zt(Ht(o)):{},Yt(i||!o||!o.__esModule?Y(t,"default",{value:o,enumerable:!0}):t,o));var ve={};v(ve,{default:()=>fo});import{html as ho}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function fo({weight:o=1}){let i="q-vs-code-version",t="VS Code Version",l=m=>m.match(/Version:\s*Code\s*(\d+\.\d+\.\d+)/)&&m.match(/OS Version:/),p=ho`
    <div class="mb-3">
      <p>
        Install and run Visual Studio Code. In your Terminal (or Command Prompt), type <code>code -s</code> and press
        Enter. Copy and paste the <em>entire output</em> below.
      </p>

      <label for="${i}" class="form-label">What is the output of <code>code -s</code>?</label>
      <textarea class="form-control" id="${i}" name="${i}" rows="3"></textarea>
    </div>
  `;return{id:i,title:t,weight:o,question:p,answer:l}}var xe=w(()=>{"use strict"});var Se={};v(Se,{default:()=>bo});import{html as go}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function bo({weight:o=1}){let i="q-github-copilot",t="GitHub Copilot Extension",l=m=>{if(!m.trim().split(/\r?\n/).some(e=>/github\.copilot/i.test(e)))throw new Error("Extension github.copilot not found in your list");return!0},p=go`
    <div class="mb-3">
      <h4>Case Study: eShopCo Developer Compliance Audit</h4>
      <p>
        As part of eShopCo’s developer environment checklist, we need to confirm that all required VS Code extensions
        are installed—especially GitHub Copilot for pair programming.
      </p>
      <p><strong>Step 1:</strong> In your terminal, run:</p>
      <pre><code>code --list-extensions</code></pre>
      <p>This command outputs one extension ID per line.</p>
      <p><strong>Step 2:</strong> Copy the full list of extensions you have installed and paste it below.</p>
      <label for="${i}" class="form-label"> Paste your VS Code extension IDs (one per line): </label>
      <textarea class="form-control font-monospace" rows="8" id="${i}" name="${i}"></textarea>
    </div>
  `;return{id:i,title:t,weight:o,question:p,answer:l}}var Ce=w(()=>{"use strict"});var ke=M(($e,Q)=>{(function(o,i,t){function l(e){var a=this,c=r();a.next=function(){var n=2091639*a.s0+a.c*23283064365386963e-26;return a.s0=a.s1,a.s1=a.s2,a.s2=n-(a.c=n|0)},a.c=1,a.s0=c(" "),a.s1=c(" "),a.s2=c(" "),a.s0-=c(e),a.s0<0&&(a.s0+=1),a.s1-=c(e),a.s1<0&&(a.s1+=1),a.s2-=c(e),a.s2<0&&(a.s2+=1),c=null}function p(e,a){return a.c=e.c,a.s0=e.s0,a.s1=e.s1,a.s2=e.s2,a}function m(e,a){var c=new l(e),n=a&&a.state,s=c.next;return s.int32=function(){return c.next()*4294967296|0},s.double=function(){return s()+(s()*2097152|0)*11102230246251565e-32},s.quick=s,n&&(typeof n=="object"&&p(n,c),s.state=function(){return p(c,{})}),s}function r(){var e=4022871197,a=function(c){c=String(c);for(var n=0;n<c.length;n++){e+=c.charCodeAt(n);var s=.02519603282416938*e;e=s>>>0,s-=e,s*=e,e=s>>>0,s-=e,e+=s*4294967296}return(e>>>0)*23283064365386963e-26};return a}i&&i.exports?i.exports=m:t&&t.amd?t(function(){return m}):this.alea=m})($e,typeof Q=="object"&&Q,typeof define=="function"&&define)});var Te=M((Ae,X)=>{(function(o,i,t){function l(r){var e=this,a="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var n=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^n^n>>>8},r===(r|0)?e.x=r:a+=r;for(var c=0;c<a.length+64;c++)e.x^=a.charCodeAt(c)|0,e.next()}function p(r,e){return e.x=r.x,e.y=r.y,e.z=r.z,e.w=r.w,e}function m(r,e){var a=new l(r),c=e&&e.state,n=function(){return(a.next()>>>0)/4294967296};return n.double=function(){do var s=a.next()>>>11,d=(a.next()>>>0)/4294967296,u=(s+d)/(1<<21);while(u===0);return u},n.int32=a.next,n.quick=n,c&&(typeof c=="object"&&p(c,a),n.state=function(){return p(a,{})}),n}i&&i.exports?i.exports=m:t&&t.amd?t(function(){return m}):this.xor128=m})(Ae,typeof X=="object"&&X,typeof define=="function"&&define)});var Oe=M((Ee,K)=>{(function(o,i,t){function l(r){var e=this,a="";e.next=function(){var n=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(n^n<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,r===(r|0)?e.x=r:a+=r;for(var c=0;c<a.length+64;c++)e.x^=a.charCodeAt(c)|0,c==a.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function p(r,e){return e.x=r.x,e.y=r.y,e.z=r.z,e.w=r.w,e.v=r.v,e.d=r.d,e}function m(r,e){var a=new l(r),c=e&&e.state,n=function(){return(a.next()>>>0)/4294967296};return n.double=function(){do var s=a.next()>>>11,d=(a.next()>>>0)/4294967296,u=(s+d)/(1<<21);while(u===0);return u},n.int32=a.next,n.quick=n,c&&(typeof c=="object"&&p(c,a),n.state=function(){return p(a,{})}),n}i&&i.exports?i.exports=m:t&&t.amd?t(function(){return m}):this.xorwow=m})(Ee,typeof K=="object"&&K,typeof define=="function"&&define)});var Ie=M((Ne,Z)=>{(function(o,i,t){function l(r){var e=this;e.next=function(){var c=e.x,n=e.i,s,d,u;return s=c[n],s^=s>>>7,d=s^s<<24,s=c[n+1&7],d^=s^s>>>10,s=c[n+3&7],d^=s^s>>>3,s=c[n+4&7],d^=s^s<<7,s=c[n+7&7],s=s^s<<13,d^=s^s<<9,c[n]=d,e.i=n+1&7,d};function a(c,n){var s,d,u=[];if(n===(n|0))d=u[0]=n;else for(n=""+n,s=0;s<n.length;++s)u[s&7]=u[s&7]<<15^n.charCodeAt(s)+u[s+1&7]<<13;for(;u.length<8;)u.push(0);for(s=0;s<8&&u[s]===0;++s);for(s==8?d=u[7]=-1:d=u[s],c.x=u,c.i=0,s=256;s>0;--s)c.next()}a(e,r)}function p(r,e){return e.x=r.x.slice(),e.i=r.i,e}function m(r,e){r==null&&(r=+new Date);var a=new l(r),c=e&&e.state,n=function(){return(a.next()>>>0)/4294967296};return n.double=function(){do var s=a.next()>>>11,d=(a.next()>>>0)/4294967296,u=(s+d)/(1<<21);while(u===0);return u},n.int32=a.next,n.quick=n,c&&(c.x&&p(c,a),n.state=function(){return p(a,{})}),n}i&&i.exports?i.exports=m:t&&t.amd?t(function(){return m}):this.xorshift7=m})(Ne,typeof Z=="object"&&Z,typeof define=="function"&&define)});var Pe=M((Le,ee)=>{(function(o,i,t){function l(r){var e=this;e.next=function(){var c=e.w,n=e.X,s=e.i,d,u;return e.w=c=c+1640531527|0,u=n[s+34&127],d=n[s=s+1&127],u^=u<<13,d^=d<<17,u^=u>>>15,d^=d>>>12,u=n[s]=u^d,e.i=s,u+(c^c>>>16)|0};function a(c,n){var s,d,u,h,f,y=[],$=128;for(n===(n|0)?(d=n,n=null):(n=n+"\0",d=0,$=Math.max($,n.length)),u=0,h=-32;h<$;++h)n&&(d^=n.charCodeAt((h+32)%n.length)),h===0&&(f=d),d^=d<<10,d^=d>>>15,d^=d<<4,d^=d>>>13,h>=0&&(f=f+1640531527|0,s=y[h&127]^=d+f,u=s==0?u+1:0);for(u>=128&&(y[(n&&n.length||0)&127]=-1),u=127,h=512;h>0;--h)d=y[u+34&127],s=y[u=u+1&127],d^=d<<13,s^=s<<17,d^=d>>>15,s^=s>>>12,y[u]=d^s;c.w=f,c.X=y,c.i=u}a(e,r)}function p(r,e){return e.i=r.i,e.w=r.w,e.X=r.X.slice(),e}function m(r,e){r==null&&(r=+new Date);var a=new l(r),c=e&&e.state,n=function(){return(a.next()>>>0)/4294967296};return n.double=function(){do var s=a.next()>>>11,d=(a.next()>>>0)/4294967296,u=(s+d)/(1<<21);while(u===0);return u},n.int32=a.next,n.quick=n,c&&(c.X&&p(c,a),n.state=function(){return p(a,{})}),n}i&&i.exports?i.exports=m:t&&t.amd?t(function(){return m}):this.xor4096=m})(Le,typeof ee=="object"&&ee,typeof define=="function"&&define)});var qe=M((je,te)=>{(function(o,i,t){function l(r){var e=this,a="";e.next=function(){var n=e.b,s=e.c,d=e.d,u=e.a;return n=n<<25^n>>>7^s,s=s-d|0,d=d<<24^d>>>8^u,u=u-n|0,e.b=n=n<<20^n>>>12^s,e.c=s=s-d|0,e.d=d<<16^s>>>16^u,e.a=u-n|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,r===Math.floor(r)?(e.a=r/4294967296|0,e.b=r|0):a+=r;for(var c=0;c<a.length+20;c++)e.b^=a.charCodeAt(c)|0,e.next()}function p(r,e){return e.a=r.a,e.b=r.b,e.c=r.c,e.d=r.d,e}function m(r,e){var a=new l(r),c=e&&e.state,n=function(){return(a.next()>>>0)/4294967296};return n.double=function(){do var s=a.next()>>>11,d=(a.next()>>>0)/4294967296,u=(s+d)/(1<<21);while(u===0);return u},n.int32=a.next,n.quick=n,c&&(typeof c=="object"&&p(c,a),n.state=function(){return p(a,{})}),n}i&&i.exports?i.exports=m:t&&t.amd?t(function(){return m}):this.tychei=m})(je,typeof te=="object"&&te,typeof define=="function"&&define)});var Me=M(()=>{});var De=M((Re,V)=>{(function(o,i,t){var l=256,p=6,m=52,r="random",e=t.pow(l,p),a=t.pow(2,m),c=a*2,n=l-1,s;function d(g,b,E){var C=[];b=b==!0?{entropy:!0}:b||{};var S=y(f(b.entropy?[g,x(i)]:g??$(),3),C),N=new u(C),L=function(){for(var I=N.g(p),q=e,P=0;I<a;)I=(I+P)*l,q*=l,P=N.g(1);for(;I>=c;)I/=2,q/=2,P>>>=1;return(I+P)/q};return L.int32=function(){return N.g(4)|0},L.quick=function(){return N.g(4)/4294967296},L.double=L,y(x(N.S),i),(b.pass||E||function(I,q,P,D){return D&&(D.S&&h(D,N),I.state=function(){return h(N,{})}),P?(t[r]=I,q):I})(L,S,"global"in b?b.global:this==t,b.state)}function u(g){var b,E=g.length,C=this,S=0,N=C.i=C.j=0,L=C.S=[];for(E||(g=[E++]);S<l;)L[S]=S++;for(S=0;S<l;S++)L[S]=L[N=n&N+g[S%E]+(b=L[S])],L[N]=b;(C.g=function(I){for(var q,P=0,D=C.i,W=C.j,G=C.S;I--;)q=G[D=n&D+1],P=P*l+G[n&(G[D]=G[W=n&W+q])+(G[W]=q)];return C.i=D,C.j=W,P})(l)}function h(g,b){return b.i=g.i,b.j=g.j,b.S=g.S.slice(),b}function f(g,b){var E=[],C=typeof g,S;if(b&&C=="object")for(S in g)try{E.push(f(g[S],b-1))}catch{}return E.length?E:C=="string"?g:g+"\0"}function y(g,b){for(var E=g+"",C,S=0;S<E.length;)b[n&S]=n&(C^=b[n&S]*19)+E.charCodeAt(S++);return x(b)}function $(){try{var g;return s&&(g=s.randomBytes)?g=g(l):(g=new Uint8Array(l),(o.crypto||o.msCrypto).getRandomValues(g)),x(g)}catch{var b=o.navigator,E=b&&b.plugins;return[+new Date,o,E,o.screen,x(i)]}}function x(g){return String.fromCharCode.apply(0,g)}if(y(t.random(),i),typeof V=="object"&&V.exports){V.exports=d;try{s=Me()}catch{}}else typeof define=="function"&&define.amd?define(function(){return d}):t["seed"+r]=d})(typeof self<"u"?self:Re,[],Math)});var k=M((Un,_e)=>{var yo=ke(),wo=Te(),vo=Oe(),xo=Ie(),So=Pe(),Co=qe(),J=De();J.alea=yo;J.xor128=wo;J.xorwow=vo;J.xorshift7=xo;J.xor4096=So;J.tychei=Co;_e.exports=J});var Ue={};v(Ue,{default:()=>ko});import{html as $o}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ko({user:o,weight:i=1}){let t="q-uv-http-post",l="POST HTTP requests with uv",p=(0,Je.default)(`${o.email}#${t}`),m="0123456789abcdef",r="";for(let c=0;c<8;c++)r+=m[Math.floor(p()*m.length)];let e=c=>{let n=JSON.parse(c);return n.headers?.Host=="httpbin.org"&&n.json?.email===o.email&&n.json?.request_id===r},a=$o`
    <div class="mb-3">
      <h4>Case Study: eShopCo API Health Check</h4>
      <p>
        As part of eShopCo’s CLI health suite, you must POST a JSON payload to
        <code>https://httpbin.org/post</code> containing your <code>email</code> and a unique <code>request_id</code>.
        We’ll verify that the server echoes it back correctly.
      </p>
      <p>Run in your terminal:</p>
      <pre><code>uv run --with httpie -- http --json POST https://httpbin.org/post email=${o.email} request_id=${r}</code></pre>
      <p>
        HTTPie returns a JSON object; your payload appears under the
        <code>json</code> field.
      </p>
      <label for="${t}" class="form-label"> Paste the <strong>full</strong> response: </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:a,answer:e}}var Je,Be=w(()=>{"use strict";Je=T(k(),1)});function A(o,i){let t=URL.createObjectURL(o),l=document.createElement("a");l.href=t,l.download=i,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(t)}var R=w(()=>{"use strict"});async function j(o){let t=new TextEncoder().encode(o),l=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(l)).map(r=>r.toString(16).padStart(2,"0")).join("")}var U=w(()=>{"use strict"});function B(o){return Array.from({length:Math.floor(o()*10)+1},()=>H[Math.floor(o()*H.length)]).join("")}function F(o,i){return Array.from({length:o},()=>{let t=i();return t<.8?H[Math.floor(t/.8*H.length)]:t<.99?" ":`
`})}var H,z=w(()=>{"use strict";H="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var ze={};v(ze,{default:()=>Oo});import{html as Ao}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{format as To}from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/+esm";import Eo from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/plugins/markdown.mjs";async function Oo({user:o,weight:i=1}){let t="q-npx-prettier",l="Run command with npx",p=["#  Badly  Formatted  Markdown    ","","*  This is an uneven list","* With inconsistent spacing","   *    And weird indentation","",">This quote has no space",">   This one has too many",""].join(`
`),m=(0,Ge.default)(`${o.email}#${t}`),r=p+`
`+F(300,m).join(""),e=new Blob([r],{type:"text/markdown"}),a=await To(r,{parser:"markdown",plugins:[Eo]}),c=await j(a),n=d=>d.trim().split(/\s+/).at(0)===c,s=Ao`
    <div class="mb-3">
      <p>Let's make sure you know how to use <code>npx</code> and <code>prettier</code>.</p>
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>A(e,"README.md")}>
          README.md</button
        >. In the directory where you downloaded it, make sure it is called <code>README.md</code>, and run
        <code>npx -y prettier@3.4.2 README.md | sha256sum</code>.
      </p>

      <label for="${t}" class="form-label">What is the output of the command?</label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:s,answer:n}}var Ge,We=w(()=>{"use strict";Ge=T(k(),1);R();U();z()});var He={};v(He,{default:()=>Io});import{html as No}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Io({user:o,weight:i=1}){let t="q-use-google-sheets",l="Use Google Sheets",p=(0,Ve.default)(`${o.email}#${t}`),m=Math.floor(p()*16),r=Math.floor(p()*16),e=Array.from({length:10},(c,n)=>m+n*r).reduce((c,n)=>c+n,0),a=No`
    <div class="mb-3">
      <p>
        Let's make sure you can write formulas in Google Sheets. Type this formula into Google Sheets. (It won't work in
        Excel)
      </p>
      <pre><code class="language-excel">=SUM(ARRAY_CONSTRAIN(SEQUENCE(100, 100, ${m}, ${r}), 1, 10))</code></pre>

      <label for="${t}" class="form-label">What is the result?</label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:a,answer:e}}var Ve,Fe=w(()=>{"use strict";Ve=T(k(),1)});var Xe={};v(Xe,{default:()=>Po});import{html as Lo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{default as Ye}from"https://cdn.jsdelivr.net/npm/lodash@4/+esm";async function Po({user:o,weight:i=1}){let t="q-use-excel",l="Use Excel",p=(0,Qe.default)(`${o.email}#${t}`),m=[10,9,13,2,11,8,16,14,7,15,5,4,6,1,3,12],r=Array.from({length:16},()=>Math.floor(p()*16)),e=Math.floor(p()*16)+1,a=r.map((u,h)=>({value:u,index:h})),n=Ye.sortBy(a,u=>m[u.index]).map(u=>u.value).slice(0,e),s=Ye.sum(n),d=Lo`
    <div class="mb-3">
      <p>Let's make sure you can write formulas in Excel. Type this formula into Excel.</p>
      <p>Note: <strong>This will ONLY work in Office 365.</strong></p>

      <pre><code class="language-excel">=SUM(TAKE(SORTBY({${r.join(",")}}, {${m.join(",")}}), 1, ${e}))</code></pre>

      <label for="${t}" class="form-label">What is the result?</label>
      <input class="form-control" id="${t}" name="${t}" />
      <p class="text-muted">
        Note: If you get <code>#NAME?</code> you have the wrong version of Excel. Find a friend for whom this works.
      </p>
    </div>
  `;return{id:t,title:l,weight:i,question:d,answer:s}}var Qe,Ke=w(()=>{"use strict";Qe=T(k(),1)});var et={};v(et,{default:()=>qo});import{html as jo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function qo({user:o,weight:i=1}){let t="q-use-devtools",l="Use DevTools",m=(0,Ze.default)(`${o.email}#${t}`)().toString(36).slice(-10),r=jo`
    <div class="mb-3">
      <input type="hidden" value="${m}" />
      <p>Just above this paragraph, there's a hidden input with a secret value.</p>

      <label for="${t}" class="form-label">What is the value in the hidden input?</label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:r,answer:m}}var Ze,tt=w(()=>{"use strict";Ze=T(k(),1)});var nt={};v(nt,{default:()=>Ro});import{html as Mo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ro({user:o,weight:i=1}){let t="q-count-weekends",l="Count Weekend Days",p=(0,ot.default)(`${o.email}#${t}`),m=new Date("1980-01-01T00:00:00Z"),r=[Math.floor(p()*4e3),Math.floor(p()*4e3)+1e4].sort((s,d)=>s-d),[e,a]=r.map(s=>new Date(+m+s*864e5)),c=0;for(let s=new Date(e);s<=a;s.setDate(s.getDate()+1)){let d=s.getDay();(d===0||d===6)&&c++}let n=Mo`
    <div class="mb-3">
      <h4>Case Study: eShopCo Weekend Traffic Analysis</h4>
      <p>
        You’re analyzing a date range of user activity for eShopCo’s web portal. To allocate weekend support staff, you
        need to know how many weekend days (Saturdays and Sundays) fall within the interval below.
      </p>
      <p>
        Date range: <strong>${e.toISOString().split("T")[0]}</strong> to
        <strong>${a.toISOString().split("T")[0]}</strong> (inclusive)
      </p>
      <label for="${t}" class="form-label"> How many weekend days are in this range? </label>
      <input class="form-control" id="${t}" name="${t}" />
      <p class="text-muted">Weekends = Saturdays and Sundays. Count both endpoints.</p>
    </div>
  `;return{id:t,title:l,weight:i,question:n,answer:s=>Number(s.trim())===c}}var ot,at=w(()=>{"use strict";ot=T(k(),1)});var st={};v(st,{default:()=>Jo});import Do from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as _o}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Jo({user:o,weight:i=1}){let t="q-extract-json-zip",l="Extract JSON from a ZIP",p=(await j(`${o.email}#${t}`)).slice(-5),m=c=>c.trim()===p,r=new Do;r.file("sales.json",JSON.stringify({month:"2025-04",region:"APAC",total_sales:p}));let e=await r.generateAsync({type:"blob"}),a=_o`
    <div class="mb-3">
      <h4>Case Study: eShopCo APAC Monthly Sales Verification</h4>
      <p>
        You are a data analyst at <strong>eShopCo</strong>, tasked with validating the automated sales figures for the
        <em>April 2025</em> period in our <strong>APAC</strong> region before the quarterly report is finalized.
      </p>
      <p>
        Our backend system generated a ZIP archive containing a JSON file with the key metric. Download and unzip:
        <button
          class="btn btn-sm btn-outline-primary"
          type="button"
          @click=${()=>A(e,"monthly_sales.zip")}
        >
          monthly_sales.zip
        </button>
      </p>
      <p>Inside you’ll find <code>sales.json</code>, structured like:</p>
      <pre><code class="language-json">
{"{ month: "YYYY-MM", region: "RegionName", total_sales: number }"}
      </code></pre>
      <p>Confirm that the <code>total_sales</code> field matches our encrypted reference.</p>
      <label for="${t}" class="form-label">
        What is the value of <code>total_sales</code> in <code>sales.json</code>?
      </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:a,answer:m}}var it=w(()=>{"use strict";R();U()});var lt={};v(lt,{default:()=>Bo});import{html as Uo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Bo({user:o,weight:i=1}){let t="q-sort-filter-json",l="Sort and Filter a JSON Product Catalog",p=(0,rt.default)(`${o.email}#${t}`),m=h=>h[Math.floor(p()*h.length)],r=["Electronics","Apparel","Books","Home","Toys"],e=["Super","Ultra","Eco","Smart","Deluxe","Mini","Pro"],a=["Widget","Gadget","Device","Kit","Set","Tool","Item"],c=Array.from({length:100},()=>({category:m(r),price:Number((20+p()*180).toFixed(2)),name:`${m(e)} ${m(a)}`})),n=Number((50+p()*100).toFixed(2)),s=c.filter(h=>h.price>=n).sort((h,f)=>h.category.localeCompare(f.category)||f.price-h.price||h.name.localeCompare(f.name)),d=h=>{let f=JSON.parse(h);if(f.length!==s.length)throw new Error("Array length mismatch");return f.every((y,$)=>y.category===s[$].category&&y.price===s[$].price&&y.name===s[$].name)},u=Uo`
    <div class="mb-3">
      <p>
        You’re auditing an e-commerce catalog. Below is a JSON array of
        <strong>100</strong> products. Each has a <code>category</code>, <code>price</code>, and <code>name</code>.
      </p>
      <ol>
        <li>Filter out any product with <code>price &lt; ${n.toFixed(2)}</code>.</li>
        <li>
          Sort the remaining items by:
          <ul>
            <li><code>category</code> (A→Z)</li>
            <li>then <code>price</code> (highest→lowest)</li>
            <li>then <code>name</code> (A→Z)</li>
          </ul>
        </li>
        <li>Paste the final array as a single minified JSON string below.</li>
      </ol>
      <pre style="white-space: pre-wrap"><code class="language-json">
${JSON.stringify(c)}
      </code></pre>
      <label for="${t}" class="form-label"> Sorted &amp; filtered JSON: </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:u,answer:d}}var rt,ct=w(()=>{"use strict";rt=T(k(),1)});var mt={};v(mt,{default:()=>zo});import Go from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as dt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function zo({user:o,weight:i=1}){let t="q-compare-json",l="Compare JSON Configuration Table",p=(0,ut.default)(`${o.email}#${t}`),m=200+Math.floor(p()*400),r=Array.from({length:m},(f,y)=>`setting${y+1}`),e=r.map(()=>Math.floor(p()*100)),a=e.map(f=>p()<.9?f:Math.floor(p()*100)),c=a.reduce((f,y,$)=>f+(y!==e[$]?1:0),0),n=r.map((f,y)=>({key:f,value:e[y],defaultValue:Math.floor(p()*50),enabled:p()<.5})),s=r.map((f,y)=>({key:f,value:a[y],defaultValue:n[y].defaultValue,enabled:n[y].enabled})),d=new Go;d.file("config_old.json",JSON.stringify(n,null,2)),d.file("config_new.json",JSON.stringify(s,null,2));let u=await d.generateAsync({type:"blob"}),h=dt`
    <div class="mb-3">
      <h4>Case Study: eShopCo Bulk Configuration Audit</h4>
      <p>
        eShopCo stores its service settings as JSON “tables” where each row includes:
        <code>key</code>, <code>value</code>, <code>defaultValue</code>, and an <code>enabled</code> flag. After a
        recent update, you need to verify which settings actually changed their <code>value</code>.
      </p>
      <p>
        Download and unzip:
        <button class="btn btn-sm btn-outline-primary" @click=${()=>A(u,"configs.zip")}>
          configs.zip
        </button>
        containing two files:
        <code>config_old.json</code> and <code>config_new.json</code>, each an array of ${m} objects like:
      </p>
      <table class="table table-sm">
        <thead>
          <tr>
            <th>key</th>
            <th>value</th>
            <th>defaultValue</th>
            <th>enabled</th>
          </tr>
        </thead>
        <tbody>
          ${n.slice(0,5).map(f=>dt` <tr>
                <td>${f.key}</td>
                <td>${f.value}</td>
                <td>${f.defaultValue}</td>
                <td>${f.enabled}</td>
              </tr>`)}
          <tr>
            <td colspan="4">…</td>
          </tr>
        </tbody>
      </table>
      <label for="${t}" class="form-label">
        How many settings have a different <code>value</code> between the two files?
      </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:h,answer:f=>Number(f.trim())===c}}var ut,pt=w(()=>{"use strict";ut=T(k(),1);R()});var ft={};v(ft,{default:()=>Vo});import{html as Wo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Vo({user:o,weight:i=1.5}){let t="q-multi-cursor-json",l="Multi-cursor edits to convert to JSON",p=(0,ht.default)(`${o.email}#${t}`),m=Object.fromEntries(Array.from({length:100},()=>[B(p),B(p)])),r=Object.entries(m).map(([c,n])=>`${c}=${n}`).join(`
`),e=await j(JSON.stringify(m)),a=Wo`
    <p>
      Download
      <button
        class="btn btn-sm btn-outline-primary"
        type="button"
        @click=${()=>A(new Blob([r],{type:"text/plain"}),`${t}.txt`)}
      >
        ${t}.txt
      </button>
      and use <a href="https://youtu.be/4lssq0zYxv0">multi-cursors</a> and convert it into a single JSON object, where
      <code>key=value</code> pairs are converted into <code>{key: value, key: value, ...}</code>.
    </p>
    <div class="mb-3">
      <label for="${t}" class="form-label"
        >What's the result when you paste the JSON at
        <a href="https://tools-in-data-science.pages.dev/jsonhash">tools-in-data-science.pages.dev/jsonhash</a> and
        click the Hash button?</label
      >
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:a,answer:e}}var ht,gt=w(()=>{"use strict";ht=T(k(),1);R();U();z()});var wt={};v(wt,{default:()=>Ho});import{html as bt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ho({user:o,weight:i=1}){let t="q-css-selectors-sum",l="CSS: Featured-Sale Discount Sum",p=(0,yt.default)(`${o.email}#${t}`),m=20,r=["featured sale","sale featured","sale","featured","on-sale","featured new","sale vip","featured sale vip","vip sale","new"],e=Array.from({length:m},()=>r[Math.floor(p()*r.length)]),a=Array.from({length:m},()=>Math.floor(p()*46)+5),c=a.filter((s,d)=>{let u=e[d].split(/\s+/);return u.includes("featured")&&u.includes("sale")}).reduce((s,d)=>s+d,0),n=bt`
    <div class="mb-3">
      <h4>Case Study: eShopCo Promotional Audit</h4>
      <p>
        eShopCo wants to verify that all <em>featured sale</em> products are correctly tagged in the front-end. Inspect
        the hidden product list below—each <code>&lt;li&gt;</code> represents a product with its promotional classes and
        a <code>data-discount</code> (percentage).
      </p>
      <ul class="products d-none">
        ${e.map((s,d)=>bt`<li class="${s}" data-discount="${a[d]}"></li>`)}
      </ul>
      <p>
        Using a single CSS selector that targets elements with both
        <code>featured</code> and <code>sale</code> classes, calculate the <strong>sum</strong> of their
        <code>data-discount</code> values.
      </p>
      <label for="${t}" class="form-label"> Sum of discounts on <code>.featured.sale</code> items: </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:n,answer:s=>Number(s.trim())===c}}var yt,vt=w(()=>{"use strict";yt=T(k(),1)});var Ct={};v(Ct,{default:()=>Zo});import Fo from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Yo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function Xo(o){let i=[];for(let t=0;t<o.length;t++)i.push(Qo[o[t]]);return new Uint8Array(i)}function Ko(o,i=!0){let t=i?65279:65534,l=new ArrayBuffer((o.length+1)*2),p=new DataView(l);p.setUint16(0,t,i);for(let m=0;m<o.length;m++)p.setUint16((m+1)*2,o.charCodeAt(m),i);return l}async function Zo({user:o,weight:i=1}){let t="q-unicode-data",l="Process files with different encodings",p=(0,xt.default)(`${o.email}#${t}`),m=Object.values(St),r=()=>Array.from({length:500},()=>Math.floor(p()*m.length)),[e,a,c]=[r(),r(),r()],n=e.map((x,g)=>`${m[x]},${g}`).join(`\r
`),s=a.map((x,g)=>`${m[x]},${g}`).join(`
`),d=c.map((x,g)=>`${m[x]}	${g}`).join(`
`),u=new Set(e.slice(0,3).map(x=>m[x])),h=new Fo;h.file("data1.csv",Xo(`symbol,value\r
${n}`)),h.file("data2.csv",`symbol,value
${s}`),h.file("data3.txt",Ko(`symbol	value
${d}`));let f=await h.generateAsync({type:"blob"}),y=e.reduce((x,g,b)=>x+(u.has(m[g])?b:0),0)+a.reduce((x,g,b)=>x+(u.has(m[g])?b:0),0)+c.reduce((x,g,b)=>x+(u.has(m[g])?b:0),0),$=Yo`
    <div class="mb-3">
      <p>
        Download and process the files in
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>A(f,`${t}.zip`)}>
          ${t}.zip
        </button>
        which contains three files with different encodings:
      </p>
      <ul>
        <li><code>data1.csv</code>: CSV file encoded in CP-1252</li>
        <li><code>data2.csv</code>: CSV file encoded in UTF-8</li>
        <li><code>data3.txt</code>: Tab-separated file encoded in UTF-16</li>
      </ul>
      <p>
        Each file has 2 columns: symbol and value. Sum up all the values where the symbol matches
        <code>${[...u].join(" OR ")}</code> across all three files.
      </p>
      <label for="${t}" class="form-label">What is the sum of all values associated with these symbols?</label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:$,answer:y}}var xt,St,Qo,$t=w(()=>{"use strict";xt=T(k(),1);R();St={128:"\u20AC",130:"\u201A",131:"\u0192",132:"\u201E",133:"\u2026",134:"\u2020",135:"\u2021",136:"\u02C6",137:"\u2030",138:"\u0160",139:"\u2039",140:"\u0152",142:"\u017D",145:"\u2018",146:"\u2019",147:"\u201C",148:"\u201D",149:"\u2022",150:"\u2013",151:"\u2014",152:"\u02DC",153:"\u2122",154:"\u0161",155:"\u203A",156:"\u0153",158:"\u017E",159:"\u0178"},Qo=(()=>{let o={};for(let i=0;i<=127;i++)o[String.fromCharCode(i)]=i;for(let[i,t]of Object.entries(St))o[t]=i;for(let i=160;i<=255;i++){let t=String.fromCharCode(i);o[t]=i}return o})()});var kt={};v(kt,{default:()=>tn});import{html as en}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function tn({user:o,weight:i=1}){let t="q-use-github",l="Use GitHub",p=async r=>{if(!new URL(r).hostname.includes("raw.githubusercontent.com"))throw new Error("URL should be https://raw.githubusercontent.com/...");let a=await fetch(r).then(c=>c.json());if(a.email!==o.email)throw new Error(`${JSON.stringify(a)} does not match {"email": "${o.email}"}`);return!0},m=en`
    <div class="mb-3">
      <p>
        Let's make sure you know how to use GitHub.
        <a href="https://github.com/join">Create a GitHub account</a> if you don't have one. Create a new public
        repository. Commit a single JSON file called <code>email.json</code> with the value
        <code>{"email": "${o.email}"}</code> and push it.
      </p>
      <label for="${t}" class="form-label"
        >Enter the raw Github URL of <code>email.json</code> so we can verify it. (It will begin with
        <code>https://raw.githubusercontent.com/[GITHUB ID]/[REPO NAME]/...</code>.)</label
      >
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:m,answer:p}}var At=w(()=>{"use strict"});var Et={};v(Et,{default:()=>an});import on from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as nn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function oe(o,i,t,l){for(let p=0;p<t;p++)o.splice(Math.floor(l()*(o.length+1)),0,i);return o}async function an({user:o,weight:i=1}){let t="q-replace-across-files",l="Replace across files",p=(0,Tt.default)(`${o.email}#${t}`),m=new on,r=[];for(let s=0;s<10;s++){let d=F(1e4,p);oe(d," IITM ",10,p),oe(d," iitm ",10,p),oe(d," IITm ",10,p);let u=d.join("").split(`
`).map(h=>h.trim()).join(`
`)+`
`;r.push(u),m.file(`file${s}.txt`,u)}let e=await m.generateAsync({type:"blob"}),a=await j(r.join("").replace(/iitm/gi,"IIT Madras")),c=s=>s.trim().split(/\s+/).at(0)===a,n=nn`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>A(e,`${t}.zip`)}>
          ${t}.zip
        </button>
        and unzip it into a new folder, then replace all "IITM" (in upper, lower, or mixed case) with "IIT Madras" in
        <strong>all files</strong>. Leave everything as-is - don't change the
        <a href="https://stackoverflow.com/a/39532890/100904">line endings</a>.
      </p>

      <label for="${t}" class="form-label">
        What does running <code>cat * | sha256sum</code> in that folder show in bash?
      </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:n,answer:c}}var Tt,Ot=w(()=>{"use strict";Tt=T(k(),1);R();U();z()});var Nt={};v(Nt,{default:()=>rn});import{html as sn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function rn({user:o,weight:i=1}){let t="q-llm-embed",l="LLM CLI: Generate Embedding Vector",p=sn`
    <div class="mb-3">
      <h4>Case Study: eShopCo Semantic Search Prototype</h4>
      <p>
        You’re adding semantic search to eShopCo’s product catalog. As a first step, generate an embedding for the
        prompt <code>My email is ${o.email}</code> using the local <code>llm</code> CLI.
      </p>
      <p>
        Follow these steps (see
        <a href="https://llm.datasette.io/en/stable/setup.html" target="_blank">LLM setup </a>
        for full details):
      </p>
      <ol>
        <li>Install the CLI: <code>pip install llm</code> (or <code>pipx install llm</code>).</li>
        <li>Set your OpenAI key: <code>export OPENAI_API_KEY=YOUR_OPENAI_KEY</code> (or borrow from a friend).</li>
        <li>Verify installation: <code>llm --help</code>.</li>
      </ol>
      <p>Then run in your terminal:</p>
      <pre><code>llm embed -c 'My email is ${o.email}' -m 3-small</code></pre>
      <label for="${t}" class="form-label"> Paste the full JSON array output here</label>
      <textarea class="form-control font-monospace" rows="6" id="${t}" name="${t}"></textarea>
    </div>
  `;return{id:t,title:l,weight:i,question:p,answer:r=>{let e=JSON.parse(r);if(!Array.isArray(e))throw new Error("Expected a JSON array");if(e.length!==1536)throw new Error(`Expected length 1536 but got ${e.length}`);for(let a of e)if(typeof a!="number"||a<-1||a>1)throw new Error("All elements must be numbers between -1 and +1");return!0}}}var It=w(()=>{"use strict"});var Lt,Pt=w(()=>{"use strict";Lt=o=>{let i={weekday:"short",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"numeric",hour12:!0,timeZoneName:"short"};return o.toLocaleString("en-IN",i)}});var qt={};v(qt,{default:()=>un});import ln from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as cn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sumBy as dn}from"https://cdn.jsdelivr.net/npm/lodash-es/+esm";async function un({user:o,weight:i=1}){let t="q-list-files-attributes",l="List files and attributes",p=(0,jt.default)(`${o.email}#${t}`),m=new ln,r=[],e=new Date(2024,8,1),a=e.getTimezoneOffset()*6e4;for(let h=0;h<100;h++){let f=Math.floor(p()*1e4),y="x".repeat(f),$=new Date(e-Math.floor(p()*1e12));r.push({name:`file${h}.txt`,size:f,date:$}),m.file(`file${h}.txt`,y,{date:$})}let c=r[Math.floor(p()*r.length)].size,n=new Date(+r[Math.floor(p()*r.length)].date+a),s=await m.generateAsync({type:"blob"}),d=dn(r.filter(h=>h.size>=c&&h.date>=n),"size"),u=cn`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>A(s,`${t}.zip`)}>
          ${t}.zip
        </button>
        and extract it. Use <code>ls</code> with options to list all files in the folder along with their date and file
        size.
      </p>

      <label for="${t}" class="form-label">
        What's the total size of all files at least ${c} bytes large and modified on or after
        ${Lt(n)}?
      </label>
      <input class="form-control" id="${t}" name="${t}" />
      <p class="text-muted">
        Don't <strong>copy</strong> from inside the ZIP file or use Windows Explorer to unzip. That destroys the
        timestamps. Extract using <code>unzip</code>, <code>7-Zip</code> or similar utilities and
        <em>check the timestamps</em>.
      </p>
    </div>
  `;return{id:t,title:l,weight:i,question:u,answer:d}}var jt,Mt=w(()=>{"use strict";jt=T(k(),1);R();Pt()});var Dt={};v(Dt,{default:()=>hn});import mn from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as pn}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function hn({user:o,weight:i=1}){let t="q-move-rename-files",l="Move and rename files",p=(0,Rt.default)(`${o.email}#${t}`),m=new mn,r=new Set;for(let d=0;d<3;d++){let u=B(p).toLowerCase();for(let h=0;h<10;h++){let f=`${B(p)}.txt`.toLowerCase();r.has(f)||(r.add(f),m.file(`${u}/${f}`,"x"))}}let e=await m.generateAsync({type:"blob"}),a=[...new Set([...r].map(d=>`${d.replace(/[0-9]/g,u=>(parseInt(u)+1)%10)}:x
`))].sort().join(""),c=await j(a),n=d=>d.trim().split(/\s+/).at(0)===c,s=pn`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>A(e,`${t}.zip`)}>
          ${t}.zip
        </button>
        and extract it. Use <code>mv</code> to move all files under folders into an empty folder. Then rename all files
        replacing each digit with the next. 1 becomes 2, 9 becomes 0, <code>a1b9c.txt</code> becomes
        <code>a2b0c.txt</code>.
      </p>

      <label for="${t}" class="form-label">
        What does running <code>grep . * | LC_ALL=C sort | sha256sum</code> in <code>bash</code> on that folder show?
      </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:l,weight:i,question:s,answer:n}}var Rt,_t=w(()=>{"use strict";Rt=T(k(),1);R();U();z()});var Bt={};v(Bt,{default:()=>bn});import{html as Jt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sumBy as fn}from"https://cdn.jsdelivr.net/npm/lodash-es@4/+esm";import gn from"https://esm.sh/@sqlite.org/sqlite-wasm@3.46.1-build3";async function bn({user:o,weight:i=1}){let t="q-sql-order-average",l="SQL: Average Order Value",p=(0,Ut.default)(`${o.email}#${t}`),m=["Shipped","shipped","SHIPPED","Pending","Cancelled","Processing"],r=Array.from({length:1e3},()=>{let u=m[Math.floor(p()*m.length)],h=Math.floor(p()*9)+1,f=Number((p()*99+1).toFixed(2));return{status:u,quantity:h,unit_price:f}}),e=await gn({printErr:console.error}),a=new e.oo1.DB;a.exec("CREATE TABLE orders (status TEXT, quantity INTEGER, unit_price FLOAT)");let c=a.prepare("INSERT INTO orders (status, quantity, unit_price) VALUES (?, ?, ?)");a.exec("BEGIN TRANSACTION");for(let u of r)c.bind([u.status,u.quantity,u.unit_price]).stepReset();a.exec("COMMIT"),c.finalize();let n=r.filter(u=>/shipped/i.test(u.status)),s=n.length>0?fn(n,u=>u.quantity*u.unit_price)/n.length:0,d=Jt`
    <div class="mb-3">
      <h4>Case Study: eShopCo Order Analytics</h4>
      <p>
        The <code>orders</code> table records each purchase with columns: <code>status</code>, <code>quantity</code>,
        and <code>unit_price</code>. You need to calculate the <strong>average order value</strong> for all orders whose
        status is <code>shipped</code> (in any casing). Order value is defined as <code>quantity * unit_price</code>.
      </p>
      <table class="table table-sm">
        <thead>
          <tr>
            <th>status</th>
            <th>quantity</th>
            <th>unit_price</th>
          </tr>
        </thead>
        <tbody>
          ${r.slice(0,5).map(u=>Jt` <tr>
                <td>${u.status}</td>
                <td>${u.quantity}</td>
                <td>${u.unit_price}</td>
              </tr>`)}
          <tr>
            <td colspan="3">…</td>
          </tr>
        </tbody>
      </table>
      <label for="${t}" class="form-label">
        Write the SQL query that returns the average order value for
        <code>shipped</code> orders (case-insensitive).
      </label>
      <textarea class="form-control font-monospace text-bg-dark" rows="4" id="${t}" name="${t}"></textarea>
    </div>
  `;return{id:t,title:l,weight:i,question:d,answer:u=>{let h=a.exec(u,{rowMode:"array"});if(!h.length||!h[0].length)throw new Error("Query returned no rows");let f=Number(h[0][0]);return Math.abs(f-s)<.01}}}var Ut,Gt=w(()=>{"use strict";Ut=T(k(),1)});var ne=`## Terminal: Bash

UNIX shells are the de facto standard in the data science world and [Bash](https://www.gnu.org/software/bash/) is the most popular.
This is available by default on Mac and Linux.

On Windows, install [Git Bash](https://git-scm.com/downloads) or [WSL](https://learn.microsoft.com/en-us/windows/wsl/install) to get a UNIX shell.

Watch this video to install WSL (12 min).

[![How to Install Ubuntu on Windows 10 (WSL) (12 min)](https://i.ytimg.com/vi_webp/X-DHaQLrBi8/sddefault.webp)](https://youtu.be/X-DHaQLrBi8)

Watch this video to understand the basics of Bash and UNIX shell commands (75 min).

[![Beginner's Guide to the Bash Terminal (75 min)](https://i.ytimg.com/vi_webp/oxuRxtrO2Ag/sddefault.webp)](https://youtu.be/oxuRxtrO2Ag)

Essential Commands:

\`\`\`bash
# File Operations
ls -la               # List all files with details
cd path/to/dir       # Change directory
pwd                  # Print working directory
cp source dest       # Copy files
mv source dest       # Move/rename files
rm -rf dir           # Remove directory recursively

# Text Processing
grep "pattern" file  # Search for pattern
sed 's/old/new/' f   # Replace text
awk '{print $1}' f   # Process text by columns
cat file | wc -l     # Count lines

# Process Management
ps aux               # List processes
kill -9 PID          # Force kill process
top                  # Monitor processes
htop                 # Interactive process viewer

# Network
curl url             # HTTP requests
wget url             # Download files
nc -zv host port     # Test connectivity
ssh user@host        # Remote login

# Count unique values in CSV column
cut -d',' -f1 data.csv | sort | uniq -c

# Quick data analysis
awk -F',' '{sum+=$2} END {print sum/NR}' data.csv  # Average
sort -t',' -k2 -n data.csv | head                  # Top 10

# Monitor log in real-time
tail -f log.txt | grep --color 'ERROR'
\`\`\`

Bash Scripting Essentials:

\`\`\`bash
#!/bin/bash

# Variables
NAME="value"
echo $NAME

# Loops
for i in {1..5}; do
    echo $i
done

# Conditionals
if [ -f "file.txt" ]; then
    echo "File exists"
fi

# Functions
process_data() {
    local input=$1
    echo "Processing $input"
}
\`\`\`

Productivity Tips:

1. **Command History**

   \`\`\`bash
   history         # Show command history
   Ctrl+R         # Search history
   !!             # Repeat last command
   !$             # Last argument
   \`\`\`

2. **Directory Navigation**

   \`\`\`bash
   pushd dir      # Push directory to stack
   popd           # Pop directory from stack
   cd -           # Go to previous directory
   \`\`\`

3. **Job Control**

   \`\`\`bash
   command &      # Run in background
   Ctrl+Z         # Suspend process
   bg             # Resume in background
   fg             # Resume in foreground
   \`\`\`

4. **Useful Aliases** - typically added to \`~/.bashrc\`
   \`\`\`bash
   alias ll='ls -la'
   alias gs='git status'
   alias jupyter='jupyter notebook'
   alias activate='source venv/bin/activate'
   \`\`\`
`;var ae=`## CSS Selectors

CSS selectors are patterns used to select and style HTML elements on a web page. They are fundamental to web development and data scraping, allowing you to precisely target elements for styling or extraction.

For data scientists, understanding CSS selectors is crucial when:

- Web scraping with tools like Beautiful Soup or Scrapy
- Selecting elements for browser automation with Selenium
- Styling data visualizations and web applications
- Debugging website issues using browser DevTools

Watch this comprehensive introduction to CSS selectors (20 min):

[![Learn Every CSS Selector In 20 Minutes (20 min)](https://i.ytimg.com/vi_webp/l1mER1bV0N0/sddefault.webp)](https://youtu.be/l1mER1bV0N0)

The Mozilla Developer Network (MDN) provides detailed documentation on the three main types of selectors:

- [Basic CSS selectors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors): Learn about element (\`div\`), class (\`.container\`), ID (\`#header\`), and universal (\`*\`) selectors
- [Attribute selectors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Attribute_selectors): Target elements based on their attributes or attribute values (\`[type="text"]\`)
- [Combinators](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Combinators): Use relationships between elements (\`div > p\`, \`div + p\`, \`div ~ p\`)

Practice your CSS selector skills with this interactive tool:

- [CSS Diner](https://flukeout.github.io/): A fun game that teaches CSS selectors through increasingly challenging levels
`;var se=`## Browser: DevTools

[Chrome DevTools](https://developer.chrome.com/docs/devtools/overview/) is the de facto standard for web development and data analysis in the browser.
You'll use this a lot when debugging and inspecting web pages.

Here are the key features you'll use most:

1. **Elements Panel**

   - Inspect and modify HTML/CSS in real-time
   - Copy CSS selectors for web scraping
   - Debug layout issues with the Box Model

   \`\`\`javascript
   // Copy selector in Console
   copy($0); // Copies selector of selected element
   \`\`\`

2. **Console Panel**

   - JavaScript REPL environment
   - Log and debug data
   - Common console methods:

   \`\`\`javascript
   console.table(data); // Display data in table format
   console.group("Name"); // Group related logs
   console.time("Label"); // Measure execution time
   \`\`\`

3. **Network Panel**
   - Monitor API requests and responses
   - Simulate slow connections
   - Right-click on a request and select "Copy as fetch" to get the request.
4. **Essential Keyboard Shortcuts**
   - \`Ctrl+Shift+I\` (Windows) / \`Cmd+Opt+I\` (Mac): Open DevTools
   - \`Ctrl+Shift+C\`: Select element to inspect
   - \`Ctrl+L\`: Clear console
   - \`$0\`: Reference currently selected element
   - \`$$('selector')\`: Query selector all (returns array)

Videos from Chrome Developers (37 min total):

- [Fun & powerful: Intro to Chrome DevTools](https://youtu.be/t1c5tNPpXjs) (5 min)
- [Different ways to open Chrome DevTools](https://youtu.be/X65TAP8a530) (5 min)
- [Faster DevTools navigation with shortcuts and settings](https://youtu.be/xHusjrb_34A) (3 min)
- [How to log messages in the Console](https://youtu.be/76U0gtuV9AY) (6 min)
- [How to speed up your workflow with Console shortcuts](https://youtu.be/hdRDTj6ObiE) (6 min)
- [HTML vs DOM? Let\u2019s debug them](https://youtu.be/J-02VNxE7lE) (5 min)
- [Caching demystified: Inspect, clear, and disable caches](https://youtu.be/mSMb-aH6sUw) (7 min)
`;var ie=`## Version Control: Git, GitHub

[Git](https://git-scm.com/) is the de facto standard for version control of software (and sometimes, data as well). It's a system that keeps track of changes you make to files and folders. It allows you to revert to a previous state, compare changes, etc. It's a central tool in any developer's workflow.

[GitHub](https://github.com/) is the most popular hosting service for Git repositories. It's a website that shows your code, allows you to collaborate with others, and provides many useful tools for developers.

Watch these introductory videos to learn the basics of Git and GitHub (98 min):

[![Git Tutorial for Beginners: Command-Line Fundamentals (30 min)](https://i.ytimg.com/vi_webp/HVsySz-h9r4/sddefault.webp)](https://youtu.be/HVsySz-h9r4)

[![Git and GitHub for Beginners - Crash Course (68 min)](https://i.ytimg.com/vi_webp/RGOj5yH7evk/sddefault.webp)](https://youtu.be/RGOj5yH7evk)

Essential Git Commands:

\`\`\`bash
# Repository Setup
git init                   # Create new repo
git clone url              # Clone existing repo
git remote add origin url  # Connect to remote

# Basic Workflow
git status                 # Check status
git add .                  # Stage all changes
git commit -m "message"    # Commit changes
git push origin main       # Push to remote

# Branching
git branch                 # List branches
git checkout -b feature    # Create/switch branch
git merge feature          # Merge branch
git rebase main            # Rebase on main

# History
git log --oneline          # View history
git diff commit1 commit2   # Compare commits
git blame file             # Show who changed what
\`\`\`

Best Practices:

1. **Commit Messages**

   \`\`\`bash
   # Good commit message format
   type(scope): summary

   Detailed description of changes.

   # Examples
   feat(api): add user authentication
   fix(db): handle null values in query
   \`\`\`

2. **Branching Strategy**

   - main: Production code
   - develop: Integration branch
   - feature/\\*: New features
   - hotfix/\\*: Emergency fixes

3. **Code Review**
   - Keep PRs small (<400 lines)
   - Use draft PRs for WIP
   - Review your own code first
   - Respond to all comments

Essential Tools

- [GitHub Desktop](https://desktop.github.com/): GUI client
- [GitLens](https://gitlens.amod.io/): VS Code extension
- [gh](https://cli.github.com/): GitHub CLI
- [pre-commit](https://pre-commit.com/): Git hooks
`;var re=`## JSON

JSON (JavaScript Object Notation) is the de facto standard format for data exchange on the web and APIs. Its human-readable format and widespread support make it essential for data scientists working with web services, APIs, and configuration files.

For data scientists, JSON is essential when:

- Working with REST APIs and web services
- Storing configuration files and metadata
- Parsing semi-structured data from databases like MongoDB
- Creating data visualization specifications (e.g., Vega-Lite)

Watch this comprehensive introduction to JSON (15 min):

[![JSON Crash Course](https://i.ytimg.com/vi_webp/GpOO5iKzOmY/sddefault.webp)](https://youtu.be/GpOO5iKzOmY)

Key concepts to understand in JSON:

- JSON only supports 6 data types: strings, numbers, booleans, null, arrays, and objects
- You can nest data. Arrays and objects can contain other data types, including other arrays and objects
- Always validate. Ensure JSON is well-formed. Common errors: trailing commas, missing quotes, and incorrect escaping

[JSON Lines](https://jsonlines.org/) is a format that allows you to store multiple JSON objects in a single line.
It's useful for logging and streaming data.

Tools you could use with JSON:

- [JSONLint](https://jsonlint.com/): Validate and format JSON
- [JSON Editor Online](https://jsoneditoronline.org/): Visual JSON editor and formatter
- [JSON Schema](https://json-schema.org/): Define the structure of your JSON data
- [jq](https://stedolan.github.io/jq/): Command-line JSON processor

Common Python operations with JSON:

\`\`\`python
import json

# Parse JSON string
json_str = '{"name": "Alice", "age": 30}'
data = json.loads(json_str)

# Convert to JSON string
json_str = json.dumps(data, indent=2)

# Read JSON from file
with open("data.json") as f:
    data = json.load(f)

# Write JSON to file
with open("output.json", "w") as f:
    json.dump(data, f, indent=2)

# Read JSON data into a Pandas DataFrame. JSON data is typically stored as an array of objects.
import pandas as pd

df = pd.read_json("data.json")

# Read JSON lines from file into a DataFrame. JSON lines are typically one line per object.
df = pd.read_json("data.jsonl", lines=True)
\`\`\`

Practice JSON skills with these resources:

- [JSON Generator](https://json-generator.com/): Create sample JSON data
- [JSON Path Finder](https://jsonpathfinder.com/): Learn to navigate complex JSON structures
- [JSON Schema Validator](https://www.jsonschemavalidator.net/): Validate JSON against schemas
`;var le=`## JavaScript tools: npx

[npx](https://docs.npmjs.com/cli/v8/commands/npx) is a command-line tool that comes with npm (Node Package Manager) and allows you to execute npm package binaries and run one-off commands without installing them globally. It's essential for modern JavaScript development and data science workflows.

For data scientists, npx is useful when:

- Running JavaScript-based data visualization tools
- Converting notebooks and documents
- Testing and formatting code
- Running development servers

Here are common npx commands:

\`\`\`bash
# Run a package without installing
npx http-server .                # Start a local web server
npx prettier --write .           # Format code or docs
npx eslint .                     # Lint JavaScript
npx ts-node script.ts            # Run TypeScript directly
npx esbuild app.js               # Bundle JavaScript
npx jsdoc .                      # Generate JavaScript docs

# Run specific versions
npx prettier@3.6 --write .        # Use prettier 3.6

# Execute remote scripts (use with caution!)
npx github:user/repo            # Run from GitHub
\`\`\`

Watch this introduction to npx (6 min):

[![What you can do with npx (6 min)](https://i.ytimg.com/vi_webp/55WaAoZV_tQ/sddefault.webp)](https://youtu.be/55WaAoZV_tQ)
`;var ce=`## Spreadsheet: Excel, Google Sheets

You'll use spreadsheets for data cleaning and exploration. The most popular spreadsheet program is [Microsoft Excel](https://www.microsoft.com/en-us/microsoft-365/excel) followed by [Google Sheets](https://www.google.com/sheets/about/).

You may be already familiar with these. If not, make sure to learn the basics of both.

Go through the [**Microsoft Excel** video training](https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb) and make sure you cover:

- [Intro to Excel](https://support.microsoft.com/en-us/office/create-a-new-workbook-ae99f19b-cecb-4aa0-92c8-7126d6212a83)
- [Rows & columns](https://support.microsoft.com/en-us/office/insert-or-delete-rows-and-columns-6f40e6e4-85af-45e0-b39d-65dd504a3246)
- [Cells](https://support.microsoft.com/en-us/office/move-or-copy-cells-and-cell-contents-803d65eb-6a3e-4534-8c6f-ff12d1c4139e)
- [Formatting](https://support.microsoft.com/en-us/office/available-number-formats-in-excel-0afe8f52-97db-41f1-b972-4b46e9f1e8d2)
- [Formulas & Functions](https://support.microsoft.com/en-us/office/overview-of-formulas-in-excel-ecfdc708-9162-49e8-b993-c311f47ca173)
- [Tables](https://support.microsoft.com/en-us/office/create-and-format-tables-e81aa349-b006-4f8a-9806-5af9df0ac664)
- [PivotTables](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576)

Watch this video for an introduction to **Google Sheets** (49 min):

[![Google Sheets Tutorial for Beginners (49 min)](https://i.ytimg.com/vi_webp/TENAbUa-R-w/sddefault.webp)](https://youtu.be/TENAbUa-R-w)
`;var de=`## Database: SQLite

Relational databases are used to store data in a structured way. You'll often access databases created by others for analysis.

PostgreSQL, MySQL, MS SQL, Oracle, etc. are popular databases. But the most installed database is [SQLite](https://www.sqlite.org/index.html). It's embedded into many devices and apps (e.g. your phone, browser, etc.). It's lightweight but very scalable and powerful.

Watch these introductory videos to understand SQLite and how it's used in Python (34 min):

[![SQLite Introduction - Beginners Guide to SQL and Databases (22 min)](https://i.ytimg.com/vi_webp/8Xyn8R9eKB8/sddefault.webp)](https://youtu.be/8Xyn8R9eKB8)

[![SQLite Backend for Beginners - Create Quick Databases with Python and SQL (13 min)](https://i.ytimg.com/vi_webp/Ohj-CqALrwk/sddefault.webp)](https://youtu.be/Ohj-CqALrwk)

There are many non-relational databases (NoSQL) like [ElasticSearch](https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html), [MongoDB](https://www.mongodb.com/docs/manual/), [Redis](https://redis.io/docs/latest/), etc. that you should know about and we may cover later.

Core Concepts:

\`\`\`sql
-- Create a table
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert data
INSERT INTO users (name, email) VALUES
    ('Alice', 'alice@example.com'),
    ('Bob', 'bob@example.com');

-- Query data
SELECT name, COUNT(*) as count
FROM users
GROUP BY name
HAVING count > 1;

-- Join tables
SELECT u.name, o.product
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.status = 'pending';
\`\`\`

Python Integration:

\`\`\`python
import sqlite3
from pathlib import Path
import pandas as pd


def query_database(db_path: Path, query: str) -> pd.DataFrame:
    """Execute SQL query and return results as DataFrame."""
    with sqlite3.connect(db_path) as conn:
        return pd.read_sql_query(query, conn)


# Example usage
db = Path("data.db")
df = query_database(
    db,
    """
    SELECT date, COUNT(*) as count
    FROM events
    GROUP BY date
""",
)
\`\`\`

Common Operations:

1. **Database Management**

   \`\`\`sql
   -- Backup database
   .backup 'backup.db'

   -- Import CSV
   .mode csv
   .import data.csv table_name

   -- Export results
   .headers on
   .mode csv
   .output results.csv
   SELECT * FROM table;
   \`\`\`

2. **Performance Optimization**

   \`\`\`sql
   -- Create index
   CREATE INDEX idx_user_email ON users(email);

   -- Analyze query
   EXPLAIN QUERY PLAN
   SELECT * FROM users WHERE email LIKE '%@example.com';

   -- Show indexes
   SELECT * FROM sqlite_master WHERE type='index';
   \`\`\`

3. **Data Analysis**

   \`\`\`sql
   -- Time series aggregation
   SELECT
       date(timestamp),
       COUNT(*) as events,
       AVG(duration) as avg_duration
   FROM events
   GROUP BY date(timestamp);

   -- Window functions
   SELECT *,
       AVG(amount) OVER (
           PARTITION BY user_id
           ORDER BY date
           ROWS BETWEEN 3 PRECEDING AND CURRENT ROW
       ) as moving_avg
   FROM transactions;
   \`\`\`

Tools to work with SQLite:

- [SQLiteStudio](https://sqlitestudio.pl/): Lightweight GUI
- [DBeaver](https://dbeaver.io/): Full-featured GUI
- [sqlite-utils](https://sqlite-utils.datasette.io/): CLI tool
- [Datasette](https://datasette.io/): Web interface
`;var ue=`## Unicode

Ever noticed when you copy-paste some text and get garbage symbols? Or see garbage when you load a CSV file? This video explains why. It covers how computers store text (called character encoding) and why it sometimes goes wonky.

Learn about ASCII (the original 7-bit encoding system that could only handle 128 characters), why that wasn't enough for global languages, and how modern solutions like Unicode save the day by letting us use any character from any language.

Some programs try to guess encodings (sometimes badly!). A signature called BOM (Byte Order Mark) helps computers know exactly how to read text files correctly.

Learn how Unicode, UTF-8 and character encoding works. This is a common gotcha when building apps that handle international text - something bootcamps often skip but developers and data scientists regularly face in the real world.

Unicode is fundamental for data scientists working with international data. Here are key concepts you need to understand:

- **Character Encodings**: Different ways to represent text in computers
  - ASCII (7-bit): Limited to 128 characters, English-only
  - UTF-8: Variable-width encoding, backwards compatible with ASCII
  - UTF-16: Variable-width (2 or 4 bytes with surrogate pairs), used in Windows and Java
  - UTF-32: Fixed-width encoding, memory inefficient but simple

Common encoding issues you'll encounter:

\`\`\`python
# Reading files with explicit encoding
with open("file.txt", encoding="utf-8") as f:
    text = f.read()

# Handling encoding errors
import pandas as pd

df = pd.read_csv("data.csv", encoding="utf-8", errors="replace")

# Detecting file encoding
import chardet

with open("unknown.txt", "rb") as f:
    result = chardet.detect(f.read())
print(result["encoding"])
\`\`\`

[![Code Pages, Character Encoding, Unicode, UTF-8 and the BOM - Computer Stuff They Didn't Teach You #2 (17 min)](https://i.ytimg.com/vi_webp/jeIBNn5Y5fI/sddefault.webp)](https://youtu.be/jeIBNn5Y5fI)
`;var me=`## Python tools: uv

[Install uv](https://docs.astral.sh/uv/getting-started/installation/).

[\`uv\`](https://docs.astral.sh/uv/) is a fast Python package and project manager that's becoming the standard for running Python scripts. It replaces tools like pip, conda, pipx, poetry, pyenv, twine, and virtualenv into one, enabling:

- **Python Version Management**: uv installs and manages _multiple_ Python versions, allowing developers to specify and switch between versions seamlessly.
- **Virtual Environment Handling**: It automates the creation and management of virtual environments, ensuring isolated and consistent development spaces for different projects.
- **Dependency Management**: With support for the pyproject.toml format, uv enables precise specification of project dependencies. It maintains a universal lockfile, uv.lock, to ensure reproducible installations across different systems.
- **Project Execution**: The \`uv run\` command allows for the execution of scripts and applications within the managed environment, streamlining development workflows.

Here are some commonly used commands:

\`\`\`bash
# Replace python with uv. This automatically installs Python and dependencies.
uv run script.py

# Run a Python script directly from the Internet
uv run https://example.com/script.py

# Run a Python script without installing
uvx ruff

# Use a specific Python version
uv run --python 3.11 script.py

# Add dependencies to your script
uv add httpx --script script.py

# Create a virtual environment at .venv
uv venv

# Install packages to your virtual environment
uv pip install httpx
\`\`\`

Here are some useful tools you can run with \`uvx\` without installation:

\`\`\`bash
uvx --from jupyterlab jupyter-lab   # Jupyter notebook
uvx marimo      # Interactive notebook
uvx llm         # Chat with LLMs from the command line
uvx openwebui   # Chat with LLMs via the browser
uvx httpie      # Make HTTP requests
uvx datasette   # Browse SQLite databases
uvx markitdown  # Convert PDF to Markdown
uvx yt-dlp      # Download YouTube videos
uvx asciinema   # Record your terminal and play it
\`\`\`

uv uses [inline script metadata](https://packaging.python.org/en/latest/specifications/inline-script-metadata/#inline-script-metadata) for dependencies.
This eliminates the need for \`requirements.txt\` or virtual environments. For example:

\`\`\`python
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "httpx",
#   "pandas",
# ]
# ///
\`\`\`

[![uv - Python package and project management | Inline Script Metadata (28 min)](https://i.ytimg.com/vi_webp/igWlYl3asKw/sddefault.webp)](https://youtu.be/igWlYl3asKw?t=1240)

<!-- Assessment: Share output of \`uv run --with httpie -- https https://httpbin.org/get?email={email}\` -->
<!-- Assessment: Share output of \`uvx markitdown {email}.pdf\` -->
<!-- Assessment: Share output of \`uv ruff format script.py\` -->
`;var pe=`## Editor: VS Code

Your editor is the most important tool in your arsenal. That's where you'll spend most of your time. Make sure you're comfortable with it.

[**Visual Studio Code**](https://code.visualstudio.com/) is, _by far_, the most popular code editor today. According to the [2025 StackOverflow Survey](https://survey.stackoverflow.co/2025/technology#1-dev-id-es) ~75% of developers use it. We recommend you learn it well. Even if you use another editor, you'll be working with others who use it, and it's a good idea to have some exposure.

Watch these introductory videos (35 min) from the [Visual Studio Docs](https://code.visualstudio.com/docs) to get started:

- [Getting Started](https://code.visualstudio.com/docs/introvideos/basics): Set up and learn the basics of Visual Studio Code. (7 min)
- [Code Editing](https://code.visualstudio.com/docs/introvideos/codeediting): Learn how to edit and run code in VS Code. (3 min)
- [Productivity Tips](https://code.visualstudio.com/docs/introvideos/productivity): Become a VS Code power user with these productivity tips. (4 min)
- [Personalize](https://code.visualstudio.com/docs/introvideos/configure): Personalize VS Code to make it yours with themes. (2 min)
- [Extensions](https://code.visualstudio.com/docs/introvideos/extend): Add features, themes, and more to VS Code with extensions! (4 min)
- [Debugging](https://code.visualstudio.com/docs/introvideos/debugging): Get started with debugging in VS Code. (6 min)
- [Version Control](https://code.visualstudio.com/docs/introvideos/versioncontrol): Learn how to use Git version control in VS Code. (3 min)
- [Customize](https://code.visualstudio.com/docs/introvideos/customize): Learn how to customize your settings and keyboard shortcuts in VS Code. (6 min)
`;import{html as _,render as ro}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var he=(o,i)=>`${o} ${o==1?"mark":"marks"}`+(i===void 0?"":` \xB7 Bonus: ${i} ${i==1?"mark":"marks"}`);function fe(o,i){let t=_`<ol class="mt-3">
    ${o.map(({id:m,title:r,weight:e,bonus:a})=>_`<li><a href="#h${m}">${r}</a> (${he(e,a)})</li>`)}
  </ol>`,l=[_`<h1 class="display-6">Questions</h1>`,t,...o.map(({id:m,title:r,weight:e,bonus:a,bonusMessage:c,question:n,help:s},d)=>(s&&!Array.isArray(s)&&(s=[s]),_`
        <details class="card my-5" data-question="${m}" id="h${m}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${d+1}</span>
            <span class="flex-grow-1">${r} (${he(e,a)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${a===void 0?"":_`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${c||(a?_`Students who attempted it will receive <strong>${a} bonus ${a==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:_`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${s?s.map(u=>_`<div class="card-body border-bottom">${u}</div>`):""}
          <div class="card-body">${n}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${m}">Check</button>
          </div>
        </details>
      `))],p={index:t,questions:l};for(let[m,r]of i)ro(p[r],m)}import{unsafeHTML as lo}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as co}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var ge="https://tds.s-anand.net",be=o=>o&&!o.match(/^(https?|mailto):/),uo=new co({renderer:{image(o,i,t){return be(o)&&(o=`${ge}/${o}`),`<img src="${o}" alt="${t}" ${i?`title="${i}"`:""} class="img-fluid" loading="lazy">`},link(o,i,t){return be(o)&&(o=`${ge}/${o.endsWith(".md")?`#/${o.replace(/\.md$/,"")}`:o}`),`<a href="${o}" ${i?`title="${i}"`:""} target="_blank">${t}</a>`}}}),O=o=>lo(uo.parse(o));var ye=`## AI Editor: GitHub Copilot

AI Code Editors like [GitHub Copilot](https://github.com/features/copilot), [Cursor](https://www.cursor.com/), [Windsurf](http://windsurf.com/), [Roo Code](https://roocode.com/), [Cline](https://cline.bot/), [Continue.dev](https://www.continue.dev/), etc. use LLMs to help you write code faster.

Most are built on top of [VS Code](vscode.md). These are now a standard tool in every developer's toolkit.

[GitHub Copilot](https://github.com/features/copilot) is [free](https://github.com/features/copilot/plans) (as of May 2025) for 2,000 completions and 50 chats.

[![Getting started with GitHub Copilot | Tutorial (11 min)](https://i.ytimg.com/vi_webp/n0NlxUyA7FI/sddefault.webp)](https://youtu.be/n0NlxUyA7FI)

You should learn about:

- [Code Suggestions](https://docs.github.com/en/enterprise-cloud@latest/copilot/using-github-copilot/using-github-copilot-code-suggestions-in-your-editor), which is a basic feature.
- [Using Chat](https://docs.github.com/en/copilot/github-copilot-chat/using-github-copilot-chat-in-your-ide), which lets you code in natural language.
- [Changing the chat model](https://docs.github.com/en/copilot/using-github-copilot/ai-models/changing-the-ai-model-for-copilot-chat). The free version includes Claude 3.5 Sonnet, a good coding model.
- [Prompts](https://docs.github.com/en/copilot/copilot-chat-cookbook) to understand how people use AI code editors.
`;var we=`## LLM CLI: llm

[\`llm\`](https://pypi.org/project/llm) is a command-line utility for interacting with large language models\u2014simplifying prompts, managing models and plugins, logging every conversation, and extracting structured data for pipelines.

[![Language models on the command-line w/ Simon Willison](https://i.ytimg.com/vi_webp/QUXQNi6jQ30/sddefault.webp)](https://youtu.be/QUXQNi6jQ30?t=100)

### Basic Usage

[Install llm](https://github.com/simonw/llm#installation). Then set up your [\`OPENAI_API_KEY\`](https://platform.openai.com/api-keys) environment variable. See [Getting started](https://github.com/simonw/llm?tab=readme-ov-file#getting-started).

**TDS Students**: See [Large Language Models](large-language-models.md) for instructions on how to get and use \`OPENAI_API_KEY\`.

\`\`\`bash
# Run a simple prompt
llm 'five great names for a pet pelican'

# Continue a conversation
llm -c 'now do walruses'

# Start a memory-aware chat session
llm chat

# Specify a model
llm -m gpt-4.1-nano 'Summarize tomorrow\u2019s meeting agenda'

# Extract JSON output
llm 'List the top 5 Python viz libraries with descriptions' \\
  --schema-multi 'name,description'
\`\`\`

Or use llm without installation using [\`uvx\`](uv.md):

\`\`\`bash
# Run llm via uvx without any prior installation
uvx llm 'Translate "Hello, world" into Japanese'

# Specify a model
uvx llm -m gpt-4.1-nano 'Draft a 200-word blog post on data ethics'

# Use structured JSON output
uvx llm 'List the top 5 programming languages in 2025 with their release years' \\
  --schema-multi 'rank,language,release_year'
\`\`\`

### Key Features

- **Interactive prompts**: \`llm '\u2026'\` \u2014 Fast shell access to any LLM.
- **Conversational flow**: \`-c '\u2026'\` \u2014 Continue context across prompts.
- **Model switching**: \`-m MODEL\` \u2014 Use OpenAI, Anthropic, local models, and more.
- **Structured output**: \`llm json\` \u2014 Produce JSON for automation.
- **Logging & history**: \`llm logs path\` \u2014 Persist every prompt/response in SQLite.
- **Web UI**: \`datasette "$(llm logs path)"\` \u2014 Browse your entire history with Datasette.
- **Persistent chat**: \`llm chat\` \u2014 Keep the model in memory across multiple interactions.
- **Plugin ecosystem**: \`llm install PLUGIN\` \u2014 Add support for new models, data sources, or workflows. ([Language models on the command-line - Simon Willison's Weblog](https://simonwillison.net/2024/Jun/17/cli-language-models/?utm_source=chatgpt.com))

### Practical Uses

- **Automated coding**. Generate code scaffolding, review helpers, or utilities on demand. For example, after running\`llm install llm-cmd\`, run \`llm cmd 'Undo the last git commit'\`. Inspired by [Simon\u2019s post on using LLMs for rapid tool building](https://simonwillison.net/2025/Mar/11/using-llms-for-code/).
- **Transcript processing**. Summarize YouTube or podcast transcripts using Gemini. See [Putting Gemini 2.5 Pro through its paces](https://www.macstories.net/mac/llm-youtube-transcripts-with-claude-and-gemini-in-shortcuts/).
- **Commit messages**. Turn diffs into descriptive commit messages, e.g. \`git diff | llm 'Write a concise git commit message explaining these changes'\`.
- **Data extraction**. Convert free-text into structured JSON for automation. [Structured data extraction from unstructured content using LLM schemas](https://simonwillison.net/2025/Feb/28/llm-schemas/).
`;async function ts(o,i){let t=[{...await Promise.resolve().then(()=>(xe(),ve)).then(l=>l.default({user:o,weight:.25})),help:O(pe)},{...await Promise.resolve().then(()=>(Ce(),Se)).then(l=>l.default({user:o,weight:.25})),help:O(ye)},{...await Promise.resolve().then(()=>(Be(),Ue)).then(l=>l.default({user:o,weight:.75})),help:O(me)},{...await Promise.resolve().then(()=>(We(),ze)).then(l=>l.default({user:o,weight:.5})),help:O(le)},{...await Promise.resolve().then(()=>(Fe(),He)).then(l=>l.default({user:o,weight:.25})),help:O(ce)},{...await Promise.resolve().then(()=>(Ke(),Xe)).then(l=>l.default({user:o,weight:.25})),help:null},{...await Promise.resolve().then(()=>(tt(),et)).then(l=>l.default({user:o,weight:.5})),help:O(se)},{...await Promise.resolve().then(()=>(at(),nt)).then(l=>l.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(it(),st)).then(l=>l.default({user:o,weight:.25})),help:O(re)},{...await Promise.resolve().then(()=>(ct(),lt)).then(l=>l.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(pt(),mt)).then(l=>l.default({user:o,weight:.75})),help:null},{...await Promise.resolve().then(()=>(gt(),ft)).then(l=>l.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(vt(),wt)).then(l=>l.default({user:o,weight:.5})),help:O(ae)},{...await Promise.resolve().then(()=>($t(),Ct)).then(l=>l.default({user:o,weight:.75})),help:O(ue)},{...await Promise.resolve().then(()=>(At(),kt)).then(l=>l.default({user:o,weight:.5})),help:O(ie)},{...await Promise.resolve().then(()=>(Ot(),Et)).then(l=>l.default({user:o,weight:.75})),help:O(ne)},{...await Promise.resolve().then(()=>(It(),Nt)).then(l=>l.default({user:o,weight:.5})),help:O(we)},{...await Promise.resolve().then(()=>(Mt(),qt)).then(l=>l.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(_t(),Dt)).then(l=>l.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(Gt(),Bt)).then(l=>l.default({user:o,weight:.75})),help:O(de)}];return fe(t,i),Object.fromEntries(t.map(({id:l,...p})=>[l,p]))}export{ts as questions};
