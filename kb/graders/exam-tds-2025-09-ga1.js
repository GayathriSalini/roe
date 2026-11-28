var Zt=Object.create;var X=Object.defineProperty;var eo=Object.getOwnPropertyDescriptor;var to=Object.getOwnPropertyNames;var oo=Object.getPrototypeOf,ao=Object.prototype.hasOwnProperty;var w=(o,i)=>()=>(o&&(i=o(o=0)),i);var j=(o,i)=>()=>(i||o((i={exports:{}}).exports,i),i.exports),S=(o,i)=>{for(var e in i)X(o,e,{get:i[e],enumerable:!0})},no=(o,i,e,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let p of to(i))!ao.call(o,p)&&p!==e&&X(o,p,{get:()=>i[p],enumerable:!(r=eo(i,p))||r.enumerable});return o};var A=(o,i,e)=>(e=o!=null?Zt(oo(o)):{},no(i||!o||!o.__esModule?X(e,"default",{value:o,enumerable:!0}):e,o));var ve={};S(ve,{default:()=>To});import{html as Co}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function To({weight:o=1}){let i="q-vs-code-version",e="VS Code Version",r=u=>u.match(/Version:\s*Code\s*(\d+\.\d+\.\d+)/)&&u.match(/OS Version:/),p=Co`
    <div class="mb-3">
      <p>
        Install and run Visual Studio Code. In your Terminal (or Command Prompt), type <code>code -s</code> and press
        Enter. Copy and paste the <em>entire output</em> below.
      </p>

      <label for="${i}" class="form-label">What is the output of <code>code -s</code>?</label>
      <textarea class="form-control" id="${i}" name="${i}" rows="3"></textarea>
    </div>
  `;return{id:i,title:e,weight:o,question:p,answer:r}}var xe=w(()=>{"use strict"});var Se={};S(Se,{default:()=>Ao});import{html as Eo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ao({weight:o=1}){let i="q-github-copilot",e="GitHub Copilot Extension",r=u=>{if(!u.trim().split(/\r?\n/).some(t=>/github\.copilot/i.test(t)))throw new Error("Extension github.copilot not found in your list");return!0},p=Eo`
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
  `;return{id:i,title:e,weight:o,question:p,answer:r}}var Ce=w(()=>{"use strict"});var Ee=j((Te,te)=>{(function(o,i,e){function r(t){var n=this,d=l();n.next=function(){var a=2091639*n.s0+n.c*23283064365386963e-26;return n.s0=n.s1,n.s1=n.s2,n.s2=a-(n.c=a|0)},n.c=1,n.s0=d(" "),n.s1=d(" "),n.s2=d(" "),n.s0-=d(t),n.s0<0&&(n.s0+=1),n.s1-=d(t),n.s1<0&&(n.s1+=1),n.s2-=d(t),n.s2<0&&(n.s2+=1),d=null}function p(t,n){return n.c=t.c,n.s0=t.s0,n.s1=t.s1,n.s2=t.s2,n}function u(t,n){var d=new r(t),a=n&&n.state,s=d.next;return s.int32=function(){return d.next()*4294967296|0},s.double=function(){return s()+(s()*2097152|0)*11102230246251565e-32},s.quick=s,a&&(typeof a=="object"&&p(a,d),s.state=function(){return p(d,{})}),s}function l(){var t=4022871197,n=function(d){d=String(d);for(var a=0;a<d.length;a++){t+=d.charCodeAt(a);var s=.02519603282416938*t;t=s>>>0,s-=t,s*=t,t=s>>>0,s-=t,t+=s*4294967296}return(t>>>0)*23283064365386963e-26};return n}i&&i.exports?i.exports=u:e&&e.amd?e(function(){return u}):this.alea=u})(Te,typeof te=="object"&&te,typeof define=="function"&&define)});var $e=j((Ae,oe)=>{(function(o,i,e){function r(l){var t=this,n="";t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var a=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^a^a>>>8},l===(l|0)?t.x=l:n+=l;for(var d=0;d<n.length+64;d++)t.x^=n.charCodeAt(d)|0,t.next()}function p(l,t){return t.x=l.x,t.y=l.y,t.z=l.z,t.w=l.w,t}function u(l,t){var n=new r(l),d=t&&t.state,a=function(){return(n.next()>>>0)/4294967296};return a.double=function(){do var s=n.next()>>>11,m=(n.next()>>>0)/4294967296,c=(s+m)/(1<<21);while(c===0);return c},a.int32=n.next,a.quick=a,d&&(typeof d=="object"&&p(d,n),a.state=function(){return p(n,{})}),a}i&&i.exports?i.exports=u:e&&e.amd?e(function(){return u}):this.xor128=u})(Ae,typeof oe=="object"&&oe,typeof define=="function"&&define)});var Oe=j((ke,ae)=>{(function(o,i,e){function r(l){var t=this,n="";t.next=function(){var a=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^(a^a<<1))|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,l===(l|0)?t.x=l:n+=l;for(var d=0;d<n.length+64;d++)t.x^=n.charCodeAt(d)|0,d==n.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function p(l,t){return t.x=l.x,t.y=l.y,t.z=l.z,t.w=l.w,t.v=l.v,t.d=l.d,t}function u(l,t){var n=new r(l),d=t&&t.state,a=function(){return(n.next()>>>0)/4294967296};return a.double=function(){do var s=n.next()>>>11,m=(n.next()>>>0)/4294967296,c=(s+m)/(1<<21);while(c===0);return c},a.int32=n.next,a.quick=a,d&&(typeof d=="object"&&p(d,n),a.state=function(){return p(n,{})}),a}i&&i.exports?i.exports=u:e&&e.amd?e(function(){return u}):this.xorwow=u})(ke,typeof ae=="object"&&ae,typeof define=="function"&&define)});var Pe=j((Ie,ne)=>{(function(o,i,e){function r(l){var t=this;t.next=function(){var d=t.x,a=t.i,s,m,c;return s=d[a],s^=s>>>7,m=s^s<<24,s=d[a+1&7],m^=s^s>>>10,s=d[a+3&7],m^=s^s>>>3,s=d[a+4&7],m^=s^s<<7,s=d[a+7&7],s=s^s<<13,m^=s^s<<9,d[a]=m,t.i=a+1&7,m};function n(d,a){var s,m,c=[];if(a===(a|0))m=c[0]=a;else for(a=""+a,s=0;s<a.length;++s)c[s&7]=c[s&7]<<15^a.charCodeAt(s)+c[s+1&7]<<13;for(;c.length<8;)c.push(0);for(s=0;s<8&&c[s]===0;++s);for(s==8?m=c[7]=-1:m=c[s],d.x=c,d.i=0,s=256;s>0;--s)d.next()}n(t,l)}function p(l,t){return t.x=l.x.slice(),t.i=l.i,t}function u(l,t){l==null&&(l=+new Date);var n=new r(l),d=t&&t.state,a=function(){return(n.next()>>>0)/4294967296};return a.double=function(){do var s=n.next()>>>11,m=(n.next()>>>0)/4294967296,c=(s+m)/(1<<21);while(c===0);return c},a.int32=n.next,a.quick=a,d&&(d.x&&p(d,n),a.state=function(){return p(n,{})}),a}i&&i.exports?i.exports=u:e&&e.amd?e(function(){return u}):this.xorshift7=u})(Ie,typeof ne=="object"&&ne,typeof define=="function"&&define)});var Re=j((Ne,se)=>{(function(o,i,e){function r(l){var t=this;t.next=function(){var d=t.w,a=t.X,s=t.i,m,c;return t.w=d=d+1640531527|0,c=a[s+34&127],m=a[s=s+1&127],c^=c<<13,m^=m<<17,c^=c>>>15,m^=m>>>12,c=a[s]=c^m,t.i=s,c+(d^d>>>16)|0};function n(d,a){var s,m,c,h,f,b=[],$=128;for(a===(a|0)?(m=a,a=null):(a=a+"\0",m=0,$=Math.max($,a.length)),c=0,h=-32;h<$;++h)a&&(m^=a.charCodeAt((h+32)%a.length)),h===0&&(f=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,h>=0&&(f=f+1640531527|0,s=b[h&127]^=m+f,c=s==0?c+1:0);for(c>=128&&(b[(a&&a.length||0)&127]=-1),c=127,h=512;h>0;--h)m=b[c+34&127],s=b[c=c+1&127],m^=m<<13,s^=s<<17,m^=m>>>15,s^=s>>>12,b[c]=m^s;d.w=f,d.X=b,d.i=c}n(t,l)}function p(l,t){return t.i=l.i,t.w=l.w,t.X=l.X.slice(),t}function u(l,t){l==null&&(l=+new Date);var n=new r(l),d=t&&t.state,a=function(){return(n.next()>>>0)/4294967296};return a.double=function(){do var s=n.next()>>>11,m=(n.next()>>>0)/4294967296,c=(s+m)/(1<<21);while(c===0);return c},a.int32=n.next,a.quick=a,d&&(d.X&&p(d,n),a.state=function(){return p(n,{})}),a}i&&i.exports?i.exports=u:e&&e.amd?e(function(){return u}):this.xor4096=u})(Ne,typeof se=="object"&&se,typeof define=="function"&&define)});var Me=j((qe,ie)=>{(function(o,i,e){function r(l){var t=this,n="";t.next=function(){var a=t.b,s=t.c,m=t.d,c=t.a;return a=a<<25^a>>>7^s,s=s-m|0,m=m<<24^m>>>8^c,c=c-a|0,t.b=a=a<<20^a>>>12^s,t.c=s=s-m|0,t.d=m<<16^s>>>16^c,t.a=c-a|0},t.a=0,t.b=0,t.c=-1640531527,t.d=1367130551,l===Math.floor(l)?(t.a=l/4294967296|0,t.b=l|0):n+=l;for(var d=0;d<n.length+20;d++)t.b^=n.charCodeAt(d)|0,t.next()}function p(l,t){return t.a=l.a,t.b=l.b,t.c=l.c,t.d=l.d,t}function u(l,t){var n=new r(l),d=t&&t.state,a=function(){return(n.next()>>>0)/4294967296};return a.double=function(){do var s=n.next()>>>11,m=(n.next()>>>0)/4294967296,c=(s+m)/(1<<21);while(c===0);return c},a.int32=n.next,a.quick=a,d&&(typeof d=="object"&&p(d,n),a.state=function(){return p(n,{})}),a}i&&i.exports?i.exports=u:e&&e.amd?e(function(){return u}):this.tychei=u})(qe,typeof ie=="object"&&ie,typeof define=="function"&&define)});var je=j(()=>{});var _e=j((Le,Y)=>{(function(o,i,e){var r=256,p=6,u=52,l="random",t=e.pow(r,p),n=e.pow(2,u),d=n*2,a=r-1,s;function m(g,y,O){var E=[];y=y==!0?{entropy:!0}:y||{};var C=b(f(y.entropy?[g,x(i)]:g??$(),3),E),I=new c(E),N=function(){for(var P=I.g(p),M=t,R=0;P<n;)P=(P+R)*r,M*=r,R=I.g(1);for(;P>=d;)P/=2,M/=2,R>>>=1;return(P+R)/M};return N.int32=function(){return I.g(4)|0},N.quick=function(){return I.g(4)/4294967296},N.double=N,b(x(I.S),i),(y.pass||O||function(P,M,R,_){return _&&(_.S&&h(_,I),P.state=function(){return h(I,{})}),R?(e[l]=P,M):P})(N,C,"global"in y?y.global:this==e,y.state)}function c(g){var y,O=g.length,E=this,C=0,I=E.i=E.j=0,N=E.S=[];for(O||(g=[O++]);C<r;)N[C]=C++;for(C=0;C<r;C++)N[C]=N[I=a&I+g[C%O]+(y=N[C])],N[I]=y;(E.g=function(P){for(var M,R=0,_=E.i,F=E.j,H=E.S;P--;)M=H[_=a&_+1],R=R*r+H[a&(H[_]=H[F=a&F+M])+(H[F]=M)];return E.i=_,E.j=F,R})(r)}function h(g,y){return y.i=g.i,y.j=g.j,y.S=g.S.slice(),y}function f(g,y){var O=[],E=typeof g,C;if(y&&E=="object")for(C in g)try{O.push(f(g[C],y-1))}catch{}return O.length?O:E=="string"?g:g+"\0"}function b(g,y){for(var O=g+"",E,C=0;C<O.length;)y[a&C]=a&(E^=y[a&C]*19)+O.charCodeAt(C++);return x(y)}function $(){try{var g;return s&&(g=s.randomBytes)?g=g(r):(g=new Uint8Array(r),(o.crypto||o.msCrypto).getRandomValues(g)),x(g)}catch{var y=o.navigator,O=y&&y.plugins;return[+new Date,o,O,o.screen,x(i)]}}function x(g){return String.fromCharCode.apply(0,g)}if(b(e.random(),i),typeof Y=="object"&&Y.exports){Y.exports=m;try{s=je()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+l]=m})(typeof self<"u"?self:Le,[],Math)});var T=j((en,De)=>{var $o=Ee(),ko=$e(),Oo=Oe(),Io=Pe(),Po=Re(),No=Me(),U=_e();U.alea=$o;U.xor128=ko;U.xorwow=Oo;U.xorshift7=Io;U.xor4096=Po;U.tychei=No;De.exports=U});var Ue={};S(Ue,{default:()=>qo});import{html as Ro}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function qo({user:o,weight:i=1}){let e="q-uv-http-post",r="POST HTTP requests with uv",p=(0,Be.default)(`${o.email}#${e}`),u="0123456789abcdef",l="";for(let d=0;d<8;d++)l+=u[Math.floor(p()*u.length)];let t=d=>{let a=JSON.parse(d);return a.headers?.Host=="httpbin.org"&&a.json?.email===o.email&&a.json?.request_id===l},n=Ro`
    <div class="mb-3">
      <h4>Case Study: eShopCo API Health Check</h4>
      <p>
        As part of eShopCo’s CLI health suite, you must POST a JSON payload to
        <code>https://httpbin.org/post</code> containing your <code>email</code> and a unique <code>request_id</code>.
        We’ll verify that the server echoes it back correctly.
      </p>
      <p>Run in your terminal:</p>
      <pre><code>uv run --with httpie -- http --json POST https://httpbin.org/post email=${o.email} request_id=${l}</code></pre>
      <p>
        HTTPie returns a JSON object; your payload appears under the
        <code>json</code> field.
      </p>
      <label for="${e}" class="form-label"> Paste the <strong>full</strong> response: </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:n,answer:t}}var Be,Ge=w(()=>{"use strict";Be=A(T(),1)});function k(o,i){let e=URL.createObjectURL(o),r=document.createElement("a");r.href=e,r.download=i,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(e)}var L=w(()=>{"use strict"});async function q(o){let e=new TextEncoder().encode(o),r=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(r)).map(l=>l.toString(16).padStart(2,"0")).join("")}var J=w(()=>{"use strict"});function W(o){return Array.from({length:Math.floor(o()*10)+1},()=>Q[Math.floor(o()*Q.length)]).join("")}function B(o,i){return Array.from({length:o},()=>{let e=i();return e<.8?Q[Math.floor(e/.8*Q.length)]:e<.99?" ":`
`})}var Q,G=w(()=>{"use strict";Q="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var We={};S(We,{default:()=>_o});import{html as Mo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{format as jo}from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/+esm";import Lo from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/plugins/markdown.mjs";async function _o({user:o,weight:i=1}){let e="q-npx-prettier",r="Run command with npx",p=["#  Badly  Formatted  Markdown    ","","*  This is an uneven list","* With inconsistent spacing","   *    And weird indentation","",">This quote has no space",">   This one has too many",""].join(`
`),u=(0,Je.default)(`${o.email}#${e}`),l=p+`
`+B(300,u).join(""),t=new Blob([l],{type:"text/markdown"}),n=await jo(l,{parser:"markdown",plugins:[Lo]}),d=await q(n),a=m=>m.trim().split(/\s+/).at(0)===d,s=Mo`
    <div class="mb-3">
      <p>Let's make sure you know how to use <code>npx</code> and <code>prettier</code>.</p>
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>k(t,"README.md")}>
          README.md</button
        >. In the directory where you downloaded it, make sure it is called <code>README.md</code>, and run
        <code>npx -y prettier@3.4.2 README.md | sha256sum</code>.
      </p>

      <label for="${e}" class="form-label">What is the output of the command?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:s,answer:a}}var Je,He=w(()=>{"use strict";Je=A(T(),1);L();J();G()});var Ve={};S(Ve,{default:()=>Bo});import{html as Do}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Bo({user:o,weight:i=1}){let e="q-use-google-sheets",r="Use Google Sheets",p=(0,ze.default)(`${o.email}#${e}`),u=Math.floor(p()*16),l=Math.floor(p()*16),t=Array.from({length:10},(d,a)=>u+a*l).reduce((d,a)=>d+a,0),n=Do`
    <div class="mb-3">
      <p>
        Let's make sure you can write formulas in Google Sheets. Type this formula into Google Sheets. (It won't work in
        Excel)
      </p>
      <pre><code class="language-excel">=SUM(ARRAY_CONSTRAIN(SEQUENCE(100, 100, ${u}, ${l}), 1, 10))</code></pre>

      <label for="${e}" class="form-label">What is the result?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:n,answer:t}}var ze,Fe=w(()=>{"use strict";ze=A(T(),1)});var Xe={};S(Xe,{default:()=>Go});import{html as Uo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{default as Ye}from"https://cdn.jsdelivr.net/npm/lodash@4/+esm";async function Go({user:o,weight:i=1}){let e="q-use-excel",r="Use Excel",p=(0,Qe.default)(`${o.email}#${e}`),u=[10,9,13,2,11,8,16,14,7,15,5,4,6,1,3,12],l=Array.from({length:16},()=>Math.floor(p()*16)),t=Math.floor(p()*16)+1,n=l.map((c,h)=>({value:c,index:h})),a=Ye.sortBy(n,c=>u[c.index]).map(c=>c.value).slice(0,t),s=Ye.sum(a),m=Uo`
    <div class="mb-3">
      <p>Let's make sure you can write formulas in Excel. Type this formula into Excel.</p>
      <p>Note: <strong>This will ONLY work in Office 365.</strong></p>

      <pre><code class="language-excel">=SUM(TAKE(SORTBY({${l.join(",")}}, {${u.join(",")}}), 1, ${t}))</code></pre>

      <label for="${e}" class="form-label">What is the result?</label>
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">
        Note: If you get <code>#NAME?</code> you have the wrong version of Excel. Find a friend for whom this works.
      </p>
    </div>
  `;return{id:e,title:r,weight:i,question:m,answer:s}}var Qe,Ke=w(()=>{"use strict";Qe=A(T(),1)});var et={};S(et,{default:()=>Wo});import{html as Jo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Wo({user:o,weight:i=1}){let e="q-use-devtools",r="Use DevTools",u=(0,Ze.default)(`${o.email}#${e}`)().toString(36).slice(-10),l=Jo`
    <div class="mb-3">
      <input type="hidden" value="${u}" />
      <p>Just above this paragraph, there's a hidden input with a secret value.</p>

      <label for="${e}" class="form-label">What is the value in the hidden input?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:l,answer:u}}var Ze,tt=w(()=>{"use strict";Ze=A(T(),1)});var at={};S(at,{default:()=>zo});import{html as Ho}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function zo({user:o,weight:i=1}){let e="q-count-weekends",r="Count Weekend Days",p=(0,ot.default)(`${o.email}#${e}`),u=new Date("1980-01-01T00:00:00Z"),l=[Math.floor(p()*4e3),Math.floor(p()*4e3)+1e4].sort((s,m)=>s-m),[t,n]=l.map(s=>new Date(+u+s*864e5)),d=0;for(let s=new Date(t);s<=n;s.setDate(s.getDate()+1)){let m=s.getDay();(m===0||m===6)&&d++}let a=Ho`
    <div class="mb-3">
      <h4>Case Study: eShopCo Weekend Traffic Analysis</h4>
      <p>
        You’re analyzing a date range of user activity for eShopCo’s web portal. To allocate weekend support staff, you
        need to know how many weekend days (Saturdays and Sundays) fall within the interval below.
      </p>
      <p>
        Date range: <strong>${t.toISOString().split("T")[0]}</strong> to
        <strong>${n.toISOString().split("T")[0]}</strong> (inclusive)
      </p>
      <label for="${e}" class="form-label"> How many weekend days are in this range? </label>
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">Weekends = Saturdays and Sundays. Count both endpoints.</p>
    </div>
  `;return{id:e,title:r,weight:i,question:a,answer:s=>Number(s.trim())===d}}var ot,nt=w(()=>{"use strict";ot=A(T(),1)});var st={};S(st,{default:()=>Yo});import Vo from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Fo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Yo({user:o,weight:i=1}){let e="q-extract-json-zip",r="Extract JSON from a ZIP",p=(await q(`${o.email}#${e}`)).slice(-5),u=d=>d.trim()===p,l=new Vo;l.file("sales.json",JSON.stringify({month:"2025-04",region:"APAC",total_sales:p}));let t=await l.generateAsync({type:"blob"}),n=Fo`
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
          @click=${()=>k(t,"monthly_sales.zip")}
        >
          monthly_sales.zip
        </button>
      </p>
      <p>Inside you’ll find <code>sales.json</code>, structured like:</p>
      <pre><code class="language-json">
{"{ month: "YYYY-MM", region: "RegionName", total_sales: number }"}
      </code></pre>
      <p>Confirm that the <code>total_sales</code> field matches our encrypted reference.</p>
      <label for="${e}" class="form-label">
        What is the value of <code>total_sales</code> in <code>sales.json</code>?
      </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:n,answer:u}}var it=w(()=>{"use strict";L();J()});var lt={};S(lt,{default:()=>Xo});import{html as Qo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Xo({user:o,weight:i=1}){let e="q-sort-filter-json",r="Sort and Filter a JSON Product Catalog",p=(0,rt.default)(`${o.email}#${e}`),u=h=>h[Math.floor(p()*h.length)],l=["Electronics","Apparel","Books","Home","Toys"],t=["Super","Ultra","Eco","Smart","Deluxe","Mini","Pro"],n=["Widget","Gadget","Device","Kit","Set","Tool","Item"],d=Array.from({length:100},()=>({category:u(l),price:Number((20+p()*180).toFixed(2)),name:`${u(t)} ${u(n)}`})),a=Number((50+p()*100).toFixed(2)),s=d.filter(h=>h.price>=a).sort((h,f)=>h.category.localeCompare(f.category)||f.price-h.price||h.name.localeCompare(f.name)),m=h=>{let f=JSON.parse(h);if(f.length!==s.length)throw new Error("Array length mismatch");return f.every((b,$)=>b.category===s[$].category&&b.price===s[$].price&&b.name===s[$].name)},c=Qo`
    <div class="mb-3">
      <p>
        You’re auditing an e-commerce catalog. Below is a JSON array of
        <strong>100</strong> products. Each has a <code>category</code>, <code>price</code>, and <code>name</code>.
      </p>
      <ol>
        <li>Filter out any product with <code>price &lt; ${a.toFixed(2)}</code>.</li>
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
${JSON.stringify(d)}
      </code></pre>
      <label for="${e}" class="form-label"> Sorted &amp; filtered JSON: </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:c,answer:m}}var rt,ct=w(()=>{"use strict";rt=A(T(),1)});var ut={};S(ut,{default:()=>Zo});import{html as Ko}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Zo({user:o,weight:i=1.5}){let e="q-multi-cursor-json",r="Multi-cursor edits to convert to JSON",p=(0,dt.default)(`${o.email}#${e}`),u=Object.fromEntries(Array.from({length:100},()=>[W(p),W(p)])),l=Object.entries(u).map(([d,a])=>`${d}=${a}`).join(`
`),t=await q(JSON.stringify(u)),n=Ko`
    <p>
      Download
      <button
        class="btn btn-sm btn-outline-primary"
        type="button"
        @click=${()=>k(new Blob([l],{type:"text/plain"}),`${e}.txt`)}
      >
        ${e}.txt
      </button>
      and use <a href="https://youtu.be/4lssq0zYxv0">multi-cursors</a> and convert it into a single JSON object, where
      <code>key=value</code> pairs are converted into <code>{key: value, key: value, ...}</code>.
    </p>
    <div class="mb-3">
      <label for="${e}" class="form-label"
        >What's the result when you paste the JSON at
        <a href="https://tools-in-data-science.pages.dev/jsonhash">tools-in-data-science.pages.dev/jsonhash</a> and
        click the Hash button?</label
      >
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:n,answer:t}}var dt,mt=w(()=>{"use strict";dt=A(T(),1);L();J();G()});var ft={};S(ft,{default:()=>ea});import{html as pt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ea({user:o,weight:i=1}){let e="q-css-selectors-sum",r="CSS: Featured-Sale Discount Sum",p=(0,ht.default)(`${o.email}#${e}`),u=20,l=["featured sale","sale featured","sale","featured","on-sale","featured new","sale vip","featured sale vip","vip sale","new"],t=Array.from({length:u},()=>l[Math.floor(p()*l.length)]),n=Array.from({length:u},()=>Math.floor(p()*46)+5),d=n.filter((s,m)=>{let c=t[m].split(/\s+/);return c.includes("featured")&&c.includes("sale")}).reduce((s,m)=>s+m,0),a=pt`
    <div class="mb-3">
      <h4>Case Study: eShopCo Promotional Audit</h4>
      <p>
        eShopCo wants to verify that all <em>featured sale</em> products are correctly tagged in the front-end. Inspect
        the hidden product list below—each <code>&lt;li&gt;</code> represents a product with its promotional classes and
        a <code>data-discount</code> (percentage).
      </p>
      <ul class="products d-none">
        ${t.map((s,m)=>pt`<li class="${s}" data-discount="${n[m]}"></li>`)}
      </ul>
      <p>
        Using a single CSS selector that targets elements with both
        <code>featured</code> and <code>sale</code> classes, calculate the <strong>sum</strong> of their
        <code>data-discount</code> values.
      </p>
      <label for="${e}" class="form-label"> Sum of discounts on <code>.featured.sale</code> items: </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:a,answer:s=>Number(s.trim())===d}}var ht,gt=w(()=>{"use strict";ht=A(T(),1)});var wt={};S(wt,{default:()=>ia});import ta from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as oa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function na(o){let i=[];for(let e=0;e<o.length;e++)i.push(aa[o[e]]);return new Uint8Array(i)}function sa(o,i=!0){let e=i?65279:65534,r=new ArrayBuffer((o.length+1)*2),p=new DataView(r);p.setUint16(0,e,i);for(let u=0;u<o.length;u++)p.setUint16((u+1)*2,o.charCodeAt(u),i);return r}async function ia({user:o,weight:i=1}){let e="q-unicode-data",r="Process files with different encodings",p=(0,yt.default)(`${o.email}#${e}`),u=Object.values(bt),l=()=>Array.from({length:500},()=>Math.floor(p()*u.length)),[t,n,d]=[l(),l(),l()],a=t.map((x,g)=>`${u[x]},${g}`).join(`\r
`),s=n.map((x,g)=>`${u[x]},${g}`).join(`
`),m=d.map((x,g)=>`${u[x]}	${g}`).join(`
`),c=new Set(t.slice(0,3).map(x=>u[x])),h=new ta;h.file("data1.csv",na(`symbol,value\r
${a}`)),h.file("data2.csv",`symbol,value
${s}`),h.file("data3.txt",sa(`symbol	value
${m}`));let f=await h.generateAsync({type:"blob"}),b=t.reduce((x,g,y)=>x+(c.has(u[g])?y:0),0)+n.reduce((x,g,y)=>x+(c.has(u[g])?y:0),0)+d.reduce((x,g,y)=>x+(c.has(u[g])?y:0),0),$=oa`
    <div class="mb-3">
      <p>
        Download and process the files in
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>k(f,`${e}.zip`)}>
          ${e}.zip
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
        <code>${[...c].join(" OR ")}</code> across all three files.
      </p>
      <label for="${e}" class="form-label">What is the sum of all values associated with these symbols?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:$,answer:b}}var yt,bt,aa,vt=w(()=>{"use strict";yt=A(T(),1);L();bt={128:"\u20AC",130:"\u201A",131:"\u0192",132:"\u201E",133:"\u2026",134:"\u2020",135:"\u2021",136:"\u02C6",137:"\u2030",138:"\u0160",139:"\u2039",140:"\u0152",142:"\u017D",145:"\u2018",146:"\u2019",147:"\u201C",148:"\u201D",149:"\u2022",150:"\u2013",151:"\u2014",152:"\u02DC",153:"\u2122",154:"\u0161",155:"\u203A",156:"\u0153",158:"\u017E",159:"\u0178"},aa=(()=>{let o={};for(let i=0;i<=127;i++)o[String.fromCharCode(i)]=i;for(let[i,e]of Object.entries(bt))o[e]=i;for(let i=160;i<=255;i++){let e=String.fromCharCode(i);o[e]=i}return o})()});var xt={};S(xt,{default:()=>la});import{html as ra}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function la({user:o,weight:i=1}){let e="q-use-github",r="Use GitHub",p=async l=>{if(!new URL(l).hostname.includes("raw.githubusercontent.com"))throw new Error("URL should be https://raw.githubusercontent.com/...");let n=await fetch(l).then(d=>d.json());if(n.email!==o.email)throw new Error(`${JSON.stringify(n)} does not match {"email": "${o.email}"}`);return!0},u=ra`
    <div class="mb-3">
      <p>
        Let's make sure you know how to use GitHub.
        <a href="https://github.com/join">Create a GitHub account</a> if you don't have one. Create a new public
        repository. Commit a single JSON file called <code>email.json</code> with the value
        <code>{"email": "${o.email}"}</code> and push it.
      </p>
      <label for="${e}" class="form-label"
        >Enter the raw Github URL of <code>email.json</code> so we can verify it. (It will begin with
        <code>https://raw.githubusercontent.com/[GITHUB ID]/[REPO NAME]/...</code>.)</label
      >
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:u,answer:p}}var St=w(()=>{"use strict"});var Tt={};S(Tt,{default:()=>ua});import ca from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as da}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function re(o,i,e,r){for(let p=0;p<e;p++)o.splice(Math.floor(r()*(o.length+1)),0,i);return o}async function ua({user:o,weight:i=1}){let e="q-replace-across-files",r="Replace across files",p=(0,Ct.default)(`${o.email}#${e}`),u=new ca,l=[];for(let s=0;s<10;s++){let m=B(1e4,p);re(m," IITM ",10,p),re(m," iitm ",10,p),re(m," IITm ",10,p);let c=m.join("").split(`
`).map(h=>h.trim()).join(`
`)+`
`;l.push(c),u.file(`file${s}.txt`,c)}let t=await u.generateAsync({type:"blob"}),n=await q(l.join("").replace(/iitm/gi,"IIT Madras")),d=s=>s.trim().split(/\s+/).at(0)===n,a=da`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>k(t,`${e}.zip`)}>
          ${e}.zip
        </button>
        and unzip it into a new folder, then replace all "IITM" (in upper, lower, or mixed case) with "IIT Madras" in
        <strong>all files</strong>. Leave everything as-is - don't change the
        <a href="https://stackoverflow.com/a/39532890/100904">line endings</a>.
      </p>

      <label for="${e}" class="form-label">
        What does running <code>cat * | sha256sum</code> in that folder show in bash?
      </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:a,answer:d}}var Ct,Et=w(()=>{"use strict";Ct=A(T(),1);L();J();G()});var $t={};S($t,{default:()=>ha});import ma from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as pa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ha({user:o,weight:i=1}){let e="q-move-rename-files",r="Move and rename files",p=(0,At.default)(`${o.email}#${e}`),u=new ma,l=new Set;for(let m=0;m<3;m++){let c=W(p).toLowerCase();for(let h=0;h<10;h++){let f=`${W(p)}.txt`.toLowerCase();l.has(f)||(l.add(f),u.file(`${c}/${f}`,"x"))}}let t=await u.generateAsync({type:"blob"}),n=[...new Set([...l].map(m=>`${m.replace(/[0-9]/g,c=>(parseInt(c)+1)%10)}:x
`))].sort().join(""),d=await q(n),a=m=>m.trim().split(/\s+/).at(0)===d,s=pa`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>k(t,`${e}.zip`)}>
          ${e}.zip
        </button>
        and extract it. Use <code>mv</code> to move all files under folders into an empty folder. Then rename all files
        replacing each digit with the next. 1 becomes 2, 9 becomes 0, <code>a1b9c.txt</code> becomes
        <code>a2b0c.txt</code>.
      </p>

      <label for="${e}" class="form-label">
        What does running <code>grep . * | LC_ALL=C sort | sha256sum</code> in <code>bash</code> on that folder show?
      </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:s,answer:a}}var At,kt=w(()=>{"use strict";At=A(T(),1);L();J();G()});var Pt={};S(Pt,{default:()=>ya});import{html as Ot}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sumBy as fa}from"https://cdn.jsdelivr.net/npm/lodash-es@4/+esm";import ga from"https://esm.sh/@sqlite.org/sqlite-wasm@3.46.1-build3";async function ya({user:o,weight:i=1}){let e="q-sql-order-average",r="SQL: Average Order Value",p=(0,It.default)(`${o.email}#${e}`),u=["Shipped","shipped","SHIPPED","Pending","Cancelled","Processing"],l=Array.from({length:1e3},()=>{let c=u[Math.floor(p()*u.length)],h=Math.floor(p()*9)+1,f=Number((p()*99+1).toFixed(2));return{status:c,quantity:h,unit_price:f}}),t=await ga({printErr:console.error}),n=new t.oo1.DB;n.exec("CREATE TABLE orders (status TEXT, quantity INTEGER, unit_price FLOAT)");let d=n.prepare("INSERT INTO orders (status, quantity, unit_price) VALUES (?, ?, ?)");n.exec("BEGIN TRANSACTION");for(let c of l)d.bind([c.status,c.quantity,c.unit_price]).stepReset();n.exec("COMMIT"),d.finalize();let a=l.filter(c=>/shipped/i.test(c.status)),s=a.length>0?fa(a,c=>c.quantity*c.unit_price)/a.length:0,m=Ot`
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
          ${l.slice(0,5).map(c=>Ot` <tr>
                <td>${c.status}</td>
                <td>${c.quantity}</td>
                <td>${c.unit_price}</td>
              </tr>`)}
          <tr>
            <td colspan="3">…</td>
          </tr>
        </tbody>
      </table>
      <label for="${e}" class="form-label">
        Write the SQL query that returns the average order value for
        <code>shipped</code> orders (case-insensitive).
      </label>
      <textarea class="form-control font-monospace text-bg-dark" rows="4" id="${e}" name="${e}"></textarea>
    </div>
  `;return{id:e,title:r,weight:i,question:m,answer:c=>{let h=n.exec(c,{rowMode:"array"});if(!h.length||!h[0].length)throw new Error("Query returned no rows");let f=Number(h[0][0]);return Math.abs(f-s)<.01}}}var It,Nt=w(()=>{"use strict";It=A(T(),1)});var Rt,qt=w(()=>{"use strict";Rt=function(o,i){for(let e=o.length-1;e>0;e--){let r=Math.floor(i()*(e+1));[o[e],o[r]]=[o[r],o[e]]}return o}});var Lt={};S(Lt,{default:()=>ba});import{html as Mt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ba({user:o,weight:i=1}){let e="q-regex-email-validation",r="Regex email validation",p=(0,jt.default)(`${o.email}#${e}`),u=["john.doe@company.com","user123@domain.org","test.email@university.edu","info@startup.io","support@techfirm.net"],l=["notanemail","@company.com","user@","user@@company.com","user.company.com","user@.com",".user@company.com","user.@company.com"],t=u.slice(0,Math.floor(p()*3)+2),n=l.slice(0,Math.floor(p()*4)+2),d=Rt([...t,...n],p),a=t.length,s=Mt`
    <h2>User Registration System for CloudConnect Platform</h2>
    <p>
      <strong>CloudConnect Platform</strong> is a SaaS company that provides cloud-based collaboration tools for remote
      teams. The platform has over 100,000 users worldwide, and maintaining data quality is crucial for effective
      communication, billing accuracy, and user experience.
    </p>
    <p>
      The development team is implementing a robust user registration system that must validate email addresses before
      account creation. Email validation is critical because:
    </p>
    <ul>
      <li>
        <strong>Account verification:</strong> Users need valid emails to confirm their accounts and reset passwords
      </li>
      <li>
        <strong>Communication reliability:</strong> Notifications, updates, and billing information must reach users
      </li>
      <li><strong>Security compliance:</strong> Invalid emails can indicate bot registrations or security threats</li>
      <li><strong>Data integrity:</strong> Clean email data improves marketing campaign effectiveness</li>
      <li><strong>Support efficiency:</strong> Valid contact information reduces customer support overhead</li>
    </ul>
    <p>
      The team needs a regex pattern that can quickly validate email formats during user registration, ensuring only
      legitimate email addresses are accepted while maintaining a smooth user experience.
    </p>

    <h2>Your Task</h2>
    <p>Below is a list of email addresses that users have attempted to register with:</p>
    <ul>
      ${d.map(m=>Mt`<li><code>${m}</code></li>`)}
    </ul>
    <div class="mb-3">
      <label for="${e}" class="form-label">
        How many of these email addresses are valid according to basic email format rules?
      </label>
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">
        Use regex or manual inspection to count valid email addresses. A valid email should have:
        <br />• Characters before the @ symbol (no leading/trailing dots) <br />• Exactly one @ symbol <br />• A domain
        with at least one dot <br />• Characters after the final dot (domain extension)
      </p>
    </div>
  `;return{id:e,title:r,weight:i,question:s,answer:a}}var jt,_t=w(()=>{"use strict";jt=A(T(),1);qt()});var Bt={};S(Bt,{default:()=>Sa});import wa from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as va}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function xa(o,i,e,r){for(let p=0;p<e;p++)o.splice(Math.floor(r()*(o.length+1)),0,i);return o}async function Sa({user:o,weight:i=1}){let e="q-compare-files",r="Compare files",p=(0,Dt.default)(`${o.email}#${e}`),u=B(5e4,p),l=[...u],t=Math.floor(p()*50)+5;xa(l,"NEW",t,p);let n=u.join("").split(`
`),d=l.join("").split(`
`),a=0;for(let f=0;f<Math.max(n.length,d.length);f++)n[f]!==d[f]&&a++;let s=a,m=new wa;m.file("a.txt",n.join(`
`)),m.file("b.txt",d.join(`
`));let c=await m.generateAsync({type:"blob"}),h=va`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>k(c,`${e}.zip`)}>
          ${e}.zip
        </button>
        and extract it. It has 2 nearly identical files, <code>a.txt</code> and <code>b.txt</code>, with the same number
        of lines.
      </p>

      <label for="${e}" class="form-label">
        How many lines are different between <code>a.txt</code> and <code>b.txt</code>?
      </label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:r,weight:i,question:h,answer:s}}var Dt,Ut=w(()=>{"use strict";Dt=A(T(),1);L();G()});var Jt={};S(Jt,{default:()=>Ea});import{html as Ca}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleVariance as Ta}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";async function Ea({user:o,weight:i=1.5}){let e="q-calculate-variance",r="Calculate variance",p=(0,Gt.default)(`${o.email}#${e}`),u=p()*50+25,l=Array.from({length:1e3},()=>{let a=u+(p()*40-20);return Math.floor(Math.max(0,a))}),t=Ta(l).toFixed(2),n=a=>{let s=parseFloat(a.trim());if(isNaN(s))throw new Error("Please enter a valid number");let m=.05,c=parseFloat(t);if(Math.abs(s-c)>m)throw new Error("Variance is not within expected range.");return!0},d=Ca`
    <h2>Quality Control Analytics for PrecisionParts Manufacturing</h2>
    <p>
      <strong>PrecisionParts Manufacturing</strong> is a leading supplier of precision-engineered components for the
      automotive and aerospace industries. Quality control is paramount in their operations, as even small variations in
      part dimensions can lead to product failures, costly recalls, and safety issues. The company has implemented a
      rigorous statistical process control system to monitor manufacturing consistency.
    </p>
    <p>
      The quality control team measures critical dimensions of manufactured parts throughout each production run. To
      ensure process stability, they need to calculate the variance of these measurements - a key statistical measure
      that indicates how much the individual measurements deviate from the average. High variance suggests the
      manufacturing process may be unstable and requires immediate attention.
    </p>
    <p>This variance analysis helps the team:</p>
    <ul>
      <li>
        <strong>Detect process drift:</strong> Sudden increases in variance can indicate machinery calibration issues or
        tool wear
      </li>
      <li>
        <strong>Maintain quality standards:</strong> Parts with high dimensional variance may not meet customer
        specifications
      </li>
      <li><strong>Predict maintenance needs:</strong> Variance trends can help schedule preventive maintenance</li>
      <li><strong>Optimize production parameters:</strong> Understanding variance helps fine-tune machine settings</li>
    </ul>

    <h2>Your Task</h2>
    <p>
      Download
      <button
        class="btn btn-sm btn-outline-primary"
        type="button"
        @click=${()=>k(new Blob([JSON.stringify(l)],{type:"application/json"}),`${e}.json`)}
      >
        ${e}.json
      </button>
      . It contains an array of ${l.length} measurements from the latest production run.
    </p>
    <div class="mb-3">
      <label for="${e}" class="form-label">What is the sample variance of these measurements?</label>
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">
        Calculate the <strong>sample variance</strong> (using N-1 denominator) using Python, Excel, or JavaScript. The
        data contains no missing values. Write the answer rounded to 2 decimal places, e.g. <code>123.45</code>.
      </p>
      <div class="alert alert-info">
        <small>
          <strong>Note:</strong> Sample variance uses N-1 in the denominator (Bessel's correction) to provide an
          unbiased estimate of the population variance. In Python, use <code>statistics.variance(data)</code>. In Excel,
          use <code>VAR.S()</code>.
        </small>
      </div>
    </div>
  `;return{id:e,title:r,weight:i,question:d,answer:t,checkAnswer:n}}var Gt,Wt=w(()=>{"use strict";Gt=A(T(),1);L()});var Vt={};S(Vt,{default:()=>$a});import{html as Ht}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import Aa from"https://esm.sh/@sqlite.org/sqlite-wasm@3.46.1-build3";async function $a({user:o,weight:i=1.5}){let e="q-sql-average-salary",r="SQL: Average salary by department",p=(0,zt.default)(`${o.email}#${e}`),u=["Engineering","Sales","Marketing","HR","Finance"],l=Array.from({length:500},()=>({employee_id:Math.floor(p()*1e4)+1e3,name:`Employee_${Math.floor(p()*1e3)}`,department:u[Math.floor(p()*u.length)],salary:Math.floor(p()*8e4)+4e4})),t=await Aa({printErr:console.error}),n=new t.oo1.DB;n.exec("CREATE TABLE employees (employee_id INTEGER, name TEXT, department TEXT, salary INTEGER)");let d=n.prepare("INSERT INTO employees (employee_id, name, department, salary) VALUES (?, ?, ?, ?)");n.exec("BEGIN TRANSACTION");for(let c of l)d.bind([c.employee_id,c.name,c.department,c.salary]).stepReset();n.exec("COMMIT"),d.finalize();let a={};u.forEach(c=>{let h=l.filter(f=>f.department===c);if(h.length>0){let f=h.reduce((b,$)=>b+$.salary,0)/h.length;a[c]=Math.round(f)}});let s=Ht`
    <h2>HR Analytics for GlobalTech Corporation</h2>
    <p>
      <strong>GlobalTech Corporation</strong> is a multinational technology company with over 10,000 employees across
      various departments. The Human Resources department is conducting a comprehensive compensation analysis to ensure
      pay equity, maintain competitive salary structures, and support budget planning for the upcoming fiscal year.
    </p>
    <p>The HR team needs to analyze salary distributions across different departments to:</p>
    <ul>
      <li><strong>Ensure fair compensation:</strong> Identify potential pay disparities between departments</li>
      <li><strong>Budget planning:</strong> Understand departmental payroll costs for resource allocation</li>
      <li><strong>Competitive benchmarking:</strong> Compare internal averages with industry standards</li>
      <li><strong>Strategic hiring:</strong> Set appropriate salary ranges for new positions</li>
      <li><strong>Performance reviews:</strong> Establish context for merit-based salary adjustments</li>
    </ul>
    <p>
      This analysis will help the executive team make informed decisions about compensation strategies, departmental
      budgets, and organizational restructuring while maintaining employee satisfaction and market competitiveness.
    </p>

    <h2>Your Task</h2>
    <p>
      There is an <code>employees</code> table in a SQLite database with columns <code>employee_id</code>,
      <code>name</code>, <code>department</code>, and <code>salary</code>. Each row represents an employee in the
      company.
    </p>
    <table class="table table-sm">
      <thead>
        <tr>
          <th>employee_id</th>
          <th>name</th>
          <th>department</th>
          <th>salary</th>
        </tr>
      </thead>
      <tbody>
        ${l.slice(0,5).map(c=>Ht`<tr>
              <td>${c.employee_id}</td>
              <td>${c.name}</td>
              <td>${c.department}</td>
              <td>${c.salary}</td>
            </tr>`)}
        <tr>
          <td colspan="4">...</td>
        </tr>
      </tbody>
    </table>
    <div class="mb-3">
      <label for="${e}" class="form-label">
        What is the average salary for each department? Write SQL to calculate it.</label
      >
      <textarea class="form-control font-monospace text-bg-dark" rows="6" id="${e}" name="${e}"></textarea>
      <p class="text-muted">
        Calculate the average salary for each department. Round the results to the nearest whole number. Order the
        results by department name alphabetically.
      </p>
    </div>
  `;return{id:e,title:r,weight:i,question:s,answer:c=>{try{let h=n.exec(c,{rowMode:"array"});if(!h||h.length===0)throw new Error("Query returned no results");let f={};h.forEach(b=>{b.length>=2&&(f[b[0]]=Math.round(Number(b[1])))});for(let b of u){if(!(b in f))throw new Error(`Missing department: ${b}`);let $=a[b],x=f[b];if(Math.abs(x-$)>5)throw new Error(`Average for ${b} is ${x}, expected around ${$}`)}return!0}catch(h){throw new Error(`SQL execution error: ${h.message}`)}}}}var zt,Ft=w(()=>{"use strict";zt=A(T(),1)});var Xt={};S(Xt,{default:()=>Ia});import{html as ka}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{loadPyodide as Oa}from"https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.mjs";async function Ia({user:o,weight:i=1}){let e="q-llm-sentiment-analysis",r="LLM Sentiment Analysis",p=(0,Qt.default)(`${o.email}#${e}`),u=B(50,p).join("").trim(),l=async n=>{Yt.runPython(`
import json
import sys

class MockResponse:
    _json = {"choices": [{"message": {"content": "GOOD"}}]}

    def __init__(self, method, url, kwargs):
        self.method = method
        self.url = url
        self.request_kwargs = kwargs
        self.status_code = 200
        self.text = json.dumps(self._json)

    def raise_for_status(self):
        pass

    def json(self):
        return self._json


class MockHttpx:
    def __init__(self):
        self.request = None
        for exc in ("HTTPStatusError", "Timeout", "ReadTimeout", "ConnectTimeout", "WriteTimeout", "PoolTimeout", "ReadError", "WriteError", "PoolError", "PoolTimeoutError", "PoolReadTimeoutError", "PoolConnectTimeoutError", "PoolWriteTimeoutError", "PoolTimeoutError", "PoolReadTimeoutError", "PoolConnectTimeoutError", "PoolWriteTimeoutError", "PoolTimeoutError", "PoolReadTimeoutError", "PoolConnectTimeoutError", "PoolWriteTimeoutError"):
            setattr(self, exc, type(exc, (Exception,), {}))

    def get(self, url, **kwargs):
        self.request = {"method": "GET", "url": url, "kwargs": kwargs}
        return MockResponse("GET", url, kwargs)

    def post(self, url, json=None, headers=None, **kwargs):
        self.request = {"method": "POST", "url": url, "json": json, "headers": headers}
        return MockResponse("POST", url, kwargs)


sys.modules['httpx'] = MockHttpx()
`+`

`+n);let a=Yt.globals.get("httpx").toJs();if(!a.request)throw new Error("Make a httpx.post() request");let{method:s,url:m,json:c,headers:h}=JSON.parse(JSON.stringify(a.request.toJs()));if(s!=="POST")throw new Error("Make a httpx.post() request");if(!m||!m.endsWith("/v1/chat/completions"))throw new Error("Make a POST request to an OpenAI v1 chat completions endpoint");if(!h||!h.Authorization)throw new Error("Make a POST request with an Authorization header");if(!c)throw new Error("Make a POST request with a JSON body using the json= keyword argument");if(c.model!=="gpt-4o-mini")throw new Error("Model must be gpt-4o-mini");if(c.messages?.length!=2)throw new Error("The JSON body must have 2 messages");if(c.messages[0].role!="system")throw new Error("The first message must be a system message");if(c.messages[1].role!="user")throw new Error("The second message must be a user message");let f=c.messages[0].content?.text??c.messages[0].content??"",b=c.messages[1].content?.text??c.messages[1].content??"";if(!(f.includes("GOOD")&&f.includes("BAD")&&f.includes("NEUTRAL")))throw new Error("The system message must contain GOOD, BAD, and NEUTRAL");if(b.trim()!==u)throw new Error(`The user message must be ${u}, not ${b}`);return!0},t=ka`
    <p>
      DataSentinel Inc. is a tech company specializing in building advanced natural language processing (NLP) solutions.
      Their latest project involves integrating an AI-powered sentiment analysis module into an internal monitoring
      dashboard. The goal is to automatically classify large volumes of unstructured feedback and text data from various
      sources as either GOOD, BAD, or NEUTRAL. As part of the quality assurance process, the development team needs to
      test the integration with a series of sample inputs—even ones that may not represent coherent text—to ensure that
      the system routes and processes the data correctly.
    </p>
    <p>
      Before rolling out the live system, the team creates a test harness using Python. The harness employs the
      <code>httpx</code> library to send POST requests to OpenAI's API. For this proof-of-concept, the team uses the
      dummy model <code>gpt-4o-mini</code> along with a dummy API key in the Authorization header to simulate real API
      calls.
    </p>
    <p>One of the test cases involves sending a sample piece of meaningless text:</p>
    <pre><code>${u}</code></pre>
    <p>
      Write a Python program that uses <code>httpx</code> to send a POST request to OpenAI's API to analyze the
      sentiment of this (meaningless) text into GOOD, BAD or NEUTRAL. Specifically:
    </p>
    <ol>
      <li>Make sure you pass an Authorization header with dummy API key.</li>
      <li>Use <code>gpt-4o-mini</code> as the model.</li>
      <li>
        The first message must be a system message asking the LLM to analyze the sentiment of the text. Make sure you
        mention GOOD, BAD, or NEUTRAL as the categories.
      </li>
      <li>The second message must be <strong>exactly</strong> the text contained above.</li>
    </ol>
    <p>
      This test is crucial for DataSentinel Inc. as it validates both the API integration and the correctness of message
      formatting in a controlled environment. Once verified, the same mechanism will be used to process genuine customer
      feedback, ensuring that the sentiment analysis module reliably categorizes data as GOOD, BAD, or NEUTRAL. This
      reliability is essential for maintaining high operational standards and swift response times in real-world
      applications.
    </p>
    <p><strong>Note</strong>: This uses a dummy <code>httpx</code> library, not the real one. You can only use:</p>
    <ol>
      <li><code class="language-python">response = httpx.get(url, **kwargs)</code></li>
      <li><code class="language-python">response = httpx.post(url, json=None, **kwargs)</code></li>
      <li><code class="language-python">response.raise_for_status()</code></li>
      <li><code class="language-python">response.json()</code></li>
    </ol>
    <div class="mb-3">
      <label for="${e}" class="form-label">Code</label>
      <textarea class="form-control font-monospace text-bg-dark" rows="6" id="${e}" name="${e}"></textarea>
    </div>
  `;return{id:e,title:r,weight:i,question:t,answer:l}}var Qt,Yt,Kt=w(async()=>{"use strict";Qt=A(T(),1);G();globalThis.pyodide||(globalThis.pyodide=await Oa());Yt=globalThis.pyodide});var z=`## Terminal: Bash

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
`;var le=`## CSS Selectors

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
`;var ce=`## Browser: DevTools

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
`;var de=`## Version Control: Git, GitHub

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
`;var K=`## JSON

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
`;var ue=`## JavaScript tools: npx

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
`;var V=`## Spreadsheet: Excel, Google Sheets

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
`;var Z=`## Database: SQLite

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
`;var me=`## Unicode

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
`;var pe=`## Python tools: uv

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
`;var ee=`## Editor: VS Code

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
`;import{html as D,render as yo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var he=(o,i)=>`${o} ${o==1?"mark":"marks"}`+(i===void 0?"":` \xB7 Bonus: ${i} ${i==1?"mark":"marks"}`);function fe(o,i){let e=D`<ol class="mt-3">
    ${o.map(({id:u,title:l,weight:t,bonus:n})=>D`<li><a href="#h${u}">${l}</a> (${he(t,n)})</li>`)}
  </ol>`,r=[D`<h1 class="display-6">Questions</h1>`,e,...o.map(({id:u,title:l,weight:t,bonus:n,bonusMessage:d,question:a,help:s},m)=>(s&&!Array.isArray(s)&&(s=[s]),D`
        <details class="card my-5" data-question="${u}" id="h${u}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${m+1}</span>
            <span class="flex-grow-1">${l} (${he(t,n)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${n===void 0?"":D`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${d||(n?D`Students who attempted it will receive <strong>${n} bonus ${n==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:D`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${s?s.map(c=>D`<div class="card-body border-bottom">${c}</div>`):""}
          <div class="card-body">${a}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${u}">Check</button>
          </div>
        </details>
      `))],p={index:e,questions:r};for(let[u,l]of i)yo(p[l],u)}import{unsafeHTML as bo}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as wo}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var ge="https://tds.s-anand.net",ye=o=>o&&!o.match(/^(https?|mailto):/),vo=new wo({renderer:{image(o,i,e){return ye(o)&&(o=`${ge}/${o}`),`<img src="${o}" alt="${e}" ${i?`title="${i}"`:""} class="img-fluid" loading="lazy">`},link(o,i,e){return ye(o)&&(o=`${ge}/${o.endsWith(".md")?`#/${o.replace(/\.md$/,"")}`:o}`),`<a href="${o}" ${i?`title="${i}"`:""} target="_blank">${e}</a>`}}}),v=o=>bo(vo.parse(o));var be=`## AI Editor: GitHub Copilot

AI Code Editors like [GitHub Copilot](https://github.com/features/copilot), [Cursor](https://www.cursor.com/), [Windsurf](http://windsurf.com/), [Roo Code](https://roocode.com/), [Cline](https://cline.bot/), [Continue.dev](https://www.continue.dev/), etc. use LLMs to help you write code faster.

Most are built on top of [VS Code](vscode.md). These are now a standard tool in every developer's toolkit.

[GitHub Copilot](https://github.com/features/copilot) is [free](https://github.com/features/copilot/plans) (as of May 2025) for 2,000 completions and 50 chats.

[![Getting started with GitHub Copilot | Tutorial (11 min)](https://i.ytimg.com/vi_webp/n0NlxUyA7FI/sddefault.webp)](https://youtu.be/n0NlxUyA7FI)

You should learn about:

- [Code Suggestions](https://docs.github.com/en/enterprise-cloud@latest/copilot/using-github-copilot/using-github-copilot-code-suggestions-in-your-editor), which is a basic feature.
- [Using Chat](https://docs.github.com/en/copilot/github-copilot-chat/using-github-copilot-chat-in-your-ide), which lets you code in natural language.
- [Changing the chat model](https://docs.github.com/en/copilot/using-github-copilot/ai-models/changing-the-ai-model-for-copilot-chat). The free version includes Claude 3.5 Sonnet, a good coding model.
- [Prompts](https://docs.github.com/en/copilot/copilot-chat-cookbook) to understand how people use AI code editors.
`;var we=`# Large Language Models

This module covers the practical usage of large language models (LLMs).

**LLMs incur a cost.** For the May 2025 batch, use [aipipe.org](https://aipipe.org/) as a proxy.
Emails with \`@ds.study.iitm.ac.in\` get a **$1 per calendar month** allowance. (Don't exceed that.)

Read the [AI Pipe documentation](https://github.com/sanand0/aipipe) to learn how to use it. But in short:

1. Replace \`OPENAI_BASE_URL\`, i.e. \`https://api.openai.com/v1\` with \`https://aipipe.org/openrouter/v1...\` or \`https://aipipe.org/openai/v1...\`
2. Replace \`OPENAI_API_KEY\` with the [\`AIPIPE_TOKEN\`](https://aipipe.org/login)
3. Replace model names, e.g. \`gpt-4.1-nano\`, with \`openai/gpt-4.1-nano\`

For example, let's use [Gemini 2.0 Flash Lite](https://cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/2-0-flash-lite) via [OpenRouter](https://openrouter.ai/google/gemini-2.0-flash-lite-001) for chat completions and [Text Embedding 3 Small](https://platform.openai.com/docs/models/text-embedding-3-small) via [OpenAI](https://platform.openai.com/docs/) for embeddings:

\`\`\`bash
curl https://aipipe.org/openrouter/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $AIPIPE_TOKEN" \\
  -d '{
    "model": "google/gemini-2.0-flash-lite-001",
    "messages": [{ "role": "user", "content": "What is 2 + 2?"} }]
  }'

curl https://aipipe.org/openai/v1/embeddings \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $AIPIPE_TOKEN" \\
  -d '{ "model": "text-embedding-3-small", "input": "What is 2 + 2?" }'
\`\`\`

Or using [\`llm\`](https://llm.datasette.io/):

\`\`\`bash
llm keys set openai --value $AIPIPE_TOKEN

export OPENAI_BASE_URL=https://aipipe.org/openrouter/v1
llm 'What is 2 + 2?' -m openrouter/google/gemini-2.0-flash-lite-001

export OPENAI_BASE_URL=https://aipipe.org/openai/v1
llm embed -c 'What is 2 + 2' -m 3-small
\`\`\`

**For a 50% discount** (but slower speed), use [Flex processing](https://platform.openai.com/docs/guides/flex-processing) by adding \`service_tier: "flex"\` to your JSON request.

## AI Pipe

Anyone with a \`study.iitm.ac.in\` email can get a free API key from [aipipe.org](https://aipipe.org/) and use up to **$2 per calendar month** for this course. Don't exceed that.

To use it, [read the documentation](https://github.com/sanand0/aipipe). Specifically:

1. Use \`https://aipipe.org/openai/v1/...\` instead of \`https://api.openai.com/v1/...\` as the \`OPENAI_BASE_URL\`
2. Use the token from <https://aipipe.org/login> as the \`OPENAI_API_KEY\`
`;async function vs(o,i){let e=[{...await Promise.resolve().then(()=>(xe(),ve)).then(r=>r.default({user:o,weight:.2})),help:v(ee)},{...await Promise.resolve().then(()=>(Ce(),Se)).then(r=>r.default({user:o,weight:.4})),help:v(be)},{...await Promise.resolve().then(()=>(Ge(),Ue)).then(r=>r.default({user:o,weight:.4})),help:v(pe)},{...await Promise.resolve().then(()=>(He(),We)).then(r=>r.default({user:o,weight:.2})),help:v(ue)},{...await Promise.resolve().then(()=>(Fe(),Ve)).then(r=>r.default({user:o,weight:.4})),help:v(V)},{...await Promise.resolve().then(()=>(Ke(),Xe)).then(r=>r.default({user:o,weight:.5})),help:v(V)},{...await Promise.resolve().then(()=>(tt(),et)).then(r=>r.default({user:o,weight:.3})),help:v(ce)},{...await Promise.resolve().then(()=>(nt(),at)).then(r=>r.default({user:o,weight:.3})),help:v(V)},{...await Promise.resolve().then(()=>(it(),st)).then(r=>r.default({user:o,weight:.3})),help:v(K)},{...await Promise.resolve().then(()=>(ct(),lt)).then(r=>r.default({user:o,weight:1})),help:v(K)},{...await Promise.resolve().then(()=>(mt(),ut)).then(r=>r.default({user:o,weight:.4})),help:v(ee)},{...await Promise.resolve().then(()=>(gt(),ft)).then(r=>r.default({user:o,weight:.4})),help:v(le)},{...await Promise.resolve().then(()=>(vt(),wt)).then(r=>r.default({user:o,weight:.4})),help:v(me)},{...await Promise.resolve().then(()=>(St(),xt)).then(r=>r.default({user:o,weight:.5})),help:v(de)},{...await Promise.resolve().then(()=>(Et(),Tt)).then(r=>r.default({user:o,weight:.8})),help:v(z)},{...await Promise.resolve().then(()=>(kt(),$t)).then(r=>r.default({user:o,weight:.5})),help:v(z)},{...await Promise.resolve().then(()=>(Nt(),Pt)).then(r=>r.default({user:o,weight:.8})),help:v(Z)},{...await Promise.resolve().then(()=>(_t(),Lt)).then(r=>r.default({user:o,weight:.4})),help:v(z)},{...await Promise.resolve().then(()=>(Ut(),Bt)).then(r=>r.default({user:o,weight:.2})),help:v(z)},{...await Promise.resolve().then(()=>(Wt(),Jt)).then(r=>r.default({user:o,weight:.5})),help:v(V)},{...await Promise.resolve().then(()=>(Ft(),Vt)).then(r=>r.default({user:o,weight:.7})),help:v(Z)},{...await Kt().then(()=>Xt).then(r=>r.default({user:o,weight:.4})),help:v(we)}];return fe(e,i),Object.fromEntries(e.map(({id:r,...p})=>[r,p]))}export{vs as questions};
