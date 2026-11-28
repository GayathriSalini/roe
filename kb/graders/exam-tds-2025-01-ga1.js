var Pe=Object.create;var Q=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var Ue=Object.getPrototypeOf,Ge=Object.prototype.hasOwnProperty;var y=(o,i)=>()=>(o&&(i=o(o=0)),i);var q=(o,i)=>()=>(i||o((i={exports:{}}).exports,i),i.exports),S=(o,i)=>{for(var e in i)Q(o,e,{get:i[e],enumerable:!0})},Je=(o,i,e,c)=>{if(i&&typeof i=="object"||typeof i=="function")for(let m of Be(i))!Ge.call(o,m)&&m!==e&&Q(o,m,{get:()=>i[m],enumerable:!(c=De(i,m))||c.enumerable});return o};var A=(o,i,e)=>(e=o!=null?Pe(Ue(o)):{},Je(i||!o||!o.__esModule?Q(e,"default",{value:o,enumerable:!0}):e,o));var gt={};S(gt,{default:()=>so});import{html as ao}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function so({weight:o=1}){let i="q-vs-code-version",e="VS Code Version",c=d=>d.match(/Version:\s*Code\s*(\d+\.\d+\.\d+)/)&&d.match(/OS Version:/),m=ao`
    <div class="mb-3">
      <p>
        Install and run Visual Studio Code. In your Terminal (or Command Prompt), type <code>code -s</code> and press
        Enter. Copy and paste the <em>entire output</em> below.
      </p>

      <label for="${i}" class="form-label">What is the output of <code>code -s</code>?</label>
      <textarea class="form-control" id="${i}" name="${i}" rows="3"></textarea>
    </div>
  `;return{id:i,title:e,weight:o,question:m,answer:c}}var wt=y(()=>{"use strict"});var vt={};S(vt,{default:()=>ro});import{html as io}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ro({user:o,weight:i=1}){let e="q-uv-http-get",c="Make HTTP requests with uv",m=r=>{let{args:t,headers:a}=JSON.parse(r);return t.email===o.email&&a.Host==="httpbin.org"&&a["User-Agent"].match(/^HTTPie/)},d=io`
    <div class="mb-3">
      <p>
        Running <code>uv run --with httpie -- https [URL]</code> installs the Python package <code>httpie</code> and
        sends a HTTPS request to the URL.
      </p>

      <p>
        Send a HTTPS request to
        <code>https://httpbin.org/get</code> with the URL encoded parameter <code>email</code> set to
        <code>${o.email}</code>
      </p>
      <label for="${e}" class="form-label"
        >What is the JSON output of the command? (Paste only the JSON body, not the headers)</label
      >
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:d,answer:m}}var xt=y(()=>{"use strict"});var $t=q((St,X)=>{(function(o,i,e){function c(t){var a=this,u=r();a.next=function(){var s=2091639*a.s0+a.c*23283064365386963e-26;return a.s0=a.s1,a.s1=a.s2,a.s2=s-(a.c=s|0)},a.c=1,a.s0=u(" "),a.s1=u(" "),a.s2=u(" "),a.s0-=u(t),a.s0<0&&(a.s0+=1),a.s1-=u(t),a.s1<0&&(a.s1+=1),a.s2-=u(t),a.s2<0&&(a.s2+=1),u=null}function m(t,a){return a.c=t.c,a.s0=t.s0,a.s1=t.s1,a.s2=t.s2,a}function d(t,a){var u=new c(t),s=a&&a.state,n=u.next;return n.int32=function(){return u.next()*4294967296|0},n.double=function(){return n()+(n()*2097152|0)*11102230246251565e-32},n.quick=n,s&&(typeof s=="object"&&m(s,u),n.state=function(){return m(u,{})}),n}function r(){var t=4022871197,a=function(u){u=String(u);for(var s=0;s<u.length;s++){t+=u.charCodeAt(s);var n=.02519603282416938*t;t=n>>>0,n-=t,n*=t,t=n>>>0,n-=t,t+=n*4294967296}return(t>>>0)*23283064365386963e-26};return a}i&&i.exports?i.exports=d:e&&e.amd?e(function(){return d}):this.alea=d})(St,typeof X=="object"&&X,typeof define=="function"&&define)});var kt=q((Ct,Y)=>{(function(o,i,e){function c(r){var t=this,a="";t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var s=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^s^s>>>8},r===(r|0)?t.x=r:a+=r;for(var u=0;u<a.length+64;u++)t.x^=a.charCodeAt(u)|0,t.next()}function m(r,t){return t.x=r.x,t.y=r.y,t.z=r.z,t.w=r.w,t}function d(r,t){var a=new c(r),u=t&&t.state,s=function(){return(a.next()>>>0)/4294967296};return s.double=function(){do var n=a.next()>>>11,l=(a.next()>>>0)/4294967296,p=(n+l)/(1<<21);while(p===0);return p},s.int32=a.next,s.quick=s,u&&(typeof u=="object"&&m(u,a),s.state=function(){return m(a,{})}),s}i&&i.exports?i.exports=d:e&&e.amd?e(function(){return d}):this.xor128=d})(Ct,typeof Y=="object"&&Y,typeof define=="function"&&define)});var At=q((Tt,K)=>{(function(o,i,e){function c(r){var t=this,a="";t.next=function(){var s=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^(s^s<<1))|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,r===(r|0)?t.x=r:a+=r;for(var u=0;u<a.length+64;u++)t.x^=a.charCodeAt(u)|0,u==a.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function m(r,t){return t.x=r.x,t.y=r.y,t.z=r.z,t.w=r.w,t.v=r.v,t.d=r.d,t}function d(r,t){var a=new c(r),u=t&&t.state,s=function(){return(a.next()>>>0)/4294967296};return s.double=function(){do var n=a.next()>>>11,l=(a.next()>>>0)/4294967296,p=(n+l)/(1<<21);while(p===0);return p},s.int32=a.next,s.quick=s,u&&(typeof u=="object"&&m(u,a),s.state=function(){return m(a,{})}),s}i&&i.exports?i.exports=d:e&&e.amd?e(function(){return d}):this.xorwow=d})(Tt,typeof K=="object"&&K,typeof define=="function"&&define)});var Ot=q((Et,Z)=>{(function(o,i,e){function c(r){var t=this;t.next=function(){var u=t.x,s=t.i,n,l,p;return n=u[s],n^=n>>>7,l=n^n<<24,n=u[s+1&7],l^=n^n>>>10,n=u[s+3&7],l^=n^n>>>3,n=u[s+4&7],l^=n^n<<7,n=u[s+7&7],n=n^n<<13,l^=n^n<<9,u[s]=l,t.i=s+1&7,l};function a(u,s){var n,l,p=[];if(s===(s|0))l=p[0]=s;else for(s=""+s,n=0;n<s.length;++n)p[n&7]=p[n&7]<<15^s.charCodeAt(n)+p[n+1&7]<<13;for(;p.length<8;)p.push(0);for(n=0;n<8&&p[n]===0;++n);for(n==8?l=p[7]=-1:l=p[n],u.x=p,u.i=0,n=256;n>0;--n)u.next()}a(t,r)}function m(r,t){return t.x=r.x.slice(),t.i=r.i,t}function d(r,t){r==null&&(r=+new Date);var a=new c(r),u=t&&t.state,s=function(){return(a.next()>>>0)/4294967296};return s.double=function(){do var n=a.next()>>>11,l=(a.next()>>>0)/4294967296,p=(n+l)/(1<<21);while(p===0);return p},s.int32=a.next,s.quick=s,u&&(u.x&&m(u,a),s.state=function(){return m(a,{})}),s}i&&i.exports?i.exports=d:e&&e.amd?e(function(){return d}):this.xorshift7=d})(Et,typeof Z=="object"&&Z,typeof define=="function"&&define)});var It=q((Nt,tt)=>{(function(o,i,e){function c(r){var t=this;t.next=function(){var u=t.w,s=t.X,n=t.i,l,p;return t.w=u=u+1640531527|0,p=s[n+34&127],l=s[n=n+1&127],p^=p<<13,l^=l<<17,p^=p>>>15,l^=l>>>12,p=s[n]=p^l,t.i=n,p+(u^u>>>16)|0};function a(u,s){var n,l,p,f,g,k=[],L=128;for(s===(s|0)?(l=s,s=null):(s=s+"\0",l=0,L=Math.max(L,s.length)),p=0,f=-32;f<L;++f)s&&(l^=s.charCodeAt((f+32)%s.length)),f===0&&(g=l),l^=l<<10,l^=l>>>15,l^=l<<4,l^=l>>>13,f>=0&&(g=g+1640531527|0,n=k[f&127]^=l+g,p=n==0?p+1:0);for(p>=128&&(k[(s&&s.length||0)&127]=-1),p=127,f=512;f>0;--f)l=k[p+34&127],n=k[p=p+1&127],l^=l<<13,n^=n<<17,l^=l>>>15,n^=n>>>12,k[p]=l^n;u.w=g,u.X=k,u.i=p}a(t,r)}function m(r,t){return t.i=r.i,t.w=r.w,t.X=r.X.slice(),t}function d(r,t){r==null&&(r=+new Date);var a=new c(r),u=t&&t.state,s=function(){return(a.next()>>>0)/4294967296};return s.double=function(){do var n=a.next()>>>11,l=(a.next()>>>0)/4294967296,p=(n+l)/(1<<21);while(p===0);return p},s.int32=a.next,s.quick=s,u&&(u.X&&m(u,a),s.state=function(){return m(a,{})}),s}i&&i.exports?i.exports=d:e&&e.amd?e(function(){return d}):this.xor4096=d})(Nt,typeof tt=="object"&&tt,typeof define=="function"&&define)});var Rt=q((Lt,et)=>{(function(o,i,e){function c(r){var t=this,a="";t.next=function(){var s=t.b,n=t.c,l=t.d,p=t.a;return s=s<<25^s>>>7^n,n=n-l|0,l=l<<24^l>>>8^p,p=p-s|0,t.b=s=s<<20^s>>>12^n,t.c=n=n-l|0,t.d=l<<16^n>>>16^p,t.a=p-s|0},t.a=0,t.b=0,t.c=-1640531527,t.d=1367130551,r===Math.floor(r)?(t.a=r/4294967296|0,t.b=r|0):a+=r;for(var u=0;u<a.length+20;u++)t.b^=a.charCodeAt(u)|0,t.next()}function m(r,t){return t.a=r.a,t.b=r.b,t.c=r.c,t.d=r.d,t}function d(r,t){var a=new c(r),u=t&&t.state,s=function(){return(a.next()>>>0)/4294967296};return s.double=function(){do var n=a.next()>>>11,l=(a.next()>>>0)/4294967296,p=(n+l)/(1<<21);while(p===0);return p},s.int32=a.next,s.quick=s,u&&(typeof u=="object"&&m(u,a),s.state=function(){return m(a,{})}),s}i&&i.exports?i.exports=d:e&&e.amd?e(function(){return d}):this.tychei=d})(Lt,typeof et=="object"&&et,typeof define=="function"&&define)});var jt=q(()=>{});var qt=q((Mt,V)=>{(function(o,i,e){var c=256,m=6,d=52,r="random",t=e.pow(c,m),a=e.pow(2,d),u=a*2,s=c-1,n;function l(h,b,T){var x=[];b=b==!0?{entropy:!0}:b||{};var v=k(g(b.entropy?[h,w(i)]:h??L(),3),x),E=new p(x),I=function(){for(var O=E.g(m),M=t,R=0;O<a;)O=(O+R)*c,M*=c,R=E.g(1);for(;O>=u;)O/=2,M/=2,R>>>=1;return(O+R)/M};return I.int32=function(){return E.g(4)|0},I.quick=function(){return E.g(4)/4294967296},I.double=I,k(w(E.S),i),(b.pass||T||function(O,M,R,D){return D&&(D.S&&f(D,E),O.state=function(){return f(E,{})}),R?(e[r]=O,M):O})(I,v,"global"in b?b.global:this==e,b.state)}function p(h){var b,T=h.length,x=this,v=0,E=x.i=x.j=0,I=x.S=[];for(T||(h=[T++]);v<c;)I[v]=v++;for(v=0;v<c;v++)I[v]=I[E=s&E+h[v%T]+(b=I[v])],I[E]=b;(x.g=function(O){for(var M,R=0,D=x.i,H=x.j,_=x.S;O--;)M=_[D=s&D+1],R=R*c+_[s&(_[D]=_[H=s&H+M])+(_[H]=M)];return x.i=D,x.j=H,R})(c)}function f(h,b){return b.i=h.i,b.j=h.j,b.S=h.S.slice(),b}function g(h,b){var T=[],x=typeof h,v;if(b&&x=="object")for(v in h)try{T.push(g(h[v],b-1))}catch{}return T.length?T:x=="string"?h:h+"\0"}function k(h,b){for(var T=h+"",x,v=0;v<T.length;)b[s&v]=s&(x^=b[s&v]*19)+T.charCodeAt(v++);return w(b)}function L(){try{var h;return n&&(h=n.randomBytes)?h=h(c):(h=new Uint8Array(c),(o.crypto||o.msCrypto).getRandomValues(h)),w(h)}catch{var b=o.navigator,T=b&&b.plugins;return[+new Date,o,T,o.screen,w(i)]}}function w(h){return String.fromCharCode.apply(0,h)}if(k(e.random(),i),typeof V=="object"&&V.exports){V.exports=l;try{n=jt()}catch{}}else typeof define=="function"&&define.amd?define(function(){return l}):e["seed"+r]=l})(typeof self<"u"?self:Mt,[],Math)});var C=q((In,Pt)=>{var co=$t(),lo=kt(),uo=At(),mo=Ot(),po=It(),ho=Rt(),U=qt();U.alea=co;U.xor128=lo;U.xorwow=uo;U.xorshift7=mo;U.xor4096=po;U.tychei=ho;Pt.exports=U});function $(o,i){let e=URL.createObjectURL(o),c=document.createElement("a");c.href=e,c.download=i,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(e)}var P=y(()=>{"use strict"});async function j(o){let e=new TextEncoder().encode(o),c=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(c)).map(r=>r.toString(16).padStart(2,"0")).join("")}var G=y(()=>{"use strict"});function J(o){return Array.from({length:Math.floor(o()*10)+1},()=>F[Math.floor(o()*F.length)]).join("")}function z(o,i){return Array.from({length:o},()=>{let e=i();return e<.8?F[Math.floor(e/.8*F.length)]:e<.99?" ":`
`})}var F,W=y(()=>{"use strict";F="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var Bt={};S(Bt,{default:()=>go});import{html as fo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{format as bo}from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/+esm";import yo from"https://cdn.jsdelivr.net/npm/prettier@3.4.2/plugins/markdown.mjs";async function go({user:o,weight:i=1}){let e="q-npx-prettier",c="Run command with npx",m=["#  Badly  Formatted  Markdown    ","","*  This is an uneven list","* With inconsistent spacing","   *    And weird indentation","",">This quote has no space",">   This one has too many",""].join(`
`),d=(0,Dt.default)(`${o.email}#${e}`),r=m+`
`+z(300,d).join(""),t=new Blob([r],{type:"text/markdown"}),a=await bo(r,{parser:"markdown",plugins:[yo]}),u=await j(a),s=l=>l.trim().split(/\s+/).at(0)===u,n=fo`
    <div class="mb-3">
      <p>Let's make sure you know how to use <code>npx</code> and <code>prettier</code>.</p>
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(t,"README.md")}>
          README.md</button
        >. In the directory where you downloaded it, make sure it is called <code>README.md</code>, and run
        <code>npx -y prettier@3.4.2 README.md | sha256sum</code>.
      </p>

      <label for="${e}" class="form-label">What is the output of the command?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:n,answer:s}}var Dt,Ut=y(()=>{"use strict";Dt=A(C(),1);P();G();W()});var Jt={};S(Jt,{default:()=>vo});import{html as wo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function vo({user:o,weight:i=1}){let e="q-use-google-sheets",c="Use Google Sheets",m=(0,Gt.default)(`${o.email}#${e}`),d=Math.floor(m()*16),r=Math.floor(m()*16),t=Array.from({length:10},(u,s)=>d+s*r).reduce((u,s)=>u+s,0),a=wo`
    <div class="mb-3">
      <p>
        Let's make sure you can write formulas in Google Sheets. Type this formula into Google Sheets. (It won't work in
        Excel)
      </p>
      <pre><code class="language-excel">=SUM(ARRAY_CONSTRAIN(SEQUENCE(100, 100, ${d}, ${r}), 1, 10))</code></pre>

      <label for="${e}" class="form-label">What is the result?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:a,answer:t}}var Gt,zt=y(()=>{"use strict";Gt=A(C(),1)});var Ht={};S(Ht,{default:()=>So});import{html as xo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{default as Wt}from"https://cdn.jsdelivr.net/npm/lodash@4/+esm";async function So({user:o,weight:i=1}){let e="q-use-excel",c="Use Excel",m=(0,_t.default)(`${o.email}#${e}`),d=[10,9,13,2,11,8,16,14,7,15,5,4,6,1,3,12],r=Array.from({length:16},()=>Math.floor(m()*16)),t=Math.floor(m()*16)+1,a=r.map((p,f)=>({value:p,index:f})),s=Wt.sortBy(a,p=>d[p.index]).map(p=>p.value).slice(0,t),n=Wt.sum(s),l=xo`
    <div class="mb-3">
      <p>Let's make sure you can write formulas in Excel. Type this formula into Excel.</p>
      <p>Note: <strong>This will ONLY work in Office 365.</strong></p>

      <pre><code class="language-excel">=SUM(TAKE(SORTBY({${r.join(",")}}, {${d.join(",")}}), 1, ${t}))</code></pre>

      <label for="${e}" class="form-label">What is the result?</label>
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">
        Note: If you get <code>#NAME?</code> you have the wrong version of Excel. Find a friend for whom this works.
      </p>
    </div>
  `;return{id:e,title:c,weight:i,question:l,answer:n}}var _t,Vt=y(()=>{"use strict";_t=A(C(),1)});var Qt={};S(Qt,{default:()=>Co});import{html as $o}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Co({user:o,weight:i=1}){let e="q-use-devtools",c="Use DevTools",d=(0,Ft.default)(`${o.email}#${e}`)().toString(36).slice(-10),r=$o`
    <div class="mb-3">
      <input type="hidden" value="${d}" />
      <p>Just above this paragraph, there's a hidden input with a secret value.</p>

      <label for="${e}" class="form-label">What is the value in the hidden input?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:r,answer:d}}var Ft,Xt=y(()=>{"use strict";Ft=A(C(),1)});var Kt={};S(Kt,{default:()=>To});import{html as ko}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function To({user:o,weight:i=1}){let e="q-count-wednesdays",c="Count Wednesdays",m=(0,Yt.default)(`${o.email}#${e}`),d=new Date("1980-01-01T00:00:00Z"),r=[Math.floor(m()*4e3),Math.floor(m()*4e3)+1e4].sort((n,l)=>n-l),[t,a]=r.map(n=>new Date(+d+n*864e5)),u=ko`
    <div class="mb-3">
      <label for="${e}" class="form-label"
        >How many Wednesdays are there in the date range ${t.toISOString().split("T")[0]} to
        ${a.toISOString().split("T")[0]}?</label
      >
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">
        The dates are in the year-month-day format. Include both the start and end date in your count. You can do this
        using any tool (e.g. Excel, Python, JavaScript, manually).
      </p>
    </div>
  `,s=[];for(let n=t;n<=a;n.setDate(n.getDate()+1))n.getDay()===3&&s.push(n);return{id:e,title:c,weight:i,question:u,answer:s.length}}var Yt,Zt=y(()=>{"use strict";Yt=A(C(),1)});var te={};S(te,{default:()=>Oo});import Ao from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Eo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Oo({user:o,weight:i=1}){let e="q-extract-csv-zip",c="Extract CSV from a ZIP",m=(await j(`${o.email}-extract-csv-zip`)).slice(-5),d=new Ao;d.file("extract.csv",`email,answer
${o.email},${m}`);let r=await d.generateAsync({type:"blob"}),t=Eo`
    <div class="mb-3">
      <p>
        Download and unzip file
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(r,`${e}.zip`)}>
          ${e}.zip
        </button>
        which has a single <code>extract.csv</code> file inside.
      </p>

      <label for="${e}" class="form-label">What is the value in the "answer" column of the CSV file?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:t,answer:m}}var ee=y(()=>{"use strict";P();G()});var ne={};S(ne,{default:()=>Io});import{html as No}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Io({user:o,weight:i=1}){let e="q-use-json",c="Use JSON",m=["Alice","Bob","Charlie","David","Emma","Frank","Grace","Henry","Ivy","Jack","Karen","Liam","Mary","Nora","Oscar","Paul"],d=(0,oe.default)(`${o.email}#${e}`),r=Array.from({length:16},()=>Math.floor(d()*100)),t=m.map((n,l)=>({name:n,age:r[l]})),a=[...t];a.sort((n,l)=>n.age-l.age||n.name.localeCompare(l.name));let u=n=>JSON.parse(n).every((l,p)=>l.age===a[p].age&&l.name===a[p].name),s=No`
    <div class="mb-3">
      <p>
        Let's make sure you know how to use JSON. Sort this JSON array of objects by the value of the
        <code>age</code> field. In case of a tie, sort by the <code>name</code> field. Paste the resulting JSON below
        without any spaces or newlines.
      </p>

      <pre style="white-space: pre-wrap"><code class="language-json">${JSON.stringify(t)}</code></pre>

      <label for="${e}" class="form-label">Sorted JSON:</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:s,answer:u}}var oe,ae=y(()=>{"use strict";oe=A(C(),1)});var ie={};S(ie,{default:()=>Ro});import{html as Lo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ro({user:o,weight:i=1.5}){let e="q-multi-cursor-json",c="Multi-cursor edits to convert to JSON",m=(0,se.default)(`${o.email}#${e}`),d=Object.fromEntries(Array.from({length:100},()=>[J(m),J(m)])),r=Object.entries(d).map(([u,s])=>`${u}=${s}`).join(`
`),t=await j(JSON.stringify(d)),a=Lo`
    <p>
      Download
      <button
        class="btn btn-sm btn-outline-primary"
        type="button"
        @click=${()=>$(new Blob([r],{type:"text/plain"}),`${e}.txt`)}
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
  `;return{id:e,title:c,weight:i,question:a,answer:t}}var se,re=y(()=>{"use strict";se=A(C(),1);P();G();W()});var le={};S(le,{default:()=>Mo});import{html as jo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Mo({user:o,weight:i=1}){let e="q-css-selectors",c="CSS selectors",m=(0,ce.default)(`${o.email}#${e}`),d=Array.from({length:15},()=>Math.floor(m()*100)),r=["","foo","bar","baz","foo bar","bar baz","baz foo","bar foo baz"],t=Array.from({length:15},()=>r[Math.floor(m()*r.length)]),a=d.filter((s,n)=>t[n].includes("foo")).reduce((s,n)=>s+n,0),u=jo`
    <div class="mb-3">
      <p>
        Let's make sure you know how to select elements using CSS selectors. Find all
        <code>&lt;div&gt;</code>s having a <code>foo</code> class in the hidden element below. What's the sum of their
        <code>data-value</code> attributes?
      </p>
      <div class="d-none" title="This is the hidden element with the data-value attributes">
        <div class="${t[0]}" data-value="${d[0]}">
          <div class="${t[1]}" data-value="${d[1]}"></div>
          <div class="${t[2]}" data-value="${d[2]}"></div>
        </div>
        <div class="${t[3]}" data-value="${d[3]}">
          <div class="${t[4]}" data-value="${d[4]}"></div>
          <div class="${t[5]}" data-value="${d[5]}"></div>
          <span class="${t[5]}" data-value="foo bar"></span>
          <div class="${t[6]}" data-value="${d[6]}">
            <div class="${t[7]}" data-value="${d[7]}"></div>
            <div class="${t[8]}" data-value="${d[8]}"></div>
          </div>
        </div>
        <div class="${t[9]}" data-value="${d[9]}">
          <div class="${t[10]}" data-value="${d[10]}"></div>
          <div class="${t[11]}" data-value="${d[11]}"></div>
        </div>
        <div class="${t[12]}" data-value="${d[12]}">
          <div class="${t[13]}" data-value="${d[13]}"></div>
          <div class="${t[14]}" data-value="${d[14]}"></div>
        </div>
      </div>

      <label for="${e}" class="form-label">Sum of data-value attributes:</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:u,answer:a}}var ce,de=y(()=>{"use strict";ce=A(C(),1)});var pe={};S(pe,{default:()=>Go});import qo from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Po}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function Bo(o){let i=[];for(let e=0;e<o.length;e++)i.push(Do[o[e]]);return new Uint8Array(i)}function Uo(o,i=!0){let e=i?65279:65534,c=new ArrayBuffer((o.length+1)*2),m=new DataView(c);m.setUint16(0,e,i);for(let d=0;d<o.length;d++)m.setUint16((d+1)*2,o.charCodeAt(d),i);return c}async function Go({user:o,weight:i=1}){let e="q-unicode-data",c="Process files with different encodings",m=(0,ue.default)(`${o.email}#${e}`),d=Object.values(me),r=()=>Array.from({length:500},()=>Math.floor(m()*d.length)),[t,a,u]=[r(),r(),r()],s=t.map((w,h)=>`${d[w]},${h}`).join(`\r
`),n=a.map((w,h)=>`${d[w]},${h}`).join(`
`),l=u.map((w,h)=>`${d[w]}	${h}`).join(`
`),p=new Set(t.slice(0,3).map(w=>d[w])),f=new qo;f.file("data1.csv",Bo(`symbol,value\r
${s}`)),f.file("data2.csv",`symbol,value
${n}`),f.file("data3.txt",Uo(`symbol	value
${l}`));let g=await f.generateAsync({type:"blob"}),k=t.reduce((w,h,b)=>w+(p.has(d[h])?b:0),0)+a.reduce((w,h,b)=>w+(p.has(d[h])?b:0),0)+u.reduce((w,h,b)=>w+(p.has(d[h])?b:0),0),L=Po`
    <div class="mb-3">
      <p>
        Download and process the files in
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(g,`${e}.zip`)}>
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
        <code>${[...p].join(" OR ")}</code> across all three files.
      </p>
      <label for="${e}" class="form-label">What is the sum of all values associated with these symbols?</label>
      <input class="form-control" id="${e}" name="${e}" />
    </div>
  `;return{id:e,title:c,weight:i,question:L,answer:k}}var ue,me,Do,he=y(()=>{"use strict";ue=A(C(),1);P();me={128:"\u20AC",130:"\u201A",131:"\u0192",132:"\u201E",133:"\u2026",134:"\u2020",135:"\u2021",136:"\u02C6",137:"\u2030",138:"\u0160",139:"\u2039",140:"\u0152",142:"\u017D",145:"\u2018",146:"\u2019",147:"\u201C",148:"\u201D",149:"\u2022",150:"\u2013",151:"\u2014",152:"\u02DC",153:"\u2122",154:"\u0161",155:"\u203A",156:"\u0153",158:"\u017E",159:"\u0178"},Do=(()=>{let o={};for(let i=0;i<=127;i++)o[String.fromCharCode(i)]=i;for(let[i,e]of Object.entries(me))o[e]=i;for(let i=160;i<=255;i++){let e=String.fromCharCode(i);o[e]=i}return o})()});var fe={};S(fe,{default:()=>zo});import{html as Jo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function zo({user:o,weight:i=1}){let e="q-use-github",c="Use GitHub",m=async r=>{if(!new URL(r).hostname.includes("raw.githubusercontent.com"))throw new Error("URL should be https://raw.githubusercontent.com/...");let a=await fetch(r).then(u=>u.json());if(a.email!==o.email)throw new Error(`${JSON.stringify(a)} does not match {"email": "${o.email}"}`);return!0},d=Jo`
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
  `;return{id:e,title:c,weight:i,question:d,answer:m}}var be=y(()=>{"use strict"});var ge={};S(ge,{default:()=>Ho});import Wo from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as _o}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function ot(o,i,e,c){for(let m=0;m<e;m++)o.splice(Math.floor(c()*(o.length+1)),0,i);return o}async function Ho({user:o,weight:i=1}){let e="q-replace-across-files",c="Replace across files",m=(0,ye.default)(`${o.email}#${e}`),d=new Wo,r=[];for(let n=0;n<10;n++){let l=z(1e4,m);ot(l," IITM ",10,m),ot(l," iitm ",10,m),ot(l," IITm ",10,m);let p=l.join("").split(`
`).map(f=>f.trim()).join(`
`)+`
`;r.push(p),d.file(`file${n}.txt`,p)}let t=await d.generateAsync({type:"blob"}),a=await j(r.join("").replace(/iitm/gi,"IIT Madras")),u=n=>n.trim().split(/\s+/).at(0)===a,s=_o`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(t,`${e}.zip`)}>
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
  `;return{id:e,title:c,weight:i,question:s,answer:u}}var ye,we=y(()=>{"use strict";ye=A(C(),1);P();G();W()});var ve,xe=y(()=>{"use strict";ve=o=>{let i={weekday:"short",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"numeric",hour12:!0,timeZoneName:"short"};return o.toLocaleString("en-IN",i)}});var $e={};S($e,{default:()=>Xo});import Vo from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Fo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sumBy as Qo}from"https://cdn.jsdelivr.net/npm/lodash-es/+esm";async function Xo({user:o,weight:i=1}){let e="q-list-files-attributes",c="List files and attributes",m=(0,Se.default)(`${o.email}#${e}`),d=new Vo,r=[],t=new Date(2024,8,1),a=t.getTimezoneOffset()*6e4;for(let f=0;f<100;f++){let g=Math.floor(m()*1e4),k="x".repeat(g),L=new Date(t-Math.floor(m()*1e12));r.push({name:`file${f}.txt`,size:g,date:L}),d.file(`file${f}.txt`,k,{date:L})}let u=r[Math.floor(m()*r.length)].size,s=new Date(+r[Math.floor(m()*r.length)].date+a),n=await d.generateAsync({type:"blob"}),l=Qo(r.filter(f=>f.size>=u&&f.date>=s),"size"),p=Fo`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(n,`${e}.zip`)}>
          ${e}.zip
        </button>
        and extract it. Use <code>ls</code> with options to list all files in the folder along with their date and file
        size.
      </p>

      <label for="${e}" class="form-label">
        What's the total size of all files at least ${u} bytes large and modified on or after
        ${ve(s)}?
      </label>
      <input class="form-control" id="${e}" name="${e}" />
      <p class="text-muted">
        Don't <strong>copy</strong> from inside the ZIP file or use Windows Explorer to unzip. That destroys the
        timestamps. Extract using <code>unzip</code>, <code>7-Zip</code> or similar utilities and
        <em>check the timestamps</em>.
      </p>
    </div>
  `;return{id:e,title:c,weight:i,question:p,answer:l}}var Se,Ce=y(()=>{"use strict";Se=A(C(),1);P();xe()});var Te={};S(Te,{default:()=>Zo});import Yo from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Ko}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Zo({user:o,weight:i=1}){let e="q-move-rename-files",c="Move and rename files",m=(0,ke.default)(`${o.email}#${e}`),d=new Yo,r=new Set;for(let l=0;l<3;l++){let p=J(m).toLowerCase();for(let f=0;f<10;f++){let g=`${J(m)}.txt`.toLowerCase();r.has(g)||(r.add(g),d.file(`${p}/${g}`,"x"))}}let t=await d.generateAsync({type:"blob"}),a=[...new Set([...r].map(l=>`${l.replace(/[0-9]/g,p=>(parseInt(p)+1)%10)}:x
`))].sort().join(""),u=await j(a),s=l=>l.trim().split(/\s+/).at(0)===u,n=Ko`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(t,`${e}.zip`)}>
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
  `;return{id:e,title:c,weight:i,question:n,answer:s}}var ke,Ae=y(()=>{"use strict";ke=A(C(),1);P();G();W()});var Oe={};S(Oe,{default:()=>nn});import tn from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as en}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function on(o,i,e,c){for(let m=0;m<e;m++)o.splice(Math.floor(c()*(o.length+1)),0,i);return o}async function nn({user:o,weight:i=1}){let e="q-compare-files",c="Compare files",m=(0,Ee.default)(`${o.email}#${e}`),d=z(5e4,m),r=[...d],t=Math.floor(m()*50)+5;on(r,"NEW",t,m);let a=d.join("").split(`
