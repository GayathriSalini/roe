var Ye=Object.create;var U=Object.defineProperty;var Qe=Object.getOwnPropertyDescriptor;var Ze=Object.getOwnPropertyNames;var et=Object.getPrototypeOf,tt=Object.prototype.hasOwnProperty;var O=(c,l)=>()=>(c&&(l=c(c=0)),l);var j=(c,l)=>()=>(l||c((l={exports:{}}).exports,l),l.exports),P=(c,l)=>{for(var n in l)U(c,n,{get:l[n],enumerable:!0})},nt=(c,l,n,u)=>{if(l&&typeof l=="object"||typeof l=="function")for(let d of Ze(l))!tt.call(c,d)&&d!==n&&U(c,d,{get:()=>l[d],enumerable:!(u=Qe(l,d))||u.enumerable});return c};var N=(c,l,n)=>(n=c!=null?Ye(et(c)):{},nt(l||!c||!c.__esModule?U(n,"default",{value:c,enumerable:!0}):n,c));var re=j((ne,W)=>{(function(c,l,n){function u(e){var o=this,a=i();o.next=function(){var t=2091639*o.s0+o.c*23283064365386963e-26;return o.s0=o.s1,o.s1=o.s2,o.s2=t-(o.c=t|0)},o.c=1,o.s0=a(" "),o.s1=a(" "),o.s2=a(" "),o.s0-=a(e),o.s0<0&&(o.s0+=1),o.s1-=a(e),o.s1<0&&(o.s1+=1),o.s2-=a(e),o.s2<0&&(o.s2+=1),a=null}function d(e,o){return o.c=e.c,o.s0=e.s0,o.s1=e.s1,o.s2=e.s2,o}function m(e,o){var a=new u(e),t=o&&o.state,r=a.next;return r.int32=function(){return a.next()*4294967296|0},r.double=function(){return r()+(r()*2097152|0)*11102230246251565e-32},r.quick=r,t&&(typeof t=="object"&&d(t,a),r.state=function(){return d(a,{})}),r}function i(){var e=4022871197,o=function(a){a=String(a);for(var t=0;t<a.length;t++){e+=a.charCodeAt(t);var r=.02519603282416938*e;e=r>>>0,r-=e,r*=e,e=r>>>0,r-=e,e+=r*4294967296}return(e>>>0)*23283064365386963e-26};return o}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.alea=m})(ne,typeof W=="object"&&W,typeof define=="function"&&define)});var ae=j((oe,G)=>{(function(c,l,n){function u(i){var e=this,o="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var t=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^t^t>>>8},i===(i|0)?e.x=i:o+=i;for(var a=0;a<o.length+64;a++)e.x^=o.charCodeAt(a)|0,e.next()}function d(i,e){return e.x=i.x,e.y=i.y,e.z=i.z,e.w=i.w,e}function m(i,e){var o=new u(i),a=e&&e.state,t=function(){return(o.next()>>>0)/4294967296};return t.double=function(){do var r=o.next()>>>11,s=(o.next()>>>0)/4294967296,h=(r+s)/(1<<21);while(h===0);return h},t.int32=o.next,t.quick=t,a&&(typeof a=="object"&&d(a,o),t.state=function(){return d(o,{})}),t}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xor128=m})(oe,typeof G=="object"&&G,typeof define=="function"&&define)});var se=j((ie,_)=>{(function(c,l,n){function u(i){var e=this,o="";e.next=function(){var t=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(t^t<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,i===(i|0)?e.x=i:o+=i;for(var a=0;a<o.length+64;a++)e.x^=o.charCodeAt(a)|0,a==o.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function d(i,e){return e.x=i.x,e.y=i.y,e.z=i.z,e.w=i.w,e.v=i.v,e.d=i.d,e}function m(i,e){var o=new u(i),a=e&&e.state,t=function(){return(o.next()>>>0)/4294967296};return t.double=function(){do var r=o.next()>>>11,s=(o.next()>>>0)/4294967296,h=(r+s)/(1<<21);while(h===0);return h},t.int32=o.next,t.quick=t,a&&(typeof a=="object"&&d(a,o),t.state=function(){return d(o,{})}),t}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xorwow=m})(ie,typeof _=="object"&&_,typeof define=="function"&&define)});var le=j((ce,X)=>{(function(c,l,n){function u(i){var e=this;e.next=function(){var a=e.x,t=e.i,r,s,h;return r=a[t],r^=r>>>7,s=r^r<<24,r=a[t+1&7],s^=r^r>>>10,r=a[t+3&7],s^=r^r>>>3,r=a[t+4&7],s^=r^r<<7,r=a[t+7&7],r=r^r<<13,s^=r^r<<9,a[t]=s,e.i=t+1&7,s};function o(a,t){var r,s,h=[];if(t===(t|0))s=h[0]=t;else for(t=""+t,r=0;r<t.length;++r)h[r&7]=h[r&7]<<15^t.charCodeAt(r)+h[r+1&7]<<13;for(;h.length<8;)h.push(0);for(r=0;r<8&&h[r]===0;++r);for(r==8?s=h[7]=-1:s=h[r],a.x=h,a.i=0,r=256;r>0;--r)a.next()}o(e,i)}function d(i,e){return e.x=i.x.slice(),e.i=i.i,e}function m(i,e){i==null&&(i=+new Date);var o=new u(i),a=e&&e.state,t=function(){return(o.next()>>>0)/4294967296};return t.double=function(){do var r=o.next()>>>11,s=(o.next()>>>0)/4294967296,h=(r+s)/(1<<21);while(h===0);return h},t.int32=o.next,t.quick=t,a&&(a.x&&d(a,o),t.state=function(){return d(o,{})}),t}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xorshift7=m})(ce,typeof X=="object"&&X,typeof define=="function"&&define)});var ue=j((de,K)=>{(function(c,l,n){function u(i){var e=this;e.next=function(){var a=e.w,t=e.X,r=e.i,s,h;return e.w=a=a+1640531527|0,h=t[r+34&127],s=t[r=r+1&127],h^=h<<13,s^=s<<17,h^=h>>>15,s^=s>>>12,h=t[r]=h^s,e.i=r,h+(a^a>>>16)|0};function o(a,t){var r,s,h,y,S,w=[],b=128;for(t===(t|0)?(s=t,t=null):(t=t+"\0",s=0,b=Math.max(b,t.length)),h=0,y=-32;y<b;++y)t&&(s^=t.charCodeAt((y+32)%t.length)),y===0&&(S=s),s^=s<<10,s^=s>>>15,s^=s<<4,s^=s>>>13,y>=0&&(S=S+1640531527|0,r=w[y&127]^=s+S,h=r==0?h+1:0);for(h>=128&&(w[(t&&t.length||0)&127]=-1),h=127,y=512;y>0;--y)s=w[h+34&127],r=w[h=h+1&127],s^=s<<13,r^=r<<17,s^=s>>>15,r^=r>>>12,w[h]=s^r;a.w=S,a.X=w,a.i=h}o(e,i)}function d(i,e){return e.i=i.i,e.w=i.w,e.X=i.X.slice(),e}function m(i,e){i==null&&(i=+new Date);var o=new u(i),a=e&&e.state,t=function(){return(o.next()>>>0)/4294967296};return t.double=function(){do var r=o.next()>>>11,s=(o.next()>>>0)/4294967296,h=(r+s)/(1<<21);while(h===0);return h},t.int32=o.next,t.quick=t,a&&(a.X&&d(a,o),t.state=function(){return d(o,{})}),t}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.xor4096=m})(de,typeof K=="object"&&K,typeof define=="function"&&define)});var he=j((fe,V)=>{(function(c,l,n){function u(i){var e=this,o="";e.next=function(){var t=e.b,r=e.c,s=e.d,h=e.a;return t=t<<25^t>>>7^r,r=r-s|0,s=s<<24^s>>>8^h,h=h-t|0,e.b=t=t<<20^t>>>12^r,e.c=r=r-s|0,e.d=s<<16^r>>>16^h,e.a=h-t|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,i===Math.floor(i)?(e.a=i/4294967296|0,e.b=i|0):o+=i;for(var a=0;a<o.length+20;a++)e.b^=o.charCodeAt(a)|0,e.next()}function d(i,e){return e.a=i.a,e.b=i.b,e.c=i.c,e.d=i.d,e}function m(i,e){var o=new u(i),a=e&&e.state,t=function(){return(o.next()>>>0)/4294967296};return t.double=function(){do var r=o.next()>>>11,s=(o.next()>>>0)/4294967296,h=(r+s)/(1<<21);while(h===0);return h},t.int32=o.next,t.quick=t,a&&(typeof a=="object"&&d(a,o),t.state=function(){return d(o,{})}),t}l&&l.exports?l.exports=m:n&&n.amd?n(function(){return m}):this.tychei=m})(fe,typeof V=="object"&&V,typeof define=="function"&&define)});var pe=j(()=>{});var ge=j((me,B)=>{(function(c,l,n){var u=256,d=6,m=52,i="random",e=n.pow(u,d),o=n.pow(2,m),a=o*2,t=u-1,r;function s(f,g,k){var x=[];g=g==!0?{entropy:!0}:g||{};var v=w(S(g.entropy?[f,p(l)]:f??b(),3),x),$=new h(x),A=function(){for(var C=$.g(d),E=e,q=0;C<o;)C=(C+q)*u,E*=u,q=$.g(1);for(;C>=a;)C/=2,E/=2,q>>>=1;return(C+q)/E};return A.int32=function(){return $.g(4)|0},A.quick=function(){return $.g(4)/4294967296},A.double=A,w(p($.S),l),(g.pass||k||function(C,E,q,T){return T&&(T.S&&y(T,$),C.state=function(){return y($,{})}),q?(n[i]=C,E):C})(A,v,"global"in g?g.global:this==n,g.state)}function h(f){var g,k=f.length,x=this,v=0,$=x.i=x.j=0,A=x.S=[];for(k||(f=[k++]);v<u;)A[v]=v++;for(v=0;v<u;v++)A[v]=A[$=t&$+f[v%k]+(g=A[v])],A[$]=g;(x.g=function(C){for(var E,q=0,T=x.i,z=x.j,L=x.S;C--;)E=L[T=t&T+1],q=q*u+L[t&(L[T]=L[z=t&z+E])+(L[z]=E)];return x.i=T,x.j=z,q})(u)}function y(f,g){return g.i=f.i,g.j=f.j,g.S=f.S.slice(),g}function S(f,g){var k=[],x=typeof f,v;if(g&&x=="object")for(v in f)try{k.push(S(f[v],g-1))}catch{}return k.length?k:x=="string"?f:f+"\0"}function w(f,g){for(var k=f+"",x,v=0;v<k.length;)g[t&v]=t&(x^=g[t&v]*19)+k.charCodeAt(v++);return p(g)}function b(){try{var f;return r&&(f=r.randomBytes)?f=f(u):(f=new Uint8Array(u),(c.crypto||c.msCrypto).getRandomValues(f)),p(f)}catch{var g=c.navigator,k=g&&g.plugins;return[+new Date,c,k,c.screen,p(l)]}}function p(f){return String.fromCharCode.apply(0,f)}if(w(n.random(),l),typeof B=="object"&&B.exports){B.exports=s;try{r=pe()}catch{}}else typeof define=="function"&&define.amd?define(function(){return s}):n["seed"+i]=s})(typeof self<"u"?self:me,[],Math)});var D=j((Ht,we)=>{var ot=re(),at=ae(),it=se(),st=le(),ct=ue(),lt=he(),F=ge();F.alea=ot;F.xor128=at;F.xorwow=it;F.xorshift7=st;F.xor4096=ct;F.tychei=lt;we.exports=F});function M(c,l){let n=URL.createObjectURL(c),u=document.createElement("a");u.href=n,u.download=l,document.body.appendChild(u),u.click(),document.body.removeChild(u),URL.revokeObjectURL(n)}var I=O(()=>{"use strict"});var be={};P(be,{default:()=>ft});import{html as dt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleCorrelation as ut}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";async function ft({user:c,weight:l=1}){let n="q-sql-correlation-github-pages",u="SQL: Korrelation & GitHub Pages",d=(0,ye.default)(`${c.email}#${n}`),m=120+Math.floor(d()*80),i=["Store_ID","Footfall","Promo_Spend","Avg_Basket","Returns","Net_Sales"],e=[i],o=[];for(let p=0;p<m;p++){let f=`S${String(1+Math.floor(d()*20)).padStart(2,"0")}`,g=Math.round(100+d()*900),k=Math.round(500+d()*2500),x=Math.round(20+d()*80),v=Math.round(d()*10),$=Math.round(g*x+k*.5-v*50+(d()-.5)*500);e.push([f,g,k,x,v,$]),o.push({footfall:g,promo:k,basket:x,returns:v,netSales:$})}let a=[1,2,3,4,5],t=[];for(;t.length<3;){let p=a[Math.floor(d()*a.length)];t.includes(p)||t.push(p)}let s=[[t[0],t[1]],[t[0],t[2]],[t[1],t[2]]].map(([p,f])=>{let g=o.map(x=>Object.values(x)[p-1]),k=o.map(x=>Object.values(x)[f-1]);return{pair:`${i[p]}-${i[f]}`,value:ut(g,k)}}),h=s.reduce((p,f)=>Math.abs(f.value)>Math.abs(p.value)?f:p),y=`-- Retail Sales Data
CREATE TABLE retail_data (
  Store_ID TEXT,
  Footfall INTEGER,
  Promo_Spend INTEGER,
  Avg_Basket INTEGER,
  Returns INTEGER,
  Net_Sales INTEGER
);

${e.slice(1).map(p=>`INSERT INTO retail_data VALUES ('${p[0]}', ${p[1]}, ${p[2]}, ${p[3]}, ${p[4]}, ${p[5]});`).join(`
`)}`,S=new Blob([y],{type:"application/sql"}),w=dt`
    <div class="mb-3">
      <h4>Fallstudie: Einzelhandelsanalyse & Datenpublikation</h4>
      <p>
        <strong>RetailPro</strong> ist eine Einzelhandelskette, die die Filialleistung analysiert. Sie möchten
        verstehen, welche geschäftlichen Treiber am stärksten mit dem Nettoumsatz korrelieren, und ihre Ergebnisse als
        offene Daten auf GitHub Pages veröffentlichen.
      </p>
      <p>
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(S,`${n}.sql`)}>
          ${n}.sql
        </button>
      </p>
      <ol>
        <li>SQL-Datei herunterladen und in deine SQL-Datenbank importieren.</li>
        <li>
          Korrelationskoeffizienten für diese Paare berechnen:
          <ul>
            <li>${s[0].pair}</li>
            <li>${s[1].pair}</li>
            <li>${s[2].pair}</li>
          </ul>
        </li>
        <li>Die <strong>stärkste Korrelation</strong> (nach Absolutwert) ermitteln.</li>
        <li>
          Antwort als JSON-Datei auf GitHub Pages veröffentlichen. Das JSON muss:<br />
          <code>{ "pair": "...", "correlation": ... }</code>
        </li>
        <li>Unten die <strong>Roh-URL</strong> deiner JSON-Datei auf GitHub Pages eingeben.</li>
      </ol>
      <label for="${n}" class="form-label">Roh-URL der JSON-Datei auf GitHub Pages:</label>
      <input class="form-control" id="${n}" name="${n}" type="url" />
      <p class="text-muted">
        Die JSON muss das stärkste Paar und den Korrelationswert enthalten. Beispiel: { "pair": "Footfall-Net_Sales",
        "correlation": 0.87 }
      </p>
    </div>
  `;return{id:n,title:u,weight:l,question:w,answer:async p=>{if(p=p.trim(),!p)throw new Error("URL ist erforderlich");if(!p.includes("github.io"))throw new Error("Die URL muss auf github.io gehostet sein");let f;try{f=await(await fetch(`/proxy/${p}`)).json()}catch{throw new Error("Die Antwort ist keine g\xFCltige JSON-Datei")}if(!f||typeof f.pair!="string"||typeof f.correlation!="number")throw new Error("JSON muss 'pair' (string) und 'correlation' (number) enthalten");if(Math.abs(f.correlation-h.value)>.001||f.pair!==h.pair)throw new Error("Korrelation oder Paar stimmen nicht mit den berechneten Werten \xFCberein");return!0}}}var ye,xe=O(()=>{"use strict";ye=N(D(),1);I()});var ve={};P(ve,{default:()=>pt});import{html as ht}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function pt({user:c,weight:l=1}){let n="q-fastapi-vision-translate-captcha",u="FastAPI + Vision + \xDCbersetzung: Captcha l\xF6sen",d=ht`
    <div class="mb-3">
      <h4>Fallstudie: Sicherheit und Barrierefreiheit bei Online-Plattformen</h4>
      <p>
        <strong>Hintergrund:</strong> Unternehmen wie Banken und E-Commerce-Plattformen setzen Captchas ein, um
        automatisierte Angriffe zu verhindern und die Sicherheit der Nutzer zu gewährleisten. Moderne Captchas nutzen
        Bilder und erfordern oft maschinelles Sehen und Übersetzung, um sie zu lösen.
      </p>
      <p>
        <strong>Ihre Aufgabe:</strong> Entwickeln Sie einen FastAPI-Endpunkt, der ein Bild mit einer
        Multiplikationsaufgabe als Datei erhält, die Aufgabe erkennt, das Ergebnis berechnet und eine JSON-Antwort
        zurückgibt.
      </p>
      <ol>
        <li>
          Laden Sie das untenstehende Bild herunter. Es enthält eine Multiplikationsaufgabe mit zwei 8-stelligen Zahlen.
        </li>
        <li>
          Ihr FastAPI-Endpunkt (<code>/captcha</code>) soll eine <code>POST</code>-Anfrage mit einer Bilddatei
          akzeptieren.
        </li>
        <li>
          Extrahieren Sie die Aufgabe aus dem Bild, berechnen Sie das Ergebnis und geben Sie eine JSON-Antwort zurück:
          <code>{"answer": ..., "email": ...}</code>
        </li>
        <li>Die <code>email</code> muss exakt <code>${c.email}</code> sein.</li>
      </ol>
      <label for="${n}" class="form-label">Geben Sie die URL Ihres FastAPI-Endpunkts an:</label>
      <input class="form-control" id="${n}" name="${n}" type="url" />
      <p class="text-muted">Wir senden eine POST-Anfrage mit dem Bild und prüfen die Antwort.</p>
    </div>
  `;return{id:n,title:u,weight:l,question:d,answer:async i=>{if(!i)throw new Error("URL ist erforderlich");let e=Math.floor(1e7+Math.random()*9e7),o=Math.floor(1e7+Math.random()*9e7),a=e*o,t=document.createElement("canvas");t.width=420,t.height=120;let r=t.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,t.width,t.height),r.font="bold 24px monospace",r.fillStyle="#222",r.textAlign="center",r.textBaseline="middle",r.fillText(`${e} \xD7 ${o} = ?`,t.width/2,t.height/2);let s=t.toDataURL("image/png"),y=await(await fetch(s)).blob(),S=new FormData;S.append("file",new File([y],"captcha.png",{type:"image/png"}));let w=await fetch(i,{method:"POST",body:S});if(!w.ok)throw new Error("Der Endpunkt hat keinen 200 OK-Status zur\xFCckgegeben");let b;try{b=await w.json()}catch{throw new Error("Antwort ist keine g\xFCltige JSON")}if(!b||typeof b.answer>"u"||typeof b.email>"u")throw new Error("Antwort muss ein JSON mit 'answer' und 'email' sein");if(String(b.answer)!==String(a))throw new Error("Die Antwort ist nicht korrekt");if(b.email!==c.email)throw new Error("Die E-Mail-Adresse stimmt nicht \xFCberein");return!0}}}var Se=O(()=>{"use strict"});var Ae={};P(Ae,{default:()=>wt});import{en as mt,Faker as gt}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as $e}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function wt({user:c,weight:l=1}){let n="q-fastapi-llm-query",u="FastAPI: LLM-Driven Data Querying",d=(0,ke.default)(`${c.email}#${n}`),m=new gt({locale:[mt],seed:Math.round(d()*1e6)}),i=2e3,e=Array.from({length:10},()=>m.commerce.product()),o=Array.from({length:20},()=>m.location.city()),a=Array.from({length:i},()=>({id:m.string.uuid(),city:o[Math.floor(d()*o.length)],product:e[Math.floor(d()*e.length)],sales:Math.floor(d()*1e3),date:m.date.between({from:"2023-01-01",to:"2023-12-31"}).toISOString().split("T")[0],region:m.location.state(),rep:m.person.fullName()})),t=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),r=[],s=[];for(let S=0;S<20;S++){let w=e[Math.floor(d()*e.length)],b=o[Math.floor(d()*o.length)],p=a[Math.floor(d()*a.length)].region,f=a[Math.floor(d()*a.length)].rep,g=S%4,k,x;if(g===0)k=`What is the total sales of ${w} in ${b}?`,x=a.filter(v=>v.product===w&&v.city===b).reduce((v,$)=>v+$.sales,0);else if(g===1)k=`How many sales reps are there in ${p}?`,x=new Set(a.filter(v=>v.region===p).map(v=>v.rep)).size;else if(g===2){k=`What is the average sales for ${w} in ${p}?`;let v=a.filter($=>$.product===w&&$.region===p);x=v.length?Math.round(v.reduce(($,A)=>$+A.sales,0)/v.length):0}else{k=`On what date did ${f} make the highest sale in ${b}?`;let $=a.filter(A=>A.rep===f&&A.city===b).reduce((A,C)=>C.sales>A.sales?C:A,{sales:-1});x=$.sales===-1?"N/A":$.date}r.push(k),s.push(x)}let h=$e`
    <div class="mb-3">
      <h4>Case Study: LLM-Driven Analytics for DataWise</h4>
      <p>
        <strong>DataWise</strong> is a business intelligence firm that wants to let users ask natural language questions about their sales data. Your job is to build a FastAPI endpoint that takes a query <code>?q=</code> and returns the answer based on the provided dataset.
      </p>
      <p>
        Download the dataset:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(t,`${n}.json`)}>
          ${n}.json
        </button>
      </p>
      <p>
        <strong>Your Task:</strong> Create a FastAPI endpoint <code>/query</code> that accepts a GET parameter <code>q</code> (the question) and returns a JSON <code>{ "answer": ... }</code> with the answer. The answer must be a string or number, matching the correct answer for the question. <br />
        <strong>Requirements:</strong>
        <ul>
          <li>Support at least the 20 provided questions (see below).</li>
          <li>Return an <code>X-Email</code> header in the response matching your email address <code>${c.email}</code></li>
          <li>Enable CORS for all origins.</li>
        </ul>
      </p>
      <p><strong>Example questions:</strong></p>
      <ol>
        ${r.map(S=>$e`<li>${S}</li>`)}
      </ol>
      <label for="${n}" class="form-label">What is the URL of your FastAPI endpoint?</label>
      <input class="form-control" id="${n}" name="${n}" type="url" />
      <p class="text-muted">We'll send two GET requests with different questions and check the answers and X-Email header.</p>
    </div>
  `;return{id:n,title:u,weight:l,question:h,answer:async S=>{if(!S)throw new Error("URL is required");for(let w=0;w<2;w++){let b=r[w],p=s[w],f=await fetch(`${S}?q=${encodeURIComponent(b)}`);if(!f.ok)throw new Error("Endpoint did not return 200 OK");let g=await f.json();if(!g||g.answer===void 0)throw new Error("Response must be JSON with an 'answer' field");if(g.email!=c.email)throw new Error("Response must be JSON with your '.email'");if(String(g.answer)!==String(p))throw new Error("Answer is incorrect")}return!0}}}var ke,Ee=O(()=>{"use strict";ke=N(D(),1);I()});var Ce={};P(Ce,{default:()=>vt});import{en as yt,Faker as bt}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as xt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function vt({user:c,weight:l=1}){let n="q-fastapi-clean-csv",u="FastAPI: Data Cleansing and Analysis from Messy CSV",d=new bt({locale:[yt]}),m=1e3,i=["Name","Date","Amount","Category","Notes"],e=["Food","Travel","Office","Health","Other"],o=[i],a=0;for(let y=0;y<m;y++){let S=d.person.fullName();Math.random()<.2&&(S=S.toUpperCase()),Math.random()<.2&&(S=S.toLowerCase()),Math.random()<.2&&(S=`  ${S}  `);let w=d.date.between({from:"2023-01-01",to:"2023-12-31"});Math.random()<.3?w=w.toISOString().split("T")[0]:Math.random()<.5?w=`${w.getDate()}/${w.getMonth()+1}/${w.getFullYear()}`:w=`${w.getMonth()+1}-${w.getDate()}-${w.getFullYear()}`;let b=(Math.random()*1e4).toFixed(2);Math.random()<.3&&(b=b.replace(/\./,",")),Math.random()<.2&&(b=` ${b} `);let p=e[Math.floor(Math.random()*e.length)];Math.random()<.2&&(p=p.toUpperCase()),Math.random()<.2&&(p=p.toLowerCase()),Math.random()<.2&&(p=` ${p} `);let f=d.lorem.sentence();if(Math.random()<.2&&(f=f.toUpperCase()),Math.random()<.2&&(f=f.toLowerCase()),Math.random()<.2&&(f=` ${f} `),o.push([S,w,b,p,f]),p.trim().toLowerCase()==="food"){let g=parseFloat(b.replace(/[^\d.,-]/g,"").replace(",","."));isNaN(g)||(a+=g)}}let t=o.map(y=>y.join(";")).join(`
`),r=new Blob([t],{type:"text/csv"}),s=xt`
    <div class="mb-3">
      <h4>Case Study: Automated Expense Analysis for FinTrack</h4>
      <p>
        <strong>FinTrack</strong> is a fintech company that helps businesses analyze expenses from messy, real-world CSV files. Your job is to build a FastAPI endpoint that accepts a POST request with a CSV file and returns the total amount spent on the "Food" category.
      </p>
      <p>
        Here is a <em>sample</em> messy CSV file. The actual file will change each time:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(r,`${n}.csv`)}>
          ${n}.csv
        </button>
      </p>
      <p>
        <strong>Your Task:</strong> Create a FastAPI endpoint <code>/analyze</code> that accepts a POST request with a form field <code>file</code> (the CSV file). Clean the data and return a JSON <code>{ "answer": ... }</code> with the total amount spent on the "Food" category. <br />
        <strong>Requirements:</strong>
        <ul>
          <li>Handle varied date formats, numbers with commas, mixed casing, and extra spaces.</li>
          <li>There may be other messiness not listed here. Inspect the CSV to find them.</li>
          <li>Return a JSON with keys <code>answer</code>, <code>email</code> (your email), and <code>exam</code> ("tds-2025-05-roe").</li>
          <li>Enable CORS for all origins.</li>
        </ul>
      </p>
      <label for="${n}" class="form-label">What is the URL of your FastAPI endpoint?</label>
      <input class="form-control" id="${n}" name="${n}" type="url" />
      <p class="text-muted">We'll POST the CSV to this endpoint and check the answer and required keys.</p>
    </div>
  `;return{id:n,title:u,weight:l,question:s,answer:async y=>{if(!y)throw new Error("URL is required");let S=new FormData;S.append("file",r,`${n}.csv`);let w=await fetch(y,{method:"POST",body:S});if(!w.ok)throw new Error("Endpoint did not return 200 OK");let b=await w.json();if(!b||typeof b.answer!="number")throw new Error("Response must be JSON with an 'answer' number");if(b.email!=c.email)throw new Error("Response must be JSON with your '.email'");if(b.exam!=="tds-2025-05-roe")throw new Error("Response must include exam: tds-2025-05-roe");if(Math.abs(b.answer-a)>.01)throw new Error("Answer is incorrect");return!0}}}var Oe=O(()=>{"use strict";I()});var Pe={};P(Pe,{default:()=>Et});import St from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{unsafeHTML as $t}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{html as kt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{generate as At}from"https://sanand0.github.io/tdsdata/js_table/table.js";async function Et({user:c,weight:l=1}){let n="q-github-action-playwright",u="GitHub Action: Scrape Table Sums with Playwright",d=(0,qe.default)(`${c.email}#${n}`),m=Math.floor(d()*90),i=Array.from({length:10},(r,s)=>m+s).map(r=>r.toString()),e=i.reduce((r,s)=>r+At(s,50,10).reduce((h,y)=>h+y.reduce((S,w)=>S+w,0),0),0),o=i.map(r=>`<li><a href="https://sanand0.github.io/tdsdata/js_table/?seed=${r}" target="_blank">Seed ${r}</a></li>`).join(""),a=kt`
    <div class="mb-3">
      <h4>Case Study: Automated QA with Playwright and GitHub Actions</h4>
      <p>
        <strong>DataDash</strong> is a data engineering firm that automates QA for web-based reports. They want to
        ensure that all numbers in dynamically generated tables are correct by scraping and summing them using
        Playwright, running as a GitHub Action.
      </p>
      <p>
        Visit each link below, compute the sum of all numbers in all tables, and print the total in your GitHub Action
        logs:
      </p>
      <ul class="small">
        ${$t(o)}
      </ul>
      <p>
        <strong>Your Task:</strong> Create a GitHub Action in any of your repositories that runs a Playwright script to
        scrape all the above pages, sum all numbers, and print the total in the logs. One of the steps in your workflow
        must have your email address <code>${c.email}</code> in the name.
      </p>
      <label for="${n}" class="form-label"
        >What is your repository URL and
        <a
          href="https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens"
          target="_blank"
          >GitHub Personal Access Token</a
        >? Separate them with a space</label
      >
      <input class="form-control" id="${n}" name="${n}" />
      <p class="text-muted">
        Example: <code>https://github.com/&lt;user&gt;/&lt;repo&gt; &lt;token&gt;</code>. We'll fetch the latest GitHub
        Action run log, search for the answer, and check for your email in the step name.
      </p>
    </div>
  `;return{id:n,title:u,weight:l,question:a,answer:async r=>{let s=r.match(/https:\/\/github\.com\/([^/]+)\/([^/\s]+)\s+(\w+)/);if(!s)throw new Error("URL does not match https://github.com/<user>/<repo> <token>");let[,h,y,S]=s,w={Authorization:`Bearer ${S}`},b=`https://api.github.com/repos/${h}/${y}/actions/runs`,{workflow_runs:p}=await fetch(b,{headers:w}).then(E=>E.json());if(!p?.length)throw new Error("No runs found");let{jobs_url:f,logs_url:g}=p[0],k=await fetch(`/proxy/${g}`,{headers:w});if(!k.ok)throw new Error("Could not fetch logs");let x=await k.arrayBuffer(),v=await St.loadAsync(x);if(!(await Promise.all(Object.values(v.files).filter(E=>!E.dir&&E.name.endsWith(".txt")).map(E=>E.async("text"))).then(E=>E.join(`
`))).match(new RegExp(String(e))))throw new Error("Sum not found in logs");let{jobs:A}=await fetch(f,{headers:w}).then(E=>E.json()),C=!1;for(let{steps:E}of A)for(let{name:q}of E)q.includes(c.email)&&(C=!0);if(!C)throw new Error("No step with your email in the name");return!0}}}var qe,Me=O(()=>{"use strict";qe=N(D(),1)});async function H(c){let n=new TextEncoder().encode(c),u=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(u)).map(i=>i.toString(16).padStart(2,"0")).join("")}var Y=O(()=>{"use strict"});var De={};P(De,{default:()=>Ct});import{html as J}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ct({user:c,weight:l=2}){let n="q-region-containing-point",u="Region Containing Point",d=(0,je.default)(`${c.email}#${n}`),{cities:m,regions:i,groups:e}=await fetch("data-cities-regions.json").then(s=>s.json()),{points:o,hash:a}=e[Math.floor(d()*e.length)],t=J`
    <p>
      You are the operations manager for World Courier. You have divided your business across ${i.length}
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
        ${o.map(([s,h])=>J`<tr>
              <td>${s}</td>
              <td>${h}</td>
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
          ${i.map((s,h)=>J`<tr>
                <td>${h+1}</td>
                <td>${s.map(y=>J`<div>${y} ${JSON.stringify(m[y])}</div>`)}</td>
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
  `;return{id:n,title:u,weight:l,question:t,answer:async s=>{let h=s.split(",").map(y=>y.trim()).join(",");return a===await H(h)}}}var je,Te=O(()=>{"use strict";je=N(D(),1);Y()});var Re={};P(Re,{default:()=>Ot});import{html as Q}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ot({user:c,weight:l=2}){let n="q-shortest-path-between-cities",u="Shortest Path Between Cities",d=(0,Ne.default)(`${c.email}#${n}`),{cities:m,links:i,answers:e}=await fetch("data-cities-shortest-paths.json").then(y=>y.json()),{city1:o,city2:a,length:t,hash:r}=e[Math.floor(d()*e.length)],s=Q`
    <p>
      You are the operations manager for World Courier. You are trying to find the shortest path between
      <code>${o}</code> and <code>${a}</code>.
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
          ${i.map(([y,S])=>Q`<tr>
                <td>${y}</td>
                <td>${S}</td>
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
          ${Object.entries(m).map(([y,[S,w]])=>Q`<tr>
                <td>${y}</td>
                <td>${S}</td>
                <td>${w}</td>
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
  `;return{id:n,title:u,weight:l,question:s,answer:async y=>{let S=y.split(",").map(w=>w.trim()).join(",");if(r===await H(S))return!0;throw new Error(`Incorrect. Hint: There are ${t} cities in the shortest path.`)}}}var Ne,Fe=O(()=>{"use strict";Ne=N(D(),1);Y()});var Z,Ie=O(()=>{"use strict";Z=function(c,l){for(let n=c.length-1;n>0;n--){let u=Math.floor(l()*(n+1));[c[n],c[u]]=[c[u],c[n]]}return c}});var He={};P(He,{default:()=>Mt});import qt from"https://cdn.jsdelivr.net/npm/jszip@3/+esm";import{html as Pt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function ze(c,l,n,u=""){if(c===0)return Math.floor(n()*1e3);let d={};for(let m=0;m<l;m++){let i=`${u}k${c}_${m}`;n()<.7?d[i]=ze(c-1,l,n,u):d[i]=Math.floor(n()*1e3)}return d}function Be(c,l,n=""){let u=[];if(typeof c!=typeof l)return[n];if(typeof c!="object"||c===null||l===null)return c!==l?[n]:[];let d=new Set([...Object.keys(c),...Object.keys(l)]);for(let m of d)u=u.concat(Be(c[m],l[m],n?`${n}.${m}`:m));return u}async function Mt({user:c,weight:l=1}){let n="q-compare-json-keys",u="Deep JSON Comparison: Key Path Differences",d=(0,Le.default)(`${c.email}#${n}`),m=3+Math.floor(d()*2),i=3+Math.floor(d()*2),e=ze(m,i,d,"A"),o=JSON.parse(JSON.stringify(e)),a=5+Math.floor(d()*4),t=[];function r(b,p=""){if(typeof b!="object"||b===null){t.push(p);return}for(let f of Object.keys(b))r(b[f],p?`${p}.${f}`:f)}r(e),Z(t,d);let s=t.slice(0,a);for(let b of s){let p=b.split("."),f=o;for(let g=0;g<p.length-1;g++)f=f[p[g]];f[p[p.length-1]]=Math.floor(d()*1e3)+1e4}function h(b){if(typeof b!="object"||b===null)return b;let p=Z(Object.keys(b),d),f={};for(let g of p)f[g]=h(b[g]);return f}e=h(e),o=h(o);let y=new qt;y.file("a.json",JSON.stringify(e,null,2)),y.file("b.json",JSON.stringify(o,null,2));let S=await y.generateAsync({type:"blob"}),w=Pt`
    <div class="mb-3">
      <h4>Case Study: Data Engineering - Config Drift Detection</h4>
      <p>
        <strong>DataOpsPro</strong> manages configuration files for hundreds of microservices. Over time, deeply nested
        JSON configs can drift, causing subtle bugs. Your job is to compare two versions of a config and list all key
        paths where the value differs.
      </p>
      <p>
        Download and unzip:
        <button class="btn btn-sm btn-outline-primary" @click=${()=>M(S,"configs.zip")}>
          configs.zip
        </button>
        containing <code>a.json</code> and <code>b.json</code>.
      </p>
      <ul>
        <li>
          Write code to recursively compare the two JSONs and output all key paths (dot notation) where the value
          differs.
        </li>
        <li>Order of keys and nesting may differ; only value differences matter.</li>
        <li>List all differing key paths, one per line.</li>
      </ul>
      <label for="${n}" class="form-label">List all key paths (dot notation) that differ, one per line:</label>
      <textarea class="form-control" id="${n}" name="${n}" rows="6"></textarea>
    </div>
  `;return{id:n,title:u,weight:l,question:w,answer:b=>{let p=b.split(/\r?\n/).map(g=>g.trim()).filter(Boolean).sort(),f=Be(e,o).sort();if(p.length!==f.length)return!1;for(let g=0;g<f.length;g++)if(p[g]!==f[g])return!1;return!0}}}var Le,Je=O(()=>{"use strict";Le=N(D(),1);I();Ie()});var Ge={};P(Ge,{default:()=>Dt});import{html as Ue}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{linearRegression as jt}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";async function Dt({user:c,weight:l=1}){let n="q-css-selectors-regression",u="CSS Selectors + Regression: Web Analytics Trend",d=(0,We.default)(`${c.email}#${n}`),m=365,i=new Date;i.setHours(0,0,0,0);let e=new Date(i.getTime()-(m-1)*24*3600*1e3),o=Array.from({length:m},(p,f)=>new Date(e.getTime()+f*24*3600*1e3)),a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],t=400+Math.floor(d()*100),r=(d()-.5)*4,s=()=>(d()-.5)*50,h=o.map((p,f)=>Math.round(t+r*f+s())),y=o.map((p,f)=>({date:p,pageViews:h[f],label:`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")}`,weekday:a[p.getDay()]})),w=jt(y.map((p,f)=>[f,p.pageViews])).m,b=Ue`
    <div class="mb-3">
      <h4>Case Study: Web Analytics Trend Analysis for NewsNow</h4>
      <p>
        <strong>NewsNow</strong> is a digital media company that tracks daily page views to optimize content strategy
        and ad revenue. Understanding whether traffic is increasing or decreasing helps the business plan campaigns,
        allocate resources, and forecast growth.
      </p>
      <p>Below are 60 days of anonymized daily page view data.</p>
      <div class="d-flex flex-wrap gap-2 mb-2">
        ${y.map(p=>Ue`<div class="border rounded p-2">
              <div>${p.label}</div>
              <div>${p.weekday}</div>
              <div>${p.pageViews}</div>
            </div>`)}
      </div>
      <p>
        <strong>Task:</strong> Extract the daily page view values from the cards above and calculate the
        <strong>average daily increase or decrease</strong> (the regression slope, rounded to 3 decimal places).
      </p>
      <label for="${n}" class="form-label">Average daily increase/decrease (slope):</label>
      <input class="form-control" id="${n}" name="${n}" />
    </div>
  `;return{id:n,title:u,weight:l,question:b,answer:p=>{let f=parseFloat(p);if(isNaN(f))throw new Error("Please enter a valid number");return Math.abs(f-w)<.01}}}var We,_e=O(()=>{"use strict";We=N(D(),1)});var Ke={};P(Ke,{default:()=>Rt});import{html as Tt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function Nt(c,l){return window[l]?window[l]:new Promise((n,u)=>{let d=document.createElement("script");d.src=c,d.onload=()=>n(window[l]),d.onerror=()=>u(new Error(`Failed to load script: ${c}`)),document.head.appendChild(d)})}async function Rt({user:c,weight:l=1}){let n="q-pdf-table-fastapi",u="PDF Table Parsing + FastAPI: Automated Invoice Analysis",d=(0,Xe.default)(`${c.email}#${n}`),m=20+Math.floor(d()*10),i=["Widget","Gadget","Thingamajig","Doodad","Gizmo","Contraption"],e=Array.from({length:m},()=>{let x=i[Math.floor(d()*i.length)],v=1+Math.floor(d()*10),$=10+Math.floor(d()*90),A=v*$;return{product:x,qty:v,price:$,total:A}}),o=await Nt("https://cdn.jsdelivr.net/npm/pdfkit@0.16.0/js/pdfkit.standalone.js","PDFDocument"),a=new o({margin:50}),t=[];a.on("data",t.push.bind(t)),a.text("Invoice Report",{align:"center",underline:!0});let r=["Product","Quantity","Unit Price","Total"],s=100,h=20,y=100,S=50,w=5;r.forEach((x,v)=>{let $=S+v*y;a.rect($,s,y,h).stroke(),a.text(x,$+w,s+w)}),e.forEach((x,v)=>{let $=s+(v+1)*h;[x.product,x.qty,x.price,x.total].forEach((A,C)=>{let E=S+C*y;a.rect(E,$,y,h).stroke(),a.text(A,E+w,$+w)})});let b=new Promise(x=>{a.on("end",()=>{x(new Blob(t,{type:"application/pdf"}))})});a.end();let p=await b,f=i[Math.floor(d()*i.length)],g=e.filter(x=>x.product===f).reduce((x,v)=>x+v.total,0),k=Tt`
    <div class="mb-3">
      <h4>Case Study: Automated Invoice Analysis for FinSight</h4>
      <p>
        <strong>FinSight</strong> is a fintech startup that automates invoice processing for small businesses. Their
        platform ingests PDF invoices, extracts tables, and provides instant analytics to help clients track spending
        and detect anomalies. Automating this process reduces manual errors and saves time for finance teams.
      </p>
      <p>
        Download the sample invoice PDF:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>M(p,`${n}.pdf`)}>
          ${n}.pdf
        </button>
      </p>
      <p>
        <strong>Your Task:</strong> Build a FastAPI endpoint <code>/analyze</code> that accepts a PDF file (POST, form
        field <code>file</code>) and returns a JSON with the
        <strong>sum of the Total column for all <code>${f}</code> rows</strong>.
      </p>
      <ul>
        <li>Input: PDF file (form field <code>file</code>)</li>
        <li>Output: <code>{ "sum": &lt;number&gt; }</code></li>
        <li>Use PDF table extraction libraries (e.g., pdfplumber, camelot, tabula-py)</li>
        <li>Enable CORS for all origins</li>
      </ul>
      <label for="${n}" class="form-label">What is the URL of your FastAPI endpoint?</label>
      <input class="form-control" id="${n}" name="${n}" type="url" />
      <p class="text-muted">We'll POST the PDF to this endpoint and check the response.</p>
    </div>
  `;return{id:n,title:u,weight:l,question:k,answer:async x=>{if(!x)throw new Error("URL is required");let v=new FormData;v.append("file",p,`${n}.pdf`);let $=await fetch(x,{method:"POST",body:v}).then(A=>A.json());if(!$||typeof $.sum!="number")throw new Error("Response must be JSON with a 'sum' field");if(Math.abs($.sum-g)>1e-6)throw new Error("Sum is incorrect");return!0}}}var Xe,Ve=O(()=>{"use strict";Xe=N(D(),1);I()});import{html as R,render as rt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var ee=(c,l)=>`${c} ${c==1?"mark":"marks"}`+(l===void 0?"":` \xB7 Bonus: ${l} ${l==1?"mark":"marks"}`);function te(c,l){let n=R`<ol class="mt-3">
    ${c.map(({id:m,title:i,weight:e,bonus:o})=>R`<li><a href="#h${m}">${i}</a> (${ee(e,o)})</li>`)}
  </ol>`,u=[R`<h1 class="display-6">Questions</h1>`,n,...c.map(({id:m,title:i,weight:e,bonus:o,bonusMessage:a,question:t,help:r},s)=>(r&&!Array.isArray(r)&&(r=[r]),R`
        <details class="card my-5" data-question="${m}" id="h${m}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${s+1}</span>
            <span class="flex-grow-1">${i} (${ee(e,o)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${o===void 0?"":R`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${a||(o?R`Students who attempted it will receive <strong>${o} bonus ${o==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:R`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${r?r.map(h=>R`<div class="card-body border-bottom">${h}</div>`):""}
          <div class="card-body">${t}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${m}">Check</button>
          </div>
        </details>
      `))],d={index:n,questions:u};for(let[m,i]of l)rt(d[i],m)}async function xn(c,l){let n=[await Promise.resolve().then(()=>(xe(),be)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Se(),ve)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Ee(),Ae)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Oe(),Ce)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Me(),Pe)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Te(),De)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Fe(),Re)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Je(),He)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(_e(),Ge)).then(u=>u.default({user:c,weight:1})),await Promise.resolve().then(()=>(Ve(),Ke)).then(u=>u.default({user:c,weight:1}))];return te(n,l),Object.fromEntries(n.map(({id:u,...d})=>[u,d]))}export{xn as questions};
