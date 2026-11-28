var yt=Object.create;var J=Object.defineProperty;var bt=Object.getOwnPropertyDescriptor;var wt=Object.getOwnPropertyNames;var vt=Object.getPrototypeOf,xt=Object.prototype.hasOwnProperty;var A=(o,e)=>()=>(o&&(e=o(o=0)),e);var _=(o,e)=>()=>(e||o((e={exports:{}}).exports,e),e.exports),q=(o,e)=>{for(var i in e)J(o,i,{get:e[i],enumerable:!0})},kt=(o,e,i,c)=>{if(e&&typeof e=="object"||typeof e=="function")for(let m of wt(e))!xt.call(o,m)&&m!==i&&J(o,m,{get:()=>e[m],enumerable:!(c=bt(e,m))||c.enumerable});return o};var j=(o,e,i)=>(i=o!=null?yt(vt(o)):{},kt(e||!o||!o.__esModule?J(i,"default",{value:o,enumerable:!0}):i,o));var ge=_((he,V)=>{(function(o,e,i){function c(t){var s=this,r=l();s.next=function(){var n=2091639*s.s0+s.c*23283064365386963e-26;return s.s0=s.s1,s.s1=s.s2,s.s2=n-(s.c=n|0)},s.c=1,s.s0=r(" "),s.s1=r(" "),s.s2=r(" "),s.s0-=r(t),s.s0<0&&(s.s0+=1),s.s1-=r(t),s.s1<0&&(s.s1+=1),s.s2-=r(t),s.s2<0&&(s.s2+=1),r=null}function m(t,s){return s.c=t.c,s.s0=t.s0,s.s1=t.s1,s.s2=t.s2,s}function p(t,s){var r=new c(t),n=s&&s.state,a=r.next;return a.int32=function(){return r.next()*4294967296|0},a.double=function(){return a()+(a()*2097152|0)*11102230246251565e-32},a.quick=a,n&&(typeof n=="object"&&m(n,r),a.state=function(){return m(r,{})}),a}function l(){var t=4022871197,s=function(r){r=String(r);for(var n=0;n<r.length;n++){t+=r.charCodeAt(n);var a=.02519603282416938*t;t=a>>>0,a-=t,a*=t,t=a>>>0,a-=t,t+=a*4294967296}return(t>>>0)*23283064365386963e-26};return s}e&&e.exports?e.exports=p:i&&i.amd?i(function(){return p}):this.alea=p})(he,typeof V=="object"&&V,typeof define=="function"&&define)});var ye=_((fe,Y)=>{(function(o,e,i){function c(l){var t=this,s="";t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var n=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^n^n>>>8},l===(l|0)?t.x=l:s+=l;for(var r=0;r<s.length+64;r++)t.x^=s.charCodeAt(r)|0,t.next()}function m(l,t){return t.x=l.x,t.y=l.y,t.z=l.z,t.w=l.w,t}function p(l,t){var s=new c(l),r=t&&t.state,n=function(){return(s.next()>>>0)/4294967296};return n.double=function(){do var a=s.next()>>>11,d=(s.next()>>>0)/4294967296,u=(a+d)/(1<<21);while(u===0);return u},n.int32=s.next,n.quick=n,r&&(typeof r=="object"&&m(r,s),n.state=function(){return m(s,{})}),n}e&&e.exports?e.exports=p:i&&i.amd?i(function(){return p}):this.xor128=p})(fe,typeof Y=="object"&&Y,typeof define=="function"&&define)});var we=_((be,Z)=>{(function(o,e,i){function c(l){var t=this,s="";t.next=function(){var n=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^(n^n<<1))|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,l===(l|0)?t.x=l:s+=l;for(var r=0;r<s.length+64;r++)t.x^=s.charCodeAt(r)|0,r==s.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function m(l,t){return t.x=l.x,t.y=l.y,t.z=l.z,t.w=l.w,t.v=l.v,t.d=l.d,t}function p(l,t){var s=new c(l),r=t&&t.state,n=function(){return(s.next()>>>0)/4294967296};return n.double=function(){do var a=s.next()>>>11,d=(s.next()>>>0)/4294967296,u=(a+d)/(1<<21);while(u===0);return u},n.int32=s.next,n.quick=n,r&&(typeof r=="object"&&m(r,s),n.state=function(){return m(s,{})}),n}e&&e.exports?e.exports=p:i&&i.amd?i(function(){return p}):this.xorwow=p})(be,typeof Z=="object"&&Z,typeof define=="function"&&define)});var xe=_((ve,K)=>{(function(o,e,i){function c(l){var t=this;t.next=function(){var r=t.x,n=t.i,a,d,u;return a=r[n],a^=a>>>7,d=a^a<<24,a=r[n+1&7],d^=a^a>>>10,a=r[n+3&7],d^=a^a>>>3,a=r[n+4&7],d^=a^a<<7,a=r[n+7&7],a=a^a<<13,d^=a^a<<9,r[n]=d,t.i=n+1&7,d};function s(r,n){var a,d,u=[];if(n===(n|0))d=u[0]=n;else for(n=""+n,a=0;a<n.length;++a)u[a&7]=u[a&7]<<15^n.charCodeAt(a)+u[a+1&7]<<13;for(;u.length<8;)u.push(0);for(a=0;a<8&&u[a]===0;++a);for(a==8?d=u[7]=-1:d=u[a],r.x=u,r.i=0,a=256;a>0;--a)r.next()}s(t,l)}function m(l,t){return t.x=l.x.slice(),t.i=l.i,t}function p(l,t){l==null&&(l=+new Date);var s=new c(l),r=t&&t.state,n=function(){return(s.next()>>>0)/4294967296};return n.double=function(){do var a=s.next()>>>11,d=(s.next()>>>0)/4294967296,u=(a+d)/(1<<21);while(u===0);return u},n.int32=s.next,n.quick=n,r&&(r.x&&m(r,s),n.state=function(){return m(s,{})}),n}e&&e.exports?e.exports=p:i&&i.amd?i(function(){return p}):this.xorshift7=p})(ve,typeof K=="object"&&K,typeof define=="function"&&define)});var Ce=_((ke,X)=>{(function(o,e,i){function c(l){var t=this;t.next=function(){var r=t.w,n=t.X,a=t.i,d,u;return t.w=r=r+1640531527|0,u=n[a+34&127],d=n[a=a+1&127],u^=u<<13,d^=d<<17,u^=u>>>15,d^=d>>>12,u=n[a]=u^d,t.i=a,u+(r^r>>>16)|0};function s(r,n){var a,d,u,g,C,x=[],U=128;for(n===(n|0)?(d=n,n=null):(n=n+"\0",d=0,U=Math.max(U,n.length)),u=0,g=-32;g<U;++g)n&&(d^=n.charCodeAt((g+32)%n.length)),g===0&&(C=d),d^=d<<10,d^=d>>>15,d^=d<<4,d^=d>>>13,g>=0&&(C=C+1640531527|0,a=x[g&127]^=d+C,u=a==0?u+1:0);for(u>=128&&(x[(n&&n.length||0)&127]=-1),u=127,g=512;g>0;--g)d=x[u+34&127],a=x[u=u+1&127],d^=d<<13,a^=a<<17,d^=d>>>15,a^=a>>>12,x[u]=d^a;r.w=C,r.X=x,r.i=u}s(t,l)}function m(l,t){return t.i=l.i,t.w=l.w,t.X=l.X.slice(),t}function p(l,t){l==null&&(l=+new Date);var s=new c(l),r=t&&t.state,n=function(){return(s.next()>>>0)/4294967296};return n.double=function(){do var a=s.next()>>>11,d=(s.next()>>>0)/4294967296,u=(a+d)/(1<<21);while(u===0);return u},n.int32=s.next,n.quick=n,r&&(r.X&&m(r,s),n.state=function(){return m(s,{})}),n}e&&e.exports?e.exports=p:i&&i.amd?i(function(){return p}):this.xor4096=p})(ke,typeof X=="object"&&X,typeof define=="function"&&define)});var Ae=_((Ie,Q)=>{(function(o,e,i){function c(l){var t=this,s="";t.next=function(){var n=t.b,a=t.c,d=t.d,u=t.a;return n=n<<25^n>>>7^a,a=a-d|0,d=d<<24^d>>>8^u,u=u-n|0,t.b=n=n<<20^n>>>12^a,t.c=a=a-d|0,t.d=d<<16^a>>>16^u,t.a=u-n|0},t.a=0,t.b=0,t.c=-1640531527,t.d=1367130551,l===Math.floor(l)?(t.a=l/4294967296|0,t.b=l|0):s+=l;for(var r=0;r<s.length+20;r++)t.b^=s.charCodeAt(r)|0,t.next()}function m(l,t){return t.a=l.a,t.b=l.b,t.c=l.c,t.d=l.d,t}function p(l,t){var s=new c(l),r=t&&t.state,n=function(){return(s.next()>>>0)/4294967296};return n.double=function(){do var a=s.next()>>>11,d=(s.next()>>>0)/4294967296,u=(a+d)/(1<<21);while(u===0);return u},n.int32=s.next,n.quick=n,r&&(typeof r=="object"&&m(r,s),n.state=function(){return m(s,{})}),n}e&&e.exports?e.exports=p:i&&i.amd?i(function(){return p}):this.tychei=p})(Ie,typeof Q=="object"&&Q,typeof define=="function"&&define)});var Te=_(()=>{});var Pe=_((Se,z)=>{(function(o,e,i){var c=256,m=6,p=52,l="random",t=i.pow(c,m),s=i.pow(2,p),r=s*2,n=c-1,a;function d(h,f,w){var b=[];f=f==!0?{entropy:!0}:f||{};var y=x(C(f.entropy?[h,G(e)]:h??U(),3),b),k=new u(b),T=function(){for(var S=k.g(m),L=t,v=0;S<s;)S=(S+v)*c,L*=c,v=k.g(1);for(;S>=r;)S/=2,L/=2,v>>>=1;return(S+v)/L};return T.int32=function(){return k.g(4)|0},T.quick=function(){return k.g(4)/4294967296},T.double=T,x(G(k.S),e),(f.pass||w||function(S,L,v,I){return I&&(I.S&&g(I,k),S.state=function(){return g(k,{})}),v?(i[l]=S,L):S})(T,y,"global"in f?f.global:this==i,f.state)}function u(h){var f,w=h.length,b=this,y=0,k=b.i=b.j=0,T=b.S=[];for(w||(h=[w++]);y<c;)T[y]=y++;for(y=0;y<c;y++)T[y]=T[k=n&k+h[y%w]+(f=T[y])],T[k]=f;(b.g=function(S){for(var L,v=0,I=b.i,$=b.j,N=b.S;S--;)L=N[I=n&I+1],v=v*c+N[n&(N[I]=N[$=n&$+L])+(N[$]=L)];return b.i=I,b.j=$,v})(c)}function g(h,f){return f.i=h.i,f.j=h.j,f.S=h.S.slice(),f}function C(h,f){var w=[],b=typeof h,y;if(f&&b=="object")for(y in h)try{w.push(C(h[y],f-1))}catch{}return w.length?w:b=="string"?h:h+"\0"}function x(h,f){for(var w=h+"",b,y=0;y<w.length;)f[n&y]=n&(b^=f[n&y]*19)+w.charCodeAt(y++);return G(f)}function U(){try{var h;return a&&(h=a.randomBytes)?h=h(c):(h=new Uint8Array(c),(o.crypto||o.msCrypto).getRandomValues(h)),G(h)}catch{var f=o.navigator,w=f&&f.plugins;return[+new Date,o,w,o.screen,G(e)]}}function G(h){return String.fromCharCode.apply(0,h)}if(x(i.random(),e),typeof z=="object"&&z.exports){z.exports=d;try{a=Te()}catch{}}else typeof define=="function"&&define.amd?define(function(){return d}):i["seed"+l]=d})(typeof self<"u"?self:Se,[],Math)});var R=_((Uo,Ee)=>{var Rt=ge(),Gt=ye(),_t=we(),jt=xe(),Wt=Ce(),Mt=Ae(),H=Pe();H.alea=Rt;H.xor128=Gt;H.xorwow=_t;H.xorshift7=jt;H.xor4096=Wt;H.tychei=Mt;Ee.exports=H});var P,B=A(()=>{"use strict";P=(o,e)=>o[Math.floor(e()*o.length)]});var Le,qe=A(()=>{Le=[{login:"zzzeek",created_at:"2009-09-17T17:20:18Z"},{login:"willmcgugan",created_at:"2011-01-09T16:56:28Z"},{login:"wesm",created_at:"2010-07-12T13:24:25Z"},{login:"tomchristie",created_at:"2025-08-19T13:38:22Z"},{login:"tiangolo",created_at:"2012-01-12T22:37:04Z"},{login:"tannerlinsley",created_at:"2013-09-30T21:34:41Z"},{login:"sindresorhus",created_at:"2009-12-20T22:57:02Z"},{login:"simonw",created_at:"2008-05-07T17:22:14Z"},{login:"sebmck",created_at:"2011-06-16T09:33:55Z"},{login:"samuelcolvin",created_at:"2013-04-02T17:24:42Z"},{login:"ryansolid",created_at:"2012-11-10T21:21:53Z"},{login:"Rich-Harris",created_at:"2011-10-31T10:36:05Z"},{login:"paulirish",created_at:"2008-12-09T00:39:23Z"},{login:"nicoddemus",created_at:"2011-09-27T21:36:07Z"},{login:"mitsuhiko",created_at:"2008-04-15T10:03:57Z"},{login:"mcollina",created_at:"2009-02-05T22:24:19Z"},{login:"mbostock",created_at:"2010-03-25T22:02:56Z"},{login:"lukeed",created_at:"2013-11-05T00:52:21Z"},{login:"kentcdodds",created_at:"2012-03-04T22:32:01Z"},{login:"kennethreitz",created_at:"2009-08-26T21:17:47Z"},{login:"Jarred-Sumner",created_at:"2011-04-04T21:48:06Z"},{login:"jaraco",created_at:"2010-06-18T12:46:37Z"},{login:"hynek",created_at:"2008-12-18T12:10:53Z"},{login:"grantjenks",created_at:"2009-08-22T17:09:32Z"},{login:"evanw",created_at:"2010-09-18T21:48:03Z"},{login:"ericvsmith",created_at:"2010-11-20T16:24:12Z"},{login:"developit",created_at:"2009-07-15T08:22:03Z"},{login:"davidkpiano",created_at:"2011-09-30T21:04:47Z"},{login:"dabeaz",created_at:"2010-08-01T15:22:48Z"},{login:"brettcannon",created_at:"2009-02-14T01:52:14Z"},{login:"benoitc",created_at:"2008-06-21T06:50:58Z"},{login:"asvetlov",created_at:"2010-08-06T16:20:50Z"},{login:"antfu",created_at:"2015-02-28T16:55:50Z"},{login:"andymccurdy",created_at:"2009-05-27T18:51:33Z"},{login:"amueller",created_at:"2010-10-22T10:17:35Z"},{login:"addyosmani",created_at:"2009-08-01T18:39:25Z"}]});var Ge={};q(Ge,{default:()=>Ht});import{html as Ot}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ht({user:o,weight:e=2}){let i="q-vibe-code-github-api",c="Vibe Code a GitHub API app",m=(0,Re.default)(`${o.email}#${i}`),p=Ot`
    <p></p>

    <p>Use your <a href="https://aipipe.org/">AI Pipe</a> token when prompted.</p>
    <div class="mb-3">
      <label for="${i}" class="form-label">
        Write a prompt that will fetch the date when a GitHub user's repository was created using the GitHub API.
      </label>
      <textarea class="form-control" rows="6" id="${i}" name="${i}"></textarea>
      <p class="text-muted">
        The response should only contain the <strong>body of a JavaScript function</strong>. Treat the variable "user"
        as existing. Use "return" to return the result.
      </p>
    </div>
  `,l=async function(){}.constructor;return{id:i,title:c,weight:e,question:p,answer:async s=>{if(!s)return!1;if(s.match(/api.github.com|await\s+fetch\(|created_at/))throw new Error("Avoid spoonfeeding the model.");let r=ee;($e!==s||!ee)&&(globalThis.aiPipeToken||(globalThis.aiPipeToken=prompt("Enter your AI Pipe Token")),r=(await(await fetch("https://aipipe.org/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${globalThis.aiPipeToken}`},body:JSON.stringify({model:"gpt-5-nano",reasoning_effort:"minimal",messages:[{role:"user",content:s}]})})).json()).choices?.[0]?.message?.content,$e=s,ee=r),console.log(`${i} code:`,r);let{login:n,created_at:a}=P(Le,m),d;try{d=await new l("user",r)(n)}catch(u){throw console.error(u),new Error(`See console for generated code. Error: ${u.message} ${u.stack}`)}if(d!=a)throw new Error(`Result ${d} incorrect`);return!0}}}var Re,$e,ee,_e=A(()=>{"use strict";Re=j(R(),1);B();qe()});var Me={};q(Me,{default:()=>Dt});import{html as Bt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Dt({user:o,weight:e=2}){let i="q-vibe-code-data-crunching",c="Vibe Code a data crunching app",m=(0,We.default)(`${o.email}#${i}`),p=Bt`
    <p></p>

    <p>Use your <a href="https://aipipe.org/">AI Pipe</a> token when prompted.</p>
    <div class="mb-3">
      <label for="${i}" class="form-label">
        Write a prompt that will get GPT-5 Nano to fetch JSON from a URL and return the sum of
        <code>data[].number</code>.
      </label>
      <textarea class="form-control" rows="6" id="${i}" name="${i}"></textarea>
      <p class="text-muted">
        The response should only contain the <strong>body of a JavaScript function</strong>. Treat the variable "url" as
        existing. Use "return" to return the result.
      </p>
    </div>
  `,t=`https://sanand0.github.io/tdsdata/json_table/${1+Math.floor(50*m())}.json`,s=(await fetch(t).then(a=>a.json())).data.map(a=>a.number).reduce((a,d)=>a+d,0),r=async function(){}.constructor;return{id:i,title:c,weight:e,question:p,answer:async a=>{if(!a)return!1;if(a.match(/await\s+fetch|\.json\(/))throw new Error("Avoid spoonfeeding the model.");let d=te;(je!==a||!te)&&(globalThis.aiPipeToken||(globalThis.aiPipeToken=prompt("Enter your AI Pipe Token")),d=(await(await fetch("https://aipipe.org/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${globalThis.aiPipeToken}`},body:JSON.stringify({model:"gpt-5-nano",reasoning_effort:"minimal",messages:[{role:"user",content:a}]})})).json()).choices?.[0]?.message?.content,je=a,te=d),console.log(`${i} code:`,d);let u;try{u=await new r("url",d)(t)}catch(g){throw console.error(g),new Error(`See console for generated code. Error: ${g.message} ${g.stack}`)}if(u!=s)throw new Error(`Result ${u} incorrect. Code generated: ${d}`);return!0}}}var We,je,te,Ue=A(()=>{"use strict";We=j(R(),1)});var D,F=A(()=>{D=[{q:"Which is the largest planet in our Solar System?",a:1,c:["Jupiter","Earth","Mars","Venus","Saturn"]},{q:"What is the hardest natural substance?",a:1,c:["Diamond","Gold","Silver","Iron","Graphite"]},{q:"What process do plants use to make food?",a:1,c:["Photosynthesis","Respiration","Transpiration","Germination","Fermentation"]},{q:"Which metal is liquid at room temperature?",a:1,c:["Mercury","Sodium","Aluminium","Copper","Lead"]},{q:"Which gas is most abundant in the atmosphere of Earth?",a:1,c:["Nitrogen","Oxygen","Hydrogen","Carbon","Helium"]},{q:"What is the smallest prime number?",a:1,c:["Two","One","Three","Five","Zero"]},{q:"What is the national animal of India?",a:1,c:["Tiger","Lion","Elephant","Peacock","Bear"]},{q:"Which festival is called the festival of lights?",a:1,c:["Diwali","Holi","Eid","Baisakhi","Onam"]},{q:"Which is the longest river in India?",a:1,c:["Ganga","Yamuna","Godavari","Narmada","Kaveri"]},{q:"Which Indian state is famous for tea gardens like Kaziranga?",a:1,c:["Assam","Punjab","Kerala","Gujarat","Bihar"]},{q:"Which city is called the Silicon Valley of India?",a:1,c:["Bangalore","Chennai","Pune","Hyderabad","Kolkata"]},{q:"Which instrument measures temperature?",a:1,c:["Thermometer","Barometer","Hygrometer","Ammeter","Altimeter"]},{q:"Which organ pumps blood in the human body?",a:1,c:["Heart","Lungs","Kidney","Liver","Brain"]},{q:"What was the first satellite India launched called?",a:1,c:["Aryabhata","Bhaskara","Rohini","INSAT","Kalpana"]},{q:"What is the nearest star to Earth?",a:1,c:["Sun","Sirius","Polaris","Vega","Betelgeuse"]},{q:"Which planet is known as the Red Planet?",a:1,c:["Mars","Venus","Jupiter","Saturn","Mercury"]},{q:"Which enzyme digests proteins in the stomach?",a:1,c:["Pepsin","Amylase","Lipase","Trypsin","Lactase"]},{q:"What is the SI unit of force?",a:1,c:["Newton","Joule","Watt","Pascal","Volt"]},{q:"Which organelle is the powerhouse of the cell?",a:1,c:["Mitochondria","Nucleus","Ribosome","Lysosome","Golgi"]},{q:"Which is the largest bone in the human body?",a:1,c:["Femur","Tibia","Humerus","Radius","Ulna"]},{q:"Which is the smallest bone in the human body?",a:1,c:["Stapes","Malleus","Incus","Patella","Fibula"]},{q:"Which device records earthquake waves?",a:1,c:["Seismograph","Calorimeter","Chronometer","Speedometer","Dynamometer"]},{q:"Which instrument measures atmospheric pressure?",a:1,c:["Barometer","Thermometer","Odometer","Manometer","Anemometer"]},{q:"What is the study of fungi called?",a:1,c:["Mycology","Zoology","Botany","Virology","Bacteriology"]},{q:"Who is called the Father of Genetics?",a:1,c:["Mendel","Darwin","Lamarck","Watson","Crick"]},{q:"What is the chemical symbol for sodium?",a:1,c:["Na","So","S","Sn","N"]},{q:"Which gas is released during photosynthesis?",a:1,c:["Oxygen","Nitrogen","Hydrogen","Methane","Ozone"]},{q:"Which element is first in the periodic table?",a:1,c:["Hydrogen","Helium","Lithium","Neon","Carbon"]},{q:"What is the SI unit of electric current?",a:1,c:["Ampere","Ohm","Volt","Coulomb","Watt"]},{q:"Which metal is used for bulb filaments?",a:1,c:["Tungsten","Copper","Aluminium","Iron","Nickel"]},{q:"Which is the highest mountain in the world?",a:1,c:["Everest","K2","Kangchenjunga","Lhotse","Makalu"]},{q:"Which sport uses a shuttlecock?",a:1,c:["Badminton","Tennis","Squash","Cricket","Hockey"]},{q:"In which city is the Taj Mahal located?",a:1,c:["Agra","Delhi","Jaipur","Lucknow","Bhopal"]},{q:"What is the name of the Indian space agency?",a:1,c:["ISRO","NASA","ESA","JAXA","Roscosmos"]},{q:"Which desert lies in northwestern India?",a:1,c:["Thar","Sahara","Gobi","Kalahari","Atacama"]},{q:"In which state is the Rann of Kutch?",a:1,c:["Gujarat","Rajasthan","Maharashtra","Punjab","Haryana"]},{q:"Which planet has the most prominent rings?",a:1,c:["Saturn","Uranus","Neptune","Jupiter","Mars"]},{q:"Hindi is written in which script?",a:1,c:["Devanagari","Tamil","Telugu","Punjabi","Bengali"]},{q:"Which classical dance is from Kerala?",a:1,c:["Kathakali","Bharatanatyam","Kuchipudi","Odissi","Kathak"]},{q:"Which Indian physicist discovered the Raman effect?",a:1,c:["Raman","Bose","Bhabha","Mehra","Saha"]},{q:"What do you call a triangle with all sides equal?",a:1,c:["Equilateral","Isosceles","Scalene","Right","Obtuse"]},{q:"Which shape has four equal sides and right angles?",a:1,c:["Square","Rectangle","Rhombus","Parallelogram","Trapezium"]},{q:"What is the functional unit of the kidney?",a:1,c:["Nephron","Neuron","Alveolus","Sarcomere","Osteon"]},{q:"Which is the farthest planet from the Sun?",a:1,c:["Neptune","Uranus","Saturn","Pluto","Jupiter"]},{q:"What is the young one of a frog called?",a:1,c:["Tadpole","Larva","Pupa","Caterpillar","Nymph"]},{q:"Which metal commonly rusts?",a:1,c:["Iron","Gold","Silver","Platinum","Lead"]},{q:"Which web browser is made by Google?",a:1,c:["Chrome","Firefox","Safari","Opera","Edge"]},{q:"Which programming language was created by Guido van Rossum?",a:1,c:["Python","Java","Ruby","Scala","Go"]},{q:"What is the capital of Karnataka?",a:1,c:["Bengaluru","Mysuru","Mangalore","Belagavi","Hubballi"]},{q:"What is the currency of Japan?",a:1,c:["Yen","Rupee","Euro","Dollar","Pound"]}]});var Be={};q(Be,{default:()=>zt});import{html as Oe}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function zt({user:o,weight:e=1}){let i="q-claude-artifacts",c="Build and share an app on Claude Artifacts",m=(0,He.default)(`${o.email}#${i}`),p=P(D,m),l=Oe`
    <div class="mb-3">
      <p>
        Using Claude's Artifacts feature, create and share a quiz app that includes the question below and other similar
        questions:
      </p>

      <p><strong>${p.q}</strong></p>
      <ol>
        ${p.c.map(s=>Oe`<li>${s}</li>`)}
      </ol>

      <p>
        <label for="${i}" class="form-label">
          What is the Claude Artifacts URL? It might look like <code>https://claude.ai/public/artifacts/...</code>
        </label>
        <input class="form-control" id="${i}" name="${i}" type="url" />
      </p>
    </div>
  `;return{id:i,title:c,weight:e,question:l,answer:async s=>{if(s=s.trim(),!s.includes("https://claude.ai/public/artifacts/"))throw new Error("URL should be https://claude.ai/public/artifacts/...");let r=await fetch(`/proxy/${s}`).then(n=>n.text());if(!r.includes(p.q))throw new Error("Question not found in the artifact");for(let n of p.c)if(!r.includes(n))throw new Error(`Answer choice not found in the artifact: ${n}`);return!0}}}var He,De=A(()=>{"use strict";He=j(R(),1);F();B()});var Fe={};q(Fe,{default:()=>Ft});import{html as Ne}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ft({user:o,weight:e=1}){let i="q-gemini-canvas",c="Build and share an app on Gemini Canvas",m=(0,ze.default)(`${o.email}#${i}`),p=P(D,m),l=Ne`
    <div class="mb-3">
      <p>
        Using Gemini's Canvas feature, create and share a quiz app that includes the question below and other similar
        questions:
      </p>

      <p><strong>${p.q}</strong></p>
      <ol>
        ${p.c.map(s=>Ne`<li>${s}</li>`)}
      </ol>

      <p>
        <label for="${i}" class="form-label">
          What is the Gemini Canvas URL? It might look like <code>https://gemini.google.com/share/...</code>
        </label>
        <input class="form-control" id="${i}" name="${i}" type="url" />
      </p>
    </div>
  `;return{id:i,title:c,weight:e,question:l,answer:async s=>{if(s=s.trim(),!s.includes("https://gemini.google.com/share/")&&!s.includes("https://g.co/gemini/share/"))throw new Error("URL should be https://gemini.google.com/share/...");return await fetch(`/proxy/${s}`).then(r=>r.text()),!0}}}var ze,Je=A(()=>{"use strict";ze=j(R(),1);F();B()});var Ze={};q(Ze,{default:()=>Jt});import{html as Ve}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Jt({user:o,weight:e=1}){let i="q-github-copilot",c="Build an app using GitHub Copilot Chat",m=(0,Ye.default)(`${o.email}#${i}`),p=P(D,m),l=Ve`
    <div class="mb-3">
      <p>
        Using the Visual Studio Code
        <a href="https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat">GitHub Copilot Chat</a>
        extension, create and share a quiz app that includes the question below and other similar questions:
      </p>

      <p><strong>${p.q}</strong></p>
      <ol>
        ${p.c.map(s=>Ve`<li>${s}</li>`)}
      </ol>

      <p>
        Copy paste the contents of your GitHub Copilot Log. You can find this by pressing <kbd>Ctrl+Shift+P</kbd> and
        searching for "Output: Show Output Channels..." and selecting "GitHub Copilot Chat".
      </p>

      <label for="${i}" class="form-label"> Paste your GitHub Copilot chat log: </label>
      <textarea class="form-control font-monospace" rows="8" id="${i}" name="${i}"></textarea>
    </div>
  `;return{id:i,title:c,weight:e,question:l,answer:s=>{if(!/(Got Copilot token for \S+|Logged in as \S+)/i.test(s))throw new Error("No evidence of Copilot auth/login");if(!/(ccreq:[0-9a-f]{7,12}\.copilotmd|GitHub Copilot could not connect)/i.test(s))throw new Error("No Copilot Chat request markers");if(!/(Latest entry:\s*ccreq:latest\.copilotmd|GitHub Copilot could not connect)/i.test(s))throw new Error("No Copilot Chat rolling-session markers");if(!/(Fetched model metadata in \d+ms\s+[0-9a-f-]{36}|Copilot could not connect)/i.test(s))throw new Error("No Copilot model-metadata evidence");if(!/(Registering default platform agent|GitHub Copilot could not connect)/i.test(s))throw new Error("No Copilot agent registration evidence");if(!/(BYOK:.*models list fetched successfully\.|GitHub Copilot could not connect)/i.test(s))throw new Error("No Copilot models-list fetch evidence");return!0}}}var Ye,Ke=A(()=>{"use strict";Ye=j(R(),1);F();B()});var Qe={};q(Qe,{default:()=>Yt});import{html as Vt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Yt({user:o,weight:e=1}){let i="q-jules-pr",c="Submit a Jules-generated pull request",m=(0,Xe.default)(`${o.email}#${i}`),p=Math.floor(m()*1e8).toString().padStart(8,"0"),l=async s=>{let r=s?.trim();if(!r)throw new Error("Enter the public GitHub pull request URL created by Jules.");let n=r.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pulls?\/(\d+)/i);if(!n)throw new Error("PR URL must look like https://github.com/OWNER/REPO/pull/NUMBER");let[,a,d,u]=n,g=async(w,b)=>{let y=await fetch(w);if(!y.ok)throw new Error(`${b}: HTTP ${y.status}`);return y.json()},C=`https://api.github.com/repos/${a}/${d}/pulls/${u}`,x=await g(C,"Unable to fetch pull request details");if(!`${x.title??""} ${x.body??""}`.toLowerCase().includes(p))throw new Error(`Include ${p} in the PR title or description so we can match it to you.`);let G=x.commits_url??`${C}/commits`;if(!(await g(G,"Unable to fetch commits for this pull request")).some(w=>{let b=w?.author?.login??"",y=w?.commit?.author?.name??"";return b.toLowerCase().includes("google-labs-jules")||y.toLowerCase().includes("google-labs-jules")}))throw new Error("This pull request does not include any commits authored by Jules.");return!0},t=Vt`
    <div class="mb-3">
      <p>
        Visit <a href="https://jules.google.com/" target="_blank" rel="noreferrer">jules.google.com</a> and let Jules
        generate a pull request against one of your repositories. Follow the <strong>AI Coding in the CLI</strong> guide
        for tips on using Jules effectively.
      </p>
      <ol>
        <li>Have Jules draft changes and open a pull request from your fork.</li>
        <li>
          Make sure the pull request text (title or description) includes your verification number
          <code>${p}</code>.
        </li>
        <li>Submit the PR and keep it public until grading finishes.</li>
      </ol>
      <label for="${i}" class="form-label">Pull request URL</label>
      <input
        class="form-control"
        id="${i}"
        name="${i}"
        placeholder="https://github.com/OWNER/REPO/pull/123"
        autocomplete="off"
      />
      <p class="form-text text-muted">We will verify that Jules authored commits in the PR.</p>
    </div>
  `;return{id:i,title:c,weight:e,question:t,answer:l}}var Xe,et=A(()=>{"use strict";Xe=j(R(),1)});var it={};q(it,{default:()=>ho});import{html as Zt}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ho({user:o,weight:e=2}){let i="q-fastapi-coder",c="FastAPI + CLI Coding Agent",m=(0,tt.default)(`${o.email}#${i}`),l=P(co,m)(m),t=Zt`
    <div class="mb-3">
      <h4>Case Study: Delegating Deep Work to CLI Coding Agents</h4>
      <p>
        <strong>Scenario:</strong> Your team experiments with CLI-based coding copilots (Copilot CLI, Codex CLI, Claude
        Code, Gemini CLI, Aider, Cursor CLI, etc.) to auto-solve well-scoped engineering chores. You must expose a
        public FastAPI endpoint that receives a task description and passes it to a coding agent that is allowed to
        create files, run code, and return the tool output safely.
      </p>
      <ol>
        <li>Implement a FastAPI app with a <code>GET /task?q=...</code> route.</li>
        <li>
          Inside the route, forward <code>q</code> to any CLI coding agent documented in
          <em>AI Coding CLI Playbook</em> and wait for the agent to finish the single task run (no human edits).
        </li>
        <li>
          Respond with JSON
          <code>{ "task": q, "agent": "copilot-cli", "output": "...", "email": "${o.email}" }</code>.
        </li>
        <li>Set CORS to allow cross-origin GET requests and keep logs of the agent run.</li>
      </ol>
      <p>
        For grading you'll receive this task:
        <code class="d-block my-2">${l.description}</code>
      </p>
      <label for="${i}" class="form-label">Enter the full URL of your <code>/task</code> endpoint</label>
      <input class="form-control" id="${i}" name="${i}" type="url" />
      <p class="text-muted">
        We'll GET <code>/task?q=...</code>, expect <code>application/json</code>, verify <code>agent</code>,
        <code>output</code>, and <code>email</code>, and confirm the output matches ${l.summary}.
      </p>
    </div>
  `;return{id:i,title:c,weight:e,question:t,answer:async r=>{if(!r)throw new Error("URL is required");let n=mo(r,l.description),a=await fetch(n);if(!a.ok)throw new Error("Endpoint did not return 200 OK");if(!(a.headers.get("content-type")||"").includes("application/json"))throw new Error("Response must be JSON");let u;try{u=await a.json()}catch{throw new Error("Response body is not valid JSON")}if(!u||typeof u!="object")throw new Error("Response must be a JSON object");if(u.task&&u.task!==l.description)throw new Error("Task echo does not match the requested prompt");if(u.email!==o.email)throw new Error("Email must match your registered email address");uo(u.agent);let g=po(u.output);return l.validate(g),!0}}}var tt,Kt,Xt,W,Qt,E,eo,to,oo,io,ot,so,no,ao,ro,lo,co,uo,po,mo,st=A(()=>{"use strict";tt=j(R(),1);B();Kt=["copilot","github","claude","codex","gemini","cursor","windsurf","replit","aider","bolt"],Xt=o=>Array.from(String(o).matchAll(/-?\d+/g)).map(e=>e[0]),W=o=>e=>{if(!Xt(e).includes(String(o)))throw new Error(`Output must include ${o}`)},Qt=o=>e=>{if(!String(e).toLowerCase().includes(o.toLowerCase()))throw new Error(`Output must include ${o}`)},E=(o,e,i)=>Math.floor(o()*(i-e+1))+e,eo=o=>{let e=0,i=1;for(let c=0;c<o;c+=1)[e,i]=[i,e+i];return e},to=o=>{let e=1;for(let i=2;i<=o;i+=1)e*=i;return e},oo=o=>o*(o+1)*(2*o+1)/6,io=o=>{let e=0;for(let i=5;i<=o;i*=5)e+=Math.floor(o/i);return e},ot=(o,e)=>{let i=Math.abs(o),c=Math.abs(e);for(;c;)[i,c]=[c,i%c];return i},so=(o,e)=>Math.abs(o*e)/ot(o,e),no=o=>{if(o<2)return!1;for(let e=2;e*e<=o;e+=1)if(o%e===0)return!1;return!0},ao=o=>{let e=0,i=1;for(;e<o;)i+=1,no(i)&&(e+=1);return i},ro=o=>o*(o+1)/2,lo=o=>String(o).split("").reduce((e,i)=>e+Number(i),0),co=[o=>{let e=E(o,12,24);return{id:`fib-${e}`,description:`Write and run a program that prints the ${e}th Fibonacci number (F0 = 0, F1 = 1). Return just the number.`,validate:W(String(eo(e))),summary:`the ${e}th Fibonacci number`}},o=>{let e=E(o,5,10);return{id:`factorial-${e}`,description:`Write and run a program that prints ${e}! as a single integer.`,validate:W(String(to(e))),summary:`the factorial of ${e}`}},o=>{let e=E(o,40,120);return{id:`sum-squares-${e}`,description:`Write and run a program that prints the sum of the squares of the integers from 1 to ${e}.`,validate:W(String(oo(e))),summary:`the sum of squares from 1 to ${e}`}},o=>{let e=E(o,100,250);return{id:`trailing-zeros-${e}`,description:`Write and run a program that prints the number of trailing zeros in ${e}!.`,validate:W(String(io(e))),summary:`the trailing zero count of ${e}!`}},o=>{let e=E(o,200,600),i=E(o,200,600);return{id:`gcd-${e}-${i}`,description:`Write and run a program that prints the greatest common divisor of ${e} and ${i}.`,validate:W(String(ot(e,i))),summary:`gcd(${e}, ${i})`}},o=>{let e=E(o,12,30),i=E(o,12,30);return{id:`lcm-${e}-${i}`,description:`Write and run a program that prints the least common multiple of ${e} and ${i}.`,validate:W(String(so(e,i))),summary:`lcm(${e}, ${i})`}},o=>{let e=E(o,100,500);return{id:`binary-${e}`,description:`Write and run a program that prints the binary representation of ${e} without any prefix.`,validate:Qt(e.toString(2)),summary:`the binary form of ${e}`}},o=>{let e=E(o,18,40);return{id:`prime-${e}`,description:`Write and run a program that prints the ${e}th prime number.`,validate:W(String(ao(e))),summary:`the ${e}th prime number`}},o=>{let e=E(o,60,150);return{id:`triangular-${e}`,description:`Write and run a program that prints the ${e}th triangular number (sum of 1 through ${e}).`,validate:W(String(ro(e))),summary:`the triangular number T${e}`}},o=>{let e=E(o,1e8,999999999);return{id:`digit-sum-${e}`,description:`Write and run a program that prints the sum of the digits of ${e}.`,validate:W(String(lo(e))),summary:`the digit sum of ${e}`}}],uo=o=>{let e=String(o||"").toLowerCase();if(!e.trim())throw new Error("Response must specify which coding agent was used");if(!Kt.some(i=>e.includes(i)))throw new Error("Agent field must mention a known CLI coding agent")},po=o=>{let e=String(o||"").trim();if(!e)throw new Error("Response must include non-empty output");return e},mo=(o,e)=>{try{let i=new URL(o);return i.searchParams.set("q",e),i.toString()}catch{let i=o.includes("?")?/[?&]$/.test(o)?"":"&":"?";return`${o}${i}q=${encodeURIComponent(e)}`}}});var nt={};q(nt,{default:()=>fo});import{html as go}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function fo({weight:o=1}){let e="q-github-copilot-cli-logs",i="Use GitHub Copilot CLI",c=go`
    <div class="mb-3">
      <p>
        Use <a href="http://npmjs.com/package/@github/copilot">GitHub Copilot CLI</a> to generate a
        <code>prime.py</code> that prints the 10th prime number.
      </p>
      <p>
        Run:
        <code>npx -y @github/copilot --log-dir ./logs --allow-all-tools --log-level debug -p '...'</code> from the
        repository root, replacing <code>'...'</code> with your prompt that instructs Copilot to create the
        <code>prime.py</code> file.
      </p>
      <p>
        Let Copilot finish generating <code>prime.py</code>. The CLI stores detailed logs in <code>./logs</code> under a
        timestamped filename.
      </p>
      <p>
        Open the newest file in <code>./logs</code>, confirm it documents the Copilot run, and paste the entire log
        output below.
      </p>
      <label for="${e}" class="form-label">Copilot CLI log contents:</label>
      <textarea class="form-control font-monospace" rows="10" id="${e}" name="${e}"></textarea>
    </div>
  `;return{id:e,title:i,weight:o,question:c,answer:p=>{if(!p||!p.trim())throw new Error("Paste the log contents from ./logs");let l=[/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z/,/\[START-GROUP\]/,/\[END-GROUP\]/,/\[DEBUG\]/,/copilot/i,/GitHub/i,/gh auth token/i];for(let t of l)if(!t.test(p))throw new Error(`Log is missing expected marker: ${t}`);return!0}}}var at=A(()=>{"use strict"});var ct={};q(ct,{default:()=>wo});import{html as yo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function wo({user:o,weight:e=2}){let i="q-llm-bash",c="Execute a Bash pipeline using the llm CLI tool",m=(0,lt.default)(`${o.email}#${i}`),p=P(bo,m),l=`Evaluate if the user's command would successfully accomplish the task.

Task: ${p}

Consider:
- Does it use Simon Willison's 'llm' CLI tool appropriately?
- Is it a valid bash pipeline?
- Would it actually accomplish the stated task?
- Is it practical and executable?
`,t=yo`
    <p></p>

    <p>Use your <a href="https://aipipe.org/">AI Pipe</a> token when prompted.</p>
    <div class="mb-3">
      <p>
        Write a bash pipeline command using Simon Willison's
        <a href="https://llm.datasette.io/" target="_blank"><code>llm</code></a> tool to: <strong>${p}</strong>
      </p>
      <p>The command will be verified by GPT-5 Nano using these instructions:</p>
      <pre class="hljs language-md"><code>${l}</code></pre>
      <label for="${i}" class="form-label">What is the bash command?</label>
      <textarea class="form-control" rows="6" id="${i}" name="${i}"></textarea>
      <p class="text-muted">
        Your command should be a complete bash pipeline that uses <code>llm</code> to accomplish the task. You may use
        pipes, redirects, and other standard Unix tools.
      </p>
    </div>
  `;return{id:i,title:c,weight:e,question:t,answer:async r=>{if(!r)return!1;if(!r.includes("llm"))throw new Error("Your command must use the 'llm' tool.");let n=oe;if((rt!==r||!oe)&&(globalThis.aiPipeToken||(globalThis.aiPipeToken=prompt("Enter your AI Pipe Token")),n=(await(await fetch("https://aipipe.org/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${globalThis.aiPipeToken}`},body:JSON.stringify({model:"gpt-5-nano",reasoning_effort:"minimal",messages:[{role:"user",content:`You are verifying if a bash command accomplishes a specific task.

${l}

Command provided by user:
${r}

Respond with EXACTLY this format:
YES - [brief reason explaining how it accomplishes the task]
OR
NO - [brief reason explaining why it doesn't accomplish the task]

Your response:`}]})})).json()).choices?.[0]?.message?.content,rt=r,oe=n),console.log(`${i} verification:`,n),n.trim().slice(0,10).includes("YES"))return!0;throw new Error(n)}}}var lt,bo,rt,oe,dt=A(()=>{"use strict";lt=j(R(),1);B();bo=["fetch weather data from wttr.in for London and extract just the temperature in Celsius","list all JavaScript files in the current directory and summarize their purpose in one line each","read a JSON file and convert it to a markdown table","analyze git commit messages from the last 10 commits and suggest areas for improvement","fetch the top Hacker News story title and generate 3 alternative headlines","find all TODO comments in Python files in the current directory and prioritize them by urgency","get the latest Bitcoin price from a crypto API and explain if it's a good time to buy","read a CSV file and generate a brief statistical summary with insights","fetch a random Wikipedia article summary and rewrite it for a 10-year-old audience","list all environment variables and identify which ones might contain sensitive information"]});var pt={};q(pt,{default:()=>ko});import{html as vo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ko({weight:o=1}){let e="q-ipify-llms-txt",i="Draft an llms.txt entry for ipify",c=vo`
    <p></p>

    <p>Use your <a href="https://aipipe.org/" target="_blank">AI Pipe</a> token when prompted.</p>
    <div class="mb-3">
      <p>
        Write the complete contents of an <code>llms.txt</code> file for
        <a href="https://www.ipify.org/" target="_blank">ipify</a> that adheres to current best practices.
      </p>
      <p class="text-muted">Your submission will be checked against these guidelines:</p>
      <ul>
        <li>
          Begin with <code># ipify</code> followed by an overview that captures what the API does and why it is
          dependable.
        </li>
        <li>
          Organize the remaining content into focused <code>##</code> sections that list curated, high-signal resources
          using descriptive Markdown links (docs, API endpoints, libraries, support).
        </li>
        <li>
          Document IPv4, IPv6, and universal endpoints (<code>https://api.ipify.org</code>,
          <code>https://api6.ipify.org</code>, <code>https://api64.ipify.org</code>) with supported response formats
          (plain text, <code>?format=json</code>, JSONP callbacks) and quick usage guidance.
        </li>
        <li>
          Highlight service policies such as unlimited usage, high availability, open-source stewardship, and the
          promise that ipify does not log visitor information; include advice for client fallback or caching.
        </li>
        <li>
          Add maintenance metadata (e.g., <code>Last updated</code> and review cadence), contact or contribution paths,
          and note how this file aligns with ipify's robots/sitemap expectations so AI agents respect access rules.
        </li>
      </ul>
      <label for="${e}" class="form-label">What is the llms.txt content?</label>
      <textarea class="form-control" rows="10" id="${e}" name="${e}"></textarea>
      <p class="text-muted">Aim for a concise, human-curated map that an assistant can ingest directly.</p>
    </div>
  `;return{id:e,title:i,weight:o,question:c,answer:async p=>{if(!p||!p.trim())return!1;if(!p.toLowerCase().includes("ipify"))throw new Error("Your llms.txt must clearly reference ipify.");let l=ie;if((ut!==p||!ie)&&(globalThis.aiPipeToken||(globalThis.aiPipeToken=prompt("Enter your AI Pipe Token")),l=(await(await fetch("https://aipipe.org/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${globalThis.aiPipeToken}`},body:JSON.stringify({model:"gpt-5-nano",reasoning_effort:"medium",messages:[{role:"user",content:`You are grading an llms.txt submission.

${xo}

Student submission:
${p}

Your decision:`}]})})).json()).choices?.[0]?.message?.content??"FAIL - Empty model response",ut=p,ie=l),console.log(`${e} verification:`,l),l.trim().toUpperCase().startsWith("PASS"))return!0;throw new Error(l)}}}var ut,ie,xo,mt=A(()=>{"use strict";xo=`You are verifying an llms.txt submission for https://www.ipify.org/ (ipify).
Carefully evaluate the student's response exactly as the contents of /llms.txt.

Checklist:
1. The first non-empty line is an H1 Markdown heading naming the service (e.g. "# ipify"), followed overview that captures ipify's purpose, reliability, and funding assurances.
2. The document contains at least two "##" sections with descriptive titles. Sections list curated, high-signal resources using Markdown links with descriptive anchor text (no bare URLs). Include one section dedicated to API access (linking to canonical ipify endpoints or docs) and another covering integration/support resources (e.g. GitHub repo, libraries, status, contact).
3. The API coverage explicitly documents IPv4, IPv6, and universal endpoints (https://api.ipify.org, https://api6.ipify.org or https://api64.ipify.org) and states the supported response formats (plain text default, ?format=json, JSONP callbacks) with brief usage guidance.
4. Operational guidance notes ipify's free, no-auth usage at scale, high availability, and open-source status, plus advises on client safeguards such as caching or fallback endpoints.
5. The file includes privacy/data-handling notes consistent with ipify's public claims (e.g. no visitor logs) and explicit maintenance metadata (e.g. "Last updated: <Month YYYY>" and how often to review or who maintains it).
6. The content references alignment with ipify's robots.txt or sitemap expectations so agents respect existing access policies, and the overall entry stays concise (no filler, <= ~15 links).

If even one checklist item is missing, incorrect, or contradicted by the submission, mark it as failing.
Respond with EXACTLY one line:
PASS - <brief justification>
or
FAIL - <brief explanation of the first failed item>.`});var gt={};q(gt,{default:()=>Io});import{html as Co}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Io({user:o,weight:e=1}){let i="q-jules-test-case",c="Ship a Jules-authored test workflow",m=(0,ht.default)(`${o.email}#${i}`),p=Math.floor(m()*1e8).toString().padStart(8,"0"),l=async s=>{let r=s?.trim();if(!r)throw new Error("Enter the public GitHub pull request URL created by Jules.");let n=r.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pulls?\/(\d+)/i);if(!n)throw new Error("PR URL must look like https://github.com/OWNER/REPO/pull/NUMBER");let[,a,d,u]=n,g=async(v,I)=>{let $=await fetch(v);if(!$.ok)throw new Error(`${I}: HTTP ${$.status}`);return $.json()},C=`https://api.github.com/repos/${a}/${d}/pulls/${u}`,x=await g(C,"Unable to fetch pull request details");if(!`${x.title??""} ${x.body??""}`.toLowerCase().includes(p))throw new Error(`Include ${p} in the PR title or description so we can match it to you.`);let G=x.commits_url??`${C}/commits`;if(!(await g(G,"Unable to fetch commits for this pull request")).some(v=>{let I=v?.author?.login??"",$=v?.commit?.author?.name??"";return I.toLowerCase().includes("google-labs-jules")||$.toLowerCase().includes("google-labs-jules")}))throw new Error("This pull request does not include any commits authored by Jules.");let w=x.head?.sha;if(!w)throw new Error("GitHub did not return the PR head SHA. Re-open the PR and try again.");let b=`https://api.github.com/repos/${a}/${d}/actions/runs?head_sha=${w}`,{workflow_runs:y}=await g(b,"Unable to fetch workflow runs for this PR");if(!y?.length)throw new Error("No workflow runs found. Ensure GitHub Actions was triggered for this pull request.");let k=y.find(v=>v.conclusion==="success");if(!k)throw new Error("No successful workflow run found for this pull request.");let{jobs:T}=await g(k.jobs_url,"Unable to fetch jobs for the latest workflow run");if(!T.flatMap(v=>v.steps??[]).find(v=>{let I=v?.name?.toLowerCase?.()??"";return v.conclusion==="success"&&I.includes("pytest")}))throw new Error("Workflow run did not include a successful step named for pytest.");return!0},t=Co`
    <div class="mb-3">
      <p>
        Use <a href="https://jules.google.com/" target="_blank" rel="noreferrer">Jules</a> to add a deterministic Python
        script, matching pytest tests, and a GitHub Actions workflow that runs those tests. Follow the
        <strong>AI Coding in the CLI</strong> guide for Jules tips.
      </p>
      <p class="mb-1 fw-semibold">Coding brief (Jules must implement exactly this):</p>
      <pre
        class="hljs language-md"
      ><code>Create streak.py with a function longest_positive_streak(nums: list[int]) -> int.

Rules:
- Return the length of the longest run of consecutive values strictly greater than 0.
- An empty list returns 0.
- Non-positive numbers break the streak (0 or negatives reset the count).
- The function must be deterministic and pure: no randomness, prints, or global state.

Example:
- longest_positive_streak([2, 3, -1, 5, 6, 7, 0, 4]) == 3
- longest_positive_streak([]) == 0
- longest_positive_streak([1, 1, 1]) == 3

Add tests/test_streak.py with pytest tests that cover at least:
- Empty input
- Data with multiple streaks (ensure the longest wins)
- Inputs containing zeros and negatives.

Add a GitHub Actions workflow (.github/workflows/pytest.yml) that runs pytest on every push and pull_request.
</code></pre>
      <ol>
        <li>Ask Jules to implement the module, the pytest suite, and the workflow above.</li>
        <li>Include your verification number <code>${p}</code> in the PR title or description.</li>
        <li>Let Jules open the pull request from your fork and keep it public until grading finishes.</li>
      </ol>
      <label for="${i}" class="form-label">Pull request URL</label>
      <input
        class="form-control"
        id="${i}"
        name="${i}"
        placeholder="https://github.com/OWNER/REPO/pull/456"
        autocomplete="off"
      />
      <p class="form-text text-muted">We will verify Jules commits, pytest coverage, and a successful workflow run.</p>
    </div>
  `;return{id:i,title:c,weight:e,question:t,answer:l}}var ht,ft=A(()=>{"use strict";ht=j(R(),1)});var se=`# AI Coding in the CLI

Command-line AI coding tools bring the power of large language models directly to your terminal, enabling scripted automation, pipeline integration, and efficient developer workflows. These tools excel at batch processing, git integration, and system-level automation that GUI tools can't match.

In this module, you'll learn:

- **Claude Code CLI**: Terminal-first coding agent for interactive development and review
- **Codex CLI (OpenAI)**: Local coding agent with sandbox, approvals, CI-friendly exec
- **GitHub Copilot CLI**: GitHub-native terminal agent with policy-aware approvals and MCP extensions
- **Gemini CLI**: Large-context, multimodal agent with non-interactive mode
- **Simon Willison's \`llm\`**: Shell-native AI with UNIX pipeline integration and extensive tooling

## Claude Code CLI

[Claude Code](https://claude.ai/code) is Anthropic\u2019s terminal-first coding agent (npm: \`@anthropic-ai/claude-code\`). It runs locally in your project, understands your codebase, and assists with routine tasks, explanations, and git workflows.

### Basic usage

\`\`\`bash
# Install and start. Run Claude Code from the project root so it has full context.
npm i -g @anthropic-ai/claude-code
claude

# One-shot code generation
claude -p "Find and fix security issues in script.py"

# Process files from stdin
git diff | claude -p "Write a conventional commit message for this diff"
\`\`\`

### Key features

**Interactive, project-aware**: Launch in a repo to let Claude read, propose changes, and manage common dev tasks.

**Git workflows**: Ask Claude to explain diffs, propose commit messages, or draft PR descriptions.

**Agentic edits**: Approve or reject suggested edits; iterate quickly on changes and tests.

**Continue sessions (\`--continue\` and \`--resume [sessionId]\`)**: Continue the most recent conversation or a specific session by ID.

**Tool call visibility (\`--debug\`)**: Shows exactly what tools Claude is calling, helping you understand the AI's reasoning process and debug complex operations.

Always review proposed edits and commands before applying them\u2014especially for untrusted input or system-level changes. Prefer running in a version\u2011controlled workspace and keep changes small and reviewable.

### Usage

Claude Code supports slash commands. Here are some popular ones:

- **/add-dir**: Add additional working directories
- **/agents**: Manage custom AI subagents for specialized tasks
- **/compact**: [instructions] Compact conversation with optional focus instructions
- **/config**: View/modify configuration
- **/cost**: Show token usage statistics (see cost tracking guide for subscription-specific details)
- **/init**: Initialize project with CLAUDE.md guide
- **/memory**: Edit CLAUDE.md memory files
- **/model**: Select or change the AI model
- **/permissions**: View or update permissions
- **/pr_comments**: View pull request comments
- **/review**: Request code review
- **/status**: View account and system statuses

References:

- [Claude Code: Best practices for agentic coding](https://www.anthropic.com/engineering/claude-code-best-practices)

[![Claude Code Beginner's Tutorial: Build a Movie App in 15 Minutes (2025)](https://i.ytimg.com/vi_webp/GepHGs_CZdk/sddefault.webp)](https://youtu.be/GepHGs_CZdk)

[![Claude Code best practices | Code w/ Claude](https://i.ytimg.com/vi_webp/gv0WHhKelSE/sddefault.webp)](https://youtu.be/gv0WHhKelSE)

## Codex CLI (OpenAI)

[OpenAI Codex CLI](https://github.com/openai/codex) is an open\u2011source coding agent that runs locally. It features a secure sandbox, explicit approval modes, image attachment support, and a non\u2011interactive \u201Cexec\u201D mode for CI.

### Key features

**Sandbox + approvals**: Runs commands in an OS sandbox (Seatbelt on macOS, Landlock/seccomp on Linux) with configurable approvals.

**Images as input**: Attach screenshots and diagrams to prompts (\`-i/--image\`).

**Edit previous messages**: Use Esc\u2013Esc in the TUI to backtrack and edit a prior user message, then re\u2011run from that point.

**Non\u2011interactive mode**: Use \`codex exec "..."\` for headless tasks in scripts and CI.

### Examples

\`\`\`bash
# Image\u2011to\u2011code prompt
codex -i design.png "Implement this UI in React"

# Headless CI step (non\u2011interactive)
codex exec --full-auto "update CHANGELOG for next release"

# Enable high-reasoning effort. (-c updates config options)
codex -c model_reasoning_effort=high
\`\`\`

### Slash commands (popular)

- **/approvals**: Switch approval mode (Read Only, Auto, Full Access). Tip: Read Only for skimming; Auto for repo edits; Full Access only in trusted environments.
- **/init**: Generate a tailored \`CLAUDE.md\` for the current repo. Tip: run once per project to prime behavior.
- **/status**: Inspect workspace roots, sandbox mode, and auth. Tip: check if network is enabled before web\u2011dependent tasks.
- **/model**: Switch models on the fly. Tip: pick higher\u2011reasoning models for complex refactors or test generation.
- **/compact**: Summarize conversation to prevent hitting the context limit.
- **/diff**: Show git diff (including untracted files).
- **/my-prompt**: Custom prompts from \`~/.codex/prompts/my-prompt.md\`. Tip: save repeatable reviews or commit\u2011message templates.

[![How to Install And Use OpenAI Codex CLI](https://i.ytimg.com/vi_webp/Zn8n2U8sTkw/sddefault.webp)](https://youtu.be/Zn8n2U8sTkw)

- [New OpenAI Release: Is Codex Better Than Claude Code?](https://youtu.be/VTXEgGIL010)
- [How to Use OpenAI Codex CLI in VS Code with GPT-5 Model](https://youtu.be/RaFxPRG98Lg)

## GitHub Copilot CLI

[GitHub Copilot CLI](https://github.com/features/copilot/cli) is GitHub\u2019s terminal-native coding agent (npm: \`@github/copilot\`) that runs locally with GitHub-aware context, policy inheritance, and explicit approvals. GitHub opened the public preview on September 25, 2025 for Copilot Pro, Pro+, Business, and Enterprise subscribers.

### Basic usage

Requires Node.js 22+, npm 10+, and runs on macOS, Linux, and Windows via WSL. Launch it from a trusted repository so it can inspect local context before acting.

\`\`\`bash
# Install or update the CLI
npm install -g @github/copilot

# Start an interactive session (asks to trust the folder on first run)
copilot

# Switch models for a run (e.g., GPT-5) via an environment variable
COPILOT_MODEL=gpt-5 copilot
\`\`\`

### Key features

**GitHub context + MCP**: Reads repository files, issues, and pull requests, and can call GitHub\u2019s built-in MCP server or your custom MCP servers for richer automation.

**Policy-aligned approvals**: Inherits organization policies, prompts before executing potentially destructive tools, and keeps every action reviewable.

**Terminal agent for build/debug/refactor**: Plans and runs multi-step coding tasks, including editing files and running commands, without leaving the shell.

**Custom instructions**: Honors \`.github/copilot-instructions.md\`, nested instruction files, and per-task \`AGENTS.md\` guides to steer behavior.

**Model flexibility**: Defaults to Claude Sonnet 4 but can target GPT-5 or other approved models by setting \`COPILOT_MODEL\` or using CLI config.

### Slash commands (popular)

- **/login**: Authenticate with GitHub when the session isn\u2019t already linked.
- **/add-dir**: Trust and add additional directories for the running session.
- **/cwd**: Switch the working directory without restarting.
- **/mcp add**: Register extra MCP servers so Copilot can call domain-specific tools.

## Gemini CLI

[Gemini CLI](https://github.com/google-gemini/gemini-cli) is an open\u2011source, terminal\u2011first agent for Google\u2019s Gemini models. It supports multimodal inputs, built\u2011in tools (file ops, shell, web fetch/search), MCP, and a non\u2011interactive mode for scripts.

### Core workflow

**Interactive or one\u2011shot**: Start \`gemini\` in a repo, or run \`gemini -p "..."\` for non\u2011interactive scans and sub\u2011agent calls. You can also pipe input: \`echo "Explain this code" | gemini\`.

**Large context**: Gemini 2.5 Pro supports very large context windows\u2014use it to reason over big codebases and long documents.

**Built\u2011in tools**: Use web grounding, file operations, and shell commands directly from the CLI when approved.

### Examples

\`\`\`bash
# Analyze many files via stdin
find . -name "*.py" -exec cat {} + | uvx files-to-prompt | gemini -p "Analyze this Python codebase for architectural issues"

# One\u2011shot prompt (non\u2011interactive)
gemini -p "Summarize key design decisions from README.md and docs/"

# One\u2011shot from JSON params (reads .prompt)
gemini -p "$(jq -r .prompt prompt.json)"
\`\`\`

### Security and tool execution

**Approval mode**: Control auto\u2011exec. Use \`--approval-mode default|auto_edit|yolo\` (or \`--yolo\`) and consider \`--allowed-tools\` for trusted tools. After upgrades or config changes, verify these settings\u2014avoid unintended YOLO.

**Confirm tool calls**: Review proposed shell/file/web actions before approving. Use restrictive profiles when working with untrusted code.

**Isolated processing**: Prefer containerized environments for risky analyses. Enable \`--sandbox\` or project Docker sandbox as needed.

### Slash commands (popular)

- **/help** (or \`/?\`): List commands and usage. Tip: use this to discover shortcuts quickly.
- **/chat save|resume|list|delete**: Conversation checkpoints. Tip: tag states before big refactors; resume later.
- **/directory add|show**: Manage additional workspace roots. Tip: add multiple packages in a monorepo.
- **/mcp [desc|schema]**: Inspect configured MCP servers and tools. Tip: use \`desc\` to see tool descriptions.
- **/memory add|show|clear|export**: Manage hierarchical \`GEMINI.md\` memory. Tip: keep global guidance minimal; prefer project\u2011local.
- **/init**: Generate a tailored \`GEMINI.md\` for the current repo. Tip: run once per project to prime behavior.
- **/clear** and **/copy**: Clear screen or copy last output. Tip: \`Ctrl+L\` also clears.

## Simon Willison's \`llm\`

[\`llm\`](https://llm.datasette.io/) is the ultimate shell-native AI tool, designed specifically for UNIX workflows and pipeline integration. It excels at connecting AI capabilities with traditional command-line tools and automation scripts.

### Core philosophy

**Shell-native design**: Built from the ground up to work seamlessly with pipes, redirects, and standard UNIX tools. Every feature is designed to integrate naturally with shell scripting.

**Pipeline integration**: Pipe any shell output directly to AI models for processing, analysis, or transformation without temporary files or complex setup.

**Extensive logging**: Every interaction is automatically logged to SQLite, providing full audit trails and the ability to analyze usage patterns over time.

### Essential commands

\`\`\`bash
# Basic AI integration
llm "Write a single line bash script to backup my home directory"

# Git workflow integration
git diff | llm "Write a Conventional Commit message from this diff"

# Security analysis pipeline
uvx files-to-prompt codebase/ | llm "Find security issues and rank by severity"

# Audio processing
llm -m gemini-2.5-flash "Transcribe and clean up this audio" -a meeting.mp3

# Structured data extraction
llm "Extract contact information as JSON" -a business_card.jpg --schema "name,email,phone"
\`\`\`

### Advanced features

**Templates**: Save and reuse complex prompts (optionally with system prompts, model, options, schema, and fragments) for consistent, reproducible pipelines.

\`\`\`bash
# Save a template (bundles system + defaults)
llm --system 'Review for bugs, performance, security, readability' --save code-review

# Use the template on stdin
cat auth.py | llm -t code-review
\`\`\`

**Tool calling (0.26+)**: Expose safe Python functions as tools that models can call across providers that support tools (OpenAI, Anthropic, Gemini, etc.). Great for grep/tests/format hooks.

\`\`\`bash
# Try default tools (built-in)
llm -T llm_version -T llm_time 'Report LLM version and current time' --td

# Inline Python functions as tools
llm --functions 'def reverse_string(s: str) -> str:
    """Return the reversed string."""
    return s[::-1]
' -T reverse_string 'Reverse this: $input'

# Example: expose a tiny grep helper (use cautiously)
llm --functions '
import subprocess, shlex
def grep(pattern: str, path: str = ".") -> str:
    """Run ripgrep recursively and return matches."""
    cmd = f"rg -n --no-heading {shlex.quote(pattern)} {shlex.quote(path)}"
    return subprocess.run(cmd, shell=True, capture_output=True, text=True).stdout
' -T grep 'Find TODOs in this repo and summarize'
\`\`\`

**Fragments**: Store large, reusable context once and reference it across commands; reduces tokens and can enable vendor prompt caching.

\`\`\`bash
# Store large context once (set an alias)
llm fragments set large-codebase ./docs/architecture.md

# Reference that fragment in future prompts
llm -f large-codebase "Optimize the authentication logic"
\`\`\`

### Logging and caching

**SQLite logs**: Every run is logged to a local SQLite DB. Filter, export, and audit.

\`\`\`bash
# Recent runs (short view) and JSON with fragments expanded
llm logs -s | head -n 10
llm logs -c --json --expand | jq '.[] | {when: .datetime_utc, model: .model, prompt: .prompt | tostring}'

# Filter by fragment or tool usage
llm logs -c -f large-codebase --short
llm logs -c --tools llm_time
\`\`\`

**Prompt caching**: Using \`-f/--fragment\` stores large, repeated context once and may leverage vendor prompt caches to cut cost. Compose multiple fragments per run.

**Cheap model diffs**: Re-run the same template across models and diff outputs.

\`\`\`bash
diff -u \\
  <(llm -t code-review -m openai:gpt-4o < auth.py) \\
  <(llm -t code-review -m anthropic:claude-3-5-sonnet < auth.py)
\`\`\`

### Real-world automation examples

\`\`\`bash
# Automated code review in CI/CD
git diff origin/main...HEAD | llm "Generate code review comments" --schema "file,line,severity,comment"

# Log analysis and alerting
tail -f /var/log/nginx/access.log | llm "Alert on suspicious patterns"

# Documentation automation
find . -name "*.py" | xargs cat | llm "Generate README.md with usage examples"

# Multi-language support
llm "Translate these error messages to Spanish" < error_messages.json

# Performance analysis
llm "Analyze this performance profile and suggest optimizations" < perf_report.txt
\`\`\`

### Plugin ecosystem

\`\`\`bash
# Install useful plugins
llm install llm-cmd        # Shell command generation
llm install llm-cluster    # Text clustering and analysis
llm install llm-embed      # Embedding generation
llm install llm-anthropic  # Claude models
llm install llm-gemini     # Google models
\`\`\`

[![Language models on the command-line w/ Simon Willison](https://i.ytimg.com/vi_webp/QUXQNi6jQ30/sddefault.webp)](https://youtu.be/QUXQNi6jQ30)

- [10+ Tools to Use AI in the Terminal](https://youtu.be/0OUODPRgPl8)
- [Prompt Engineering Master Class for ENGINEERS](https://youtu.be/ujnLJru2LIs)
- [Simon Willison's blog: CLI Language Models](https://simonwillison.net/2024/Jun/17/cli-language-models/)

## Tips and best practices

### Standard CLI hygiene

**Pipe logs and tests into agents**: Use shell pipes to feed log files, test results, and error messages directly into AI models for analysis and debugging suggestions.

\`\`\`bash
# Log analysis
tail -100 error.log | llm "Identify root cause and suggest fixes"

# Test failure analysis
pytest --tb=short | llm "Explain test failures and suggest solutions"
\`\`\`

**Prefer idempotent scripts**: Write automation scripts that can be run multiple times safely, using AI to generate consistent, repeatable operations.

**Persist prompts and outputs**: Store important prompts and responses in your repository for audit trails and team collaboration.

\`\`\`bash
# Store in version control
echo "Analyze database performance" | llm > analysis_$(date +%Y%m%d).md
git add analysis_*.md
\`\`\`

**Never give full execution access** outside of isolated sandboxes. Flags like \`--dangerously-skip-permissions\` (Claude Code) or \`--dangerously-bypass-approvals-and-sandbox\` (Codex CLI) disable safety checks and can execute arbitrary commands on your system.

### Cost and telemetry monitoring

**Monitor usage patterns**: Track API costs, rate limits, and usage patterns to optimize your AI workflows.

\`\`\`bash
# LLM usage tracking
llm logs list --csv > usage_report.csv

# Cost analysis
llm logs --since "last week" | awk '{sum+=$tokens} END {print "Total tokens:", sum}'
\`\`\`

**Set up rate limiting**: Configure tools to respect API limits and avoid unexpected charges.

**Log analysis tools**: Use \`ccusage\` for Claude Code, built\u2011in logging for Codex CLI (\`~/.codex/log/\`), or \`llm logs\` for comprehensive usage reports.

### Remote and background execution

**Remote containers**: Run long\u2011running AI tasks in containers or remote runners to avoid blocking your local machine.

**Background processing**: Use screen, tmux, or systemd services for AI agents that need to run continuously.

\`\`\`bash
# Background AI monitoring
screen -dmS ai-monitor llm --streaming "Monitor system logs" < /var/log/syslog
\`\`\`

**Keep host clean**: Avoid installing large AI dependencies on your development machine by using containerized execution.

### GitHub integration

**PR review automation**: Set up "@claude" or similar bots for automated code review via GitHub Actions.

\`\`\`bash
# GitHub Actions workflow
name: AI Code Review
on: pull_request
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: git diff | llm "Review this PR: summarize risks and changes" | gh pr comment --body-file -
\`\`\`

**Issue triage**: Automate issue classification and initial response using AI agents.

**Commit message generation**: Integrate AI-powered commit message generation into git hooks.

### CI/CD integration

**Automated code review**: Add AI-powered code review steps to your CI/CD pipeline using \`llm\`, Claude Code, or Codex CLI.

\`\`\`bash
# Pre-commit hook example
#!/bin/bash
git diff --cached | llm "Check for obvious bugs or issues" --exit-code
\`\`\`

**Changelog generation**: Automatically generate changelogs from commit messages and PR descriptions.

**Security scanning**: Integrate AI-powered security analysis into your deployment pipeline.

**Documentation updates**: Automatically update documentation when code changes using AI analysis of diffs.

### Reproducible workflows

**Bootstrap scripts**: Create setup scripts that configure AI tools with consistent settings across environments.

\`\`\`bash
#!/bin/bash
# setup-ai-tools.sh
llm install llm-anthropic llm-gemini
llm keys set openai $OPENAI_KEY
llm templates save code-review "Review for bugs, performance, security"
\`\`\`

**Environment templates**: Use \`.env\` templates and configuration files to ensure consistent AI tool behavior across team members.

**Fast linters and tests**: Integrate AI tools with existing linting and testing infrastructure so they follow the same quality gates.

**Pre-commit hooks**: Set up pre-commit hooks that run AI-powered checks automatically, ensuring consistent code quality.

These CLI tools represent the cutting edge of AI-powered development workflows, enabling unprecedented automation and productivity gains for developers willing to invest in command-line proficiency.
`;var ne=`# AI Coding Context Engineering

Context engineering is the systematic approach to providing AI coding assistants with the right information at the right level of detail. Unlike general prompt engineering, code context engineering focuses specifically on code-related workflows, project structure, and development processes.

Effective context engineering transforms AI from a simple code generator into an intelligent development partner that understands your project's architecture, conventions, and goals.

In this module, you'll learn:

- [**File context**](#file-context): Techniques for providing relevant code snippets and files to AI tools
- [**Spec-first development**](#spec-first-development): Using a specification document as the single source of truth for AI-driven development
- [**Project context**](#project-context): Using \`CLAUDE.md\` or \`AGENTS.md\` to give AI persistent knowledge about your codebase
- [**Library context**](#library-context): Supplying documentation for third-party libraries to improve AI understanding
- [**Project documentation**](#project-documentation): Generating and maintaining human and AI-readable docs for better collaboration
- [**llms.txt**](#llmstxt): Implementing the llms.txt standard to help LLMs understand your website or API
- [**Instruction templates**](#instruction-templates): Using lightweight schemas to eliminate ambiguity in prompts
- [**Best practices and tips**](#best-practices-and-tips): Maintaining context hygiene, cost optimization, and team collaboration

[![AI Coding 101: Ultimate Prompt Guide (37 tips)](https://i.ytimg.com/vi_webp/uwA3MMYBfAQ/sddefault.webp)](https://youtu.be/uwA3MMYBfAQ)

## File context

The easiest way to provide context to AI is by copy-pasting or uploading the code directly. For single files, this is straightforward. For multi-file projects, you can use:

\`\`\`bash
uvx files-to-prompt --cxml file1.py file2.js repo/ ...
\`\`\`

This concatenates the files into an XML structure (recommended by Claude, supported by most AI tools) that you can paste or pass to your AI tool.

For small files, this works well. If your code is large, you may want to pass files and chunks selectively.

For git repositories, you can use [gitingest](https://gitingest.com/). For example https://gitingest.com/sanand0/tools-in-data-science-public extracts the full contents of this course repo.

You may use it in the command line like this:

\`\`\`
uvx gitingest https://github.com/sanand0/tools-in-data-science-public
\`\`\`

## Spec-first development

Spec-first development places a detailed specification document at the center of your AI coding workflow. Instead of giving ad-hoc instructions to AI tools, you maintain a living spec that serves as the authoritative source for project requirements, constraints, and acceptance criteria.

There is no formal standard for AI coding specs. Here are some sections you might want to include in your \`README.md\` (or a separate \`spec.md\`):

1. **Meta**: _Status_, _Version_, _Owners_, _Repo/Issue links_, _Last reviewed_
2. **Problem & Scope**: One-paragraph problem; _Goals_ vs _Out-of-scope_.
3. **Users & Flows**: Primary personas; 1\u20132 happy-path flows; edge cases as bullets.
4. **Requirements**: Functional & non-functional (latency, cost, availability, privacy). Use **MUST/SHOULD/MAY** precisely.
5. **Interfaces & Data Contracts**: REST/GraphQL/event contracts (OpenAPI/GraphQL SDL/AsyncAPI); shared **JSON Schemas** for requests, responses, events, and errors. Prefer contract-first.
6. **AI-Specific Contracts**: **Prompt & Tool Schemas** (inputs/outputs, invariants), **strict parsing** requirements, safety guardrails, cost, budgets, fallback & timeout policy. If using tool/function calling, document JSON schema + strictness.
7. **Acceptance Examples**: Executable examples that double as tests. Keep 1 scenario per behavior.
8. **Evaluation Plan (for LLM features)**: Golden/regression tests, challenge sets, rubrics, and pass/fail gates. Automate.
9. **Risk, Safety & Privacy**: Threat model & mitigations (e.g. aligned to **OWASP LLM Top 10**); PII handling/redaction rules.
10. **Change Log & Versioning**: Human-readable changes; link to related ADRs; follow a clear changelog style.

Some things to remember:

- **Keep docs as code.** Version the spec, run doc linters in CI, and require spec updates for feature PRs (\u201Cdocs-as-code\u201D).
- **Keep it updated**. Update whenever a new decision/change is made. Record decisions, not debates.
- **Change transparently.** Maintain a **CHANGELOG.md** in plain language and link each entry to spec sections / architecture decision records.
- **Avoid bloated specs**. Focus on the most important decisions (not reasons).
- **Avoid vagueness**. This can confuse AI. Ideally, replace with executable examples.

## Project context

Project context provides AI tools with persistent knowledge about your codebase.

- Codex uses [\`AGENTS.md\`](https://agents.md/)
- Gemini CLI uses \`GEMINI.md\` (see \u201CMemory Management\u201D in their docs)
- Claude Code uses [\`CLAUDE.md\`](https://docs.anthropic.com/en/docs/claude-code/memory)

Claude Code and Gemini CLI provide a \`/init\` command to bootstrap these files based on your project structure and \`README.md\`. You can edit the generated file.

Each project has its own style and preferences. Most often, these files include instructions on how to build and test the project and coding conventions.

- [Examples of CLAUDE.md on GitHub](https://github.com/search?q=path%3A**%2FCLAUDE.md&type=code)
- [Examples of AGENTS.md on GitHub](https://github.com/search?q=path%3A**%2FAGENTS.md&type=code)

[![Claude Code best practices | Code w/ Claude](https://i.ytimg.com/vi_webp/gv0WHhKelSE/sddefault.webp)](https://youtu.be/gv0WHhKelSE)

## Versioning prompts

Some developers also version their prompts by adding them to:

1. **Commits**. When coding with a CLI, you can manually add the prompt(s) used as part of the commit.
2. **Pull requests**. Online coding agents include a link to the task (which includes the prompt) as part of the PR. [Example](https://github.com/simonw/llm/pull/1157)
3. **\`PROMPTS.md\`**. Developers are increasingly storing prompts in a \`PROMPTS.md\`. [Examples](https://github.com/search?q=path:**/PROMPTS.md&type=code)

## Commit messages

Commit messages provide useful context about code changes, helping AI tools scan through history and understand the intent behind modifications.

Most AI coding agents generate commit messages automatically. Here's a quick way to do it manually:

\`\`\`bash
git diff --cached | llm "Generate a concise, descriptive commit message for these changes"
\`\`\`

## Library context

When using libraries (e.g. from [PyPI](https://pypi.org/) or [npm](https://www.npmjs.com/)), providing context about the library can help AI understand it better.

You can add this instruction:

\`\`\`markdown
- Use \`curl -s https://pypi.org/pypi/package-name/json | jq -r .info.description\` to get PyPI package docs
- Use \`npm view package-name readme\` to get npm package docs
- Use \`curl -s https://context7.com/owner/repo/llms.txt\` for https://github.com/owner/repo docs
\`\`\`

PyPi and NPM provide the first two natively. For GitHub repos, you can create an account on [context7.com](https://context7.com/) to add any public GitHub repos you want the docs for.

## Project documentation

Human developers need to understand the codebase to contribute to a project. AI tools can help with this.

A simple approach is to use a coding agent to generate documentation from the codebase. Here are examples:

\`\`\`bash
uvx files-to-prompt --cxml . | llm "Generate a comprehensive README.md for this project" > README.md
claude -p "Update README.md with project overview, setup, and usage examples"
codex exec "Update README.md with project overview, setup, and usage examples"
\`\`\`

[DeepWiki](https://deepwiki.com/) is a tool that generates documentation from GitHub repos. For example

- https://deepwiki.com/openai/openai-python has the generated documentation for [openai/openai-python](https://github.com/openai/openai-python)
- https://deepwiki.com/sanand0/tools-in-data-science-public has the generated documentation for this [Tools in Data Science](https://github.com/sanand0/tools-in-data-science-public) course

You can replace \`github.com\` with \`deepwiki.com\` and generate docs for your own public repos.

## llms.txt

[**/llms.txt**](https://llmstxt.org/) is a standard to provide information to help LLMs use a website at inference time. For example:

- [Yoast llms.txt](https://yoast.com/llms.txt)
- [Vercel llms.txt](https://vercel.com/llms.txt)
- [Klarna llms.txt](https://docs.klarna.com/llms.txt)
- [Examples of llms.txt on GitHub](https://github.com/search?q=path%3A**%2Fllms.txt&type=code)

[Several](https://apify.com/jakub.kopecky/llmstxt-generator) [tools](https://github.com/firecrawl/create-llmstxt-py) [can](https://wordlift.io/generate-llms-txt/) generate \`llms.txt\` files.

**Context right-sizing**: Include only the essential information that AI needs for current tasks. For large context, you can:

- **Break-it up**. [OpenAI's llms.txt](https://cdn.openai.com/API/docs/txt/llms-full.txt) is 2.8MB, for example. So they've broken it up into [llms-models-pricing.txt](https://cdn.openai.com/API/docs/txt/llms-models-pricing.txt), [llms-guides.txt](https://cdn.openai.com/API/docs/txt/llms-guides.txt), and [llms-api-reference.txt](https://cdn.openai.com/API/docs/txt/llms-api-reference.txt).
- **Use tool-calling** or MCP servers to fetch additional context on demand rather than bloating every prompt.
- **Compress it**. Tools like [llm-min.txt](https://github.com/marv1nnnnn/llm-min.txt) use LLMs to compress large llms.txt. Or tools that measure [prompt ablation](https://www.thoughtworks.com/en-sg/insights/blog/generative-ai/effective-way-estimate-token-importance-llm-prompts) to find the most important parts of a prompt.

## Instruction templates

Use lightweight schemas to eliminate ambiguity. For example:

\`\`\`markdown
## Code Review Schema

| Aspect          | Rating (1-5) | Issues | Suggestions |
| --------------- | ------------ | ------ | ----------- |
| Security        |              |        |             |
| Performance     |              |        |             |
| Maintainability |              |        |             |
| Test Coverage   |              |        |             |

## Bug Report Schema

- **Reproduction Steps**: [numbered list]
- **Expected Behavior**: [one sentence]
- **Actual Behavior**: [one sentence]
- **Environment**: [OS, browser, version]
- **Logs**: [relevant error messages]
\`\`\`

## Best practices and tips

- Context hygiene
  - **Version control all context files**: Treat CLAUDE.md, spec.md, and related files as first-class code artifacts that should be versioned and reviewed.
  - **Keep contexts focused**: Resist the urge to include everything. Each context file should serve a specific purpose and audience.
  - **Regular context maintenance**: Review and update context files as your project evolves. Outdated context can be worse than no context.
- Cost optimization
  - **Monitor token usage**: Track how much context you're including in each AI interaction and optimize for the highest-value information.
  - **Use tiered context**: Start with minimal context and let AI tools request additional information as needed.
  - **Cache common contexts**: Store frequently-used project context in AI tool memories to avoid repeating large context blocks.
- Team collaboration
  - **Standardize context formats**: Ensure all team members use consistent file names and structures for project context.
  - **Share context libraries**: Create reusable context templates for common project types and development patterns.
  - **Document context decisions**: Explain why certain information is included or excluded from project context files.
`;var ae=`# AI Coding in IDEs

AI-powered coding assistants have changed how we write code within traditional IDEs and editors. These tools provide intelligent code completion, chat interfaces, and automated refactoring capabilities that dramatically increase developer productivity.

In this module, you'll learn:

- **Copy-paste workflows**: Fast iteration cycles using web-based AI assistants for quick fixes and code generation
- **GitHub Copilot**: The industry-standard AI pair programmer for VS Code and other editors
- **Cursor**: An AI-native editor with advanced context understanding and agent capabilities
- **Windsurf**: The first agentic IDE with deep codebase awareness and collaborative AI features

## Copy-paste workflows

The simplest and often most effective AI coding workflow involves copying code and errors to web-based AI assistants, then pasting the improved solutions back into your editor. This approach works with any editor and provides access to the latest AI models.

[![How to Code with ChatGPT: Complete Guide for Beginners to Advanced Programmers](https://i.ytimg.com/vi_webp/7I0BJyebaek/sddefault.webp)](https://youtu.be/7I0BJyebaek)

### Basic workflow

**Copy your code and context**: Select the problematic code, relevant error messages, and any necessary surrounding context. Include file names, function purposes, and specific requirements in your copy.

**Paste into AI chat**: Use [ChatGPT](https://chatgpt.com/), [Claude.ai](https://claude.ai/), [Gemini](https://gemini.google.com/), [Qwen](https://chat.qwen.ai/), [DeepSeek](https://chat.deepseek.com/), or similar web interfaces. Be specific about what you want: "Fix this bug", "Optimize this function", "Add error handling", etc.

**Review and paste back**: Carefully review the AI's suggestions before pasting back into your editor. AI responses may not account for your full codebase context.

### Essential safety practices

**Always run linters and tests**: After pasting AI-generated code, immediately run your linters, type checkers, and test suites. This catches syntax errors, type mismatches, and broken functionality.

**Avoid context drift**: AI assistants don't remember your full codebase. Include relevant imports, type definitions, and function signatures when asking for help with complex code.

**Version control everything**: Commit your working code before applying AI suggestions. This gives you an easy rollback path if the AI changes break something unexpected.

### Best use cases

- **Quick bug fixes**: Copy error messages and the surrounding code for fast debugging
- **Code refactoring**: Get suggestions for cleaner, more efficient implementations
- **Documentation**: Generate comments and docstrings for existing functions
- **Learning new patterns**: Understand unfamiliar code by asking for explanations

## GitHub Copilot

[GitHub Copilot](https://docs.github.com/en/copilot) is the most widely adopted AI coding assistant, seamlessly integrated into VS Code, JetBrains IDEs, and other popular editors. It provides real-time code suggestions and has evolved into a comprehensive AI development platform.

Copilot uses OpenAI's models trained specifically on code repositories, making it exceptionally good at understanding programming patterns and suggesting contextually relevant completions.

[![Get Started with GitHub Copilot in VS Code (2025)](https://i.ytimg.com/vi_webp/vdBxfFVXnc0/sddefault.webp)](https://youtu.be/vdBxfFVXnc0)

### Key features

**Ghost text completions**: As you type, Copilot suggests code completions in gray text. Press \`Tab\` to accept the full suggestion, or \`Ctrl+\u2192\` (Windows/Linux) / \`Cmd+\u2192\` (Mac) to accept word by word.

**Inline chat (\`Ctrl+I\`)**: Ask Copilot to generate or modify code directly in your editor. This is perfect for writing new functions or refactoring existing code with natural language instructions.

**Chat panel**: Open a dedicated chat interface to discuss your code, ask questions, and get explanations. Access with \`Ctrl+Shift+I\` or the Copilot icon in the activity bar.

**Code actions**: Right-click on selected code to access Copilot-powered actions like "Explain this", "Generate tests", or "Fix with Copilot".

### Tips and tricks

**Use descriptive variable names**: Copilot uses variable and function names as context clues. \`user_data\` will get better suggestions than \`data\`.

**Write clear comments**: Start functions with comments describing what they should do. Copilot often generates complete implementations from good comments.

**Accept suggestions incrementally**: Use \`Ctrl+\u2192\` to accept partial suggestions instead of the full completion. This gives you more control over the generated code.

**Toggle Copilot strategically**: Click the Copilot icon in the status bar to disable it for specific files or languages where you want to practice coding without assistance.

**Leverage the command palette**: Use \`Ctrl+Shift+P\` and search "Copilot" to access all available commands, including explain code, generate tests, and suggest improvements.

- [Copilot Best Practices (What Not To Do)](https://youtu.be/2q0BoioYSxQ)
- [GitHub Copilot Chat Cookbook](https://docs.github.com/en/copilot/tutorials/copilot-chat-cookbook)
- [GitHub Copilot keyboard shortcuts](https://docs.github.com/en/copilot/reference/keyboard-shortcuts)

## Cursor

[Cursor](https://cursor.com/) is an AI-native code editor built specifically for AI-powered development. It combines the familiar VS Code interface with advanced AI capabilities, offering superior context understanding and multi-file editing.

Cursor differentiates itself through proprietary models trained specifically for code editing and its ability to understand entire codebases, not just individual files.

[![Cursor Tutorial for Beginners (AI Code Editor)](https://i.ytimg.com/vi_webp/ocMOZpuAMw4/sddefault.webp)](https://youtu.be/ocMOZpuAMw4)

### Key features

**Tab autocomplete**: Powered by proprietary models that predict multi-line edits and can suggest changes across multiple files simultaneously. More advanced than traditional autocomplete.

**Composer (Agent mode \`Ctrl+I\`)**: An AI agent that can make complex, multi-file changes end-to-end. It finds relevant files, applies changes, and can even run terminal commands with your approval.

**Chat with codebase (\`@\` mentions)**: Reference specific files, functions, or code symbols using \`@\` syntax. This gives the AI precise context about your codebase structure.

**Image support**: Drag images into the chat to include visual context. Useful for implementing UI designs or debugging visual issues.

**Web search (\`@Web\`)**: Get up-to-date information from the internet. Helpful for finding current API documentation or solving recent technology issues.

### Advanced capabilities

**Smart rewrites**: Type carelessly and Cursor fixes your mistakes automatically, understanding intent even from rough input.

**Multi-file context**: Cursor can understand relationships between files and suggest changes that maintain consistency across your entire project.

**Terminal integration (\`Ctrl+K\` in terminal)**: Write terminal commands in plain English and Cursor converts them to the appropriate shell commands.

**Error detection and fixes**: Automatically detects lint errors and applies fixes, reducing manual debugging time.

### Tips and tricks

**Use precise \`@\` references**: Instead of explaining context, use \`@filename\` or \`@function_name\` to give Cursor exact context about what you're working with.

**Leverage Tab navigation**: Press \`Tab\` to jump through multi-line suggestions, allowing you to accept parts of complex changes incrementally.

**Customize instructions**: Set up project-specific instructions to teach Cursor about your coding style, frameworks, and conventions.

**Trust but verify**: Cursor's agent mode is powerful but always review changes before accepting them, especially in production code.

- [7 Cursor Hacks to become the FASTEST coder](https://youtu.be/1kPr1vy0-QY)
- [Why I QUIT VS Code for Cursor AI](https://youtu.be/tcZ1BR6WXN8)
- [Cursor Documentation](https://docs.cursor.com/)

## Windsurf

[Windsurf](https://codeium.com/windsurf) is the first agentic IDE, built to keep developers in flow state. It combines deep codebase understanding with real-time awareness of your actions, creating a collaborative AI experience that feels more like pair programming than tool usage.

Windsurf is built by Codeium and represents the evolution from traditional autocomplete to full AI collaboration in software development.

[![Windsurf Tutorial for Beginners (AI Code Editor) - Better than Cursor??](https://i.ytimg.com/vi_webp/8TcWGk1DJVs/sddefault.webp)](https://youtu.be/8TcWGk1DJVs)

### Key features

**Cascade (AI Agent)**: The core AI system that has full contextual awareness of your project. It can understand production codebases and make relevant suggestions across multiple files and components.

**Supercomplete**: Goes beyond traditional autocomplete by predicting your next actions, not just the next code snippet. It understands workflow patterns and anticipates your development needs.

**Live previews**: See your web applications live in the IDE, click on elements, and let Cascade reshape them instantly according to your instructions.

**Tab to jump**: Predicts the next location of your cursor and allows seamless navigation through files and code sections.

**Command palette (\`Cmd+I\`)**: Generate or refactor code inline using natural language instructions. Works in both editor and terminal contexts.

### Advanced workflow features

**Linter integration**: If Cascade generates code that doesn't pass your linter, it automatically detects and fixes the errors without manual intervention.

**Model Context Protocol (MCP)**: Connect to custom tools and services to enhance your AI workflows beyond standard code editing.

**Highlighted code actions**: Select code and directly reference it in Cascade or refactor it using natural language commands.

**Real-time collaboration**: Multiple developers can work with the AI simultaneously, maintaining context across team members.

### Enterprise capabilities

**Production-ready security**: Used by 59% of Fortune 500 companies with enterprise-grade security guarantees and compliance features.

**Self-hosted options**: Can be deployed in your own environment for complete control over code and data.

**Custom model integration**: Support for connecting your own models and maintaining proprietary training data.

### Tips and tricks

**Stay in flow state**: Let Windsurf handle routine tasks while you focus on architecture and creative problem-solving. The AI is designed to minimize context switching.

**Use preview-driven development**: Build web UIs by describing what you want and iterating on the live preview rather than writing HTML/CSS from scratch.

**Leverage full-project context**: Unlike other tools, Windsurf understands your entire codebase, so don't limit your requests to single files.

**Collaborate with the AI**: Think of Cascade as a senior developer pair programming with you, not just an autocomplete tool.

- [Windsurf \u2013 The Best Agentic AI Code Editor (2025)](https://youtu.be/Bt5qYhdmX8Q)
- [How Windsurf writes 90% of your code with an Agentic IDE](https://youtu.be/bVNNvWq6dKo)
- [Windsurf Documentation](https://docs.windsurf.com/)

## Choosing the right tool

**Copy-paste workflows** are perfect for beginners, quick fixes, and working with any editor. Use when you need access to the latest AI models or want to learn before committing to a specific AI-powered editor.

**GitHub Copilot** is ideal if you're already comfortable with VS Code or JetBrains IDEs and want the most mature, well-documented AI coding assistant. It's the safe choice for enterprise environments.

**Cursor** excels when you need advanced context understanding and multi-file operations. Choose it if you're building complex applications and want an AI that understands your entire codebase structure.

**Windsurf** is best for teams working on production applications who want the most advanced AI collaboration. It's particularly strong for web development and maintaining flow state during complex development tasks.

All these tools are rapidly evolving, so experiment with multiple approaches to find what works best for your development style and project requirements.
`;var re=`# AI Coding Online

Modern AI coding tools have transformed how we build software, enabling rapid prototyping and deployment through natural language interfaces. This module covers the mindset shift toward "vibe-coding" and the essential tools for AI-assisted development.

In this module, you'll learn:

- **Inline AI coding sandboxes**: Use Claude Artifacts, Gemini Canvas, and ChatGPT Canvas for iterative development
- **Hosted agent workbenches**: Leverage Replit Agent, Bolt.new, and Lovable for end-to-end app creation

## Artifacts: Inline AI coding sandboxes

AI artifacts provide side-by-side code and chat interfaces that revolutionize how we iterate on applications. These tools show visible diffs, run code in real-time, and allow for conversational editing.

### Claude Artifacts

[Claude Artifacts](https://support.anthropic.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them) creates interactive content in a dedicated window alongside your conversation. It automatically generates artifacts for significant, self-contained content over 15 lines.

Claude creates artifacts for documents, code snippets, HTML websites, SVG images, diagrams, and React components. You can edit, iterate, and export your creations directly from the interface.

**Key features:**

- Version tracking with rollback capabilities
- Real-time preview for web applications
- Direct export to files or clipboard
- Support for AI-powered apps with Claude API integration

**Best for:** Complex React components, data visualizations, and interactive prototypes requiring multiple iterations.

[![15 Powerful Claude Artifacts Use Cases You Should Try](https://i.ytimg.com/vi_webp/UA2W4xTqQzs/sddefault.webp)](https://youtu.be/UA2W4xTqQzs)

### Gemini Canvas and ChatGPT Canvas

[Gemini Canvas](https://gemini.google/overview/canvas/) and [ChatGPT Canvas](https://openai.com/index/introducing-canvas/) provide similar side-by-side editing experiences with their respective AI models.

These platforms excel at collaborative editing where you can highlight specific sections for targeted changes, making them ideal for documentation, code refactoring, and educational content.

**Best for:** Document editing, code explanations, and collaborative writing tasks.

- [Prototyping with canvas in ChatGPT](https://youtu.be/JbIvaFh44EY)
- [Introducing Canvas in Gemini](https://youtu.be/4Leardp_AGc)

## Online Coding Agents

These platforms combine AI agents with full development environments, handling everything from initial scaffolding to deployment. They're perfect for 0-to-demo workflows and sharing prototypes.

### Replit Agent

[Replit Agent](https://docs.replit.com/replitai/agent) is an AI-powered coding assistant that works within Replit's browser-based IDE. It can create complete applications from natural language descriptions, handle file editing, run code, and deploy applications.

The agent understands your project context and can make complex, multi-file changes. It integrates with Replit's deployment system, allowing you to share working applications instantly.

**Key features:**

- Complete app generation from descriptions
- Multi-file editing and project management
- Integrated deployment and sharing
- Real-time collaboration capabilities
- Mobile app support for coding on-the-go

**Best for:** Full-stack applications, educational projects, and rapid prototyping with immediate deployment needs.

[![Meet the Replit Agent](https://i.ytimg.com/vi_webp/IYiVPrxY8-Y/sddefault.webp)](https://youtu.be/IYiVPrxY8-Y)

[Import from GitHub to Replit](https://docs.replit.com/getting-started/quickstarts/import-from-github)

### Bolt.new (StackBlitz)

[Bolt.new](https://bolt.new/) is StackBlitz's AI-powered development platform that runs entirely in your browser using WebContainers. It excels at creating full-stack prototypes quickly with real-time preview capabilities.

The platform specializes in modern web frameworks and provides instant deployment. It's particularly strong for front-end development and can handle complex JavaScript frameworks without local setup.

**Key features:**

- WebContainer technology for browser-based execution
- Real-time preview and hot reloading
- No local installation required
- Instant sharing and deployment
- Support for popular web frameworks (React, Vue, Angular, etc.)

**Best for:** Front-end prototypes, web applications, and demos that need immediate sharing capabilities.

[![Get Started with Bolt.new](https://i.ytimg.com/vi_webp/iFcc7FZH-xs/sddefault.webp)](https://youtu.be/iFcc7FZH-xs)

[Bolt.new Gallery: See what others have built](https://bolt.new/gallery)

### Lovable

[Lovable](https://docs.lovable.dev/) is an AI web builder that creates full-stack applications from natural language descriptions. It's designed for users of any skill level and focuses on producing deployable web applications.

Lovable excels at creating business applications, landing pages, and functional web tools. It provides templates and integrations to accelerate development beyond basic prototyping.

**Key features:**

- Natural language to full-stack application
- Template library for common use cases
- Built-in integrations (payments, auth, databases)
- Professional deployment options
- No-code/low-code approach

**Best for:** Business applications, landing pages, and functional web tools that need professional deployment.

[![Lovable 2.0 is here. Multiplayer vibe coding. Smarter & more secure.](https://i.ytimg.com/vi_webp/xDwR1_vrIg8/sddefault.webp)](https://youtu.be/xDwR1_vrIg8)

- [Lovable Templates: Browse pre-built applications](https://lovable.dev/templates)
- [Lovable Use Cases: Video tutorials and examples](https://docs.lovable.dev/use-case)

### Jules (Google)

[Jules](https://cloud.google.com/blog/products/ai-machine-learning/google-jules-ai-assistant) is Google's multi-agent coding environment announced at Google Cloud Next '25 with team-based tiers. It combines a shared workspace, orchestration primitives, and a live execution runtime so agents can collaborate on data and application tasks.

Jules now offers a CLI and API for scripting agent workflows, plus deep integrations with Vertex AI, BigQuery, and Workspace. Builders can define guardrails, share reusable playbooks, and hand off tasks between agents who stay in sync through a shared memory layer.

**Key features:**

- Multi-agent workspace with live whiteboard, task queue, and reviewer roles ([Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/google-jules-ai-assistant), [Google Cloud Next '25 recap](https://cloud.google.com/blog/products/ai-machine-learning/next-25-build-with-jules))
- Jules CLI and API for automating agent runs, webhooks, and CI/CD pipelines ([Google Cloud Next '25 recap](https://cloud.google.com/blog/products/ai-machine-learning/next-25-build-with-jules))
- Workspace and Vertex AI integrations for Sheets, Docs, Gemini, and BigQuery ([Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/google-jules-ai-assistant))
- Built-in guardrails with DLP, audit trails, and policy enforcement for regulated teams ([Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/google-jules-ai-assistant))
- Library of reusable playbooks and shared context for handoffs between agents ([Google Cloud Next '25 recap](https://cloud.google.com/blog/products/ai-machine-learning/next-25-build-with-jules))

**Best for:** Product and data teams that need coordinated agents to ship prototypes inside Google Cloud environments.

[![Jules launch overview](https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Jules_Thumbnail.width-1300.png)](https://storage.googleapis.com/gweb-uniblog-publish-prod/original_videos/Jules_Hero.mp4)

- [Jules launch post (August 29, 2025)](https://blog.google/technology/google-labs/jules/)
- [Google Cloud Next '25 demo: Build with Jules](https://cloud.google.com/blog/products/ai-machine-learning/next-25-build-with-jules)

### Codex (OpenAI)

[OpenAI Codex Workspace](https://openai.com/index/codex-platform-update/) is a web IDE that pairs Codex's planning agent with shared project context. The September 24, 2025 release expanded it for teams so everyone can co-edit, review, and ship code directly in the browser.

Codex Workspace keeps a live execution plan next to Git history, lets reviewers stage or block changes, and enforces policies before autop-run edits merge. Canvas sessions and CLI runs stay linked, keeping web edits and scripted workflows in sync.

**Key features:**

- Team feed and shared repositories with inline reviewer assignments and policy controls ([Codex Workspace update](https://openai.com/index/codex-platform-update/))
- Workspace sync that merges Codex plans with Git history and CI checks ([Codex Workspace update](https://openai.com/index/codex-platform-update/))
- Canvas-to-workspace linking for conversational edits that land in the web IDE ([Codex Workspace update](https://openai.com/index/codex-platform-update/))
- Guardrails with audit trails, reviewer gates, and environment-scoped permissions ([Codex Workspace update](https://openai.com/index/codex-platform-update/))
- Live telemetry and test status surfaced before commits land in shared branches ([Codex Workspace update](https://openai.com/index/codex-platform-update/))

**Best for:** Engineering orgs using Codex in the browser who need collaborative reviews and policy-aware automation without leaving the web app.

[![OpenAI Build Hour: Codex](https://i.ytimg.com/vi/WvMqA4Xwx_k/sddefault.jpg)](https://www.youtube.com/watch?v=WvMqA4Xwx_k)

- [Codex Workspace update (September 24, 2025)](https://openai.com/index/codex-platform-update/)
- [OpenAI Build Hour: Codex (September 8, 2025)](https://www.youtube.com/watch?v=WvMqA4Xwx_k)
`;var le=`# AI Coding Tests

Testing AI-generated code is about establishing fast, trustworthy feedback loops before the code lands in main. The goal is not perfect certainty\u2014it is a reliable signal that the patch does what it should, fails when it must, and keeps shipping velocity high.

In this module, you'll learn:

- **Scorecard-driven evaluation loops**: Track AI agent success with automated suites and selectors
- **Premortem test-first flows**: Lock in failing tests before asking an agent to code
- **Python-first fuzzing and mutation**: Catch almost-right code with Hypothesis and mutmut
- **Agent-powered smoke tests**: Let Playwright bots guard critical user journeys

## Build evaluation loops

Benchmarks stop vibe-coded fixes from quietly regressing. Start with a thin scorecard that runs on every candidate patch, then expand.

- **Curate a regression suite**: Keep a lightweight folder such as \`tests/scorecards/\` that encodes the acceptance criteria for each automation task. Track pass rate over time and graph it. [OpenAI evals](https://github.com/openai/evals) and [Anthropic evals](https://github.com/anthropics/evals) are reference architectures for scorecard runners.
- **Automate the selector harness**: When using Mixture-of-Agents or multiple drafts, promote the version that clears the scorecard. A simple shell script works:

  \`\`\`bash
  uv run pytest tests/scorecards -q --maxfail=1
  jq -s '{winner: max_by(.score)}' variations/*/result.json
  \`\`\`

- **Keep evaluation in-the-loop**: Wire the scorecard into CI so every agent commit runs \`uv run pytest\` (for code) plus any task-specific checks (\`uvx mypy\`, \`npm test\`, etc.) before merge. Reject green builds unless the evaluation job also passes.

## Premortem tests first

Write the tests you want to see fail before you let the model touch the repo.

1. Describe the desired behavior in a docstring or issue comment.
2. Ask the agent (or write manually) for precise unit/property tests that encode that behavior.
3. Run the tests and verify they fail.
4. Only then let the agent implement code until the suite is green.

\`\`\`python
# tests/test_csv_loader.py
"""CSV loader must ignore BOMs and normalise header case."""

from pathlib import Path

import pytest

TEST_DATA = Path("tests/fixtures/csv/bom_users.csv")


def test_reads_bom_file(tmp_path: Path) -> None:
    rows = load_users(TEST_DATA)
    assert rows[0]["email"] == "person@example.com"


def test_rejects_missing_email(tmp_path: Path) -> None:
    with pytest.raises(ValueError):
        load_users(TEST_DATA.with_suffix(".bad"))
\`\`\`

Premortem TDD makes the happy path obvious and stops the agent from rewriting tests to match its output. Treat these red tests as the contract; the agent must satisfy them without edits unless you explicitly amend requirements.

## Property-based fuzzing for AI patches

AI-produced code often fails on weird but realistic inputs. Property-based tests generate thousands of them for you.

- **Lean on Hypothesis for Python**: Install once (\`uv add hypothesis\`) and import strategies to generate realistic data. The [Hypothesis quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) illustrates the core API.
- **Codify invariants**: Instead of hard-coding outputs, assert algebraic laws, ordering guarantees, or round-trip behavior. This keeps tests resilient across alternative implementations the agent might generate.
- **Seed fixtures**: Hypothesis replays failing inputs via the example database, so regression tests stay deterministic in CI.

\`\`\`python
# tests/test_slugify_props.py
"""Slug helpers must be lowercase, ASCII, and idempotent."""

from hypothesis import given, strategies as st


@given(st.text(min_size=1))
def test_slugify_is_idempotent(text: str) -> None:
    slug = slugify(text)
    assert slug == slugify(slug)
    assert slug == slug.lower()
    assert slug.encode("ascii", errors="ignore").decode() == slug
\`\`\`

Run it fast:

\`\`\`bash
uv run pytest tests/test_slugify_props.py -q
\`\`\`

[![Property-Based Testing In Python: Hypothesis is AWESOME](https://i.ytimg.com/vi_webp/mkgd9iOiICc/sddefault.webp)](https://www.youtube.com/watch?v=mkgd9iOiICc)

## Coverage and mutation guardrails

Passing tests mean little if they never execute the risky code paths. Couple coverage metrics with mutation testing to be sure the suite bites back.

- **Measure the baseline**: \`uv run coverage run -m pytest && uv run coverage report -m\` verifies new AI patches widen coverage rather than shrinking it. [Coverage.py](https://coverage.readthedocs.io/en/7.6.1/) surfaces untouched branches.
- **Mutate to validate**: [mutmut](https://mutmut.readthedocs.io/en/latest/) flips operators and literals. Surviving mutants expose brittle or missing assertions.

\`\`\`bash
uv run mutmut run --paths-to-mutate package/ --tests-dir tests/
uv run mutmut results
\`\`\`

- **Script nightly guardrails**: Run mutation testing asynchronously (nightly or on beefy agents) and file issues for mutants that survive multiple spins.

[![Fear the Mutants. Love the Mutants. Use Mutation Testing to Improve Your Software Engineering Skills](https://i.ytimg.com/vi_webp/7pfvsLLQDow/sddefault.webp)](https://www.youtube.com/watch?v=7pfvsLLQDow)

## Hidden adversarial checks

Agent-generated code tends to overfit visible tests. Keep a small stash of unseen cases that run in CI but stay out of the prompt history.

- **Hide tricky fixtures**: Store adversarial fixtures (rounded floats, locale surprises, sample vs population stats) under \`tests/hidden/\` and skip them locally with an env flag.
- **Property + example pairing**: Combine Hypothesis strategies with hand-crafted edge fixtures using \`@pytest.mark.parametrize\` to guarantee known-bad paths stay covered.
- **Test data packs**: Maintain tiny, versioned fixture bundles for critical domains (currencies, encodings, timezone transitions). Publish them as \`tests/fixtures/<feature>\` so agents can read structure but not exact values.

## End-to-end smoke bots

Keep at least one high-value flow green to catch integration bugs even when unit tests pass.

- **Script minimal Playwright runs**: Use [Playwright for Python](https://playwright.dev/python/docs/intro) or platform agents to drive the UI the AI just modified.
- **Sandbox for determinism**: Launch against seeded datasets or mock services so AI patches do not flake the smoke tests.
- **Automate from the CLI**:

  \`\`\`bash
  uv run playwright install chromium
  uv run playwright test tests/e2e/smoke.spec.ts --headed=false --repeat-each=2
  \`\`\`

- **Agent-in-the-loop**: Some coders run Playwright via MCP or Codex sandbox tasks so the AI can verify its own output. Require human review of logs before merge.

## LLM-assisted grading (with guardrails)

Treat LLM judges as advisory signals layered on top of runnable tests.

- **Prompt from diffs**: Provide the patch, the failing test names, and the domain rubric. Ask for a risk score, not approval.
- **Never skip executables**: Only auto-merge if both runnable tests and LLM checks agree.
- **Log everything**: Archive judge prompts/responses for audit; rotate prompts to reduce prompt overfitting.

## Operational checklist

- Start every new AI ticket by drafting a failing unit/property test (premortem).
- Keep scorecards fast enough to run on every agent iteration (<1 minute ideal).
- Enrich suites weekly with at least one new hidden/adversarial case per bug found.
- Track coverage deltas and mutation survivors; fix the tests, not the tool.
- Document how to run smoke bots locally so humans can verify before merge.

<!-- Dropped: Hidden/robust checks (merged into Hidden adversarial checks); Unit + property tests (covered in Premortem and Property sections) -->
`;var ce=`# Vibe-coding

The rise of AI coding tools has introduced a new development philosophy: [**vibe-coding**](https://en.wikipedia.org/wiki/Vibe_coding).

Vibe coding is different from AI coding. It's "fully giving in to the vibes..." and "forgetting that the code even exists", i.e., accept-all edits, don\u2019t hand-edit diffs, etc. The goal is to get to a working prototype as fast as possible.

[![What is Vibe Coding?](https://i.ytimg.com/vi_webp/MUEgLWcaXTE/sddefault.webp)](https://youtu.be/MUEgLWcaXTE)

**Ship scrappy first drafts fast**: Focus on getting a working version quickly rather than polished code. AI can generate functional prototypes in minutes, allowing you to validate ideas before investing in refinement.

**Then tighten with deterministic gates**: Once you have a working prototype, add proper testing, code review, and quality assurance. This hybrid approach combines AI's speed with traditional software engineering rigor.

**Embrace the iteration loop**: AI coding tools excel at making incremental changes. Use this to your advantage by continuously refining your application through conversational editing.

This mindset shift recognizes that AI tools are best at getting you 80% of the way quickly, while human expertise and systematic processes handle the final 20% that ensures production quality.

Vibe-coding is not suitable for all scenarios. It works best for prototypes, internal tools, and projects where speed is prioritized over perfection. For mission-critical systems, a more cautious approach is warranted.

[![Vibe coding in prod | Code w/ Claude](https://i.ytimg.com/vi_webp/fHWFF_pnqDk/sddefault.webp)](https://youtu.be/fHWFF_pnqDk)

## AI coding safety

AI coding tools can introduce security risks if not used carefully. Here are some best practices to ensure safe usage:

- **Isolate tools in sandboxes**: Run AI-generated code in containerized environments or dedicated virtual machines. This prevents malicious code from accessing your main system or sensitive data.
- **Use MCP (Model Context Protocol) servers**: Implement MCP servers to create controlled interfaces between AI models and your tools. This provides a secure boundary for tool access and execution.
- **Redact secrets and sensitive data**: Never include API keys, passwords, or personal information in prompts. Use environment variables and secure storage for credentials.
- **Treat repository content as untrusted**: Any README.md, HTML files, or documentation in repositories could contain prompt injection attacks. Review content before processing with AI tools.
- **Require human approval for privileged actions**: Implement confirmation steps for file deletion, system changes, or deployment operations. Never allow AI tools to perform destructive actions automatically.
- **Limit web navigation and shell access**: Use allowlists for external URLs and shell commands. Restrict AI tools to only necessary domains and safe command sets.
- **Review tool execution plans**: Before allowing AI tools to execute complex workflows, review their planned actions. Many tools now provide execution previews for this purpose.

Recent security research has identified vulnerabilities in AI coding assistants, including prompt injection through repository content and arbitrary code execution risks. Stay informed about these issues through security advisories.

- [Google Gemini CLI prompt injection vulnerability](https://cyberscoop.com/google-gemini-cli-prompt-injection-arbitrary-code-execution/)
- [Code execution through deception in AI CLI tools](https://tracebit.com/blog/code-exec-deception-gemini-ai-cli-hijack)
- [Anthropic output styles and safety practices](https://docs.anthropic.com/en/docs/claude-code/output-styles)

Implementing these safety practices ensures that AI coding tools enhance your productivity without compromising security or introducing unnecessary risks to your development environment.
`;import{html as M,render as Et}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var de=(o,e)=>`${o} ${o==1?"mark":"marks"}`+(e===void 0?"":` \xB7 Bonus: ${e} ${e==1?"mark":"marks"}`);function ue(o,e){let i=M`<ol class="mt-3">
    ${o.map(({id:p,title:l,weight:t,bonus:s})=>M`<li><a href="#h${p}">${l}</a> (${de(t,s)})</li>`)}
  </ol>`,c=[M`<h1 class="display-6">Questions</h1>`,i,...o.map(({id:p,title:l,weight:t,bonus:s,bonusMessage:r,question:n,help:a},d)=>(a&&!Array.isArray(a)&&(a=[a]),M`
        <details class="card my-5" data-question="${p}" id="h${p}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${d+1}</span>
            <span class="flex-grow-1">${l} (${de(t,s)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${s===void 0?"":M`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${r||(s?M`Students who attempted it will receive <strong>${s} bonus ${s==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:M`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${a?a.map(u=>M`<div class="card-body border-bottom">${u}</div>`):""}
          <div class="card-body">${n}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${p}">Check</button>
          </div>
        </details>
      `))],m={index:i,questions:c};for(let[p,l]of e)Et(m[l],p)}import{unsafeHTML as qt}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as Lt}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var pe="https://tds.s-anand.net",me=o=>o&&!o.match(/^(https?|mailto):/),$t=new Lt({renderer:{image(o,e,i){return me(o)&&(o=`${pe}/${o}`),`<img src="${o}" alt="${i}" ${e?`title="${e}"`:""} class="img-fluid" loading="lazy">`},link(o,e,i){return me(o)&&(o=`${pe}/${o.endsWith(".md")?`#/${o.replace(/\.md$/,"")}`:o}`),`<a href="${o}" ${e?`title="${e}"`:""} target="_blank">${i}</a>`}}}),O=o=>qt($t.parse(o));async function bi(o,e){let i=[{...await Promise.resolve().then(()=>(_e(),Ge)).then(c=>c.default({user:o,weight:.5})),help:O(ce)},{...await Promise.resolve().then(()=>(Ue(),Me)).then(c=>c.default({user:o,weight:.5}))},{...await Promise.resolve().then(()=>(De(),Be)).then(c=>c.default({user:o,weight:.5})),help:O(re)},{...await Promise.resolve().then(()=>(Je(),Fe)).then(c=>c.default({user:o,weight:.5}))},{...await Promise.resolve().then(()=>(Ke(),Ze)).then(c=>c.default({user:o,weight:.5})),help:O(ae)},{...await Promise.resolve().then(()=>(et(),Qe)).then(c=>c.default({user:o,weight:1}))},{...await Promise.resolve().then(()=>(st(),it)).then(c=>c.default({user:o,weight:2})),help:O(se)},{...await Promise.resolve().then(()=>(at(),nt)).then(c=>c.default({user:o,weight:1}))},{...await Promise.resolve().then(()=>(dt(),ct)).then(c=>c.default({user:o,weight:.5}))},{...await Promise.resolve().then(()=>(mt(),pt)).then(c=>c.default({user:o,weight:1})),help:O(ne)},{...await Promise.resolve().then(()=>(ft(),gt)).then(c=>c.default({user:o,weight:2})),help:O(le)}];return ue(i,e),Object.fromEntries(i.map(({id:c,...m})=>[c,m]))}export{bi as questions};