`),u=r.join("").split(`
`),s=0;for(let g=0;g<Math.max(a.length,u.length);g++)a[g]!==u[g]&&s++;let n=s,l=new tn;l.file("a.txt",a.join(`
`)),l.file("b.txt",u.join(`
`));let p=await l.generateAsync({type:"blob"}),f=en`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>$(p,`${e}.zip`)}>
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
  `;return{id:e,title:c,weight:i,question:f,answer:n}}var Ee,Ne=y(()=>{"use strict";Ee=A(C(),1);P();W()});var an,sn,Ie,Le=y(()=>{"use strict";an=["Gold","Silver","Bronze"],sn=[o=>o.toUpperCase(),o=>o.toLowerCase(),o=>o.charAt(0).toUpperCase()+o.slice(1).toLowerCase()],Ie=o=>`${o()<.2?" ":""}${sn[Math.floor(o()*3)](an[Math.floor(o()*3)])}${o()<.2?" ":""}`});var Me={};S(Me,{default:()=>ln});import{html as Re}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sumBy as rn}from"https://cdn.jsdelivr.net/npm/lodash-es@4/+esm";import cn from"https://esm.sh/@sqlite.org/sqlite-wasm@3.46.1-build3";async function ln({user:o,weight:i=1}){let e="q-sql-ticket-sales",c="SQL: Ticket Sales",m=(0,je.default)(`${o.email}#${e}`),d=Array.from({length:1e3},()=>({type:Ie(m),units:Math.floor(m()*990)+10,price:(Math.floor(m()*150)+50)/100})),r=await cn({printErr:console.error}),t=new r.oo1.DB;t.exec("CREATE TABLE tickets (type TEXT, units INTEGER, price FLOAT)");let a=t.prepare("INSERT INTO tickets (type, units, price) VALUES (?, ?, ?)");t.exec("BEGIN TRANSACTION");for(let l of d)a.bind([l.type,l.units,l.price]).stepReset();t.exec("COMMIT"),a.finalize();let u=Re`
    <p>
      There is a <code>tickets</code> table in a SQLite database that has columns <code>type</code>, <code>units</code>,
      and <code>price</code>. Each row is a customer bid for a concert ticket.
    </p>
    <table class="table table-sm">
      <thead>
        <tr>
          <th>type</th>
          <th>units</th>
          <th>price</th>
        </tr>
      </thead>
      <tbody>
        ${d.slice(0,5).map(l=>Re`<tr>
              <td>${l.type}</td>
              <td>${l.units}</td>
              <td>${l.price}</td>
            </tr>`)}
        <tr>
          <td colspan="3">...</td>
        </tr>
      </tbody>
    </table>
    <div class="mb-3">
      <label for="${e}" class="form-label">
        What is the total sales of all the items in the "Gold" ticket type? Write SQL to calculate it.</label
      >
      <textarea class="form-control font-monospace text-bg-dark" rows="6" id="${e}" name="${e}"></textarea>
      <p class="text-muted">
        Get all rows where the Type is "Gold". Ignore spaces and treat mis-spellings like GOLD, gold, etc. as "Gold".
        Calculate the sales as Units * Price, and sum them up.
      </p>
    </div>
  `,s=rn(d.filter(l=>l.type.match(/gold/i)),l=>l.price*l.units);return{id:e,title:c,weight:i,question:u,answer:l=>{let p=t.exec(l,{rowMode:"array"}),f=Number(p[0][0]);if(Math.abs(f-s)<.01)return!0;throw new Error(`Got ${JSON.stringify(p).slice(0,100)}...`)}}}var je,qe=y(()=>{"use strict";je=A(C(),1);Le()});var nt=`## Terminal: Bash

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
`;var at=`## CSS Selectors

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
`;var st=`## Browser: DevTools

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
`;var it=`## Version Control: Git, GitHub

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
`;var rt=`## JSON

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
`;var ct=`## JavaScript tools: npx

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
`;var lt=`## Spreadsheet: Excel, Google Sheets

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
`;var dt=`## Database: SQLite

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
`;var ut=`## Unicode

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
`;var mt=`## Python tools: uv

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
`;var pt=`## Editor: VS Code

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
`;import{html as B,render as to}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var ht=(o,i)=>`${o} ${o==1?"mark":"marks"}`+(i===void 0?"":` \xB7 Bonus: ${i} ${i==1?"mark":"marks"}`);function ft(o,i){let e=B`<ol class="mt-3">
    ${o.map(({id:d,title:r,weight:t,bonus:a})=>B`<li><a href="#h${d}">${r}</a> (${ht(t,a)})</li>`)}
  </ol>`,c=[B`<h1 class="display-6">Questions</h1>`,e,...o.map(({id:d,title:r,weight:t,bonus:a,bonusMessage:u,question:s,help:n},l)=>(n&&!Array.isArray(n)&&(n=[n]),B`
        <details class="card my-5" data-question="${d}" id="h${d}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${l+1}</span>
            <span class="flex-grow-1">${r} (${ht(t,a)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${a===void 0?"":B`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${u||(a?B`Students who attempted it will receive <strong>${a} bonus ${a==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:B`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${n?n.map(p=>B`<div class="card-body border-bottom">${p}</div>`):""}
          <div class="card-body">${s}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${d}">Check</button>
          </div>
        </details>
      `))],m={index:e,questions:c};for(let[d,r]of i)to(m[r],d)}import{unsafeHTML as eo}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as oo}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var bt="https://tds.s-anand.net",yt=o=>o&&!o.match(/^(https?|mailto):/),no=new oo({renderer:{image(o,i,e){return yt(o)&&(o=`${bt}/${o}`),`<img src="${o}" alt="${e}" ${i?`title="${i}"`:""} class="img-fluid" loading="lazy">`},link(o,i,e){return yt(o)&&(o=`${bt}/${o.endsWith(".md")?`#/${o.replace(/\.md$/,"")}`:o}`),`<a href="${o}" ${i?`title="${i}"`:""} target="_blank">${e}</a>`}}}),N=o=>eo(no.parse(o));async function Wa(o,i){let e=[{...await Promise.resolve().then(()=>(wt(),gt)).then(c=>c.default({user:o,weight:.25})),help:N(pt)},{...await Promise.resolve().then(()=>(xt(),vt)).then(c=>c.default({user:o,weight:1})),help:N(mt)},{...await Promise.resolve().then(()=>(Ut(),Bt)).then(c=>c.default({user:o,weight:.5})),help:N(ct)},{...await Promise.resolve().then(()=>(zt(),Jt)).then(c=>c.default({user:o,weight:.25})),help:N(lt)},{...await Promise.resolve().then(()=>(Vt(),Ht)).then(c=>c.default({user:o,weight:.25})),help:null},{...await Promise.resolve().then(()=>(Xt(),Qt)).then(c=>c.default({user:o,weight:.5})),help:N(st)},{...await Promise.resolve().then(()=>(Zt(),Kt)).then(c=>c.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(ee(),te)).then(c=>c.default({user:o,weight:.25})),help:null},{...await Promise.resolve().then(()=>(ae(),ne)).then(c=>c.default({user:o,weight:.75})),help:N(rt)},{...await Promise.resolve().then(()=>(re(),ie)).then(c=>c.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(de(),le)).then(c=>c.default({user:o,weight:.5})),help:N(at)},{...await Promise.resolve().then(()=>(he(),pe)).then(c=>c.default({user:o,weight:1})),help:N(ut)},{...await Promise.resolve().then(()=>(be(),fe)).then(c=>c.default({user:o,weight:.5})),help:N(it)},{...await Promise.resolve().then(()=>(we(),ge)).then(c=>c.default({user:o,weight:.75})),help:N(nt)},{...await Promise.resolve().then(()=>(Ce(),$e)).then(c=>c.default({user:o,weight:.75})),help:null},{...await Promise.resolve().then(()=>(Ae(),Te)).then(c=>c.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(Ne(),Oe)).then(c=>c.default({user:o,weight:.5})),help:null},{...await Promise.resolve().then(()=>(qe(),Me)).then(c=>c.default({user:o,weight:.75})),help:N(dt)}];return ft(e,i),Object.fromEntries(e.map(({id:c,...m})=>[c,m]))}export{Wa as questions};
