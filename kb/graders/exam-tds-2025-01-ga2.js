var dt=Object.create;var D=Object.defineProperty;var mt=Object.getOwnPropertyDescriptor;var ht=Object.getOwnPropertyNames;var gt=Object.getPrototypeOf,ft=Object.prototype.hasOwnProperty;var x=(t,r)=>()=>(t&&(r=t(t=0)),r);var R=(t,r)=>()=>(r||t((r={exports:{}}).exports,r),r.exports),T=(t,r)=>{for(var o in r)D(t,o,{get:r[o],enumerable:!0})},yt=(t,r,o,c)=>{if(r&&typeof r=="object"||typeof r=="function")for(let m of ht(r))!ft.call(t,m)&&m!==o&&D(t,m,{get:()=>r[m],enumerable:!(c=mt(r,m))||c.enumerable});return t};var N=(t,r,o)=>(o=t!=null?dt(gt(t)):{},yt(r||!t||!t.__esModule?D(o,"default",{value:t,enumerable:!0}):o,t));var be={};T(be,{default:()=>jt});import{html as Ot}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{fromMarkdown as _t}from"https://cdn.jsdelivr.net/npm/mdast-util-from-markdown@2/+esm";import{gfmTableFromMarkdown as Ht}from"https://cdn.jsdelivr.net/npm/mdast-util-gfm-table@2/+esm";import{gfmTable as Mt}from"https://cdn.jsdelivr.net/npm/micromark-extension-gfm-table@2/+esm";async function jt({weight:t=.5}){let r="q-markdown",o="Write documentation in Markdown",c=async u=>{let i=_t(u,{extensions:[Mt()],mdastExtensions:[Ht()]}),e=(l,s,a={})=>l.type===s&&Object.entries(a).every(([p,d])=>l[p]===d)?!0:l.children?.some(p=>e(p,s,a))??!1,n=[{type:"heading",conditions:{depth:1},message:"Missing level 1 heading (# Title)"},{type:"heading",conditions:{depth:2},message:"Missing level 2 heading (## Subtitle)"},{type:"strong",message:"Missing bold text (**text**)"},{type:"emphasis",message:"Missing italic text (*text*)"},{type:"inlineCode",message:"Missing inline code (`code`)"},{type:"code",message:"Missing code block (```code```)"},{type:"list",conditions:{ordered:!1},message:"Missing unordered list (- item)"},{type:"list",conditions:{ordered:!0},message:"Missing ordered list (1. item)"},{type:"table",message:"Missing table (| Column | Column |)"},{type:"link",message:"Missing hyperlink ([text](url))"},{type:"image",message:"Missing image (![alt](url))"},{type:"blockquote",message:"Missing blockquote (> quote)"}];for(let{type:l,conditions:s,message:a}of n)if(!e(i,l,s))throw new Error(a);return!0},m=Ot`
    <div class="mb-3">
      <p>
        Write documentation in Markdown for an **imaginary** analysis of the number of steps you walked each day for a
        week, comparing over time and with friends. The Markdown must include:
      </p>
      <ul>
        <li><strong>Top-Level Heading</strong>: At least 1 heading at level 1, e.g., <code># Introduction</code></li>
        <li><strong>Subheadings</strong>: At least 1 heading at level 2, e.g., <code>## Methodology</code></li>
        <li><strong>Bold Text</strong>: At least 1 instance of bold text, e.g., <code>**important**</code></li>
        <li><strong>Italic Text</strong>: At least 1 instance of italic text, e.g., <code>*note*</code></li>
        <li><strong>Inline Code</strong>: At least 1 instance of inline code, e.g., <code>sample_code</code></li>
        <li>
          <strong>Code Block</strong>: At least 1 instance of a
          <a
            href="https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-and-highlighting-code-blocks"
            >fenced code block</a
          >, e.g.
          <pre><code class="language-python">
print("Hello World")
</code></pre>
        </li>
        <li><strong>Bulleted List</strong>: At least 1 instance of a bulleted list, e.g., <code>- Item</code></li>
        <li><strong>Numbered List</strong>: At least 1 instance of a numbered list, e.g., <code>1. Step One</code></li>
        <li><strong>Table</strong>: At least 1 instance of a table, e.g., <code>| Column A | Column B |</code></li>
        <li>
          <strong>Hyperlink</strong>: At least 1 instance of a hyperlink, e.g., <code>[Text](https://example.com)</code>
        </li>
        <li>
          <strong>Image</strong>: At least 1 instance of an image, e.g.,
          <code>![Alt Text](https://example.com/image.jpg)</code>
        </li>
        <li>
          <strong>Blockquote</strong>: At least 1 instance of a blockquote, e.g., <code>&gt; This is a quote</code>
        </li>
      </ul>
      <label for="${r}" class="form-label">Enter your Markdown here:</label>
      <textarea class="form-control" id="${r}" name="${r}" rows="10"></textarea>
    </div>
  `;return{id:r,title:o,weight:t,question:m,answer:c}}var we=x(()=>{"use strict"});var F,W,ve=x(()=>{"use strict";F=t=>new Promise((r,o)=>{let c=new Image;c.onload=()=>r(c),c.onerror=o,c.src=t}),W=t=>{let r=document.createElement("canvas"),o=r.getContext("2d");return r.width=t.width,r.height=t.height,o.drawImage(t,0,0),o.getImageData(0,0,r.width,r.height).data}});var xe={};T(xe,{default:()=>Ut});import{html as Gt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ut({weight:t=1}){let r="q-image-compression",o="Compress an image",c=await F("shapes.png"),m=W(c),u=async()=>{let e=document.getElementById(r);if(!e.files.length)throw new Error("No image uploaded");let n=e.files[0];if(n.size>1500)throw new Error("Image should be less than 1,500 bytes");let l=await F(URL.createObjectURL(n));if(c.width!==l.width||c.height!==l.height)throw new Error("Image dimensions do not match the original");try{let s=W(l);if(!m.every((a,p)=>a===s[p]))throw new Error("Image pixels do not match the original")}catch(s){throw new Error(`Could not process image. Is it a browser-supported image? ${s.message}`)}return!0},i=Gt`
    <div class="mb-3">
      <p>Download the image below and compress it <em>losslessly</em> to an image that is less than 1,500 bytes.</p>
      <p><img src="shapes.png" /></p>
      <p>By losslessly, we mean that every pixel in the new image should be identical to the original image.</p>
      <label for="${r}" class="form-label">Upload your losslessly compressed image (less than 1,500 bytes)</label>
      <input class="form-control" id="${r}" name="${r}" type="file" accept="image/*" />
    </div>
  `;return{id:r,title:o,weight:t,question:i,answer:u}}var ke=x(()=>{"use strict";ve()});var Ae={};T(Ae,{default:()=>Dt});import{html as Bt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Dt({user:t,weight:r=1}){let o="q-github-pages",c="Host your portfolio on GitHub Pages",m=async i=>{if(i=i.trim(),!new URL(i).hostname.includes("github.io"))throw new Error("URL should be hosted on github.io");let n=await fetch(`/proxy/${i}`).then(l=>l.text());if(!n.match(t.email))throw new Error(`${t.email} is not in the response: ${n.slice(0,1e3)}...`);return!0},u=Bt`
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
  `;return{id:o,title:c,weight:r,question:u,answer:m}}var Se=x(()=>{"use strict"});async function Ce(t){let o=new TextEncoder().encode(t),c=await crypto.subtle.digest("SHA-256",o);return Array.from(new Uint8Array(c)).map(i=>i.toString(16).padStart(2,"0")).join("")}var Pe=x(()=>{"use strict"});var Ie={};T(Ie,{default:()=>Ft});import{html as Nt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ft({user:t,weight:r=1}){let o="q-use-colab",c="Use Google Colab",m=new Date().getFullYear(),u=(await Ce(`${t.email} ${m}`)).slice(-5),i=Nt`
    <div class="mb-3">
      <p>
        Let's make sure you can access Google Colab. Run this program on Google Colab, allowing all required access to
        your email ID: <code>${t.email}</code>.
      </p>

      <pre><code class="language-python">import hashlib
import requests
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
  `;return{id:o,title:c,weight:r,question:i,answer:u}}var Te=x(()=>{"use strict";Pe()});var Ee=R(($e,z)=>{(function(t,r,o){function c(e){var n=this,l=i();n.next=function(){var s=2091639*n.s0+n.c*23283064365386963e-26;return n.s0=n.s1,n.s1=n.s2,n.s2=s-(n.c=s|0)},n.c=1,n.s0=l(" "),n.s1=l(" "),n.s2=l(" "),n.s0-=l(e),n.s0<0&&(n.s0+=1),n.s1-=l(e),n.s1<0&&(n.s1+=1),n.s2-=l(e),n.s2<0&&(n.s2+=1),l=null}function m(e,n){return n.c=e.c,n.s0=e.s0,n.s1=e.s1,n.s2=e.s2,n}function u(e,n){var l=new c(e),s=n&&n.state,a=l.next;return a.int32=function(){return l.next()*4294967296|0},a.double=function(){return a()+(a()*2097152|0)*11102230246251565e-32},a.quick=a,s&&(typeof s=="object"&&m(s,l),a.state=function(){return m(l,{})}),a}function i(){var e=4022871197,n=function(l){l=String(l);for(var s=0;s<l.length;s++){e+=l.charCodeAt(s);var a=.02519603282416938*e;e=a>>>0,a-=e,a*=e,e=a>>>0,a-=e,e+=a*4294967296}return(e>>>0)*23283064365386963e-26};return n}r&&r.exports?r.exports=u:o&&o.amd?o(function(){return u}):this.alea=u})($e,typeof z=="object"&&z,typeof define=="function"&&define)});var qe=R((Re,X)=>{(function(t,r,o){function c(i){var e=this,n="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var s=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^s^s>>>8},i===(i|0)?e.x=i:n+=i;for(var l=0;l<n.length+64;l++)e.x^=n.charCodeAt(l)|0,e.next()}function m(i,e){return e.x=i.x,e.y=i.y,e.z=i.z,e.w=i.w,e}function u(i,e){var n=new c(i),l=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var a=n.next()>>>11,p=(n.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},s.int32=n.next,s.quick=s,l&&(typeof l=="object"&&m(l,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=u:o&&o.amd?o(function(){return u}):this.xor128=u})(Re,typeof X=="object"&&X,typeof define=="function"&&define)});var Oe=R((Le,K)=>{(function(t,r,o){function c(i){var e=this,n="";e.next=function(){var s=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(s^s<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,i===(i|0)?e.x=i:n+=i;for(var l=0;l<n.length+64;l++)e.x^=n.charCodeAt(l)|0,l==n.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function m(i,e){return e.x=i.x,e.y=i.y,e.z=i.z,e.w=i.w,e.v=i.v,e.d=i.d,e}function u(i,e){var n=new c(i),l=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var a=n.next()>>>11,p=(n.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},s.int32=n.next,s.quick=s,l&&(typeof l=="object"&&m(l,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=u:o&&o.amd?o(function(){return u}):this.xorwow=u})(Le,typeof K=="object"&&K,typeof define=="function"&&define)});var He=R((_e,V)=>{(function(t,r,o){function c(i){var e=this;e.next=function(){var l=e.x,s=e.i,a,p,d;return a=l[s],a^=a>>>7,p=a^a<<24,a=l[s+1&7],p^=a^a>>>10,a=l[s+3&7],p^=a^a>>>3,a=l[s+4&7],p^=a^a<<7,a=l[s+7&7],a=a^a<<13,p^=a^a<<9,l[s]=p,e.i=s+1&7,p};function n(l,s){var a,p,d=[];if(s===(s|0))p=d[0]=s;else for(s=""+s,a=0;a<s.length;++a)d[a&7]=d[a&7]<<15^s.charCodeAt(a)+d[a+1&7]<<13;for(;d.length<8;)d.push(0);for(a=0;a<8&&d[a]===0;++a);for(a==8?p=d[7]=-1:p=d[a],l.x=d,l.i=0,a=256;a>0;--a)l.next()}n(e,i)}function m(i,e){return e.x=i.x.slice(),e.i=i.i,e}function u(i,e){i==null&&(i=+new Date);var n=new c(i),l=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var a=n.next()>>>11,p=(n.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},s.int32=n.next,s.quick=s,l&&(l.x&&m(l,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=u:o&&o.amd?o(function(){return u}):this.xorshift7=u})(_e,typeof V=="object"&&V,typeof define=="function"&&define)});var je=R((Me,Y)=>{(function(t,r,o){function c(i){var e=this;e.next=function(){var l=e.w,s=e.X,a=e.i,p,d;return e.w=l=l+1640531527|0,d=s[a+34&127],p=s[a=a+1&127],d^=d<<13,p^=p<<17,d^=d>>>15,p^=p>>>12,d=s[a]=d^p,e.i=a,d+(l^l>>>16)|0};function n(l,s){var a,p,d,h,w,y=[],$=128;for(s===(s|0)?(p=s,s=null):(s=s+"\0",p=0,$=Math.max($,s.length)),d=0,h=-32;h<$;++h)s&&(p^=s.charCodeAt((h+32)%s.length)),h===0&&(w=p),p^=p<<10,p^=p>>>15,p^=p<<4,p^=p>>>13,h>=0&&(w=w+1640531527|0,a=y[h&127]^=p+w,d=a==0?d+1:0);for(d>=128&&(y[(s&&s.length||0)&127]=-1),d=127,h=512;h>0;--h)p=y[d+34&127],a=y[d=d+1&127],p^=p<<13,a^=a<<17,p^=p>>>15,a^=a>>>12,y[d]=p^a;l.w=w,l.X=y,l.i=d}n(e,i)}function m(i,e){return e.i=i.i,e.w=i.w,e.X=i.X.slice(),e}function u(i,e){i==null&&(i=+new Date);var n=new c(i),l=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var a=n.next()>>>11,p=(n.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},s.int32=n.next,s.quick=s,l&&(l.X&&m(l,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=u:o&&o.amd?o(function(){return u}):this.xor4096=u})(Me,typeof Y=="object"&&Y,typeof define=="function"&&define)});var Ue=R((Ge,J)=>{(function(t,r,o){function c(i){var e=this,n="";e.next=function(){var s=e.b,a=e.c,p=e.d,d=e.a;return s=s<<25^s>>>7^a,a=a-p|0,p=p<<24^p>>>8^d,d=d-s|0,e.b=s=s<<20^s>>>12^a,e.c=a=a-p|0,e.d=p<<16^a>>>16^d,e.a=d-s|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,i===Math.floor(i)?(e.a=i/4294967296|0,e.b=i|0):n+=i;for(var l=0;l<n.length+20;l++)e.b^=n.charCodeAt(l)|0,e.next()}function m(i,e){return e.a=i.a,e.b=i.b,e.c=i.c,e.d=i.d,e}function u(i,e){var n=new c(i),l=e&&e.state,s=function(){return(n.next()>>>0)/4294967296};return s.double=function(){do var a=n.next()>>>11,p=(n.next()>>>0)/4294967296,d=(a+p)/(1<<21);while(d===0);return d},s.int32=n.next,s.quick=s,l&&(typeof l=="object"&&m(l,n),s.state=function(){return m(n,{})}),s}r&&r.exports?r.exports=u:o&&o.amd?o(function(){return u}):this.tychei=u})(Ge,typeof J=="object"&&J,typeof define=="function"&&define)});var Be=R(()=>{});var Ne=R((De,G)=>{(function(t,r,o){var c=256,m=6,u=52,i="random",e=o.pow(c,m),n=o.pow(2,u),l=n*2,s=c-1,a;function p(g,f,k){var v=[];f=f==!0?{entropy:!0}:f||{};var b=y(w(f.entropy?[g,H(r)]:g??$(),3),v),S=new d(v),P=function(){for(var C=S.g(m),E=e,I=0;C<n;)C=(C+I)*c,E*=c,I=S.g(1);for(;C>=l;)C/=2,E/=2,I>>>=1;return(C+I)/E};return P.int32=function(){return S.g(4)|0},P.quick=function(){return S.g(4)/4294967296},P.double=P,y(H(S.S),r),(f.pass||k||function(C,E,I,q){return q&&(q.S&&h(q,S),C.state=function(){return h(S,{})}),I?(o[i]=C,E):C})(P,b,"global"in f?f.global:this==o,f.state)}function d(g){var f,k=g.length,v=this,b=0,S=v.i=v.j=0,P=v.S=[];for(k||(g=[k++]);b<c;)P[b]=b++;for(b=0;b<c;b++)P[b]=P[S=s&S+g[b%k]+(f=P[b])],P[S]=f;(v.g=function(C){for(var E,I=0,q=v.i,j=v.j,M=v.S;C--;)E=M[q=s&q+1],I=I*c+M[s&(M[q]=M[j=s&j+E])+(M[j]=E)];return v.i=q,v.j=j,I})(c)}function h(g,f){return f.i=g.i,f.j=g.j,f.S=g.S.slice(),f}function w(g,f){var k=[],v=typeof g,b;if(f&&v=="object")for(b in g)try{k.push(w(g[b],f-1))}catch{}return k.length?k:v=="string"?g:g+"\0"}function y(g,f){for(var k=g+"",v,b=0;b<k.length;)f[s&b]=s&(v^=f[s&b]*19)+k.charCodeAt(b++);return H(f)}function $(){try{var g;return a&&(g=a.randomBytes)?g=g(c):(g=new Uint8Array(c),(t.crypto||t.msCrypto).getRandomValues(g)),H(g)}catch{var f=t.navigator,k=f&&f.plugins;return[+new Date,t,k,t.screen,H(r)]}}function H(g){return String.fromCharCode.apply(0,g)}if(y(o.random(),r),typeof G=="object"&&G.exports){G.exports=p;try{a=Be()}catch{}}else typeof define=="function"&&define.amd?define(function(){return p}):o["seed"+i]=p})(typeof self<"u"?self:De,[],Math)});var U=R((Bo,Fe)=>{var Wt=Ee(),zt=qe(),Xt=Oe(),Kt=He(),Vt=je(),Yt=Ue(),O=Ne();O.alea=Wt;O.xor128=zt;O.xorwow=Xt;O.xorshift7=Kt;O.xor4096=Vt;O.tychei=Yt;Fe.exports=O});var ze={};T(ze,{default:()=>Qt});import{html as Jt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Qt({user:t,weight:r=1}){let o="q-use-colab-image-library",c="Use an Image Library in Google Colab",m=(0,We.default)(`${t.email}#${o}`),u=Number((m()*.9+.05).toFixed(3)),i=await createImageBitmap(await fetch("./lenna.webp").then(p=>p.blob())),e=new OffscreenCanvas(i.width,i.height).getContext("2d");e.drawImage(i,0,0);let{data:n}=e.getImageData(0,0,i.width,i.height),l=0;for(let p=0;p<n.length;p+=4){let[d,h,w]=n.slice(p,p+3),y=Math.max(d,h,w)/255,$=Math.min(d,h,w)/255;(y+$)/2>+u&&l++}let s=l,a=Jt`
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
light_pixels = np.sum(lightness > ${u})
print(f'Number of pixels with lightness > ${u}: {light_pixels}')</code></pre>

      <label for="${o}" class="form-label">What is the result? (It should be a number)</label>
      <input class="form-control" id="${o}" name="${o}" />
    </div>
  `;return{id:o,title:c,weight:r,question:a,answer:s}}var We,Xe=x(()=>{"use strict";We=N(U(),1)});function B(t,r){let o=URL.createObjectURL(t),c=document.createElement("a");c.href=o,c.download=r,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(o)}var Q=x(()=>{"use strict"});function _(t,r,o={verbose:!1},c=""){if(!(t===null&&r===null)){if(t===null||r===null)throw new Error(`At ${c||"root"}: Expected ${t}, but got ${r}`);if(typeof t!="object"&&typeof r!="object"){if(t!==r)throw new Error(`At ${c||"root"}: Values don't match`+(o.verbose?`. Expected: ${JSON.stringify(t)}. Actual: ${JSON.stringify(r)}`:""));return}if(Array.isArray(t)!==Array.isArray(r))throw new Error(`At ${c||"root"}: Type mismatch - one is array, other is object`);if(Array.isArray(t)){if(t.length!==r.length)throw new Error(`At ${c||"root"}: Array length mismatch`+(o.verbose?`. Expected: ${t.length}. Actual: ${r.length}`:""));t.forEach((m,u)=>{_(m,r[u],o,`${c}[${u}]`)})}else{let m=Object.keys(t).sort(),u=Object.keys(r).sort();if(m.length!==u.length)throw new Error(`At ${c||"root"}: Different number of properties`+(o.verbose?`. Expected: ${m.length}. Actual: ${u.length}`:""));for(let i=0;i<m.length;i++)if(m[i]!==u[i])throw new Error(`At ${c||"root"}: Property name mismatch`+(o.verbose?`. Expected: ${JSON.stringify(m[i])}. Actual: ${JSON.stringify(u[i])}`:""));m.forEach(i=>{_(t[i],r[i],o,c?`${c}.${i}`:i)})}}}var Z=x(()=>{"use strict"});function Ve(t){return Array.from({length:Math.floor(t()*10)+1},()=>Ke[Math.floor(t()*Ke.length)]).join("")}var Ke,Ye=x(()=>{"use strict";Ke="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"});var Je,ee,te=x(()=>{"use strict";Je=(t,r,o)=>ee([...t],o).slice(0,r),ee=function(t,r){for(let o=t.length-1;o>0;o--){let c=Math.floor(r()*(o+1));[t[o],t[c]]=[t[c],t[o]]}return t}});var Ze={};T(Ze,{default:()=>eo});import{html as Zt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function eo({user:t,weight:r=1}){let o="q-vercel-python",c="Deploy a Python API to Vercel",m=(0,Qe.default)(`${t.email}#${o}`),u=new Set;for(;u.size<100;)u.add(Ve(m));let i=Array.from(u,s=>({name:s,marks:Math.floor(m()*100)})),e=new Blob([JSON.stringify(i)],{type:"application/json"}),n=async s=>{let a=new URL(s);if(!a.hostname.includes("vercel.app"))throw new Error("URL should be hosted on Vercel");let p=Je(i,5,m);a.search=new URLSearchParams(p.map(({name:h})=>["name",h]));let{marks:d}=await fetch(a).then(h=>h.json());return _(d,p.map(({marks:h})=>h)),!0},l=Zt`
    <div class="mb-3">
      <p>
        Download this
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>B(e,`${o}.json`)}>
          ${o}.json
        </button>
        which has the marks of ${i.length} imaginary students.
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
  `;return{id:o,title:c,weight:r,question:l,answer:n}}var Qe,et=x(()=>{"use strict";Qe=N(U(),1);Q();Z();Ye();te()});var tt={};T(tt,{default:()=>oo});import{html as to}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function oo({user:t,weight:r=1}){let o="q-github-action",c="Create a GitHub Action",m=async i=>{let e=i.match(/https:\/\/github\.com\/([^/]+)\/([^/]+)/);if(!e)throw new Error("URL does not match https://github.com/<user>/<repo>");let[,n,l]=e,s=`https://api.github.com/repos/${n}/${l}/actions/runs`,{workflow_runs:a}=await fetch(s).then(h=>h.json());if(!a?.length)throw new Error("No runs found");let{jobs_url:p}=a[0],{jobs:d}=await fetch(p).then(h=>h.json());for(let{steps:h}of d)for(let{name:w}of h)if(w.includes(t.email))return!0;throw new Error(`No step matches ${t.email}`)},u=to`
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
  `;return{id:o,title:c,weight:r,question:u,answer:m}}var ot=x(()=>{"use strict"});var st={};T(st,{default:()=>ao});import{html as so}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ao({user:t,weight:r=1}){let o="q-docker-hub-image",c="Push an image to Docker Hub",m=async i=>{i=i.trim();let n=i.split("?")[0].match(/https:\/\/hub\.docker\.com\/repository\/docker\/([^/]+)\/([^/]+)\//);if(!n)throw new Error("URL does not match https://hub.docker.com/repository/docker/<user>/<repo>/...");let l=new URL(i).searchParams.get("identifier")??n[1],s=new URL(i).searchParams.get("secret"),a=`https://hub.docker.com/v2/namespaces/${n[1]}/repositories/${n[2]}/tags`,p={};if(s){console.log("Secret",s);let{access_token:y}=await fetch("/proxy/https://hub.docker.com/v2/auth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:l,secret:s})}).then($=>$.json());p={Authorization:`Bearer ${y}`}}console.log(p);let{results:d}=await fetch(`/proxy/${a}`,{headers:p}).then(y=>y.json()),h=d.map(y=>y.name),w=t.email.split("@")[0];if(!h.includes(w))throw new Error(`${w} is not one of the tags in ${a}`);return!0},u=so`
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
  `;return{id:o,title:c,weight:r,question:u,answer:m}}var at=x(()=>{"use strict"});var nt,it=x(()=>{"use strict";nt=(t,r,o)=>{let c=Array.from({length:t},(u,i)=>({studentId:i+1,class:`${Math.floor(o()*12)+1}${String.fromCharCode(65+Math.floor(o()*26))}`})),m=c.flatMap(u=>Array.from({length:Math.floor(o()*r)+1},(i,e)=>({studentId:u.studentId,subject:`Subject #${e+1}`})));return{students:c,subjects:m}}});var lt={};T(lt,{default:()=>io});import{html as no}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function io({user:t,weight:r=1}){let o="q-fastapi",c="Write a FastAPI server to serve data",m=(0,rt.default)(`${t.email}#${o}`),{students:u}=nt(2e3,400,m),i=`studentId,class
`+u.map(a=>`${a.studentId},${a.class}`).join(`
`),e=new Blob([i],{type:"text/csv"}),n=[...new Set(u.map(a=>a.class))],l=async a=>{if(!a)throw new Error("URL is required");let p=new URLSearchParams,d=ee([...n],Math.random).slice(0,4);d.forEach(y=>p.append("class",y));let h=await fetch(`${a}?${p.toString()}`).then(y=>y.json()),w=u.filter(y=>d.includes(y.class));return _(h.students,w),!0},s=no`
    <div class="mb-3">
      <p>
        Download
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>B(e,`${o}.csv`)}>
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
  `;return{id:o,title:c,weight:r,question:s,answer:l}}var rt,ct=x(()=>{"use strict";rt=N(U(),1);Q();Z();te();it()});var pt={};T(pt,{default:()=>lo});import{html as ro}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function lo({user:t,weight:r=1}){let o="q-llamafile",c="Run a local LLM with Llamafile",m=async i=>{if(i=i.trim(),!i)throw new Error("URL is required");i=i.replace(/\/+$/,"");let e=await fetch(`/proxy/${i}/v1/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json","ngrok-skip-browser-warning":!0},body:JSON.stringify({messages:[{role:"user",content:`Split as JSON {user, domain}: ${t.email}`}]})}).then(p=>p.text()),n;try{n=JSON.parse(e)}catch{throw new Error("Response is not valid JSON: "+e)}let l=e.slice(0,1e3);if(n?.model!=="unknown")throw new Error(`Response does not have a valid Llamafile model: ${l}`);if(n?.object!=="chat.completion")throw new Error(`Response is not a valid OpenAI response object: ${l}`);let s=+new Date/1e3;if(s-n.created>10)throw new Error(`Response is 10s older than ${s}: ${l}`);if(!n?.choices?.[0]?.message?.content)throw new Error(`Response is not a valid OpenAI response: ${e}`);return!0},u=ro`
    <div class="mb-3">
      <p>
        Download <a href="https://github.com/Mozilla-Ocho/llamafile">Llamafile</a>. Run the
        <a
          href="https://huggingface.co/Mozilla/Llama-3.2-1B-Instruct-llamafile/blob/main/Llama-3.2-1B-Instruct.Q6_K.llamafile?download=true"
          ><code>Llama-3.2-1B-Instruct.Q6_K.llamafile</code></a
        >
        model with it.
      </p>
      <p>Create a tunnel to the Llamafile server using <a href="https://ngrok.com/">ngrok</a>.</p>

      <label for="${o}" class="form-label">
        What is the ngrok URL? It might look like:
        <code>https://[random].ngrok-free.app/</code>
      </label>
      <input class="form-control" id="${o}" name="${o}" type="url" required />
    </div>
  `;return{id:o,title:c,weight:r,question:u,answer:m}}var ut=x(()=>{"use strict"});var oe=`## Notebooks: Google Colab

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
`;var re=`## Static hosting: GitHub Pages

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
`;var le=`## Images: Compression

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
`;var ce=`## Local LLMs: Llamafile

You would have heard of Large Language Models (LLMs) like GPT-4, Claude, and Llama. Some of these models are available for free, but most of them are not.

An easy way to run LLMs locally is Mozilla's [Llamafile](https://github.com/Mozilla-Ocho/llamafile). It's a single executable file that works on Windows, Mac, and Linux. No installation or configuration needed - just download and run.

Watch this Llamafile Tutorial (6 min):

[![Llamafile: Local LLMs Made Easy](https://img.youtube.com/vi/d1Fnfvat6nM/0.jpg)](https://youtu.be/d1Fnfvat6nM)

Here's how to get started

1. [Download \`Llama-3.2-1B-Instruct-Q6_K.llamafile\` (1.33 GB)](https://huggingface.co/Mozilla/Llama-3.2-1B-Instruct-llamafile/resolve/main/Llama-3.2-1B-Instruct-Q6_K.llamafile?download=true).
2. From the command prompt or terminal, run \`Llama-3.2-1B-Instruct-Q6_K.llamafile\`.
3. Optional: For GPU acceleration, use \`Llama-3.2-1B-Instruct-Q6_K.llamafile --n-gpu-layers 35\`. (Increase or decrease the number of layers based on your GPU VRAM.)

You might see a message like this:

\`\`\`text
\u2588\u2588\u2557     \u2588\u2588\u2557      \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2557   \u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557\u2588\u2588\u2557\u2588\u2588\u2557     \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557
\u2588\u2588\u2551     \u2588\u2588\u2551     \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D\u2588\u2588\u2551\u2588\u2588\u2551     \u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D
\u2588\u2588\u2551     \u2588\u2588\u2551     \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2554\u2588\u2588\u2588\u2588\u2554\u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2551\u2588\u2588\u2551     \u2588\u2588\u2588\u2588\u2588\u2557
\u2588\u2588\u2551     \u2588\u2588\u2551     \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2551\u255A\u2588\u2588\u2554\u255D\u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u255D  \u2588\u2588\u2551\u2588\u2588\u2551     \u2588\u2588\u2554\u2550\u2550\u255D
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557\u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551 \u255A\u2550\u255D \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551     \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D     \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D     \u255A\u2550\u255D\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D
software: llamafile 0.9.2
model:    Llama-3.2-1B-Instruct-Q6_K.gguf
compute:  13th Gen Intel Core i9-13900HX (alderlake)
server:   http://127.0.0.1:8080/

A chat between a curious human and an artificial intelligence assistant. The assistant gives helpful, detailed, and polite answers to the human's questions.
\`\`\`

You can now chat with the model. Type \`/exit\` or press \`Ctrl+C\` to stop.

You can also visit \`http://127.0.0.1:8080/\` in your browser to chat with the model.

LlamaFile exposes an OpenAI compatible API. Here's how to use it in Python:

\`\`\`python
import requests

response = requests.post(
    "http://localhost:8080/v1/chat/completions",
    headers={"Content-Type": "application/json"},
    json={"messages": [{"role": "user", "content": "Write a haiku about coding"}]},
)
print(response.json()["choices"][0]["message"]["content"])
\`\`\`

Tools:

- [OpenAI API compatibility](https://platform.openai.com/docs/api-reference/chat): Use existing OpenAI code
- [Creating your own llamafiles](https://github.com/Mozilla-Ocho/llamafile#creating-llamafiles): Control output format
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
`;var de=`## REST APIs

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
`;var me=`## Serverless hosting: Vercel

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
`;import{html as L,render as Et}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var he=(t,r)=>`${t} ${t==1?"mark":"marks"}`+(r===void 0?"":` \xB7 Bonus: ${r} ${r==1?"mark":"marks"}`);function ge(t,r){let o=L`<ol class="mt-3">
    ${t.map(({id:u,title:i,weight:e,bonus:n})=>L`<li><a href="#h${u}">${i}</a> (${he(e,n)})</li>`)}
  </ol>`,c=[L`<h1 class="display-6">Questions</h1>`,o,...t.map(({id:u,title:i,weight:e,bonus:n,bonusMessage:l,question:s,help:a},p)=>(a&&!Array.isArray(a)&&(a=[a]),L`
        <details class="card my-5" data-question="${u}" id="h${u}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${p+1}</span>
            <span class="flex-grow-1">${i} (${he(e,n)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${n===void 0?"":L`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${l||(n?L`Students who attempted it will receive <strong>${n} bonus ${n==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:L`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${a?a.map(d=>L`<div class="card-body border-bottom">${d}</div>`):""}
          <div class="card-body">${s}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${u}">Check</button>
          </div>
        </details>
      `))],m={index:o,questions:c};for(let[u,i]of r)Et(m[i],u)}import{unsafeHTML as Rt}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as qt}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var fe="https://tds.s-anand.net",ye=t=>t&&!t.match(/^(https?|mailto):/),Lt=new qt({renderer:{image(t,r,o){return ye(t)&&(t=`${fe}/${t}`),`<img src="${t}" alt="${o}" ${r?`title="${r}"`:""} class="img-fluid" loading="lazy">`},link(t,r,o){return ye(t)&&(t=`${fe}/${t.endsWith(".md")?`#/${t.replace(/\.md$/,"")}`:t}`),`<a href="${t}" ${r?`title="${r}"`:""} target="_blank">${o}</a>`}}}),A=t=>Rt(Lt.parse(t));async function xs(t,r){let o=[{...await Promise.resolve().then(()=>(we(),be)).then(c=>c.default({user:t,weight:1})),help:A(pe)},{...await Promise.resolve().then(()=>(ke(),xe)).then(c=>c.default({user:t,weight:1})),help:A(le)},{...await Promise.resolve().then(()=>(Se(),Ae)).then(c=>c.default({user:t,weight:1})),help:A(re)},{...await Promise.resolve().then(()=>(Te(),Ie)).then(c=>c.default({user:t,weight:.5})),help:A(oe)},{...await Promise.resolve().then(()=>(Xe(),ze)).then(c=>c.default({user:t,weight:.5})),help:null},{...await Promise.resolve().then(()=>(et(),Ze)).then(c=>c.default({user:t,weight:1})),help:A(me)},{...await Promise.resolve().then(()=>(ot(),tt)).then(c=>c.default({user:t,weight:1.5})),help:A(ie)},{...await Promise.resolve().then(()=>(at(),st)).then(c=>c.default({user:t,weight:1})),help:A(ae)},{...await Promise.resolve().then(()=>(ct(),lt)).then(c=>c.default({user:t,weight:1})),help:[A(ne),A(de),A(se)]},{...await Promise.resolve().then(()=>(ut(),pt)).then(c=>c.default({user:t,weight:1.5})),help:[A(ce),A(ue)]}];return ge(o,r),Object.fromEntries(o.map(({id:c,...m})=>[c,m]))}export{xs as questions};
