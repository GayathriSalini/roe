var $t=Object.create;var X=Object.defineProperty;var _t=Object.getOwnPropertyDescriptor;var It=Object.getOwnPropertyNames;var Tt=Object.getPrototypeOf,Rt=Object.prototype.hasOwnProperty;var P=(o,i)=>()=>(o&&(i=o(o=0)),i);var O=(o,i)=>()=>(i||o((i={exports:{}}).exports,i),i.exports),_=(o,i)=>{for(var t in i)X(o,t,{get:i[t],enumerable:!0})},Ot=(o,i,t,c)=>{if(i&&typeof i=="object"||typeof i=="function")for(let h of It(i))!Rt.call(o,h)&&h!==t&&X(o,h,{get:()=>i[h],enumerable:!(c=_t(i,h))||c.enumerable});return o};var q=(o,i,t)=>(t=o!=null?$t(Tt(o)):{},Ot(i||!o||!o.__esModule?X(t,"default",{value:o,enumerable:!0}):t,o));var Pe=O((Ce,J)=>{(function(o,i,t){function c(e){var s=this,l=n();s.next=function(){var r=2091639*s.s0+s.c*23283064365386963e-26;return s.s0=s.s1,s.s1=s.s2,s.s2=r-(s.c=r|0)},s.c=1,s.s0=l(" "),s.s1=l(" "),s.s2=l(" "),s.s0-=l(e),s.s0<0&&(s.s0+=1),s.s1-=l(e),s.s1<0&&(s.s1+=1),s.s2-=l(e),s.s2<0&&(s.s2+=1),l=null}function h(e,s){return s.c=e.c,s.s0=e.s0,s.s1=e.s1,s.s2=e.s2,s}function u(e,s){var l=new c(e),r=s&&s.state,a=l.next;return a.int32=function(){return l.next()*4294967296|0},a.double=function(){return a()+(a()*2097152|0)*11102230246251565e-32},a.quick=a,r&&(typeof r=="object"&&h(r,l),a.state=function(){return h(l,{})}),a}function n(){var e=4022871197,s=function(l){l=String(l);for(var r=0;r<l.length;r++){e+=l.charCodeAt(r);var a=.02519603282416938*e;e=a>>>0,a-=e,a*=e,e=a>>>0,a-=e,e+=a*4294967296}return(e>>>0)*23283064365386963e-26};return s}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.alea=u})(Ce,typeof J=="object"&&J,typeof define=="function"&&define)});var $e=O((Ee,Q)=>{(function(o,i,t){function c(n){var e=this,s="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var r=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^r^r>>>8},n===(n|0)?e.x=n:s+=n;for(var l=0;l<s.length+64;l++)e.x^=s.charCodeAt(l)|0,e.next()}function h(n,e){return e.x=n.x,e.y=n.y,e.z=n.z,e.w=n.w,e}function u(n,e){var s=new c(n),l=e&&e.state,r=function(){return(s.next()>>>0)/4294967296};return r.double=function(){do var a=s.next()>>>11,p=(s.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},r.int32=s.next,r.quick=r,l&&(typeof l=="object"&&h(l,s),r.state=function(){return h(s,{})}),r}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xor128=u})(Ee,typeof Q=="object"&&Q,typeof define=="function"&&define)});var Ie=O((_e,Z)=>{(function(o,i,t){function c(n){var e=this,s="";e.next=function(){var r=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(r^r<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,n===(n|0)?e.x=n:s+=n;for(var l=0;l<s.length+64;l++)e.x^=s.charCodeAt(l)|0,l==s.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function h(n,e){return e.x=n.x,e.y=n.y,e.z=n.z,e.w=n.w,e.v=n.v,e.d=n.d,e}function u(n,e){var s=new c(n),l=e&&e.state,r=function(){return(s.next()>>>0)/4294967296};return r.double=function(){do var a=s.next()>>>11,p=(s.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},r.int32=s.next,r.quick=r,l&&(typeof l=="object"&&h(l,s),r.state=function(){return h(s,{})}),r}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xorwow=u})(_e,typeof Z=="object"&&Z,typeof define=="function"&&define)});var Re=O((Te,ee)=>{(function(o,i,t){function c(n){var e=this;e.next=function(){var l=e.x,r=e.i,a,p,d;return a=l[r],a^=a>>>7,p=a^a<<24,a=l[r+1&7],p^=a^a>>>10,a=l[r+3&7],p^=a^a>>>3,a=l[r+4&7],p^=a^a<<7,a=l[r+7&7],a=a^a<<13,p^=a^a<<9,l[r]=p,e.i=r+1&7,p};function s(l,r){var a,p,d=[];if(r===(r|0))p=d[0]=r;else for(r=""+r,a=0;a<r.length;++a)d[a&7]=d[a&7]<<15^r.charCodeAt(a)+d[a+1&7]<<13;for(;d.length<8;)d.push(0);for(a=0;a<8&&d[a]===0;++a);for(a==8?p=d[7]=-1:p=d[a],l.x=d,l.i=0,a=256;a>0;--a)l.next()}s(e,n)}function h(n,e){return e.x=n.x.slice(),e.i=n.i,e}function u(n,e){n==null&&(n=+new Date);var s=new c(n),l=e&&e.state,r=function(){return(s.next()>>>0)/4294967296};return r.double=function(){do var a=s.next()>>>11,p=(s.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},r.int32=s.next,r.quick=r,l&&(l.x&&h(l,s),r.state=function(){return h(s,{})}),r}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xorshift7=u})(Te,typeof ee=="object"&&ee,typeof define=="function"&&define)});var De=O((Oe,te)=>{(function(o,i,t){function c(n){var e=this;e.next=function(){var l=e.w,r=e.X,a=e.i,p,d;return e.w=l=l+1640531527|0,d=r[a+34&127],p=r[a=a+1&127],d^=d<<13,p^=p<<17,d^=d>>>15,p^=p>>>12,d=r[a]=d^p,e.i=a,d+(l^l>>>16)|0};function s(l,r){var a,p,d,g,w,f=[],y=128;for(r===(r|0)?(p=r,r=null):(r=r+"\0",p=0,y=Math.max(y,r.length)),d=0,g=-32;g<y;++g)r&&(p^=r.charCodeAt((g+32)%r.length)),g===0&&(w=p),p^=p<<10,p^=p>>>15,p^=p<<4,p^=p>>>13,g>=0&&(w=w+1640531527|0,a=f[g&127]^=p+w,d=a==0?d+1:0);for(d>=128&&(f[(r&&r.length||0)&127]=-1),d=127,g=512;g>0;--g)p=f[d+34&127],a=f[d=d+1&127],p^=p<<13,a^=a<<17,p^=p>>>15,a^=a>>>12,f[d]=p^a;l.w=w,l.X=f,l.i=d}s(e,n)}function h(n,e){return e.i=n.i,e.w=n.w,e.X=n.X.slice(),e}function u(n,e){n==null&&(n=+new Date);var s=new c(n),l=e&&e.state,r=function(){return(s.next()>>>0)/4294967296};return r.double=function(){do var a=s.next()>>>11,p=(s.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},r.int32=s.next,r.quick=r,l&&(l.X&&h(l,s),r.state=function(){return h(s,{})}),r}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xor4096=u})(Oe,typeof te=="object"&&te,typeof define=="function"&&define)});var Ue=O((He,oe)=>{(function(o,i,t){function c(n){var e=this,s="";e.next=function(){var r=e.b,a=e.c,p=e.d,d=e.a;return r=r<<25^r>>>7^a,a=a-p|0,p=p<<24^p>>>8^d,d=d-r|0,e.b=r=r<<20^r>>>12^a,e.c=a=a-p|0,e.d=p<<16^a>>>16^d,e.a=d-r|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,n===Math.floor(n)?(e.a=n/4294967296|0,e.b=n|0):s+=n;for(var l=0;l<s.length+20;l++)e.b^=s.charCodeAt(l)|0,e.next()}function h(n,e){return e.a=n.a,e.b=n.b,e.c=n.c,e.d=n.d,e}function u(n,e){var s=new c(n),l=e&&e.state,r=function(){return(s.next()>>>0)/4294967296};return r.double=function(){do var a=s.next()>>>11,p=(s.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},r.int32=s.next,r.quick=r,l&&(typeof l=="object"&&h(l,s),r.state=function(){return h(s,{})}),r}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.tychei=u})(He,typeof oe=="object"&&oe,typeof define=="function"&&define)});var Ge=O(()=>{});var qe=O((Le,W)=>{(function(o,i,t){var c=256,h=6,u=52,n="random",e=t.pow(c,h),s=t.pow(2,u),l=s*2,r=c-1,a;function p(m,b,C){var S=[];b=b==!0?{entropy:!0}:b||{};var v=f(w(b.entropy?[m,x(i)]:m??y(),3),S),A=new d(S),k=function(){for(var E=A.g(h),R=e,I=0;E<s;)E=(E+I)*c,R*=c,I=A.g(1);for(;E>=l;)E/=2,R/=2,I>>>=1;return(E+I)/R};return k.int32=function(){return A.g(4)|0},k.quick=function(){return A.g(4)/4294967296},k.double=k,f(x(A.S),i),(b.pass||C||function(E,R,I,H){return H&&(H.S&&g(H,A),E.state=function(){return g(A,{})}),I?(t[n]=E,R):E})(k,v,"global"in b?b.global:this==t,b.state)}function d(m){var b,C=m.length,S=this,v=0,A=S.i=S.j=0,k=S.S=[];for(C||(m=[C++]);v<c;)k[v]=v++;for(v=0;v<c;v++)k[v]=k[A=r&A+m[v%C]+(b=k[v])],k[A]=b;(S.g=function(E){for(var R,I=0,H=S.i,B=S.j,j=S.S;E--;)R=j[H=r&H+1],I=I*c+j[r&(j[H]=j[B=r&B+R])+(j[B]=R)];return S.i=H,S.j=B,I})(c)}function g(m,b){return b.i=m.i,b.j=m.j,b.S=m.S.slice(),b}function w(m,b){var C=[],S=typeof m,v;if(b&&S=="object")for(v in m)try{C.push(w(m[v],b-1))}catch{}return C.length?C:S=="string"?m:m+"\0"}function f(m,b){for(var C=m+"",S,v=0;v<C.length;)b[r&v]=r&(S^=b[r&v]*19)+C.charCodeAt(v++);return x(b)}function y(){try{var m;return a&&(m=a.randomBytes)?m=m(c):(m=new Uint8Array(c),(o.crypto||o.msCrypto).getRandomValues(m)),x(m)}catch{var b=o.navigator,C=b&&b.plugins;return[+new Date,o,C,o.screen,x(i)]}}function x(m){return String.fromCharCode.apply(0,m)}if(f(t.random(),i),typeof W=="object"&&W.exports){W.exports=p;try{a=Ge()}catch{}}else typeof define=="function"&&define.amd?define(function(){return p}):t["seed"+n]=p})(typeof self<"u"?self:Le,[],Math)});var L=O((ir,Me)=>{var Zt=Pe(),eo=$e(),to=Ie(),oo=Re(),ro=De(),so=Ue(),G=qe();G.alea=Zt;G.xor128=eo;G.xorwow=to;G.xorshift7=oo;G.xor4096=ro;G.tychei=so;Me.exports=G});function T(o){return Array.from({length:Math.floor(o()*10)+1},()=>je[Math.floor(o()*je.length)]).join("")}var je,Ne=P(()=>{"use strict";je="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var Be={};_(Be,{default:()=>lo});import{html as ao}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{fromMarkdown as no}from"https://cdn.jsdelivr.net/npm/mdast-util-from-markdown@2/+esm";import{gfmFromMarkdown as io}from"https://cdn.jsdelivr.net/npm/mdast-util-gfm@3/+esm";import{gfm as co}from"https://cdn.jsdelivr.net/npm/micromark-extension-gfm@3/+esm";function z(o){return o?typeof o.value=="string"?o.value:o.children?o.children.map(z).join(""):"":""}function N(o,i){return i(o)?!0:o.children?.some(t=>N(t,i))??!1}async function lo({user:o,weight:i=.75}){let t="q-markdown-architecture",c="Author a deployment architecture markdown",h=(0,Fe.default)(`${o.email}#${t}`),u=`${T(h)}-${T(h)}`.replace(/[^a-zA-Z0-9-]/g,"").slice(0,12),n=`${u}`.toLowerCase(),e={edge:`edge-${T(h).toLowerCase()}`,api:`api-${T(h).toLowerCase()}`,worker:`worker-${T(h).toLowerCase()}`},s=`compliance-${T(h).toLowerCase()}`,l=`${T(h)}-${T(h)}-${T(h)}`.toLowerCase(),r=async p=>{if(typeof p!="string"||!p.trim())throw new Error("Provide the Markdown document");if(!p.includes(`[^${s}]`))throw new Error(`Missing footnote reference [^${s}] in body text`);if(!p.includes(`[^${s}]:`))throw new Error(`Missing footnote definition [^${s}]: ...`);if(!p.toLowerCase().includes(l))throw new Error(`Missing guardrail token ${l}`);let d=no(p,{extensions:[co()],mdastExtensions:[io()]});if(!N(d,m=>m.type!=="heading"||m.depth!==1?!1:z(m).toLowerCase().includes(`project ${u.toLowerCase()} deployment`)))throw new Error(`Include an H1 with text like "Project ${u} Deployment"`);let w=[];if(d.children?.forEach(m=>{m.type==="heading"&&m.depth===2&&w.push(m)}),w.length<2)throw new Error("Add at least two H2 sections (## headings) describing the architecture");let f=[{predicate:m=>m.type==="strong",message:"Include bold text"},{predicate:m=>m.type==="emphasis",message:"Include italic text"},{predicate:m=>m.type==="delete",message:"Include strikethrough text using ~~text~~"},{predicate:m=>m.type==="link",message:"Add at least one hyperlink"},{predicate:m=>m.type==="table",message:"Include a Markdown table summarising services"},{predicate:m=>m.type==="inlineCode"&&m.value.trim()===`uv deploy ${n}`,message:`Include inline code snippet "\`uv deploy ${n}\`"`},{predicate:m=>m.type==="listItem"&&m.checked===!0,message:"Add a task list item marked as complete (- [x] ...)"},{predicate:m=>m.type==="listItem"&&m.checked===!1,message:"Add a task list item marked as pending (- [ ] ...)"},{predicate:m=>m.type==="footnoteDefinition"&&m.identifier===s,message:`Define the [^${s}] footnote at the end`}];for(let{predicate:m,message:b}of f)if(!N(d,m))throw new Error(b);let y=(()=>{let m=null;return N(d,b=>(!m&&b.type==="code"&&b.lang==="mermaid"&&(m=b),!1)),m})();if(!y)throw new Error("Add a fenced mermaid code block with ```mermaid");for(let m of Object.values(e))if(!y.value.includes(m))throw new Error(`Mermaid diagram must reference ${m}`);if(!N(d,m=>m.type!=="blockquote"?!1:z(m).includes("[!NOTE]")||z(m).includes("[!IMPORTANT]")))throw new Error("Add a blockquote callout like > [!NOTE] ... describing a deployment guardrail");return!0},a=ao`
    <div class="mb-3">
      <p>
        Draft an architecture note in Markdown titled <strong>Project ${u} Deployment</strong> covering how a
        data product moves from staging to production. Document the edge cache, API tier, and background workers.
      </p>
      <p>Your document must include all of the following:</p>
      <ul>
        <li>H1 heading: <code>Project ${u} Deployment</code></li>
        <li>
          A mermaid diagram showing nodes <code>${e.edge}</code>, <code>${e.api}</code>, and
          <code>${e.worker}</code>
        </li>
        <li>Inline code snippet <code>uv deploy ${n}</code> explaining how to ship the release</li>
        <li>A GFM task list with at least one checked and one unchecked item calling out deployment tasks</li>
        <li>A table summarising tiers, responsibility, and scaling plans</li>
        <li>
          A callout written as <code>&gt; [!NOTE]</code> (or <code>&gt; [!IMPORTANT]</code>) referencing guardrail token
          <code>${l}</code>
        </li>
        <li>
          The footnote reference <code>[^${s}]</code> in the body and its footnote definition describing an
          audit step
        </li>
      </ul>
      <p>
        Also weave in bold, italic, strikethrough text, at least one hyperlink, and the guardrail token
        <code>${l}</code> somewhere in prose.
      </p>
      <label for="${t}" class="form-label">Paste your Markdown here:</label>
      <textarea class="form-control" id="${t}" name="${t}" rows="16"></textarea>
    </div>
  `;return{id:t,title:c,weight:i,question:a,answer:r}}var Fe,We=P(()=>{"use strict";Fe=q(L(),1);Ne()});var re,se,ze=P(()=>{"use strict";re=o=>new Promise((i,t)=>{let c=new Image;c.onload=()=>i(c),c.onerror=t,c.src=o}),se=o=>{let i=document.createElement("canvas"),t=i.getContext("2d");return i.width=o.width,i.height=o.height,t.drawImage(o,0,0),t.getImageData(0,0,i.width,i.height).data}});var Ke={};_(Ke,{default:()=>uo});import{html as po}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function uo({user:o,weight:i=1}){let t="q-image-compression-dynamic",c="Compress an image",h=(0,Ve.default)(`${o.email}#${t}`),u=document.createElement("canvas");u.width=u.height=500;let n=u.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,500,500),n.globalAlpha=.5,["red","green","blue"].forEach(p=>{n.fillStyle=p,n.fillRect(h()*400,h()*400,100,100)});let e=u.toDataURL("image/png"),s=await re(e),l=se(s),r=async()=>{let p=document.getElementById(t);if(!p.files.length)throw new Error("No image uploaded");let d=p.files[0];if(d.size>400)throw new Error("Image should be less than 400 bytes");let g=await re(URL.createObjectURL(d));if(s.width!==g.width||s.height!==g.height)throw new Error("Image dimensions do not match the original");let w;try{w=se(g)}catch(f){throw new Error(`Could not process image. Is it a browser-supported image? ${f.message}`)}if(!l.every((f,y)=>f===w[y]))throw new Error("Image pixels do not match the original");return!0},a=po`
    <div class="mb-3">
      <p><strong>Case Study: eShopCo Bandwidth Reduction</strong></p>
      <p>
        eShopCo, a global e-commerce platform, delivers thousands of product images every day. By ensuring each image is
        losslessly compressed below 400 bytes, they reduce page load times by 30%, improve search ranking, and cut
        bandwidth costs—all while maintaining crystal-clear visuals that drive customer engagement.
      </p>
      <p>Download the image below and compress it <em>losslessly</em> to an image that is less than 400 bytes.</p>
      <p><img src="${e}" width="500" height="500" /></p>
      <p>By losslessly, we mean that every pixel in the new image should be identical to the original image.</p>
      <label for="${t}" class="form-label"> Upload your losslessly compressed image (less than 400 bytes) </label>
      <input class="form-control" id="${t}" name="${t}" type="file" accept="image/*" />
    </div>
  `;return{id:t,title:c,weight:i,question:a,answer:r}}var Ve,Xe=P(()=>{"use strict";Ve=q(L(),1);ze()});var Ye={};_(Ye,{default:()=>mo});import{html as ho}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function mo({user:o,weight:i=1}){let t="q-github-pages",c="Host your portfolio on GitHub Pages",h=async n=>{if(n=n.trim(),!new URL(n).hostname.includes("github.io"))throw new Error("URL should be hosted on github.io");let s=await fetch(`/proxy/${n}`).then(l=>l.text());if(!s.match(o.email))throw new Error(`${o.email} is not in the response: ${s.slice(0,1e3)}...`);return!0},u=ho`
    <div class="mb-3">
      <p>
        Publish a page using <a href="https://pages.github.com/">GitHub Pages</a> that showcases your work. Ensure that
        your email address <strong><code>${o.email}</code></strong> is in the page's HTML.
      </p>
      <p>
        GitHub pages are served via CloudFlare which
        <a href="https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/">obfuscates emails</a>.
        So, wrap your email address inside a:
        <pre><code class="language-html">&lt;!--email_off--&gt;${o.email}&lt;!--/email_off--&gt;</code></pre>
      </p>
      <label for="${t}" class="form-label">
        What is the GitHub Pages URL? It might look like:
        <code>https://[USER].github.io/[REPO]/</code>
      </label>
      <input class="form-control" id="${t}" name="${t}" />
      <p class="text-muted">
        If a recent change that's not reflected, add <code>?v=1</code>, <code>?v=2</code> to the URL to bust the cache.
      </p>
    </div>
  `;return{id:t,title:c,weight:i,question:u,answer:h}}var Je=P(()=>{"use strict"});function M(o,i){let t=URL.createObjectURL(o),c=document.createElement("a");c.href=t,c.download=i,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(t)}var V=P(()=>{"use strict"});async function D(o){let t=new TextEncoder().encode(o),c=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(c)).map(n=>n.toString(16).padStart(2,"0")).join("")}var F=P(()=>{"use strict"});var Ze={};_(Ze,{default:()=>fo});import{html as go}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function fo({user:o,weight:i=.75}){let t="q-colab-secrets-drive",c="Harden a Colab secrets + Drive workflow",h=(0,Qe.default)(`${o.email}#${t}`),u=Array.from({length:16},(d,g)=>{let w=Math.floor(h()*2500)+2200,f=.012+h()*.02;g%4===0&&(f=.024+h()*.015);let y=Math.round(w*f);return{window:`2025-09-${String(g+1).padStart(2,"0")}T${String(8+g%6).padStart(2,"0")}:00`,requests:w,failures:y}}),n=["window,requests,failures",...u.map(({window:d,requests:g,failures:w})=>`${d},${g},${w}`)].join(`
`),e=new Blob([n],{type:"text/csv"}),s=`GA2-${(await D(`${o.email}:colab-secret`)).slice(0,8).toUpperCase()}`,l=u.filter(({requests:d,failures:g})=>g/d>=.02).reduce((d,{failures:g})=>d+g,0),r=`${s.slice(-4)}-${String(l).padStart(3,"0")}`,a=async d=>{let g=d.trim().toUpperCase();if(!g)throw new Error("Enter the verification code produced by your notebook");if(g!==r)throw new Error("That code doesn't match the expected result. Re-check the token suffix and failure totals.");return!0},p=go`
    <div class="mb-3">
      <p>
        eShopCo wants every deployment notebook to read secrets safely and pull incident metrics from Google Drive.
        Mount Drive, store the deployment token securely, and fix the script so it reports the correct verification
        code.
      </p>
      <ol>
        <li>
          Download the incident metrics CSV
          <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(e,`${t}.csv`)}>
            ${t}.csv
          </button>
          and upload it to <code>MyDrive/ga2-deployment/incident-metrics.csv</code>.
        </li>
        <li>
          In Colab, add a notebook secret named <code>GA2_API_KEY</code> with the value
          <code>${s}</code> using the <strong>View → Variables &amp; secrets</strong> panel. You'll retrieve
          it at runtime via <code>google.colab.userdata</code> in the next step.
        </li>
        <li>
          Mount Google Drive and execute the following cell after fixing the bugs (path, secret lookup, string format):
          <pre><code class="language-python">from google.colab import drive, userdata
import pandas as pd
from pathlib import Path

drive.mount("/content/gdrive")
api_token = userdata["GA2_API_KEY"]
root = Path("/content/drive/MyDrive/ga2-deployment")
data = pd.read_csv(root / "incident-metrics.csv")
# Calculate error_rate per window
error_rate = data["failures"] / data["requests"]
critical = data[error_rate &gt; 0.02]
verification = f"{api_token[:4]}-{critical['failures'].sum()}"
print(verification)</code></pre>
        </li>
      </ol>
      <p>
        The notebook should print a code like <code>XXXX-NNN</code> where <code>XXXX</code> is the final four characters
        of the token and <code>NNN</code> is the total failures for windows with <code>error_rate ≥ 0.02</code>,
        zero-padded to three digits.
      </p>
      <div class="alert alert-warning">
        <strong>Don't forget:</strong> use <code>drive.mount("/content/drive")</code>, fetch the secret with
        <code>userdata.get("GA2_API_KEY")</code>, and format the code as <code>{token[-4:].upper()}-{total:03d}</code>.
      </div>
      <label for="${t}" class="form-label">What verification code did your fixed notebook print?</label>
      <input class="form-control" id="${t}" name="${t}" placeholder="ABCD-123" />
    </div>
  `;return{id:t,title:c,weight:i,question:p,answer:a}}var Qe,et=P(()=>{"use strict";Qe=q(L(),1);V();F()});var tt,ae,ne=P(()=>{"use strict";tt=(o,i,t)=>ae([...o],t).slice(0,i),ae=function(o,i){for(let t=o.length-1;t>0;t--){let c=Math.floor(i()*(t+1));[o[t],o[c]]=[o[c],o[t]]}return o}});var at={};_(at,{default:()=>bo});import{html as wo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function yo(o,i){let t=[...o].sort((n,e)=>n-e),c=(t.length-1)*i,h=Math.floor(c),u=c-h;return t[h+1]!==void 0?t[h]+u*(t[h+1]-t[h]):t[h]}async function bo({user:o,weight:i=1}){let t="q-vercel-latency",c="Deploy a POST analytics endpoint to Vercel",h=(0,st.default)(`${o.email}#${t}`),u=[];for(let a of ot)for(let p=0;p<12;p++){let d=rt[Math.floor(h()*rt.length)],g=110+h()*120,w=(h()-.5)*25,f=+(g+w).toFixed(2),y=+(97.1+h()*2.4).toFixed(3);u.push({region:a,service:d,latency_ms:f,uptime_pct:y,timestamp:20250301+p})}let n={regions:tt(ot,2,h),threshold_ms:Math.round(150+h()*40)},e=new Blob([JSON.stringify(u,null,2)],{type:"application/json"}),s=n.regions.map(a=>{let p=u.filter(f=>f.region===a),d=p.map(f=>f.latency_ms),g=p.map(f=>f.uptime_pct),w=p.filter(f=>f.latency_ms>n.threshold_ms).length;return{region:a,avg_latency:Number((d.reduce((f,y)=>f+y,0)/d.length).toFixed(2)),p95_latency:Number(yo(d,.95).toFixed(2)),avg_uptime:Number((g.reduce((f,y)=>f+y,0)/g.length).toFixed(3)),breaches:w}}),l=async a=>{if(a=a.trim(),!new URL(a).hostname.includes("vercel.app"))throw new Error("Deploy to Vercel so the hostname ends with vercel.app");let d=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!d.ok)throw new Error(`Server returned HTTP ${d.status}`);if(d.headers.get("access-control-allow-origin")!=="*")throw new Error("Enable CORS with Access-Control-Allow-Origin: *");let w=await d.json(),f=Array.isArray(w.regions)?w.regions:w.regions&&typeof w.regions=="object"?Object.keys(w.regions).map(y=>({region:y,...w.regions[y]})):null;if(!f)throw new Error("Response should include a regions array or object");for(let y of s){let x=f.find(A=>(A.region??A.name??A.id)===y.region);if(!x)throw new Error(`Missing stats for region ${y.region}`);let m=A=>typeof A=="number"?A:Number(A),b=m(x.avg_latency??x.average_latency),C=m(x.p95_latency??x.p95),S=m(x.avg_uptime??x.uptime),v=m(x.breaches??x.violation_count);if(!Number.isFinite(b)||Math.abs(b-y.avg_latency)>.5)throw new Error(`avg_latency for ${y.region} should be ${y.avg_latency}`);if(!Number.isFinite(C)||Math.abs(C-y.p95_latency)>.5)throw new Error(`p95_latency for ${y.region} should be ${y.p95_latency}`);if(!Number.isFinite(S)||Math.abs(S-y.avg_uptime)>.2)throw new Error(`avg_uptime for ${y.region} should be ${y.avg_uptime}`);if(!Number.isFinite(v)||v!==y.breaches)throw new Error(`breaches for ${y.region} should be ${y.breaches}`)}return!0},r=wo`
    <div class="mb-3">
      <p>
        eShopCo streams latency pings from every storefront to a small FastAPI service. Product managers want a
        serverless endpoint they can call from dashboards to check whether a deployment stays under target latency.
      </p>
      <p>
        Download the sample telemetry bundle
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(e,`${t}.json`)}>
          ${t}.json
        </button>
        and deploy a Python endpoint on <strong>Vercel</strong>.
      </p>
      <p>Your endpoint must:</p>
      <ul>
        <li>Accept a <code>POST</code> request with JSON body <code>{"regions": [...], "threshold_ms": 180}</code></li>
        <li>
          Return per-region metrics: <code>avg_latency</code> (mean), <code>p95_latency</code> (95th percentile),
          <code>avg_uptime</code> (mean), and <code>breaches</code> (count of records above threshold)
        </li>
        <li>Enable CORS for <code>POST</code> requests from any origin</li>
      </ul>
      <p>
        We'll send <code>${JSON.stringify(n)}</code> to your endpoint and verify the response (order doesn't
        matter).
      </p>
      <label for="${t}" class="form-label">What is the POST endpoint URL?</label>
      <input class="form-control" id="${t}" name="${t}" placeholder="https://your-app.vercel.app/api/latency" />
    </div>
  `;return{id:t,title:c,weight:i,question:r,answer:l}}var st,ot,rt,nt=P(()=>{"use strict";st=q(L(),1);V();ne();ot=["apac","emea","amer"],rt=["checkout","catalog","analytics","recommendations","payments","support"]});var it={};_(it,{default:()=>ko});import{html as vo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ko({user:o,weight:i=1}){let t="q-github-action",c="Create a GitHub Action",h=async n=>{let e=n.match(/https:\/\/github\.com\/([^/]+)\/([^/]+)/);if(!e)throw new Error("URL does not match https://github.com/<user>/<repo>");let[,s,l]=e,r=`https://api.github.com/repos/${s}/${l}/actions/runs`,{workflow_runs:a}=await fetch(r).then(g=>g.json());if(!a?.length)throw new Error("No runs found");let{jobs_url:p}=a[0],{jobs:d}=await fetch(p).then(g=>g.json());for(let{steps:g}of d)for(let{name:w}of g)if(w.includes(o.email))return!0;throw new Error(`No step matches ${o.email}`)},u=vo`
    <div class="mb-3">
      <p>
        Create a <a href="https://github.com/features/actions">GitHub action</a> on one of your GitHub repositories.
        Make sure one of the steps in the action has a name that contains your email address <code>${o.email}</code>.
        For example:
      </p>
      <pre><code class="language-yaml">
jobs:
  test:
    steps:
      - name: ${o.email}
        run: echo "Hello, world!"
      </code></pre>
      <p>Trigger the action and make sure it is the <strong>most recent action</strong>.</p>
      <p>
        <label for="${t}" class="form-label">
          What is your repository URL? It will look like:
          <code>https://github.com/USER/REPO</code>
        </label>
        <input class="form-control" id="${t}" name="${t}" />
      </p>
    </div>
  `;return{id:t,title:c,weight:i,question:u,answer:h}}var ct=P(()=>{"use strict"});var lt={};_(lt,{default:()=>xo});import{html as Ao}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function xo({user:o,weight:i=1}){let t="q-github-action-cache",c="Create a GitHub Action with dependency caching",h=(await D(`${o.email}:gha-cache`)).slice(-7),u=`prime-cache-${h}`,n=async s=>{let l=s.trim().match(/https:\/\/github\.com\/([^/]+)\/([^/]+)/);if(!l)throw new Error("Provide a GitHub repository URL like https://github.com/user/repo");let[,r,a]=l,p=`https://api.github.com/repos/${r}/${a}/actions/runs`,d=await fetch(p);if(!d.ok)throw new Error(`Unable to fetch workflow runs: HTTP ${d.status}`);let{workflow_runs:g}=await d.json();if(!g?.length)throw new Error("No workflow runs found. Trigger the workflow so it appears in runs list.");let w=g[0],f=await fetch(w.jobs_url);if(!f.ok)throw new Error("Unable to fetch job details for the latest run");let{jobs:y}=await f.json(),m=y.flatMap(A=>A.steps??[]).find(A=>A.name?.includes(u));if(!m)throw new Error(`No workflow step named ${u}`);if(m.conclusion!=="success")throw new Error(`Workflow step ${u} did not succeed (status: ${m.conclusion})`);let b=w.path;if(!b)throw new Error("GitHub did not return the workflow path; ensure you're using a normal workflow, not a re-run");let C=w.head_branch??w.run_attempt?.head_branch??"main",S=`https://raw.githubusercontent.com/${r}/${a}/${C}/${b}`,v=await fetch(S).then(A=>{if(!A.ok)throw new Error(`Unable to download workflow file from ${S}`);return A.text()});if(!/actions\/cache@v?\d+/i.test(v))throw new Error("Workflow file must use actions/cache@v4 (or newer) to prime dependencies");if(!v.includes(`key: cache-${h}`))throw new Error(`Cache key cache-${h} not found in workflow file`);return!0},e=Ao`
    <div class="mb-3">
      <p>
        Speed up your CI by adding caching. Create a GitHub Actions workflow in one of your repositories that uses
        <code>actions/cache@v4</code> (or newer) to cache dependencies. Prime the cache with a key named
        <code>cache-${h}</code> and include a step named <code>${u}</code> that echoes the cache hit/miss
        result.
      </p>
      <p>
        Push the workflow, run it once, then share your repository. We'll inspect the most recent run and verify that
        the cache step succeeded.
      </p>
      <label for="${t}" class="form-label">Repository URL</label>
      <input class="form-control" id="${t}" name="${t}" placeholder="https://github.com/user/repo" />
      <p class="form-text text-muted">Keep the latest run public until grading completes.</p>
    </div>
  `;return{id:t,title:c,weight:i,question:e,answer:n}}var dt=P(()=>{"use strict";F()});var ut={};_(ut,{default:()=>Co});import{html as So}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Co({user:o,weight:i=1}){let t="q-huggingface-docker",c="Publish a Docker Space with environment guardrails",h=(0,pt.default)(`${o.email}#${t}`),u=7e3+Math.floor(h()*500),n=`ga2-${(await D(`${o.email}:hf-space`)).slice(0,6)}`,e=`GA2_TOKEN_${(await D(`${o.email}:hf-secret`)).slice(-4).toUpperCase()}`,s=`deployment-ready-${n}`,l=async a=>{let p=a.trim().replace(/\/$/,"");if(!p.startsWith("https://huggingface.co/spaces/"))throw new Error("Submit the public Hugging Face Spaces URL (https://huggingface.co/spaces/username/space)");let d=p.replace("https://huggingface.co/spaces/","https://huggingface.co/api/spaces/"),g=(k,E={})=>fetch(k,{cache:"no-store",...E,referrerPolicy:"no-referrer"}),w=await g(d).then(k=>{if(!k.ok)throw new Error(`Unable to fetch space metadata (HTTP ${k.status})`);return k.json()});if(w.sdk!=="docker")throw new Error("Space must be configured with the Docker SDK");if(w.private)throw new Error("Space must be public before submitting");if(!w.siblings?.length)throw new Error("Space repository not found. Ensure it is public");let f=w.cardData;if(f?.app_port!==u)throw new Error(`Set app_port to ${u}`);if(f?.title!==n)throw new Error(`Space title should be ${n}`);let y=`${d}/tree/main`,x=await g(y).then(k=>k.json());if(!((k="")=>x.filter(E=>E.path.startsWith(k)).map(E=>({path:E.path,type:E.type})))().some(k=>k.path==="Dockerfile"))throw new Error("Dockerfile missing in space repository");let C=await g(`${a}/raw/main/Dockerfile`).then(k=>k.text());if(!C.includes("USER user"))throw new Error("Dockerfile must switch to non-root user UID 1000");if(!C.includes(`EXPOSE ${u}`))throw new Error(`Dockerfile should expose port ${u}`);if(!/ENV\s+APP_PORT=/.test(C))throw new Error("Dockerfile should set ENV APP_PORT from build arguments or defaults");let S=await g(`${a}/raw/main/requirements.txt`).then(k=>k.text());if(!S.toLowerCase().includes("fastapi"))throw new Error("requirements.txt must include FastAPI");if(!S.toLowerCase().includes("uvicorn"))throw new Error("requirements.txt must include uvicorn");let v=await g(`${a}/raw/main/README.md`).then(k=>k.text());if(!v.includes(s))throw new Error(`README.md must mention ${s}`);if(!new RegExp(`app_port:\\s*${u}`).test(v))throw new Error(`README frontmatter should declare app_port: ${u}`);if(!/sdk:\s*docker/.test(v))throw new Error("README frontmatter should specify sdk: docker");if((w.runtime.hardware.current??"CPU-basic")!=="cpu-basic")throw new Error("Keep the Space on the free CPU Basic tier (hardware should be cpu-basic)");return!0},r=So`
    <div class="mb-3">
      <p>
        Containerize the deployment observability API on Hugging Face Spaces using the Docker SDK. The grader verifies
        the repository metadata directly from Hugging Face, so make sure your Space stays public while you submit.
      </p>
      <ol>
        <li>Create a Space named <code>${n}</code> using the Docker SDK (public visibility, CPU Basic tier).</li>
        <li>
          Configure <code>README.md</code> frontmatter with <code>sdk: docker</code>, <code>app_port: ${u}</code>,
          and a description that includes <code>${s}</code>.
        </li>
        <li>
          Author a Dockerfile that:
          <ul>
            <li>Uses <code>python:3.11-slim</code> or equivalent and creates UID 1000 user</li>
            <li>Sets <code>ENV APP_PORT</code> and exposes <code>${u}</code></li>
            <li>Runs <code>uvicorn main:app</code> on the configured port</li>
          </ul>
        </li>
        <li>
          Add <code>requirements.txt</code> with <code>fastapi</code> and <code>uvicorn[standard]</code> (plus any
          extras you need).
        </li>
        <li>In the Space settings, create a secret named <code>${e}</code> with any token value.</li>
      </ol>
      <p>
        When the Space builds successfully, paste the public Space URL below (e.g.
        https://huggingface.co/spaces/user/${n}).
      </p>
      <label for="${t}" class="form-label">Hugging Face Space URL</label>
      <input
        class="form-control"
        id="${t}"
        name="${t}"
        type="url"
        placeholder="https://huggingface.co/spaces/you/${n}"
      />
      <p class="form-text text-muted">Keep the Space public until grading is complete.</p>
    </div>
  `;return{id:t,title:c,weight:i,question:r,answer:l}}var pt,ht=P(()=>{"use strict";pt=q(L(),1);F()});var mt={};_(mt,{default:()=>Eo});import{html as Po}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Eo({user:o,weight:i=1}){let t="q-docker-hub-image",c="Push an image to Docker Hub",h=async n=>{n=n.trim();let s=n.split("?")[0].match(/https:\/\/hub\.docker\.com\/repository\/docker\/([^/]+)\/([^/]+)\//);if(!s)throw new Error("URL does not match https://hub.docker.com/repository/docker/<user>/<repo>/...");let l=new URL(n).searchParams.get("identifier")??s[1],r=new URL(n).searchParams.get("secret"),a=`https://hub.docker.com/v2/namespaces/${s[1]}/repositories/${s[2]}/tags`,p={};if(r){console.log("Secret",r);let{access_token:f}=await fetch("/proxy/https://hub.docker.com/v2/auth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:l,secret:r})}).then(y=>y.json());p={Authorization:`Bearer ${f}`}}console.log(p);let{results:d}=await fetch(`/proxy/${a}`,{headers:p}).then(f=>f.json()),g=d.map(f=>f.name),w=o.email.split("@")[0];if(!g.includes(w))throw new Error(`${w} is not one of the tags in ${a}`);return!0},u=Po`
    <div class="mb-3">
      <p>
        Create and push an image to <a href="https://hub.docker.com/">Docker Hub</a>. Add a tag named
        <code>${o.email.split("@")[0]}</code> to the image.
      </p>
      <p class="text-muted small">
        If you hit rate limits, add an optional <code>?secret=$TOKEN&identifier=$USER</code> to your URL
        (<a href="https://docs.docker.com/security/for-developers/access-tokens/" target="_blank">get token</a>).
      </p>
      <label for="${t}" class="form-label">
        What is the Docker image URL? It should look like:
        <code>https://hub.docker.com/repository/docker/$USER/$REPO/general?secret=$TOKEN&identifier=$USER</code>
      </label>
      <input class="form-control" id="${t}" name="${t}" />
    </div>
  `;return{id:t,title:c,weight:i,question:u,answer:h}}var gt=P(()=>{"use strict"});var ft={};_(ft,{default:()=>Io});import{html as $o}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function _o(o){try{return atob(o.replace(/\n/g,""))}catch{throw new Error("Unable to decode devcontainer.json returned by GitHub")}}async function Io({user:o,weight:i=1}){let t="q-github-codespaces-devcontainer",c="Configure a Codespace devcontainer",u=`ga2-${(await D(`${o.email}:codespace`)).slice(0,6)}`,n=async s=>{let l=s.trim().split(/\s+/);if(l.length!==2)throw new Error("Submit the repository in owner/repo format followed by a GitHub token (two space-separated parts)");let[r,a]=l;if(!r.includes("/"))throw new Error("Repository should be OWNER/REPO");let p={Authorization:`Bearer ${a}`,Accept:"application/vnd.github+json"},d=await fetch(`https://api.github.com/repos/${r}/codespaces`,{headers:p});if(!d.ok)throw new Error("Unable to list Codespaces for that repo. Keep the codespace running?");let{codespaces:g}=await d.json();if(!g?.length)throw new Error("Create a Codespace for that repository and keep it active while submitting");if(!g.find(m=>m.state==="Available"||m.state==="InProgress"))throw new Error("No active Codespace found (state should be Available)");let f=await fetch(`https://api.github.com/repos/${r}/contents/.devcontainer/devcontainer.json`,{headers:p});if(!f.ok)throw new Error("Unable to fetch .devcontainer/devcontainer.json (did you commit it to the repo?)");let y=await f.json(),x=_o(y.content);if(!x.includes('"name"'))throw new Error("devcontainer.json should have a name field");if(!x.includes(`"${u}"`))throw new Error(`Set devcontainer name to ${u}`);if(!/ghcr\.io\/devcontainers\/features\/python:1/.test(x))throw new Error("Include the python devcontainer feature to preinstall Python");if(!x.includes("astral-sh.uv"))throw new Error("Install the astral-sh.uv VS Code extension");if(!x.includes("ms-python.python"))throw new Error("Install the ms-python.python VS Code extension");if(!x.includes("postCreateCommand"))throw new Error("Add a postCreateCommand that bootstraps dependencies with uv");if(!x.toLowerCase().includes("uv pip install fastapi"))throw new Error("postCreateCommand should run 'uv pip install fastapi' (or similar) to prime dependencies");return!0},e=$o`
    <div class="mb-3">
      <p>
        For smoother onboarding, set up a Codespace devcontainer that mirrors the deployment tooling stack. Create or
        use a public repository, add a <code>.devcontainer/devcontainer.json</code>, and ensure it:
      </p>
      <ul>
        <li>Has <code>"name": "${u}"</code></li>
        <li>Uses the <code>ghcr.io/devcontainers/features/python:1</code> feature</li>
        <li>Installs VS Code extensions <code>astral-sh.uv</code> and <code>ms-python.python</code></li>
        <li>Runs a <code>postCreateCommand</code> that primes dependencies via <code>uv pip install fastapi</code></li>
      </ul>
      <p>
        Launch a Codespace from that repository and keep it alive. Then run
        <code>echo $GITHUB_REPOSITORY $GITHUB_TOKEN</code>
        inside the Codespace terminal—the same as an authenticated PAT for the duration of the session. Paste the output
        (two space-separated values) below.
      </p>
      <label for="${t}" class="form-label">Repository slug and token</label>
      <input class="form-control" id="${t}" name="${t}" placeholder="OWNER/REPO ghp_xxx" />
    </div>
  `;return{id:t,title:c,weight:i,question:e,answer:n}}var wt=P(()=>{"use strict";F()});function K(o,i,t={verbose:!1},c=""){if(!(o===null&&i===null)){if(o===null||i===null)throw new Error(`At ${c||"root"}: Expected ${o}, but got ${i}`);if(typeof o!="object"&&typeof i!="object"){if(o!==i)throw new Error(`At ${c||"root"}: Values don't match`+(t.verbose?`. Expected: ${JSON.stringify(o)}. Actual: ${JSON.stringify(i)}`:""));return}if(Array.isArray(o)!==Array.isArray(i))throw new Error(`At ${c||"root"}: Type mismatch - one is array, other is object`);if(Array.isArray(o)){if(o.length!==i.length)throw new Error(`At ${c||"root"}: Array length mismatch`+(t.verbose?`. Expected: ${o.length}. Actual: ${i.length}`:""));o.forEach((h,u)=>{K(h,i[u],t,`${c}[${u}]`)})}else{let h=Object.keys(o).sort(),u=Object.keys(i).sort();if(h.length!==u.length)throw new Error(`At ${c||"root"}: Different number of properties`+(t.verbose?`. Expected: ${h.length}. Actual: ${u.length}`:""));for(let n=0;n<h.length;n++)if(h[n]!==u[n])throw new Error(`At ${c||"root"}: Property name mismatch`+(t.verbose?`. Expected: ${JSON.stringify(h[n])}. Actual: ${JSON.stringify(u[n])}`:""));h.forEach(n=>{K(o[n],i[n],t,c?`${c}.${n}`:n)})}}}var yt=P(()=>{"use strict"});var bt,vt=P(()=>{"use strict";bt=(o,i,t)=>{let c=Array.from({length:o},(u,n)=>({studentId:n+1,class:`${Math.floor(t()*12)+1}${String.fromCharCode(65+Math.floor(t()*26))}`})),h=c.flatMap(u=>Array.from({length:Math.floor(t()*i)+1},(n,e)=>({studentId:u.studentId,subject:`Subject #${e+1}`})));return{students:c,subjects:h}}});var At={};_(At,{default:()=>Ro});import{html as To}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ro({user:o,weight:i=1}){let t="q-fastapi",c="Write a FastAPI server to serve data",h=(0,kt.default)(`${o.email}#${t}`),{students:u}=bt(2e3,400,h),n=`studentId,class
`+u.map(a=>`${a.studentId},${a.class}`).join(`
`),e=new Blob([n],{type:"text/csv"}),s=[...new Set(u.map(a=>a.class))],l=async a=>{if(!a)throw new Error("URL is required");let p=new URLSearchParams,d=ae([...s],Math.random).slice(0,4);d.forEach(f=>p.append("class",f));let g=await fetch(`${a}?${p.toString()}`).then(f=>f.json()),w=u.filter(f=>d.includes(f.class));return K(g.students,w),!0},r=To`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(e,`${t}.csv`)}>
          ${t}.csv</button
        >. This file has 2-columns:
        <ol>
          <li>studentId: A unique identifier for each student, e.g. 1, 2, 3, ...</li>
          <li>class: The class (including section) of the student, e.g. 1A, 1B, ... 12A, 12B, ... 12Z</li>
        </ol>
      </p>
      <p>
        Write a FastAPI server that serves this data. For example, <code>/api</code> should return all students data
        (in the same row and column order as the CSV file) as a JSON like this:
      </p>
      <pre><code class="language-json">{
  "students": [
    {
      "studentId": 1,
      "class": "1A"
    },
    {
      "studentId": 2,
      "class": "1B"
    }, ...
  ]
}</code></pre>
      <p>
        If the URL has a query parameter <code>class</code>, it should return only students in those classes. For example,
        <code>/api?class=1A</code> should return only students in class 1A.
        <code>/api?class=1A&class=1B</code> should return only students in class 1A and 1B.
        There may be any number of classes specified.
        Return students in the same order as they appear in the CSV file (not the order of the classes).
      </p>
      <p>Make sure you enable <strong>CORS</strong> to allow GET requests from any origin.</p>
      <label for="${t}" class="form-label">
        What is the API URL endpoint for FastAPI? It might look like:
        <code>http://127.0.0.1:8000/api</code>
      </label>
      <input class="form-control" id="${t}" name="${t}" type="url" required/>
      <p class="text-muted">
        We'll check by sending a request to this URL with <code>?class=...</code> added
        and check if the response matches the data.
      </p>
    </div>
  `;return{id:t,title:c,weight:i,question:r,answer:l}}var kt,xt=P(()=>{"use strict";kt=q(L(),1);V();yt();ne();vt()});var St={};_(St,{default:()=>Ho});import Oo from"https://cdn.jsdelivr.net/npm/jwt-decode@3/build/jwt-decode.esm.js";import{html as Do}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ho({user:o,weight:i=1}){let t="q-google-oauth-fastapi",c="FastAPI Google OAuth Login Verification",h=async n=>{let e;try{e=JSON.parse(n)}catch{throw new Error("Submit a valid JSON object")}let{id_token:s,client_id:l}=e;if(typeof s!="string"||!s)throw new Error("Missing or invalid id_token");if(typeof l!="string"||!l)throw new Error("Missing or invalid client_id");let r;try{r=Oo(s)}catch{throw new Error("Failed to decode JWT")}if(r.iss!=="https://accounts.google.com")throw new Error(`Unexpected issuer: ${r.iss}`);if(r.aud!==l)throw new Error(`Audience ${r.aud} does not match client_id`);if(!r.email_verified)throw new Error("email_verified is not true");if(r.email!==o.email)throw new Error(`Logged-in email ${r.email} does not match expected ${o.email}`);let a=Math.floor(Date.now()/1e3);if(r.exp<=a)throw new Error("Token has already expired");return!0},u=Do`
    <div class="mb-3">
      <h4>Case Study: eShopCo Staff Portal Login</h4>
      <p>eShopCo is a fast-growing e-commerce company that uses Google Workspace to manage all staff accounts. They want a secure, password-less portal where employees can:</p>
      <ol>
        <li>View real-time sales dashboards  </li>
        <li>Update inventory levels  </li>
        <li>Manage customer support tickets  </li>
      </ol>
      <p>Rather than building and maintaining yet another username/password system, they’ve chosen to integrate Google SSO (OpenID Connect) via FastAPI.</p>
      <p><strong>Why This Matters</strong>  </p>
      <ul>
        <li><strong>Security &amp; UX</strong>: Google SSO reduces password fatigue, phishing risk, and support overhead.  </li>
        <li><strong>Industry Standard</strong>: OAuth/OpenID Connect is the go-to approach for modern web apps.  </li>
        <li><strong>Hands-On</strong>: You’ll see firsthand how tokens, sessions, and redirects work together.</li>
      </ul>
      <p>As an eShopCo developer, you’ll build a minimal FastAPI application that:</p>
      <ol>
        <li><strong>Redirects</strong> unauthenticated users to Google’s login page</li>
        <li><strong>Handles</strong> the OAuth callback, exchanges the code for tokens</li>
        <li><strong>Stores</strong> the returned <code>id_token</code> in session</li>
        <li><strong>Exposes</strong> an <code>/id_token</code> endpoint that returns the raw <code>id_token</code> as JSON  </li>
      </ol>
      <p>Then, log in as <code>${o.email}</code> and note the <code>id_token</code>.</p>
      <p><strong>Create</strong> the Google Client ID with your <em>personal</em> Google account. <strong>Log in</strong> with the same email ID you've used on this page.</p>
      <p>Submit below as JSON:</p>
      <pre><code>{
  "id_token": "eyJ...",
  "client_id": "YOUR_CLIENT_ID"
}</code></pre>
      <textarea
        class="form-control font-monospace"
        rows="6"
        id="${t}"
        name="${t}"
        placeholder='{"id_token":"...","client_id":"..."}'
      ></textarea>
      <p class="form-text text-muted">
        We’ll decode your <code>id_token</code> with <code>jwt_decode</code> and check:
        <ul>
          <li>Your <code>iss</code> is <code>https://accounts.google.com</code></li>
          <li><code>aud</code> matches your <code>client_id</code></li>
          <li><code>email_verified</code> is <code>true</code></li>
          <li><code>email</code> exactly matches <strong>${o.email}</strong></li>
          <li><code>exp</code> is still in the future</li>
        </ul>
      </p>
    </div>
  `;return{id:t,title:c,weight:i,question:u,answer:h}}var Ct=P(()=>{"use strict"});var Pt={};_(Pt,{default:()=>Go});import{html as Uo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Go({user:o,weight:i=1}){let t="q-ollama",c="Local Ollama Endpoint",h=async n=>{if(n=n.trim(),!new URL(n).hostname.includes("ngrok"))throw new Error("URL must be an ngrok forwarding domain");let s=await fetch(`${n.replace(/\/$/,"")}/api/version`,{headers:{"ngrok-skip-browser-warning":!0}});if(!(await s.json()).version)throw new Error("Server is not running Ollama");let r=s.headers.get("x-email");if(r!==o.email)throw new Error(`X-Email header mismatch; expected ${o.email} but got ${r}`);return!0},u=Uo`
    <div class="mb-3">
      <h4>Case Study: eShopCo AI Chat Diagnostics</h4>
      <p>
        eShopCo operates a local Ollama instance (<code>http://localhost:11434</code>) to power our internal AI chat
        assistant. To allow remote diagnostics and frontend integration, you need to:
      </p>
      <ol>
        <li>
          <strong>Enable CORS</strong> for Ollama. Set the environment variable <code>OLLAMA_ORIGINS="*"</code>. Then
          run Ollama. For example:
          <pre><code>export OLLAMA_ORIGINS="*"
ollama serve</code></pre>
        </li>
        <li>
          <strong>Expose</strong> it via ngrok, injecting your email in the header:
          <pre><code>ngrok http 11434 --response-header-add "X-Email: ${o.email}" --response-header-add 'Access-Control-Expose-Headers: *' --response-header-add 'Access-Control-Allow-Headers: Authorization,Content-Type,User-Agent,Accept,Ngrok-skip-browser-warning'</code></pre>
        </li>
        <li>Note the HTTPS forwarding URL that ngrok prints (e.g. <code>https://abcd1234.ngrok-free.app</code>).</li>
        <li>
          <strong>Verify</strong> via a simple fetch (or curl) that:
          <ul>
            <li>CORS header <code>Access-Control-Allow-Origin: *</code> is present</li>
            <li>Your <code>X-User-Email</code> header is echoed</li>
            <li>The JSON body looks like a valid Ollama response</li>
          </ul>
        </li>
      </ol>
      <label for="${t}" class="form-label"> Paste your ngrok forwarding URL here: </label>
      <input
        class="form-control"
        id="${t}"
        name="${t}"
        type="url"
        placeholder="https://abcd1234.ngrok-free.app"
        required
      />
      <p class="form-text text-muted">We’ll automatically fetch and verify the response headers and body.</p>
    </div>
  `;return{id:t,title:c,weight:i,question:u,answer:h}}var Et=P(()=>{"use strict"});var ie=`## Notebooks: Google Colab

[Google Colab](https://colab.research.google.com/) is a free, cloud-based Jupyter notebook environment that's become indispensable for data scientists and ML practitioners. It's particularly valuable because it provides free access to GPUs and TPUs, and for easy sharing of code and execution results.

While Colab is excellent for prototyping and learning, its free tier has limitations - notebooks time out after 12 hours, and GPU access can be inconsistent.

Learn how to mount Google Drive for persistent storage, manage dependencies with \`!pip install\` commands, as these are common pain points when getting started.

[![Get started with Google Colaboratory (3 min)](https://i.ytimg.com/vi_webp/inN8seMm7UI/sddefault.webp)](https://youtu.be/inN8seMm7UI)

- [Google Colab features you may have missed](https://youtu.be/rNgswRZ2C1Y)
- [How to mount Google Drive to Google Colab](https://youtu.be/8HvugBq5NKg)
- [How to take advantage of GPUs and TPUs for your ML project](https://youtu.be/tCYSce6l8gA)
`;var ce=`## CORS: Cross-Origin Resource Sharing

CORS (Cross-Origin Resource Sharing) is a security mechanism that controls how web browsers handle requests between different origins (domains, protocols, or ports). Data scientists need CORS for APIs serving data or analysis to a browser on a different domain.

Watch this practical explanation of CORS (3 min):

[![CORS in 100 Seconds](https://i.ytimg.com/vi_webp/4KHiSt0oLJ0/sddefault.webp)](https://youtu.be/4KHiSt0oLJ0)

Key CORS concepts:

- **Same-Origin Policy**: Browsers block requests between different origins by default
- **CORS Headers**: Server responses must include specific headers to allow cross-origin requests
- **Preflight Requests**: Browsers send OPTIONS requests to check if the actual request is allowed
- **Credentials**: Special handling required for requests with cookies or authentication

If you're exposing your API with a GET request publicly, the only thing you need to do is set the HTTP header \`Access-Control-Allow-Origin: *\`.

Here are other common CORS headers:

\`\`\`http
Access-Control-Allow-Origin: https://example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
\`\`\`

To implement CORS in FastAPI, use the [\`CORSMiddleware\` middleware](https://fastapi.tiangolo.com/tutorial/cors/):

\`\`\`python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(CORSMiddleware, allow_origins=["*"])  # Allow GET requests from all origins
# Or, provide more granular control:
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://example.com"],  # Allow a specific domain
    allow_credentials=True,  # Allow cookies
    allow_methods=["GET", "POST", "PUT", "DELETE"],  # Allow specific methods
    allow_headers=["*"],  # Allow all headers
)
\`\`\`

Testing CORS with JavaScript:

\`\`\`javascript
// Simple GET request (no custom headers)
const response = await fetch("https://api.example.com/data");

// Request with credentials (requires explicit origin on server)
const response = await fetch("https://api.example.com/data", {
  credentials: "include",
});
\`\`\`

Useful CORS debugging tools:

- [CORS Checker](https://cors-test.codehappy.dev/): Test CORS configurations
- Browser DevTools Network tab: Inspect CORS headers and preflight requests
- [cors-anywhere](https://github.com/Rob--W/cors-anywhere): CORS proxy for development

Common CORS errors and solutions:

- \`No 'Access-Control-Allow-Origin' header\`: Configure server to send proper CORS headers
- \`Request header field not allowed\`: Add required headers to \`Access-Control-Allow-Headers\`
- \`Credentials flag\`: Set both \`credentials: 'include'\` and \`Access-Control-Allow-Credentials: true\`
- \`Wild card error\`: Cannot use \`*\` with credentials; specify exact origins
`;var le=`## Containers: Docker, Podman

[Docker](https://www.docker.com/) and [Podman](https://podman.io/) are containerization tools that package your application and its dependencies into a standardized unit for software development and deployment.

Docker is the industry standard. Podman is compatible with Docker and has better security (and a slightly more open license). In this course, we recommend Podman but Docker works in the same way.

Initialize the container engine:

\`\`\`bash
podman machine init
podman machine start
\`\`\`

Common Operations. (You can use \`docker\` instead of \`podman\` in the same way.)

\`\`\`bash
# Pull an image
podman pull python:3.11-slim

# Run a container
podman run -it python:3.11-slim

# List containers
podman ps -a

# Stop container
podman stop container_id

# Scan image for vulnerabilities
podman scan myapp:latest

# Remove container
podman rm container_id

# Remove all stopped containers
podman container prune
\`\`\`

You can create a \`Dockerfile\` to build a container image. Here's a sample \`Dockerfile\` that converts a Python script into a container image.

\`\`\`dockerfile
FROM python:3.11-slim
# Set working directory
WORKDIR /app
# Typically, you would use \`COPY . .\` to copy files from the host machine,
# but here we're just using a simple script.
RUN echo 'print("Hello, world!")' > app.py
# Run the script
CMD ["python", "app.py"]
\`\`\`

To build, run, and deploy the container, run these commands:

\`\`\`bash
# Create an account on https://hub.docker.com/ and then login
podman login docker.io

# Build and run the container
podman build -t py-hello .
podman run -it py-hello

# Push the container to Docker Hub. Replace $DOCKER_HUB_USERNAME with your Docker Hub username.
podman push py-hello:latest docker.io/$DOCKER_HUB_USERNAME/py-hello

# Push adding a specific tag, e.g. dev
TAG=dev podman push py-hello docker.io/$DOCKER_HUB_USERNAME/py-hello:$TAG
\`\`\`

Tools:

- [Dive](https://github.com/wagoodman/dive): Explore image layers
- [Skopeo](https://github.com/containers/skopeo): Work with container images
- [Trivy](https://github.com/aquasecurity/trivy): Security scanner

[![Podman Tutorial Zero to Hero | Full 1 Hour Course](https://i.ytimg.com/vi_webp/YXfA5O5Mr18/sddefault.webp)](https://youtu.be/YXfA5O5Mr18)

[![Learn Docker in 7 Easy Steps - Full Beginner's Tutorial](https://i.ytimg.com/vi_webp/gAkwW2tuIqE/sddefault.webp)](https://youtu.be/gAkwW2tuIqE)

- Optional: For Windows, see [WSL 2 with Docker getting started](https://youtu.be/5RQbdMn04Oc)
`;var de=`## Web Framework: FastAPI

[FastAPI](https://fastapi.tiangolo.com/) is a modern Python web framework for building APIs with automatic interactive documentation. It's fast, easy to use, and designed for building production-ready REST APIs.

Here's a minimal FastAPI app, \`app.py\`:

\`\`\`python
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "fastapi",
#   "uvicorn",
# ]
# ///

from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Hello!"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
\`\`\`

Run this with \`uv run app.py\`.

1. **Handle errors by raising HTTPException**

   \`\`\`python
   from fastapi import HTTPException


   async def get_item(item_id: int):
       if not valid_item(item_id):
           raise HTTPException(status_code=404, detail=f"Item {item_id} not found")
   \`\`\`

2. **Use middleware for logging**

   \`\`\`python
   from fastapi import Request
   import time


   @app.middleware("http")
   async def add_timing(request: Request, call_next):
       start = time.time()
       response = await call_next(request)
       response.headers["X-Process-Time"] = str(time.time() - start)
       return response
   \`\`\`

Tools:

- [FastAPI CLI](https://fastapi.tiangolo.com/tutorial/fastapi-cli/): Project scaffolding
- [Pydantic](https://pydantic-docs.helpmanual.io/): Data validation
- [SQLModel](https://sqlmodel.tiangolo.com/): SQL databases
- [FastAPI Users](https://fastapi-users.github.io/): Authentication

Watch this FastAPI Course for Beginners (64 min):

[![FastAPI Course for Beginners (64 min)](https://i.ytimg.com/vi_webp/tLKKmouUams/sddefault.webp)](https://youtu.be/tLKKmouUams)
`;var Y=`## CI/CD: GitHub Actions

[GitHub Actions](https://github.com/features/actions) is a powerful automation platform built into GitHub. It helps automate your development workflow - running tests, deploying applications, updating datasets, retraining models, etc.

- Understand the basics of [YAML configuration files](https://docs.github.com/en/actions/writing-workflows/quickstart)
- Explore the [pre-built actions from the marketplace](https://github.com/marketplace?type=actions)
- How to [handle secrets securely](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions)
- [Triggering a workflow](https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/triggering-a-workflow)
- Staying within the [free tier limits](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions)
- [Caching dependencies to speed up workflows](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/caching-dependencies-to-speed-up-workflows)

Here is a sample \`.github/workflows/iss-location.yml\` that runs daily, appends the International Space Station location data into \`iss-location.jsonl\`, and commits it to the repository.

\`\`\`yaml
name: Log ISS Location Data Daily

on:
  schedule:
    # Runs at 12:00 UTC (noon) every day
    - cron: "0 12 * * *"
  workflow_dispatch: # Allows manual triggering

jobs:
  collect-iss-data:
    runs-on: ubuntu-latest
    permissions:
      contents: write

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Install uv
        uses: astral-sh/setup-uv@v5

      - name: Fetch ISS location data
        run: | # python
          uv run --with requests python << 'EOF'
          import requests

          data = requests.get('http://api.open-notify.org/iss-now.json').text
          with open('iss-location.jsonl', 'a') as f:
              f.write(data + '\\n')
          'EOF'

      - name: Commit and push changes
        run: | # shell
          git config --local user.email "github-actions[bot]@users.noreply.github.com"
          git config --local user.name "github-actions[bot]"
          git add iss-location.jsonl
          git commit -m "Update ISS position data [skip ci]" || exit 0
          git push
\`\`\`

Tools:

- [GitHub CLI](https://cli.github.com/): Manage workflows from terminal
- [Super-Linter](https://github.com/github/super-linter): Validate code style
- [Release Drafter](https://github.com/release-drafter/release-drafter): Automate releases
- [act](https://github.com/nektos/act): Run actions locally

[![Github Actions CI/CD - Everything you need to know to get started](https://i.ytimg.com/vi_webp/mFFXuXjVgkU/sddefault.webp)](https://youtu.be/mFFXuXjVgkU)

- [How to handle secrets in GitHub Actions](https://youtu.be/1tD7km5jK70)
`;var pe=`## IDE: GitHub Codespaces

[GitHub Codespaces](https://github.com/features/codespaces) is a cloud-hosted development environment built right into GitHub that gets you coding faster with pre-configured containers, adjustable compute power, and seamless integration with workflows like Actions and Copilot.

**Why Codespaces helps**

- **Reproducible onboarding**: Say goodbye to \u201Cworks on my machine\u201D woes\u2014everyone uses the same setup for assignments or demos.
- **Anywhere access**: Jump back into your project from a laptop, tablet, or phone without having to reinstall anything.
- **Rapid experimentation & debugging**: Spin up short-lived environments on any branch, commit, or PR to isolate bugs or test features, or keep longer-lived codespaces for big projects.

[![Introduction to GitHub Codespaces (5 min)](https://i.ytimg.com/vi_webp/-tQ2nxjqP6o/sddefault.webp)](https://www.youtube.com/watch?v=-tQ2nxjqP6o)

### Quick Setup

1. [**From the GitHub UI**](https://github.com/codespaces)

   - Go to your repo and click **Code \u2192 Codespaces \u2192 New codespace**.
   - Pick the branch and machine specs (2\u201332 cores, 8\u201364 GB RAM), then click **Create codespace**.

2. [**In Visual Studio Code**](https://code.visualstudio.com/docs/remote/codespaces)

   - Press \`Ctrl+Shift+P\` (or \`Cmd+Shift+P\` on Mac), choose **Codespaces: Create New Codespace**, and follow the prompts.

3. [**Via GitHub CLI**](https://docs.github.com/en/codespaces/developing-in-a-codespace/using-github-codespaces-with-github-cli)

   \`\`\`bash
   gh auth login
   gh codespace create --repo OWNER/REPO
   gh codespace list    # List all codespaces
   gh codespace code    # Open in your local VS Code
   gh codespace ssh     # SSH into the codespace
   \`\`\`

### Features To Explore

- **Dev Containers**: Set up your environment the same way every time using a \`devcontainer.json\` or your own Dockerfile. [Introduction to dev containers](https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers)
- **Prebuilds**: Build bigger or more complex repos in advance so codespaces start up in a flash. [About prebuilds](https://docs.github.com/en/codespaces/prebuilding-your-codespaces/about-github-codespaces-prebuilds)
- **Port Forwarding**: Let Codespaces spot and forward the ports your web apps use automatically. [Forward ports in Codespaces](https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace)
- **Secrets & Variables**: Keep your environment variables safe in the Codespaces settings for your repo. [Manage Codespaces secrets](https://docs.github.com/en/enterprise-cloud@latest/codespaces/managing-codespaces-for-your-organization/managing-development-environment-secrets-for-your-repository-or-organization)
- **Dotfiles Integration**: Bring in your dotfiles repo to customize shell settings, aliases, and tools in every codespace. [Personalizing your codespaces](https://docs.github.com/en/codespaces/setting-your-user-preferences/personalizing-github-codespaces-for-your-account)
- **Machine Types & Cost Control**: Pick from VMs with 2 to 32 cores and track your usage in the billing dashboard. [Managing Codespaces costs](https://docs.github.com/en/billing/managing-billing-for-github-codespaces/about-billing-for-github-codespaces)
- **VS Code & CLI Integration**: Flip between browser VS Code and your desktop editor, and script everything with the CLI. [VS Code Remote: Codespaces](https://code.visualstudio.com/docs/remote/codespaces)
- **GitHub Actions**: Power up prebuilds and your CI/CD right inside codespaces using Actions workflows. [Prebuilding your codespaces](https://docs.github.com/en/codespaces/prebuilding-your-codespaces)
- **Copilot in Codespaces**: Let Copilot help you write code with in-editor AI suggestions. [Copilot in Codespaces](https://docs.github.com/en/codespaces/reference/using-github-copilot-in-github-codespaces)
`;var ue=`## Static hosting: GitHub Pages

[GitHub Pages](https://pages.github.com/) is a free hosting service that turns your GitHub repository directly into a static website whenever you push it. This is useful for sharing analysis results, data science portfolios, project documentation, and more.

Common Operations:

\`\`\`bash
# Create a new GitHub repo
mkdir my-site
cd my-site
git init

# Add your static content
echo "<h1>My Site</h1>" > index.html

# Push to GitHub
git add .
git commit -m "feat(pages): initial commit"
git push origin main

# Enable GitHub Pages from the main branch on the repo settings page
\`\`\`

Best Practices:

1. **Keep it small**
   - [Optimize images](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/Multimedia). Prefer SVG over WEBP over 8-bit PNG.
   - [Preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preload) critical assets like stylesheets
   - Avoid committing large files like datasets, videos, etc. directly. Explore [Git LFS](https://git-lfs.github.com/) instead.

Tools:

- [GitHub Desktop](https://desktop.github.com/): GUI for Git operations
- [GitHub CLI](https://cli.github.com/): Command line interface
- [GitHub Actions](https://github.com/features/actions): Automation

[![Host a website using GitHub Pages](https://i.ytimg.com/vi_webp/WqOXxoGSpbs/sddefault.webp)](https://youtube.com/shorts/WqOXxoGSpbs)

[![Deploy your first GitHub Pages Website](https://i.ytimg.com/vi_webp/sT_zXIX3ZA0/sddefault.webp)](https://youtu.be/sT_zXIX3ZA0)
`;var he=`## Google Authentication with FastAPI

Secure your API endpoints using Google ID tokens to restrict access to specific email addresses.

[![\u{1F525} Python FastAPI Google Login Tutorial | OAuth2 Authentication (19 min)](https://i.ytimg.com/vi_webp/4ExQYRCwbzw/sddefault.webp)](https://youtu.be/4ExQYRCwbzw)

Google Auth is the most commonly implemented single sign-on mechanism because:

- It's popular and user-friendly. Users can log in with their existing Google accounts.
- It's secure: Google supports OAuth2 and OpenID Connect to handle authentication.

Here's how you build a FastAPI app that identifies the user.

1. Go to the [Google Cloud Console \u2013 Credentials](https://console.cloud.google.com/apis/credentials) and click **Create Credentials > OAuth client ID**.
2. Choose **Web application**, set your authorized redirect URIs (e.g., \`http://localhost:8000/\`).
3. Copy the **Client ID** and **Client Secret** into a \`.env\` file:

   \`\`\`env
   GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret
   \`\`\`

4. Create your FastAPI \`app.py\`:

\`\`\`python
# /// script
# dependencies = ["python-dotenv", "fastapi", "uvicorn", "itsdangerous", "httpx", "authlib"]
# ///

import os
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse
from starlette.middleware.sessions import SessionMiddleware
from authlib.integrations.starlette_client import OAuth

load_dotenv()
app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key="create-a-random-secret-key")

oauth = OAuth()
oauth.register(
    name="google",
    client_id=os.getenv("GOOGLE_CLIENT_ID"),
    client_secret=os.getenv("GOOGLE_CLIENT_SECRET"),
    server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
    client_kwargs={"scope": "openid email profile"},
)


@app.get("/")
async def application(request: Request):
    user = request.session.get("user")
    # 3. For authenticated users: say hello
    if user:
        return f"Hello {user['email']}"
    # 2. For users who have just logged in, save their details in the session
    if "code" in request.query_params:
        token = await oauth.google.authorize_access_token(request)
        request.session["user"] = token["userinfo"]
        return RedirectResponse("/")
    # 1. For users who are logging in for the first time, redirect to Google login
    return await oauth.google.authorize_redirect(request, request.url)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, port=8000)
\`\`\`

Now, run \`uv run app.py\`.

1. When you visit <http://localhost:8000/> you'll be redirected to a Google login page.
2. When you log in, you'll be redirected back to http://localhost:8000/
3. Now you'll see the email ID you logged in with.

Instead of displaying the email, you can show different content based on the user. For example:

- Allow access to specific users and not others
- Fetch the user's personalized information
- Display different content based on the user
`;var me=`## Container hosting: Hugging Face Spaces with Docker

Container platforms let you deploy applications in isolated, portable environments that include all dependencies. They're perfect for ML applications that need _custom environments, specific packages, or persistent state_. Here are some common real-life uses:

- A text summarization API that processes documents using custom NLP models (runs for 10-30 seconds per request)
- An image classification tool that requires specific computer vision libraries (runs for 5-15 seconds per upload)
- A chatbot with custom fine-tuned models that need GPU acceleration (runs for 2-5 seconds per message)

Unlike serverless functions, containers can maintain state, install any packages, write to the filesystem, and run background processes. They provide more control over the environment but require more configuration.

[![Best Platform for Python Apps Deployment - Hugging Face Spaces with Docker](https://i.ytimg.com/vi_webp/DQjze1SlYd4/sddefault.webp)](https://www.youtube.com/watch?v=DQjze1SlYd4)

[Hugging Face Spaces](https://huggingface.co/spaces) hosts ML apps with free CPU runtime for public repos and paid upgrades for persistent runs or stronger hardware. It plugs into the wider Hub\u2014models, datasets, and tokens\u2014so you can ship demos quickly.

Spaces offer four SDKs when you create a project: **Gradio** (default ML demos), **Streamlit** (dashboards), **Static HTML**, and **Docker** for any custom stack. This guide focuses on [Docker Spaces](https://huggingface.co/docs/hub/spaces-sdks-docker), which provide full control over runtimes and dependencies.

### Setting up a Docker Space

[Sign up with Hugging Face](https://huggingface.co/join) and create a new Space. Choose "Docker" as your SDK.

Your Space repository needs these essential files:

**README.md** - Configure your Space with [YAML frontmatter](https://huggingface.co/docs/hub/spaces-config-reference):

\`\`\`yaml
---
title: My FastAPI App
emoji: \u{1F680}
colorFrom: blue
colorTo: green
sdk: docker
app_port: 7860
---
# My FastAPI Application
Description of your app goes here.
\`\`\`

**Dockerfile** - Define your container environment (see [Dockerfile documentation](https://huggingface.co/docs/hub/spaces-sdks-docker)):

\`\`\`dockerfile
FROM python:3.11-slim

# Create the same UID (1000) that Spaces uses when running your container
RUN useradd -m -u 1000 user

# Install Python dependencies before copying the entire source tree
WORKDIR /home/user/app
COPY --chown=user requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \\
    pip install --no-cache-dir -r requirements.txt

# Copy the rest of the app and switch to the non-root user
COPY --chown=user . .
USER user
ENV HOME=/home/user PATH=/home/user/.local/bin:$PATH

EXPOSE 7860
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]
\`\`\`

Spaces execute your container as UID 1000. Creating that user in the image avoids permission problems when the platform switches users at runtime.

**requirements.txt** - List your Python dependencies:

\`\`\`text
fastapi
uvicorn[standard]
transformers
torch
\`\`\`

**main.py** - Your [FastAPI](https://fastapi.tiangolo.com/) application:

\`\`\`python
from fastapi import FastAPI
from transformers import pipeline

app = FastAPI()

# Initialize your model (this happens once when container starts)
classifier = pipeline("sentiment-analysis")


@app.get("/")
def read_root():
    return {"message": "Hello from Hugging Face Spaces!"}


@app.post("/analyze")
def analyze_sentiment(text: str):
    result = classifier(text)
    return {"sentiment": result[0]["label"], "score": result[0]["score"]}
\`\`\`

### Deployment Process

1. **Create Space**: Visit [huggingface.co/new-space](https://huggingface.co/new-space) and select Docker SDK.
2. **Clone Repository**: \`git clone https://huggingface.co/spaces/your-username/your-space-name\`
3. **Add Files**: Create the files above in your local repository.
4. **Deploy**:

\`\`\`bash
git add .
git commit -m "Initial deployment"
git push
\`\`\`

Your Space will automatically build and deploy. Build time depends on your base image and dependency downloads\u2014refresh the **Logs** tab if the build appears stuck.

### Writing Files and Data Persistence

Docker Spaces support both temporary and persistent storage. Every Space gets 50 GB of free ephemeral disk that resets whenever the Space restarts or is paused.

**Temporary Files** (reset on restart):

\`\`\`python
import tempfile
import os

# Write temporary files
with tempfile.NamedTemporaryFile(mode="w", delete=False) as f:
    f.write("This will be lost on restart")
    temp_path = f.name

# Read it back
with open(temp_path, "r") as f:
    content = f.read()
\`\`\`

**Persistent Files** (paid upgrade):

Upgrade to a [persistent storage plan](https://huggingface.co/docs/hub/spaces-storage) from the Space **Settings** tab to mount \`/data\` as durable disk. Tiers start at 20 GB for $5/month and scale up to 1 TB for $100/month. The \`/data\` volume exists only at runtime (not during Docker build).

\`\`\`python
import os

# Write to persistent storage (requires upgrade)
data_dir = "/data"
if os.path.exists(data_dir):
    with open(f"{data_dir}/persistent_file.txt", "w") as f:
        f.write("This persists across restarts")
\`\`\`

**Using Hugging Face Hub for Data Storage** (Free Alternative):

As a free alternative to persistent storage, you can programmatically upload files to a [Hugging Face Dataset repository](https://huggingface.co/docs/hub/datasets-overview) using the [\`huggingface_hub\` library](https://huggingface.co/docs/huggingface_hub/guides/upload).

\`\`\`python
from huggingface_hub import HfApi, upload_file

# Upload files to a dataset repository for persistence
api = HfApi()
upload_file(
    path_or_fileobj="local_file.json",
    path_in_repo="data/saved_data.json",
    repo_id="your-username/your-dataset",
    repo_type="dataset",
)
\`\`\`

### Environment Variables and Secrets

**Adding Variables**: Go to your Space settings \u2192 **Variables & secrets** tab. Add environment variables and secrets that will be available in your container.

**Using Variables in Code**:

\`\`\`python
import os

# Access environment variables
model_name = os.environ.get("MODEL_NAME", "default-model")
api_key = os.environ.get("SECRET_API_KEY")  # For secrets
\`\`\`

**Using Variables in Dockerfile**:
You can expose variables at build time using the \`ARG\` directive.

\`\`\`dockerfile
# Declare build-time variables
ARG MODEL_REPO_NAME
ENV MODEL_NAME=$MODEL_REPO_NAME

# Use in your application
RUN echo "Using model: $MODEL_NAME"
\`\`\`

### Advanced Features

**Hardware upgrades**: By default Spaces run on the free CPU basic tier (2 vCPU, 16 GB RAM, 50 GB disk). You can switch to CPU Upgrade ($0.03/hour) or attach GPUs/TPUs such as T4, A10G, L40S, H100, and TPU v5e in the **Settings \u2192 Hardware** panel. See the [hardware spec table](https://huggingface.co/docs/hub/spaces-gpus#hardware-specs) for prices and memory footprints.

**GPU Support**: When you select GPU hardware, base your image on an NVIDIA CUDA runtime and install CUDA-ready wheels. GPU devices are injected only at runtime\u2014skip commands like \`nvidia-smi\` during the Docker build phase.

\`\`\`dockerfile
FROM nvidia/cuda:12.1.1-runtime-ubuntu22.04
\`\`\`

**Multiple Ports**: Spaces expose a single public port. To serve multiple internal services, run a reverse proxy (for example Nginx or Caddy) and route everything through the exposed port defined by \`app_port\`.

\`\`\`dockerfile
RUN apt-get update && apt-get install -y nginx && rm -rf /var/lib/apt/lists/*
COPY nginx.conf /etc/nginx/nginx.conf
\`\`\`

**Custom Dependencies**: Install system packages before switching away from \`root\` to avoid permission issues.

\`\`\`dockerfile
RUN apt-get update && apt-get install -y \\
    build-essential \\
    curl \\
    software-properties-common \\
 && rm -rf /var/lib/apt/lists/*
\`\`\`

Keep persistent caches (like Hugging Face model downloads) under \`/data/.huggingface\` after enabling persistent storage and setting \`HF_HOME=/data/.huggingface\` so restarts skip re-downloading assets.
`;var ge=`## Images: Compression

Image compression is essential when deploying apps. Often, pages have dozens of images. Image analysis runs over thousands of images. The cost of storage and bandwidth can grow over time.

Here are things you should know when you're compressing images:

- **Image dimensions** are the width and height of the image in pixels. This impacts image size a lot
- **Lossless** compression (PNG, WebP) preserves exact data
- **Lossy** compression (JPEG, WebP) removes some data for smaller files
- **Vector** formats (SVG) scale without quality loss
- **WebP** is the modern standard, supporting both lossy and lossless

Here's a rule of thumb you can use as of 2025.

- Use SVG if you can (i.e. if it's vector graphics or you can convert it to one)
- Else, reduce the image to as small as you can, and save as (lossy or lossless) WebP

Common operations with Python:

\`\`\`python
from pathlib import Path
from PIL import Image


def compress_image(input_path: Path, output_path: Path, quality: int = 85) -> None:
    """Compress an image while maintaining reasonable quality."""
    with Image.open(input_path) as img:
        if img.mode == "RGBA":
            img = img.convert("RGB")
        img.save(output_path, "WEBP", quality=quality, optimize=True)


# Batch process images
for p in Path("images").glob("*.jpg"):
    compress_image(p, p.with_suffix(".webp"))
\`\`\`

Command line tools include [cwebp](https://developers.google.com/speed/webp/docs/cwebp), [pngquant](https://pngquant.org/), [jpegoptim](https://github.com/tjko/jpegoptim), and [ImageMagick](https://imagemagick.org/).

\`\`\`bash
# Convert to WebP
cwebp -q 85 input.png -o output.webp

# Optimize PNG
pngquant --quality=65-80 image.png

# Optimize JPEG
jpegoptim --strip-all --all-progressive --max=85 image.jpg

# Convert and resize
convert input.jpg -resize 800x600 output.jpg

# Batch convert
mogrify -format webp -quality 85 *.jpg
\`\`\`

Watch this video on modern image formats and optimization (15 min):

[![Modern Image Optimization (15 min)](https://i.ytimg.com/vi_webp/F1kYBnY6mwg/sddefault.webp)](https://youtu.be/F1kYBnY6mwg)

Tools for image optimization:

- [squoosh.app](https://squoosh.app/): Browser-based compression
- [ImageOptim](https://imageoptim.com/): GUI tool for Mac
- [sharp](https://sharp.pixelplumbing.com/): Node.js image processing
- [Pillow](https://pypi.org/project/pillow/): Python imaging library
`;var fe=`## Documentation: Markdown

Markdown is a lightweight markup language for creating formatted text using a plain-text editor. It's the standard for documentation in software projects and data science notebooks.

Watch this introduction to Markdown (19 min):

[![Markdown Crash Course (19 min)](https://i.ytimg.com/vi_webp/HUBNt18RFbo/sddefault.webp)](https://youtu.be/HUBNt18RFbo)

Common Markdown syntax:

\`\`\`\`
# Heading 1
## Heading 2

**bold** and *italic*

- Bullet point
- Another point
  - Nested point

1. Numbered list
2. Second item

[Link text](https://url.com)
![Image alt](image.jpg)

\`\`\`python
# Code block
def hello():
    print("Hello")
\`\`\`

> Blockquote
\`\`\`\`

There is also a [GitHub Flavored Markdown](https://github.github.com/gfm/) standard which is popular. This includes extensions like:

\`\`\`
- [ ] Incomplete task
- [x] Completed task

~~Strikethrough~~

Tables:

| Column 1 | Column 2 |
|----------|----------|
| Cell 1   | Cell 2   |
\`\`\`

Tools for working with Markdown:

- [markdown2](https://pypi.org/project/markdown2/): Python library to convert Markdown to HTML
- [markdownlint](https://github.com/DavidAnson/markdownlint): Linting
- [Markdown All in One](https://marketplace.visualstudio.com/items?itemName=yzhang.markdown-all-in-one): VS Code extension
- [pandoc](https://pandoc.org/): Convert between formats
`;var we=`## Tunneling: ngrok

[Ngrok](https://ngrok.com/) is a tool that creates secure tunnels to your localhost, making your local development server accessible to the internet. It's essential for testing webhooks, sharing work in progress, or debugging applications in production-like environments.

[![ngrok in 60 seconds](https://i.ytimg.com/vi_webp/dfMdLGZLXSg/sddefault.webp)](https://youtu.be/dfMdLGZLXSg)

Run the command \`uvx ngrok http 8000\` to create a tunnel to your local server on port 8000. This generates a public URL that you can share with others.

To get started, log into \`ngrok.com\` and [get an authtoken from the dashboard](https://dashboard.ngrok.com/get-started/your-authtoken). Copy it. Then run:

\`\`\`bash
uvx ngrok config add-authtoken $YOUR_AUTHTOKEN
\`\`\`

Now you can forward any local port to the internet. For example:

\`\`\`bash
# Start a local server on port 8000
uv run -m http.server 8000

# Start HTTP tunnel
uvx ngrok http 8000
\`\`\`

Here are useful things you can do with \`ngrok http\`:

- \`ngrok http file://.\` to serve local files
- \`--response-header-add "Access-Control-Allow-Origin: *"\` to enable CORS
- \`--oauth google --oauth-client-id $CLIENT_ID --oauth-client-secret $SECRET --oauth-allow-domain example.com --oauth-allow-email user@example.org\` to restrict users to @example.com and user@example.org using Google Auth
- \`--ua-filter-deny ".*bot$"\` to reject user agents ending with \`bot\`
`;var ye=`## Local LLM Runner: Ollama

[\`ollama\`](https://github.com/ollama/ollama) is a command-line tool for running open-source large language models entirely on your own machine\u2014no API keys, no vendor lock-in, full control over models and performance.

[![Run AI Models Locally: Ollama Tutorial (Step-by-Step Guide + WebUI)](https://i.ytimg.com/vi_webp/Lb5D892-2HY/sddefault.webp)](https://youtu.be/Lb5D892-2HY)

### Basic Usage

[Download Ollama for macOS, Linux, or Windows](https://ollama.com/) and add the binary to your \`PATH\`. See the full [Docs \u2197](https://ollama.com/docs) for installation details and troubleshooting.

\`\`\`bash
# List installed and available models
ollama list

# Download/pin a specific model version
ollama pull gemma3:1b-it-qat

# Run a one-off prompt
ollama run gemma3:1b-it-qat 'Write a haiku about data visualization'

# Launch a persistent HTTP API on port 11434
ollama serve

# Interact programmatically over HTTP
curl -X POST http://localhost:11434/api/chat \\
     -H 'Content-Type: application/json' \\
     -d '{"model":"gemma3:1b-it-qat","prompt":"Hello, world!"}'
\`\`\`

### Key Features

- **Model management**: \`list\`/\`pull\` \u2014 Install and switch among Llama 3.3, DeepSeek-R1, Gemma 3, Mistral, Phi-4, and more.
- **Local inference**: \`run\` \u2014 Execute prompts entirely on-device for privacy and zero latency beyond hardware limits.
- **Persistent server**: \`serve\` \u2014 Expose a local REST API for multi-session chats and integration into scripts or apps.
- **Version pinning**: \`pull model:tag\` \u2014 Pin exact model versions for reproducible demos and experiments.
- **Resource control**: \`--threads\` / \`--context\` \u2014 Tune CPU/GPU usage and maximum context window for performance and memory management.

### Real-World Use Cases

- **Quick prototyping**. Brainstorm slide decks or blog outlines offline, without worrying about API quotas: \`ollama run gemma-3 'Outline a slide deck on Agile best practices'\`
- **Data privacy**. Summarize sensitive documents on-device, retaining full control of your data: \`cat financial_report.pdf | ollama run phi-4 'Summarize the key findings'\`
- **CI/CD integration**. Validate PR descriptions or test YAML configurations in your pipeline without incurring API costs: \`git diff origin/main | ollama run llama2 'Check for style and clarity issues'\`
- **Local app embedding**. Power a desktop or web app via the local REST API for instant LLM features: \`curl -X POST http://localhost:11434/api/chat -d '{"model":"mistral","prompt":"Translate to German"}'\`

Read the full [Ollama docs \u2197](https://github.com/ollama/ollama/tree/main/docs) for advanced topics like custom model hosting, GPU tuning, and integrating with your development workflows.
`;var be=`## REST APIs

REST (Representational State Transfer) APIs are the standard way to build web services that allow different systems to communicate over HTTP. They use standard HTTP methods and JSON for data exchange.

Watch this comprehensive introduction to REST APIs (52 min):

[![REST API Crash Course - Introduction + Full Python API Tutorial (52)](https://i.ytimg.com/vi_webp/qbLc5a9jdXo/sddefault.webp)](https://youtu.be/qbLc5a9jdXo)

Key Concepts:

1. **HTTP Methods**
   - \`GET\`: Retrieve data
   - \`POST\`: Create new data
   - \`PUT/PATCH\`: Update existing data
   - \`DELETE\`: Remove data
2. **Status Codes**
   - \`2xx\`: Success (200 OK, 201 Created)
   - \`4xx\`: Client errors (400 Bad Request, 404 Not Found)
   - \`5xx\`: Server errors (500 Internal Server Error)

Here's a minimal REST API using FastAPI. Run this \`server.py\` script via \`uv run server.py\`:

\`\`\`python
# /// script
# requires-python = ">=3.13"
# dependencies = [
#     "fastapi",
#     "uvicorn",
# ]
# ///
from fastapi import FastAPI, HTTPException
from typing import Dict, List

app = FastAPI()

# Create a list of items that will act like a database
items: List[Dict[str, float | int | str]] = []


# Create a GET endpoint that returns all items
@app.get("/items")
async def get_items() -> List[Dict[str, float | int | str]]:
    return items


# Create a GET endpoint that returns a specific item by ID
@app.get("/items/{item_id}")
async def get_item(item_id: int) -> Dict[str, float | int | str]:
    if item := next((i for i in items if i["id"] == item_id), None):
        return item
    raise HTTPException(status_code=404, detail="Item not found")


# Create a POST endpoint that creates a new item
@app.post("/items")
async def create_item(item: Dict[str, float | str]) -> Dict[str, float | int | str]:
    new_item = {"id": len(items) + 1, "name": item["name"], "price": float(item["price"])}
    items.append(new_item)
    return new_item


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
\`\`\`

Test the API with curl:

\`\`\`bash
# Get all items
curl http://localhost:8000/items

# Create an item
curl -X POST http://localhost:8000/items \\
  -H "Content-Type: application/json" \\
  -d '{"name": "Book", "price": 29.99}'

# Get specific item
curl http://localhost:8000/items/1
\`\`\`

Best Practices:

1. **Use Nouns for Resources**
   - Good: \`/users\`, \`/posts\`
   - Bad: \`/getUsers\`, \`/createPost\`
2. **Version Your API**
   \`\`\`
   /api/v1/users
   /api/v2/users
   \`\`\`
3. **Handle Errors Consistently**
   \`\`\`python
   {"error": "Not Found", "message": "User 123 not found", "status_code": 404}
   \`\`\`
4. **Use Query Parameters for Filtering**
   \`\`\`
   /api/posts?status=published&category=tech
   \`\`\`
5. **Implement Pagination**
   \`\`\`
   /api/posts?page=2&limit=10
   \`\`\`

Tools:

- [Postman](https://www.postman.com/): API testing and documentation
- [Swagger/OpenAPI](https://swagger.io/): API documentation
- [HTTPie](https://httpie.io/): Modern command-line HTTP client
- [JSON Schema](https://json-schema.org/): API request/response validation

Learn more about REST APIs:

- [REST API Design Best Practices](https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/)
- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines)
- [Google API Design Guide](https://cloud.google.com/apis/design)
`;var ve=`## Serverless hosting: Vercel

<!--

Why Vercel? I evaluated from https://survey.stackoverflow.co/2024/technology#2-cloud-platforms

- AWS, Azure, Google Cloud are too complex for beginners
- Cloudflare (next most popular, widely admired) Python support is in beta
- Hetzner (most admired), Supabase (next most admired) do not have a serverless platform
- Fly.io (next most admired) does not have a free tier
- Heroku (used in previous terms) is the least admired
- Vercel is both popular, admired, growing, has a free plan, and a simple API

-->

Serverless platforms let you rent a single function instead of an entire machine. They're perfect for small web tools that _don't need to run all the time_. Here are some common real-life uses:

- A contact form that emails you when someone wants to hire you (runs for 2-3 seconds, a few times per day)
- A tool that converts uploaded photos to black and white (runs for 5-10 seconds when someone uploads a photo)
- A chatbot that answers basic questions about your business hours (runs for 1-2 seconds per question)
- A newsletter sign-up that adds emails to your mailing list (runs for 1 second per sign-up)
- A webhook that posts your Etsy sales to Discord (runs for 1 second whenever you make a sale)

You only pay when someone uses your tool, and the platform automatically handles busy periods. For example, if 100 people fill out your contact form at once, the platform creates 100 temporary copies of your code to handle them all. When they're done, these copies disappear. It's cheaper than running a full-time server because you're not paying for the time when no one is using your tool - most tools are idle 95% of the time!

Rather than writing a full program, serverless platforms let you write functions. These functions are called via HTTP requests. They run in a cloud environment and are scaled up and down automatically. But this means you write programs in a different style. For example:

- You can't \`pip install\` packages - you have to use \`requirements.txt\`
- You can't read or write files from the file system - you can only use APIs.
- You can't run commands (e.g. \`subprocess.run()\`)

[Vercel](https://vercel.com/) is a cloud platform optimized for frontend frameworks and serverless functions. Vercel is tightly integrated with GitHub. Pushing to your repository automatically triggers new deployments.

Here's a [quickstart](https://vercel.com/docs/functions/runtimes/python). [Sign up for Vercel](https://vercel.com/signup). Create an empty \`git\` repo with this \`api/index.py\` file.

To deploy a FastAPI app, add a \`requirements.txt\` file with \`fastapi\` as a dependency.

\`\`\`text
fastapi
\`\`\`

Add your FastAPI code to \`api/index.py\`.

\`\`\`python
# api/index.py
from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "Hello, World!"}
\`\`\`

Add a \`vercel.json\` file to the root of your repository.

\`\`\`json
{
  "builds": [{ "src": "api/index.py", "use": "@vercel/python" }],
  "routes": [{ "src": "/(.*)", "dest": "api/index.py" }]
}
\`\`\`

On the command line, run:

- \`npx vercel\` to deploy a test version
- \`npx vercel --prod\` to deploy to production

**Environment Variables**. Use \`npx vercel env add\` to add environment variables. In your code, use \`os.environ.get('SECRET_KEY')\` to access them.

### Videos

[![Vercel Product Walkthrough](https://i.ytimg.com/vi_webp/sPmat30SE4k/sddefault.webp)](https://youtu.be/sPmat30SE4k)

[![Deploy FastAPI on Vercel | Quick and Easy Tutorial](https://i.ytimg.com/vi_webp/8R-cetf_sZ4/sddefault.webp)](https://youtu.be/8R-cetf_sZ4)
`;import{html as U,render as Xt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var ke=(o,i)=>`${o} ${o==1?"mark":"marks"}`+(i===void 0?"":` \xB7 Bonus: ${i} ${i==1?"mark":"marks"}`);function Ae(o,i){let t=U`<ol class="mt-3">
    ${o.map(({id:u,title:n,weight:e,bonus:s})=>U`<li><a href="#h${u}">${n}</a> (${ke(e,s)})</li>`)}
  </ol>`,c=[U`<h1 class="display-6">Questions</h1>`,t,...o.map(({id:u,title:n,weight:e,bonus:s,bonusMessage:l,question:r,help:a},p)=>(a&&!Array.isArray(a)&&(a=[a]),U`
        <details class="card my-5" data-question="${u}" id="h${u}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${p+1}</span>
            <span class="flex-grow-1">${n} (${ke(e,s)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${s===void 0?"":U`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${l||(s?U`Students who attempted it will receive <strong>${s} bonus ${s==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:U`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${a?a.map(d=>U`<div class="card-body border-bottom">${d}</div>`):""}
          <div class="card-body">${r}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${u}">Check</button>
          </div>
        </details>
      `))],h={index:t,questions:c};for(let[u,n]of i)Xt(h[n],u)}import{unsafeHTML as Yt}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as Jt}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var xe="https://tds.s-anand.net",Se=o=>o&&!o.match(/^(https?|mailto):/),Qt=new Jt({renderer:{image(o,i,t){return Se(o)&&(o=`${xe}/${o}`),`<img src="${o}" alt="${t}" ${i?`title="${i}"`:""} class="img-fluid" loading="lazy">`},link(o,i,t){return Se(o)&&(o=`${xe}/${o.endsWith(".md")?`#/${o.replace(/\.md$/,"")}`:o}`),`<a href="${o}" ${i?`title="${i}"`:""} target="_blank">${t}</a>`}}}),$=o=>Yt(Qt.parse(o));async function cs(o,i){let t=[{...await Promise.resolve().then(()=>(We(),Be)).then(c=>c.default({user:o,weight:.75})),help:$(fe)},{...await Promise.resolve().then(()=>(Xe(),Ke)).then(c=>c.default({user:o,weight:.75})),help:$(ge)},{...await Promise.resolve().then(()=>(Je(),Ye)).then(c=>c.default({user:o,weight:.5})),help:$(ue)},{...await Promise.resolve().then(()=>(et(),Ze)).then(c=>c.default({user:o,weight:.75})),help:$(ie)},{...await Promise.resolve().then(()=>(nt(),at)).then(c=>c.default({user:o,weight:1})),help:$(ve)},{...await Promise.resolve().then(()=>(ct(),it)).then(c=>c.default({user:o,weight:1})),help:$(Y)},{...await Promise.resolve().then(()=>(dt(),lt)).then(c=>c.default({user:o,weight:1})),help:$(Y)},{...await Promise.resolve().then(()=>(ht(),ut)).then(c=>c.default({user:o,weight:1})),help:$(me)},{...await Promise.resolve().then(()=>(gt(),mt)).then(c=>c.default({user:o,weight:1})),help:$(le)},{...await Promise.resolve().then(()=>(wt(),ft)).then(c=>c.default({user:o,weight:.75})),help:$(pe)},{...await Promise.resolve().then(()=>(xt(),At)).then(c=>c.default({user:o,weight:1})),help:[$(de),$(be),$(ce)]},{...await Promise.resolve().then(()=>(Ct(),St)).then(c=>c.default({user:o,weight:1.5})),help:$(he)},{...await Promise.resolve().then(()=>(Et(),Pt)).then(c=>c.default({user:o,weight:1})),help:[$(ye),$(we)]}];return Ae(t,i),Object.fromEntries(t.map(({id:c,...h})=>[c,h]))}export{cs as questions};
