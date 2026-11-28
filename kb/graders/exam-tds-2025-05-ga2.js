var kt=Object.create;var B=Object.defineProperty;var xt=Object.getOwnPropertyDescriptor;var Ct=Object.getOwnPropertyNames;var At=Object.getPrototypeOf,St=Object.prototype.hasOwnProperty;var v=(t,r)=>()=>(t&&(r=t(t=0)),r);var $=(t,r)=>()=>(r||t((r={exports:{}}).exports,r),r.exports),I=(t,r)=>{for(var o in r)B(t,o,{get:r[o],enumerable:!0})},It=(t,r,o,l)=>{if(r&&typeof r=="object"||typeof r=="function")for(let m of Ct(r))!St.call(t,m)&&m!==o&&B(t,m,{get:()=>r[m],enumerable:!(l=xt(r,m))||l.enumerable});return t};var j=(t,r,o)=>(o=t!=null?kt(At(t)):{},It(r||!t||!t.__esModule?B(o,"default",{value:t,enumerable:!0}):o,t));var ke=$((ve,W)=>{(function(t,r,o){function l(e){var n=this,c=a();n.next=function(){var s=2091639*n.s0+n.c*23283064365386963e-26;return n.s0=n.s1,n.s1=n.s2,n.s2=s-(n.c=s|0)},n.c=1,n.s0=c(" "),n.s1=c(" "),n.s2=c(" "),n.s0-=c(e),n.s0<0&&(n.s0+=1),n.s1-=c(e),n.s1<0&&(n.s1+=1),n.s2-=c(e),n.s2<0&&(n.s2+=1),c=null}function m(e,n){return n.c=e.c,n.s0=e.s0,n.s1=e.s1,n.s2=e.s2,n}function p(e,n){var c=new l(e),s=n&&n.state,i=c.next;return i.int32=function(){return c.next()*4294967296|0},i.double=function(){return i()+(i()*2097152|0)*11102230246251565e-32},i.quick=i,s&&(typeof s=="object"&&m(s,c),i.state=function(){return m(c,{})}),i}function a(){var e=4022871197,n=function(c){c=String(c);for(var s=0;s<c.length;s++){e+=c.charCodeAt(s);var i=.02519603282416938*e;e=i>>>0,i-=e,i*=e,e=i>>>0,i-=e,e+=i*4294967296}return(e>>>0)*23283064365386963e-26};return n}r&&r.exports?r.exports=p:o&&o.amd?o(function(){return p}):this.alea=p})(ve,typeof W=="object"&&W,typeof define=="function"&&define)});var Ce=$((xe,z)=>{(function(t,r,o){function l(a){var e=this,n="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var s=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^s^s>>>8},a===(a|0)?e.x=a:n+=a;for(var c=0;c<n.length+64;c++)e.x^=n.charCodeAt(c)|0,e.next()}function m(a,e){return e.x=a.x,e.y=a.y,e.z=a.z,e.w=a.w,e}function p(a,e){var n=new l(a),c=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var i=n.next()>>>11,d=(n.next()>>>0)/4294967296,u=(i+d)/(1<<21);while(u===0);return u},s.int32=n.next,s.quick=s,c&&(typeof c=="object"&&m(c,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=p:o&&o.amd?o(function(){return p}):this.xor128=p})(xe,typeof z=="object"&&z,typeof define=="function"&&define)});var Se=$((Ae,V)=>{(function(t,r,o){function l(a){var e=this,n="";e.next=function(){var s=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(s^s<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,a===(a|0)?e.x=a:n+=a;for(var c=0;c<n.length+64;c++)e.x^=n.charCodeAt(c)|0,c==n.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function m(a,e){return e.x=a.x,e.y=a.y,e.z=a.z,e.w=a.w,e.v=a.v,e.d=a.d,e}function p(a,e){var n=new l(a),c=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var i=n.next()>>>11,d=(n.next()>>>0)/4294967296,u=(i+d)/(1<<21);while(u===0);return u},s.int32=n.next,s.quick=s,c&&(typeof c=="object"&&m(c,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=p:o&&o.amd?o(function(){return p}):this.xorwow=p})(Ae,typeof V=="object"&&V,typeof define=="function"&&define)});var Pe=$((Ie,X)=>{(function(t,r,o){function l(a){var e=this;e.next=function(){var c=e.x,s=e.i,i,d,u;return i=c[s],i^=i>>>7,d=i^i<<24,i=c[s+1&7],d^=i^i>>>10,i=c[s+3&7],d^=i^i>>>3,i=c[s+4&7],d^=i^i<<7,i=c[s+7&7],i=i^i<<13,d^=i^i<<9,c[s]=d,e.i=s+1&7,d};function n(c,s){var i,d,u=[];if(s===(s|0))d=u[0]=s;else for(s=""+s,i=0;i<s.length;++i)u[i&7]=u[i&7]<<15^s.charCodeAt(i)+u[i+1&7]<<13;for(;u.length<8;)u.push(0);for(i=0;i<8&&u[i]===0;++i);for(i==8?d=u[7]=-1:d=u[i],c.x=u,c.i=0,i=256;i>0;--i)c.next()}n(e,a)}function m(a,e){return e.x=a.x.slice(),e.i=a.i,e}function p(a,e){a==null&&(a=+new Date);var n=new l(a),c=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var i=n.next()>>>11,d=(n.next()>>>0)/4294967296,u=(i+d)/(1<<21);while(u===0);return u},s.int32=n.next,s.quick=s,c&&(c.x&&m(c,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=p:o&&o.amd?o(function(){return p}):this.xorshift7=p})(Ie,typeof X=="object"&&X,typeof define=="function"&&define)});var Ee=$((Te,K)=>{(function(t,r,o){function l(a){var e=this;e.next=function(){var c=e.w,s=e.X,i=e.i,d,u;return e.w=c=c+1640531527|0,u=s[i+34&127],d=s[i=i+1&127],u^=u<<13,d^=d<<17,u^=u>>>15,d^=d>>>12,u=s[i]=u^d,e.i=i,u+(c^c>>>16)|0};function n(c,s){var i,d,u,h,w,g=[],P=128;for(s===(s|0)?(d=s,s=null):(s=s+"\0",d=0,P=Math.max(P,s.length)),u=0,h=-32;h<P;++h)s&&(d^=s.charCodeAt((h+32)%s.length)),h===0&&(w=d),d^=d<<10,d^=d>>>15,d^=d<<4,d^=d>>>13,h>=0&&(w=w+1640531527|0,i=g[h&127]^=d+w,u=i==0?u+1:0);for(u>=128&&(g[(s&&s.length||0)&127]=-1),u=127,h=512;h>0;--h)d=g[u+34&127],i=g[u=u+1&127],d^=d<<13,i^=i<<17,d^=d>>>15,i^=i>>>12,g[u]=d^i;c.w=w,c.X=g,c.i=u}n(e,a)}function m(a,e){return e.i=a.i,e.w=a.w,e.X=a.X.slice(),e}function p(a,e){a==null&&(a=+new Date);var n=new l(a),c=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var i=n.next()>>>11,d=(n.next()>>>0)/4294967296,u=(i+d)/(1<<21);while(u===0);return u},s.int32=n.next,s.quick=s,c&&(c.X&&m(c,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=p:o&&o.amd?o(function(){return p}):this.xor4096=p})(Te,typeof K=="object"&&K,typeof define=="function"&&define)});var $e=$((Re,Y)=>{(function(t,r,o){function l(a){var e=this,n="";e.next=function(){var s=e.b,i=e.c,d=e.d,u=e.a;return s=s<<25^s>>>7^i,i=i-d|0,d=d<<24^d>>>8^u,u=u-s|0,e.b=s=s<<20^s>>>12^i,e.c=i=i-d|0,e.d=d<<16^i>>>16^u,e.a=u-s|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,a===Math.floor(a)?(e.a=a/4294967296|0,e.b=a|0):n+=a;for(var c=0;c<n.length+20;c++)e.b^=n.charCodeAt(c)|0,e.next()}function m(a,e){return e.a=a.a,e.b=a.b,e.c=a.c,e.d=a.d,e}function p(a,e){var n=new l(a),c=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var i=n.next()>>>11,d=(n.next()>>>0)/4294967296,u=(i+d)/(1<<21);while(u===0);return u},s.int32=n.next,s.quick=s,c&&(typeof c=="object"&&m(c,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=p:o&&o.amd?o(function(){return p}):this.tychei=p})(Re,typeof Y=="object"&&Y,typeof define=="function"&&define)});var _e=$(()=>{});var Ge=$((Oe,D)=>{(function(t,r,o){var l=256,m=6,p=52,a="random",e=o.pow(l,m),n=o.pow(2,p),c=n*2,s=l-1,i;function d(f,y,C){var k=[];y=y==!0?{entropy:!0}:y||{};var b=g(w(y.entropy?[f,H(r)]:f??P(),3),k),A=new u(k),T=function(){for(var S=A.g(m),R=e,E=0;S<n;)S=(S+E)*l,R*=l,E=A.g(1);for(;S>=c;)S/=2,R/=2,E>>>=1;return(S+E)/R};return T.int32=function(){return A.g(4)|0},T.quick=function(){return A.g(4)/4294967296},T.double=T,g(H(A.S),r),(y.pass||C||function(S,R,E,_){return _&&(_.S&&h(_,A),S.state=function(){return h(A,{})}),E?(o[a]=S,R):S})(T,b,"global"in y?y.global:this==o,y.state)}function u(f){var y,C=f.length,k=this,b=0,A=k.i=k.j=0,T=k.S=[];for(C||(f=[C++]);b<l;)T[b]=b++;for(b=0;b<l;b++)T[b]=T[A=s&A+f[b%C]+(y=T[b])],T[A]=y;(k.g=function(S){for(var R,E=0,_=k.i,U=k.j,M=k.S;S--;)R=M[_=s&_+1],E=E*l+M[s&(M[_]=M[U=s&U+R])+(M[U]=R)];return k.i=_,k.j=U,E})(l)}function h(f,y){return y.i=f.i,y.j=f.j,y.S=f.S.slice(),y}function w(f,y){var C=[],k=typeof f,b;if(y&&k=="object")for(b in f)try{C.push(w(f[b],y-1))}catch{}return C.length?C:k=="string"?f:f+"\0"}function g(f,y){for(var C=f+"",k,b=0;b<C.length;)y[s&b]=s&(k^=y[s&b]*19)+C.charCodeAt(b++);return H(y)}function P(){try{var f;return i&&(f=i.randomBytes)?f=f(l):(f=new Uint8Array(l),(t.crypto||t.msCrypto).getRandomValues(f)),H(f)}catch{var y=t.navigator,C=y&&y.plugins;return[+new Date,t,C,t.screen,H(r)]}}function H(f){return String.fromCharCode.apply(0,f)}if(g(o.random(),r),typeof D=="object"&&D.exports){D.exports=d;try{i=_e()}catch{}}else typeof define=="function"&&define.amd?define(function(){return d}):o["seed"+a]=d})(typeof self<"u"?self:Oe,[],Math)});var q=$((Qo,qe)=>{var Wt=ke(),zt=Ce(),Vt=Se(),Xt=Pe(),Kt=Ee(),Yt=$e(),G=Ge();G.alea=Wt;G.xor128=zt;G.xorwow=Vt;G.xorshift7=Xt;G.xor4096=Kt;G.tychei=Yt;qe.exports=G});var Le,He,J,N=v(()=>{"use strict";Le=(t,r,o)=>J([...t],o).slice(0,r),He=(t,r)=>t[Math.floor(r()*t.length)],J=function(t,r){for(let o=t.length-1;o>0;o--){let l=Math.floor(r()*(o+1));[t[o],t[l]]=[t[l],t[o]]}return t}});var je={};I(je,{default:()=>no});import{html as Jt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{fromMarkdown as Qt}from"https://cdn.jsdelivr.net/npm/mdast-util-from-markdown@2/+esm";import{gfmStrikethroughFromMarkdown as Zt}from"https://cdn.jsdelivr.net/npm/mdast-util-gfm-strikethrough@2/+esm";import{gfmTableFromMarkdown as eo}from"https://cdn.jsdelivr.net/npm/mdast-util-gfm-table@2/+esm";import{gfmTaskListItemFromMarkdown as to}from"https://cdn.jsdelivr.net/npm/mdast-util-gfm-task-list-item@2/+esm";import{gfmStrikethrough as oo}from"https://cdn.jsdelivr.net/npm/micromark-extension-gfm-strikethrough@2/+esm";import{gfmTable as so}from"https://cdn.jsdelivr.net/npm/micromark-extension-gfm-table@2/+esm";import{gfmTaskListItem as ao}from"https://cdn.jsdelivr.net/npm/micromark-extension-gfm-task-list-item@2/+esm";async function no({user:t,weight:r=.5}){let o="q-markdown-gfm",l="Write documentation in GitHub Flavored Markdown",m=(0,Me.default)(`${t.email}#${o}`),p=He(["ada","ahk","bash","bat","c","clojure","cpp","csharp","css","diff","erlang","fortran","go","haml","haskell","html","ini","java","js","lua","make","objectivec","ocaml","perl","php","postscript","prolog","python","r","rb","rst","sass","scala","scheme","scss","smalltalk","sql","tcl","tex","vbnet","xml","yaml"],m),a=async n=>{let c=Qt(n,{extensions:[so(),oo(),ao()],mdastExtensions:[eo(),Zt(),to()]}),s=(d,u,h={})=>d.type===u&&Object.entries(h).every(([w,g])=>d[w]===g)?!0:d.children?.some(w=>s(w,u,h))??!1,i=[{type:"heading",conditions:{depth:1},message:"Missing level 1 heading"},{type:"heading",conditions:{depth:2},message:"Missing level 2 heading"},{type:"strong",message:"Missing bold text"},{type:"emphasis",message:"Missing italic text"},{type:"delete",message:"Missing strikethrough"},{type:"inlineCode",message:"Missing inline code"},{type:"code",conditions:{lang:p},message:`Missing fenced code block (\`\`\`${p})`},{type:"list",conditions:{ordered:!1},message:"Missing unordered list"},{type:"list",conditions:{ordered:!0},message:"Missing ordered list"},{type:"listItem",conditions:{checked:!0},message:"Missing checked task list item (- [x] task)"},{type:"listItem",conditions:{checked:!1},message:"Missing unchecked task list item (- [ ] task)"},{type:"table",message:"Missing table (| Column | Column |)"},{type:"link",message:"Missing hyperlink ([text](url))"},{type:"image",message:"Missing image (![alt](url))"},{type:"blockquote",message:"Missing blockquote (> quote)"},{type:"thematicBreak",message:"Missing horizontal rule (---)"},{type:"html",message:"Missing HTML comment (<!-- comment -->)"}];for(let{type:d,conditions:u,message:h}of i)if(!s(c,d,u))throw new Error(h);return!0},e=Jt`
    <div class="mb-3">
      <p>
        Write documentation in Markdown for an <strong>imaginary</strong> analysis of the number of steps you walked
        each day for a week, comparing over time and with friends. The Markdown must include at least one instance of these:
      </p>
      <ul>
        <li><strong>Top-Level Heading</strong></li>
        <li><strong>Subheadings</strong></li>
        <li><strong>Bold Text</strong></li>
        <li><strong>Italic Text</strong></li>
        <li><strong>Strikethrough</strong></li>
        <li><strong>Inline Code</strong></li>
        <li>
          <strong>Code Block</strong>: A fenced code block tagged with <code>${p}</code>, e.g.:
          <pre><code class="language-${p}">
\`\`\`${p}
... write code here ...
\`\`\`
          </code></pre>
        </li>
        <li><strong>Bulleted List</strong></li>
        <li><strong>Numbered List</strong></li>
        <li>
          <strong>Task List</strong>: Include one checked (<code>- [x] Done</code>) and one unchecked (<code
            >- [ ] Todo</code
          >) item
        </li>
        <li><strong>Table</strong>: At least 1 instance, e.g., <code>| Column A | Column B |</code></li>
        <li><strong>Hyperlink</strong></li>
        <li><strong>Image</strong></code></li>
        <li><strong>Blockquote</strong></li>
        <li><strong>Horizontal Rule</strong></li>
        <li><strong>HTML Comment</strong>: At least 1 instance, e.g., <code>&lt;!-- comment --&gt;</code></li>
      </ul>
      <label for="${o}" class="form-label">Enter your Markdown here:</label>
      <textarea class="form-control" id="${o}" name="${o}" rows="12"></textarea>
    </div>
  `;return{id:o,title:l,weight:r,question:e,answer:a}}var Me,Ue=v(()=>{"use strict";Me=j(q(),1);N()});var Q,Z,De=v(()=>{"use strict";Q=t=>new Promise((r,o)=>{let l=new Image;l.onload=()=>r(l),l.onerror=o,l.src=t}),Z=t=>{let r=document.createElement("canvas"),o=r.getContext("2d");return r.width=t.width,r.height=t.height,o.drawImage(t,0,0),o.getImageData(0,0,r.width,r.height).data}});var Fe={};I(Fe,{default:()=>ro});import{html as io}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ro({user:t,weight:r=1}){let o="q-image-compression-dynamic",l="Compress an image",m=(0,Ne.default)(`${t.email}#${o}`),p=document.createElement("canvas");p.width=p.height=500;let a=p.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,500,500),a.globalAlpha=.5,["red","green","blue"].forEach(d=>{a.fillStyle=d,a.fillRect(m()*400,m()*400,100,100)});let e=p.toDataURL("image/png"),n=await Q(e),c=Z(n),s=async()=>{let d=document.getElementById(o);if(!d.files.length)throw new Error("No image uploaded");let u=d.files[0];if(u.size>400)throw new Error("Image should be less than 400 bytes");let h=await Q(URL.createObjectURL(u));if(n.width!==h.width||n.height!==h.height)throw new Error("Image dimensions do not match the original");let w;try{w=Z(h)}catch(g){throw new Error(`Could not process image. Is it a browser-supported image? ${g.message}`)}if(!c.every((g,P)=>g===w[P]))throw new Error("Image pixels do not match the original");return!0},i=io`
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
      <label for="${o}" class="form-label"> Upload your losslessly compressed image (less than 400 bytes) </label>
      <input class="form-control" id="${o}" name="${o}" type="file" accept="image/*" />
    </div>
  `;return{id:o,title:l,weight:r,question:i,answer:s}}var Ne,Be=v(()=>{"use strict";Ne=j(q(),1);De()});var We={};I(We,{default:()=>co});import{html as lo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function co({user:t,weight:r=1}){let o="q-github-pages",l="Host your portfolio on GitHub Pages",m=async a=>{if(a=a.trim(),!new URL(a).hostname.includes("github.io"))throw new Error("URL should be hosted on github.io");let n=await fetch(`/proxy/${a}`).then(c=>c.text());if(!n.match(t.email))throw new Error(`${t.email} is not in the response: ${n.slice(0,1e3)}...`);return!0},p=lo`
    <div class="mb-3">
      <p>
        Publish a page using <a href="https://pages.github.com/">GitHub Pages</a> that showcases your work. Ensure that
        your email address <strong><code>${t.email}</code></strong> is in the page's HTML.
      </p>
      <p>
        GitHub pages are served via CloudFlare which
        <a href="https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/">obfuscates emails</a>.
        So, wrap your email address inside a:
        <pre><code class="language-html">&lt;!--email_off--&gt;${t.email}&lt;!--/email_off--&gt;</code></pre>
      </p>
      <label for="${o}" class="form-label">
        What is the GitHub Pages URL? It might look like:
        <code>https://[USER].github.io/[REPO]/</code>
      </label>
      <input class="form-control" id="${o}" name="${o}" />
      <p class="text-muted">
        If a recent change that's not reflected, add <code>?v=1</code>, <code>?v=2</code> to the URL to bust the cache.
      </p>
    </div>
  `;return{id:o,title:l,weight:r,question:p,answer:m}}var ze=v(()=>{"use strict"});async function Ve(t){let o=new TextEncoder().encode(t),l=await crypto.subtle.digest("SHA-256",o);return Array.from(new Uint8Array(l)).map(a=>a.toString(16).padStart(2,"0")).join("")}var Xe=v(()=>{"use strict"});var Ke={};I(Ke,{default:()=>uo});import{html as po}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function uo({user:t,weight:r=1}){let o="q-use-colab",l="Use Google Colab",m=new Date().getFullYear(),p=(await Ve(`${t.email} ${m}`)).slice(-5),a=po`
    <div class="mb-3">
      <h4>Case Study: eShopCo AI Chat Diagnostics</h4>
      <p>
        eShopCo powers AI-driven customer support chats for hundreds of online retailers. When a merchant reports a
        misbehaving chatbot, engineers need a quick way to fetch that individual user's session logs from cloud storage.
        They generate a “session code” by hashing the customer's email and the current year—this code indexes into a log
        bucket without ever exposing raw emails in filenames.
      </p>
      <p>
        As a data intern, your task is to prototype this flow in Google Colab: authenticate with Google, retrieve your
        own email (<code>${t.email}</code>), compute the session code, and verify it matches what the support team
        expects.
      </p>
      <p>
        However, the program has a couple of small errors. Find out how to fix them, run it in Colab, and report the
        resulting 5-character code.
      </p>

      <pre><code class="language-python">
from google.colab import auth
from oauth2client.client import GoogleCredentials

auth.authenticate_user()
creds = GoogleCredentials.get_application_default()
token = creds.get_access_token().access_token
response = requests.get(
  "https://www.googleapis.com/oauth2/v1/userinfo",
  params={"alt": "json"},
  headers={"Authorization": f"Bearer {token}"}
)
email = response.json()["email"]
hashlib.sha256(f"{email} {creds.token_expiry.year}".encode()).hexdigest()[-5:]
</code></pre>

      <label for="${o}" class="form-label">What is the result? (It should be a 5-character string)</label>
      <input class="form-control" id="${o}" name="${o}" />
    </div>
  `;return{id:o,title:l,weight:r,question:a,answer:p}}var Ye=v(()=>{"use strict";Xe()});var Qe={};I(Qe,{default:()=>ho});import{html as mo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ho({user:t,weight:r=1}){let o="q-use-colab-image-library",l="Use an Image Library in Google Colab",m=(0,Je.default)(`${t.email}#${o}`),p=Number((m()*.9+.05).toFixed(3)),a=await createImageBitmap(await fetch("./lenna.webp").then(d=>d.blob())),e=new OffscreenCanvas(a.width,a.height).getContext("2d");e.drawImage(a,0,0);let{data:n}=e.getImageData(0,0,a.width,a.height),c=0;for(let d=0;d<n.length;d+=4){let[u,h,w]=n.slice(d,d+3),g=Math.max(u,h,w)/255,P=Math.min(u,h,w)/255;(g+P)/2>+p&&c++}let s=c,i=mo`
    <div class="mb-3">
      <p>
        <a href="lenna.webp" download>Download this image</a>. Create a new
        <a href="https://colab.research.google.com/">Google Colab notebook</a> and run this code (after fixing a mistake
        in it) to calculate the number of pixels with a certain minimum brightness:
      </p>
      <pre><code class="language-python">import numpy as np
from PIL import Image
from google.colab import files
import colorsys

# There is a mistake in the line below. Fix it
image = Image.open(list(files.upload().keys)[0])

rgb = np.array(image) / 255.0
lightness = np.apply_along_axis(lambda x: colorsys.rgb_to_hls(*x)[1], 2, rgb)
light_pixels = np.sum(lightness > ${p})
print(f'Number of pixels with lightness > ${p}: {light_pixels}')</code></pre>

      <label for="${o}" class="form-label">What is the result? (It should be a number)</label>
      <input class="form-control" id="${o}" name="${o}" />
    </div>
  `;return{id:o,title:l,weight:r,question:i,answer:s}}var Je,Ze=v(()=>{"use strict";Je=j(q(),1)});function F(t,r){let o=URL.createObjectURL(t),l=document.createElement("a");l.href=o,l.download=r,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(o)}var ee=v(()=>{"use strict"});function L(t,r,o={verbose:!1},l=""){if(!(t===null&&r===null)){if(t===null||r===null)throw new Error(`At ${l||"root"}: Expected ${t}, but got ${r}`);if(typeof t!="object"&&typeof r!="object"){if(t!==r)throw new Error(`At ${l||"root"}: Values don't match`+(o.verbose?`. Expected: ${JSON.stringify(t)}. Actual: ${JSON.stringify(r)}`:""));return}if(Array.isArray(t)!==Array.isArray(r))throw new Error(`At ${l||"root"}: Type mismatch - one is array, other is object`);if(Array.isArray(t)){if(t.length!==r.length)throw new Error(`At ${l||"root"}: Array length mismatch`+(o.verbose?`. Expected: ${t.length}. Actual: ${r.length}`:""));t.forEach((m,p)=>{L(m,r[p],o,`${l}[${p}]`)})}else{let m=Object.keys(t).sort(),p=Object.keys(r).sort();if(m.length!==p.length)throw new Error(`At ${l||"root"}: Different number of properties`+(o.verbose?`. Expected: ${m.length}. Actual: ${p.length}`:""));for(let a=0;a<m.length;a++)if(m[a]!==p[a])throw new Error(`At ${l||"root"}: Property name mismatch`+(o.verbose?`. Expected: ${JSON.stringify(m[a])}. Actual: ${JSON.stringify(p[a])}`:""));m.forEach(a=>{L(t[a],r[a],o,l?`${l}.${a}`:a)})}}}var te=v(()=>{"use strict"});function tt(t){return Array.from({length:Math.floor(t()*10)+1},()=>et[Math.floor(t()*et.length)]).join("")}var et,ot=v(()=>{"use strict";et="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var at={};I(at,{default:()=>fo});import{html as go}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function fo({user:t,weight:r=1}){let o="q-vercel-python",l="Deploy a Python API to Vercel",m=(0,st.default)(`${t.email}#${o}`),p=new Set;for(;p.size<100;)p.add(tt(m));let a=Array.from(p,s=>({name:s,marks:Math.floor(m()*100)})),e=new Blob([JSON.stringify(a)],{type:"application/json"}),n=async s=>{let i=new URL(s);if(!i.hostname.includes("vercel.app"))throw new Error("URL should be hosted on Vercel");let d=Le(a,5,m);i.search=new URLSearchParams(d.map(({name:h})=>["name",h]));let{marks:u}=await fetch(i).then(h=>h.json());return L(u,d.map(({marks:h})=>h)),!0},c=go`
    <div class="mb-3">
      <p>
        Download this
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>F(e,`${o}.json`)}>
          ${o}.json
        </button>
        which has the marks of ${a.length} imaginary students.
      </p>
      <p>
        Create and deploy a Python app to <a href="https://vercel.com/">Vercel</a>. Expose an API so that when a request
        like <code>https://your-app.vercel.app/api?name=X&name=Y</code> is made, it returns a JSON response with the
        marks of the names X and Y in the same order, like this:
      </p>
      <pre><code class="language-json">{ "marks": [10, 20] }</code></pre>
      <p>Make sure you enable <strong>CORS</strong> to allow GET requests from any origin.</p>
      <label for="${o}" class="form-label">
        What is the Vercel URL? It should look like:
        <code>https://your-app.vercel.app/api</code>
      </label>
      <input class="form-control" id="${o}" name="${o}" />
    </div>
  `;return{id:o,title:l,weight:r,question:c,answer:n}}var st,nt=v(()=>{"use strict";st=j(q(),1);ee();te();ot();N()});var it={};I(it,{default:()=>wo});import{html as yo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function wo({user:t,weight:r=1}){let o="q-github-action",l="Create a GitHub Action",m=async a=>{let e=a.match(/https:\/\/github\.com\/([^/]+)\/([^/]+)/);if(!e)throw new Error("URL does not match https://github.com/<user>/<repo>");let[,n,c]=e,s=`https://api.github.com/repos/${n}/${c}/actions/runs`,{workflow_runs:i}=await fetch(s).then(h=>h.json());if(!i?.length)throw new Error("No runs found");let{jobs_url:d}=i[0],{jobs:u}=await fetch(d).then(h=>h.json());for(let{steps:h}of u)for(let{name:w}of h)if(w.includes(t.email))return!0;throw new Error(`No step matches ${t.email}`)},p=yo`
    <div class="mb-3">
      <p>
        Create a <a href="https://github.com/features/actions">GitHub action</a> on one of your GitHub repositories.
        Make sure one of the steps in the action has a name that contains your email address <code>${t.email}</code>.
        For example:
      </p>
      <pre><code class="language-yaml">
jobs:
  test:
    steps:
      - name: ${t.email}
        run: echo "Hello, world!"
      </code></pre>
      <p>Trigger the action and make sure it is the <strong>most recent action</strong>.</p>
      <p>
        <label for="${o}" class="form-label">
          What is your repository URL? It will look like:
          <code>https://github.com/USER/REPO</code>
        </label>
        <input class="form-control" id="${o}" name="${o}" />
      </p>
    </div>
  `;return{id:o,title:l,weight:r,question:p,answer:m}}var rt=v(()=>{"use strict"});var lt={};I(lt,{default:()=>vo});import{html as bo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function vo({user:t,weight:r=1}){let o="q-docker-hub-image",l="Push an image to Docker Hub",m=async a=>{a=a.trim();let n=a.split("?")[0].match(/https:\/\/hub\.docker\.com\/repository\/docker\/([^/]+)\/([^/]+)\//);if(!n)throw new Error("URL does not match https://hub.docker.com/repository/docker/<user>/<repo>/...");let c=new URL(a).searchParams.get("identifier")??n[1],s=new URL(a).searchParams.get("secret"),i=`https://hub.docker.com/v2/namespaces/${n[1]}/repositories/${n[2]}/tags`,d={};if(s){console.log("Secret",s);let{access_token:g}=await fetch("/proxy/https://hub.docker.com/v2/auth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:c,secret:s})}).then(P=>P.json());d={Authorization:`Bearer ${g}`}}console.log(d);let{results:u}=await fetch(`/proxy/${i}`,{headers:d}).then(g=>g.json()),h=u.map(g=>g.name),w=t.email.split("@")[0];if(!h.includes(w))throw new Error(`${w} is not one of the tags in ${i}`);return!0},p=bo`
    <div class="mb-3">
      <p>
        Create and push an image to <a href="https://hub.docker.com/">Docker Hub</a>. Add a tag named
        <code>${t.email.split("@")[0]}</code> to the image.
      </p>
      <p class="text-muted small">
        If you hit rate limits, add an optional <code>?secret=$TOKEN&identifier=$USER</code> to your URL
        (<a href="https://docs.docker.com/security/for-developers/access-tokens/" target="_blank">get token</a>).
      </p>
      <label for="${o}" class="form-label">
        What is the Docker image URL? It should look like:
        <code>https://hub.docker.com/repository/docker/$USER/$REPO/general?secret=$TOKEN&identifier=$USER</code>
      </label>
      <input class="form-control" id="${o}" name="${o}" />
    </div>
  `;return{id:o,title:l,weight:r,question:p,answer:m}}var ct=v(()=>{"use strict"});var dt={};I(dt,{default:()=>xo});import{html as ko}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function xo({weight:t=1}){let r="q-github-codespaces",o="Create a GitHub Codespace",l=async p=>{let a=p.trim().split(/\s+/);if(a.length!=2)throw new Error("Answer should have 2 words: a repo and a token");let[e,n]=a,{codespaces:c}=await fetch(`https://api.github.com/repos/${e}/codespaces`,{headers:{Authorization:`Bearer ${n}`}}).then(i=>i.json());if(!c?.length)throw new Error("No codespaces found");let{license:s}=await fetch(`https://api.github.com/repos/${e}/license`,{headers:{Authorization:`Bearer ${n}`}}).then(i=>i.json());if(s?.spdx_id!="MIT")throw new Error("No MIT license found");return!0},m=ko`
    <div class="mb-3">
      <h4>Case Study: eShopCo Onboarding Workflow</h4>
      <p>
        eShopCo is a fast-growing online retailer that just standardized on GitHub Codespaces to get new developers up and running in seconds.
        As part of your first day project, you'll:
        <ol>
          <li>Create a new public repository in your GitHub account.</li>
          <li>Launch a Codespace for that repo (via the GitHub UI or <code>gh codespace create</code>).</li>
          <li>Inside your Codespace, add an <a href="https://opensource.org/license/mit">MIT license</a> (either create a <a href="https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository"><code>LICENSE</code></a> file.</li>
          <li>In the terminal, run <code>echo $GITHUB_REPOSITORY $GITHUB_TOKEN</code> and copy the output.</li>
          <li>Keep the Codespace live until <strong>after you have submitted this quiz</strong>.</li>
        </ol>
      </p>
      <p>
        <label for="${r}" class="form-label">
          Paste below exactly what <code>echo $GITHUB_REPOSITORY $GITHUB_TOKEN</code> printed in your Codespace:
        </label>
        <input class="form-control" id="${r}" name="${r}" />
      </p>
    </div>
  `;return{id:r,title:o,weight:t,question:m,answer:l}}var pt=v(()=>{"use strict"});var ut,mt=v(()=>{"use strict";ut=(t,r,o)=>{let l=Array.from({length:t},(p,a)=>({studentId:a+1,class:`${Math.floor(o()*12)+1}${String.fromCharCode(65+Math.floor(o()*26))}`})),m=l.flatMap(p=>Array.from({length:Math.floor(o()*r)+1},(a,e)=>({studentId:p.studentId,subject:`Subject #${e+1}`})));return{students:l,subjects:m}}});var gt={};I(gt,{default:()=>Ao});import{html as Co}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ao({user:t,weight:r=1}){let o="q-fastapi",l="Write a FastAPI server to serve data",m=(0,ht.default)(`${t.email}#${o}`),{students:p}=ut(2e3,400,m),a=`studentId,class
`+p.map(i=>`${i.studentId},${i.class}`).join(`
`),e=new Blob([a],{type:"text/csv"}),n=[...new Set(p.map(i=>i.class))],c=async i=>{if(!i)throw new Error("URL is required");let d=new URLSearchParams,u=J([...n],Math.random).slice(0,4);u.forEach(g=>d.append("class",g));let h=await fetch(`${i}?${d.toString()}`).then(g=>g.json()),w=p.filter(g=>u.includes(g.class));return L(h.students,w),!0},s=Co`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>F(e,`${o}.csv`)}>
          ${o}.csv</button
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
      <label for="${o}" class="form-label">
        What is the API URL endpoint for FastAPI? It might look like:
        <code>http://127.0.0.1:8000/api</code>
      </label>
      <input class="form-control" id="${o}" name="${o}" type="url" required/>
      <p class="text-muted">
        We'll check by sending a request to this URL with <code>?class=...</code> added
        and check if the response matches the data.
      </p>
    </div>
  `;return{id:o,title:l,weight:r,question:s,answer:c}}var ht,ft=v(()=>{"use strict";ht=j(q(),1);ee();te();N();mt()});var yt={};I(yt,{default:()=>Po});import So from"https://cdn.jsdelivr.net/npm/jwt-decode@3/build/jwt-decode.esm.js";import{html as Io}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Po({user:t,weight:r=1}){let o="q-google-oauth-fastapi",l="FastAPI Google OAuth Login Verification",m=async a=>{let e;try{e=JSON.parse(a)}catch{throw new Error("Submit a valid JSON object")}let{id_token:n,client_id:c}=e;if(typeof n!="string"||!n)throw new Error("Missing or invalid id_token");if(typeof c!="string"||!c)throw new Error("Missing or invalid client_id");let s;try{s=So(n)}catch{throw new Error("Failed to decode JWT")}if(s.iss!=="https://accounts.google.com")throw new Error(`Unexpected issuer: ${s.iss}`);if(s.aud!==c)throw new Error(`Audience ${s.aud} does not match client_id`);if(!s.email_verified)throw new Error("email_verified is not true");if(s.email!==t.email)throw new Error(`Logged-in email ${s.email} does not match expected ${t.email}`);let i=Math.floor(Date.now()/1e3);if(s.exp<=i)throw new Error("Token has already expired");return!0},p=Io`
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
      <p>Then, log in as <code>${t.email}</code> and note the <code>id_token</code>.</p>
      <p><strong>Create</strong> the Google Client ID with your <em>personal</em> Google account. <strong>Log in</strong> with the same email ID you've used on this page.</p>
      <p>Submit below as JSON:</p>
      <pre><code>{
  "id_token": "eyJ...",
  "client_id": "YOUR_CLIENT_ID"
}</code></pre>
      <textarea
        class="form-control font-monospace"
        rows="6"
        id="${o}"
        name="${o}"
        placeholder='{"id_token":"...","client_id":"..."}'
      ></textarea>
      <p class="form-text text-muted">
        We’ll decode your <code>id_token</code> with <code>jwt_decode</code> and check:
        <ul>
          <li>Your <code>iss</code> is <code>https://accounts.google.com</code></li>
          <li><code>aud</code> matches your <code>client_id</code></li>
          <li><code>email_verified</code> is <code>true</code></li>
          <li><code>email</code> exactly matches <strong>${t.email}</strong></li>
          <li><code>exp</code> is still in the future</li>
        </ul>
      </p>
    </div>
  `;return{id:o,title:l,weight:r,question:p,answer:m}}var wt=v(()=>{"use strict"});var bt={};I(bt,{default:()=>Eo});import{html as To}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Eo({user:t,weight:r=1}){let o="q-ollama",l="Local Ollama Endpoint",m=async a=>{if(a=a.trim(),!new URL(a).hostname.includes("ngrok"))throw new Error("URL must be an ngrok forwarding domain");let n=await fetch(`${a.replace(/\/$/,"")}/api/version`,{headers:{"ngrok-skip-browser-warning":!0}});if(!(await n.json()).version)throw new Error("Server is not running Ollama");let s=n.headers.get("x-email");if(s!==t.email)throw new Error(`X-Email header mismatch; expected ${t.email} but got ${s}`);return!0},p=To`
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
          <pre><code>ngrok http 11434 --response-header-add "X-Email: ${t.email}" --response-header-add 'Access-Control-Expose-Headers: *' --response-header-add 'Access-Control-Allow-Headers: Authorization,Content-Type,User-Agent,Accept,Ngrok-skip-browser-warning'</code></pre>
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
      <label for="${o}" class="form-label"> Paste your ngrok forwarding URL here: </label>
      <input
        class="form-control"
        id="${o}"
        name="${o}"
        type="url"
        placeholder="https://abcd1234.ngrok-free.app"
        required
      />
      <p class="form-text text-muted">We’ll automatically fetch and verify the response headers and body.</p>
    </div>
  `;return{id:o,title:l,weight:r,question:p,answer:m}}var vt=v(()=>{"use strict"});var oe=`## Notebooks: Google Colab

[Google Colab](https://colab.research.google.com/) is a free, cloud-based Jupyter notebook environment that's become indispensable for data scientists and ML practitioners. It's particularly valuable because it provides free access to GPUs and TPUs, and for easy sharing of code and execution results.

While Colab is excellent for prototyping and learning, its free tier has limitations - notebooks time out after 12 hours, and GPU access can be inconsistent.

Learn how to mount Google Drive for persistent storage, manage dependencies with \`!pip install\` commands, as these are common pain points when getting started.

[![Get started with Google Colaboratory (3 min)](https://i.ytimg.com/vi_webp/inN8seMm7UI/sddefault.webp)](https://youtu.be/inN8seMm7UI)

- [Google Colab features you may have missed](https://youtu.be/rNgswRZ2C1Y)
- [How to mount Google Drive to Google Colab](https://youtu.be/8HvugBq5NKg)
- [How to take advantage of GPUs and TPUs for your ML project](https://youtu.be/tCYSce6l8gA)
`;var se=`## CORS: Cross-Origin Resource Sharing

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
`;var ae=`## Containers: Docker, Podman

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
`;var ne=`## Web Framework: FastAPI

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
`;var ie=`## CI/CD: GitHub Actions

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
`;var re=`## IDE: GitHub Codespaces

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
`;var le=`## Static hosting: GitHub Pages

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
`;var ce=`## Google Authentication with FastAPI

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
`;var de=`## Images: Compression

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
`;var pe=`## Documentation: Markdown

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
`;var ue=`## Tunneling: ngrok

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
`;var me=`## Local LLM Runner: Ollama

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
`;var he=`## REST APIs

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
`;var ge=`## Serverless hosting: Vercel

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
`;import{html as O,render as Dt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var fe=(t,r)=>`${t} ${t==1?"mark":"marks"}`+(r===void 0?"":` \xB7 Bonus: ${r} ${r==1?"mark":"marks"}`);function ye(t,r){let o=O`<ol class="mt-3">
    ${t.map(({id:p,title:a,weight:e,bonus:n})=>O`<li><a href="#h${p}">${a}</a> (${fe(e,n)})</li>`)}
  </ol>`,l=[O`<h1 class="display-6">Questions</h1>`,o,...t.map(({id:p,title:a,weight:e,bonus:n,bonusMessage:c,question:s,help:i},d)=>(i&&!Array.isArray(i)&&(i=[i]),O`
        <details class="card my-5" data-question="${p}" id="h${p}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${d+1}</span>
            <span class="flex-grow-1">${a} (${fe(e,n)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${n===void 0?"":O`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${c||(n?O`Students who attempted it will receive <strong>${n} bonus ${n==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:O`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${i?i.map(u=>O`<div class="card-body border-bottom">${u}</div>`):""}
          <div class="card-body">${s}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${p}">Check</button>
          </div>
        </details>
      `))],m={index:o,questions:l};for(let[p,a]of r)Dt(m[a],p)}import{unsafeHTML as Nt}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as Ft}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var we="https://tds.s-anand.net",be=t=>t&&!t.match(/^(https?|mailto):/),Bt=new Ft({renderer:{image(t,r,o){return be(t)&&(t=`${we}/${t}`),`<img src="${t}" alt="${o}" ${r?`title="${r}"`:""} class="img-fluid" loading="lazy">`},link(t,r,o){return be(t)&&(t=`${we}/${t.endsWith(".md")?`#/${t.replace(/\.md$/,"")}`:t}`),`<a href="${t}" ${r?`title="${r}"`:""} target="_blank">${o}</a>`}}}),x=t=>Nt(Bt.parse(t));async function Zs(t,r){let o=[{...await Promise.resolve().then(()=>(Ue(),je)).then(l=>l.default({user:t,weight:.5})),help:x(pe)},{...await Promise.resolve().then(()=>(Be(),Fe)).then(l=>l.default({user:t,weight:.75})),help:x(de)},{...await Promise.resolve().then(()=>(ze(),We)).then(l=>l.default({user:t,weight:.5})),help:x(le)},{...await Promise.resolve().then(()=>(Ye(),Ke)).then(l=>l.default({user:t,weight:.5})),help:x(oe)},{...await Promise.resolve().then(()=>(Ze(),Qe)).then(l=>l.default({user:t,weight:.25})),help:null},{...await Promise.resolve().then(()=>(nt(),at)).then(l=>l.default({user:t,weight:1})),help:x(ge)},{...await Promise.resolve().then(()=>(rt(),it)).then(l=>l.default({user:t,weight:1})),help:x(ie)},{...await Promise.resolve().then(()=>(ct(),lt)).then(l=>l.default({user:t,weight:1})),help:x(ae)},{...await Promise.resolve().then(()=>(pt(),dt)).then(l=>l.default({user:t,weight:1})),help:x(re)},{...await Promise.resolve().then(()=>(ft(),gt)).then(l=>l.default({user:t,weight:1})),help:[x(ne),x(he),x(se)]},{...await Promise.resolve().then(()=>(wt(),yt)).then(l=>l.default({user:t,weight:1.5})),help:x(ce)},{...await Promise.resolve().then(()=>(vt(),bt)).then(l=>l.default({user:t,weight:1})),help:[x(me),x(ue)]}];return ye(o,r),Object.fromEntries(o.map(({id:l,...m})=>[l,m]))}export{Zs as questions};
