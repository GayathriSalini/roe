var Pt=Object.create;var ee=Object.defineProperty;var zt=Object.getOwnPropertyDescriptor;var jt=Object.getOwnPropertyNames;var Rt=Object.getPrototypeOf,Lt=Object.prototype.hasOwnProperty;var I=(s,i)=>()=>(s&&(i=s(s=0)),i);var D=(s,i)=>()=>(i||s((i={exports:{}}).exports,i),i.exports),L=(s,i)=>{for(var t in i)ee(s,t,{get:i[t],enumerable:!0})},Mt=(s,i,t,d)=>{if(i&&typeof i=="object"||typeof i=="function")for(let c of jt(i))!Lt.call(s,c)&&c!==t&&ee(s,c,{get:()=>i[c],enumerable:!(d=zt(i,c))||d.enumerable});return s};var O=(s,i,t)=>(t=s!=null?Pt(Rt(s)):{},Mt(i||!s||!s.__esModule?ee(t,"default",{value:s,enumerable:!0}):t,s));var Ee=D((ke,te)=>{(function(s,i,t){function d(e){var r=this,l=o();r.next=function(){var n=2091639*r.s0+r.c*23283064365386963e-26;return r.s0=r.s1,r.s1=r.s2,r.s2=n-(r.c=n|0)},r.c=1,r.s0=l(" "),r.s1=l(" "),r.s2=l(" "),r.s0-=l(e),r.s0<0&&(r.s0+=1),r.s1-=l(e),r.s1<0&&(r.s1+=1),r.s2-=l(e),r.s2<0&&(r.s2+=1),l=null}function c(e,r){return r.c=e.c,r.s0=e.s0,r.s1=e.s1,r.s2=e.s2,r}function u(e,r){var l=new d(e),n=r&&r.state,a=l.next;return a.int32=function(){return l.next()*4294967296|0},a.double=function(){return a()+(a()*2097152|0)*11102230246251565e-32},a.quick=a,n&&(typeof n=="object"&&c(n,l),a.state=function(){return c(l,{})}),a}function o(){var e=4022871197,r=function(l){l=String(l);for(var n=0;n<l.length;n++){e+=l.charCodeAt(n);var a=.02519603282416938*e;e=a>>>0,a-=e,a*=e,e=a>>>0,a-=e,e+=a*4294967296}return(e>>>0)*23283064365386963e-26};return r}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.alea=u})(ke,typeof te=="object"&&te,typeof define=="function"&&define)});var Ce=D((Ae,ae)=>{(function(s,i,t){function d(o){var e=this,r="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var n=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^n^n>>>8},o===(o|0)?e.x=o:r+=o;for(var l=0;l<r.length+64;l++)e.x^=r.charCodeAt(l)|0,e.next()}function c(o,e){return e.x=o.x,e.y=o.y,e.z=o.z,e.w=o.w,e}function u(o,e){var r=new d(o),l=e&&e.state,n=function(){return(r.next()>>>0)/4294967296};return n.double=function(){do var a=r.next()>>>11,p=(r.next()>>>0)/4294967296,f=(a+p)/(1<<21);while(f===0);return f},n.int32=r.next,n.quick=n,l&&(typeof l=="object"&&c(l,r),n.state=function(){return c(r,{})}),n}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xor128=u})(Ae,typeof ae=="object"&&ae,typeof define=="function"&&define)});var Pe=D((Ie,re)=>{(function(s,i,t){function d(o){var e=this,r="";e.next=function(){var n=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^(n^n<<1))|0},e.x=0,e.y=0,e.z=0,e.w=0,e.v=0,o===(o|0)?e.x=o:r+=o;for(var l=0;l<r.length+64;l++)e.x^=r.charCodeAt(l)|0,l==r.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function c(o,e){return e.x=o.x,e.y=o.y,e.z=o.z,e.w=o.w,e.v=o.v,e.d=o.d,e}function u(o,e){var r=new d(o),l=e&&e.state,n=function(){return(r.next()>>>0)/4294967296};return n.double=function(){do var a=r.next()>>>11,p=(r.next()>>>0)/4294967296,f=(a+p)/(1<<21);while(f===0);return f},n.int32=r.next,n.quick=n,l&&(typeof l=="object"&&c(l,r),n.state=function(){return c(r,{})}),n}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xorwow=u})(Ie,typeof re=="object"&&re,typeof define=="function"&&define)});var je=D((ze,oe)=>{(function(s,i,t){function d(o){var e=this;e.next=function(){var l=e.x,n=e.i,a,p,f;return a=l[n],a^=a>>>7,p=a^a<<24,a=l[n+1&7],p^=a^a>>>10,a=l[n+3&7],p^=a^a>>>3,a=l[n+4&7],p^=a^a<<7,a=l[n+7&7],a=a^a<<13,p^=a^a<<9,l[n]=p,e.i=n+1&7,p};function r(l,n){var a,p,f=[];if(n===(n|0))p=f[0]=n;else for(n=""+n,a=0;a<n.length;++a)f[a&7]=f[a&7]<<15^n.charCodeAt(a)+f[a+1&7]<<13;for(;f.length<8;)f.push(0);for(a=0;a<8&&f[a]===0;++a);for(a==8?p=f[7]=-1:p=f[a],l.x=f,l.i=0,a=256;a>0;--a)l.next()}r(e,o)}function c(o,e){return e.x=o.x.slice(),e.i=o.i,e}function u(o,e){o==null&&(o=+new Date);var r=new d(o),l=e&&e.state,n=function(){return(r.next()>>>0)/4294967296};return n.double=function(){do var a=r.next()>>>11,p=(r.next()>>>0)/4294967296,f=(a+p)/(1<<21);while(f===0);return f},n.int32=r.next,n.quick=n,l&&(l.x&&c(l,r),n.state=function(){return c(r,{})}),n}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xorshift7=u})(ze,typeof oe=="object"&&oe,typeof define=="function"&&define)});var Le=D((Re,ne)=>{(function(s,i,t){function d(o){var e=this;e.next=function(){var l=e.w,n=e.X,a=e.i,p,f;return e.w=l=l+1640531527|0,f=n[a+34&127],p=n[a=a+1&127],f^=f<<13,p^=p<<17,f^=f>>>15,p^=p>>>12,f=n[a]=f^p,e.i=a,f+(l^l>>>16)|0};function r(l,n){var a,p,f,g,b,m=[],w=128;for(n===(n|0)?(p=n,n=null):(n=n+"\0",p=0,w=Math.max(w,n.length)),f=0,g=-32;g<w;++g)n&&(p^=n.charCodeAt((g+32)%n.length)),g===0&&(b=p),p^=p<<10,p^=p>>>15,p^=p<<4,p^=p>>>13,g>=0&&(b=b+1640531527|0,a=m[g&127]^=p+b,f=a==0?f+1:0);for(f>=128&&(m[(n&&n.length||0)&127]=-1),f=127,g=512;g>0;--g)p=m[f+34&127],a=m[f=f+1&127],p^=p<<13,a^=a<<17,p^=p>>>15,a^=a>>>12,m[f]=p^a;l.w=b,l.X=m,l.i=f}r(e,o)}function c(o,e){return e.i=o.i,e.w=o.w,e.X=o.X.slice(),e}function u(o,e){o==null&&(o=+new Date);var r=new d(o),l=e&&e.state,n=function(){return(r.next()>>>0)/4294967296};return n.double=function(){do var a=r.next()>>>11,p=(r.next()>>>0)/4294967296,f=(a+p)/(1<<21);while(f===0);return f},n.int32=r.next,n.quick=n,l&&(l.X&&c(l,r),n.state=function(){return c(r,{})}),n}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.xor4096=u})(Re,typeof ne=="object"&&ne,typeof define=="function"&&define)});var Oe=D((Me,se)=>{(function(s,i,t){function d(o){var e=this,r="";e.next=function(){var n=e.b,a=e.c,p=e.d,f=e.a;return n=n<<25^n>>>7^a,a=a-p|0,p=p<<24^p>>>8^f,f=f-n|0,e.b=n=n<<20^n>>>12^a,e.c=a=a-p|0,e.d=p<<16^a>>>16^f,e.a=f-n|0},e.a=0,e.b=0,e.c=-1640531527,e.d=1367130551,o===Math.floor(o)?(e.a=o/4294967296|0,e.b=o|0):r+=o;for(var l=0;l<r.length+20;l++)e.b^=r.charCodeAt(l)|0,e.next()}function c(o,e){return e.a=o.a,e.b=o.b,e.c=o.c,e.d=o.d,e}function u(o,e){var r=new d(o),l=e&&e.state,n=function(){return(r.next()>>>0)/4294967296};return n.double=function(){do var a=r.next()>>>11,p=(r.next()>>>0)/4294967296,f=(a+p)/(1<<21);while(f===0);return f},n.int32=r.next,n.quick=n,l&&(typeof l=="object"&&c(l,r),n.state=function(){return c(r,{})}),n}i&&i.exports?i.exports=u:t&&t.amd?t(function(){return u}):this.tychei=u})(Me,typeof se=="object"&&se,typeof define=="function"&&define)});var _e=D(()=>{});var He=D((De,K)=>{(function(s,i,t){var d=256,c=6,u=52,o="random",e=t.pow(d,c),r=t.pow(2,u),l=r*2,n=d-1,a;function p(y,h,A){var q=[];h=h==!0?{entropy:!0}:h||{};var x=m(b(h.entropy?[y,T(i)]:y??w(),3),q),C=new f(q),z=function(){for(var v=C.g(c),S=e,k=0;v<r;)v=(v+k)*d,S*=d,k=C.g(1);for(;v>=l;)v/=2,S/=2,k>>>=1;return(v+k)/S};return z.int32=function(){return C.g(4)|0},z.quick=function(){return C.g(4)/4294967296},z.double=z,m(T(C.S),i),(h.pass||A||function(v,S,k,P){return P&&(P.S&&g(P,C),v.state=function(){return g(C,{})}),k?(t[o]=v,S):v})(z,x,"global"in h?h.global:this==t,h.state)}function f(y){var h,A=y.length,q=this,x=0,C=q.i=q.j=0,z=q.S=[];for(A||(y=[A++]);x<d;)z[x]=x++;for(x=0;x<d;x++)z[x]=z[C=n&C+y[x%A]+(h=z[x])],z[C]=h;(q.g=function(v){for(var S,k=0,P=q.i,j=q.j,J=q.S;v--;)S=J[P=n&P+1],k=k*d+J[n&(J[P]=J[j=n&j+S])+(J[j]=S)];return q.i=P,q.j=j,k})(d)}function g(y,h){return h.i=y.i,h.j=y.j,h.S=y.S.slice(),h}function b(y,h){var A=[],q=typeof y,x;if(h&&q=="object")for(x in y)try{A.push(b(y[x],h-1))}catch{}return A.length?A:q=="string"?y:y+"\0"}function m(y,h){for(var A=y+"",q,x=0;x<A.length;)h[n&x]=n&(q^=h[n&x]*19)+A.charCodeAt(x++);return T(h)}function w(){try{var y;return a&&(y=a.randomBytes)?y=y(d):(y=new Uint8Array(d),(s.crypto||s.msCrypto).getRandomValues(y)),T(y)}catch{var h=s.navigator,A=h&&h.plugins;return[+new Date,s,A,s.screen,T(i)]}}function T(y){return String.fromCharCode.apply(0,y)}if(m(t.random(),i),typeof K=="object"&&K.exports){K.exports=p;try{a=_e()}catch{}}else typeof define=="function"&&define.amd?define(function(){return p}):t["seed"+o]=p})(typeof self<"u"?self:De,[],Math)});var M=D((hr,Ne)=>{var Qt=Ee(),Zt=Ce(),ea=Pe(),ta=je(),aa=Le(),ra=Oe(),U=He();U.alea=Qt;U.xor128=Zt;U.xorwow=ea;U.xorshift7=ta;U.xor4096=aa;U.tychei=ra;Ne.exports=U});function _(s,i){let t=URL.createObjectURL(s),d=document.createElement("a");d.href=t,d.download=i,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(t)}var G=I(()=>{"use strict"});var $e,E,oa,H=I(()=>{"use strict";$e=(s,i,t)=>oa([...s],t).slice(0,i),E=(s,i)=>s[Math.floor(i()*s.length)],oa=function(s,i){for(let t=s.length-1;t>0;t--){let d=Math.floor(i()*(t+1));[s[t],s[d]]=[s[d],s[t]]}return s}});var Ue={};L(Ue,{default:()=>sa});import{html as na}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import*as B from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function sa({user:s,weight:i=1}){let t="q-clean-up-excel-sales-data",d="Clean up Excel sales data",c=(0,Fe.default)(`${s.email}#${t}`),u=["John Doe","Jane Smith","Alice Johnson","Bob Brown","Charlie Davis","Eve Wilson","Frank Thomas"],o={US:["USA","U.S.A","United States"],AE:["UAE","U.A.E","United Arab Emirates"],UK:["U.K","United Kingdom"],IN:["Ind","IND","India"],BR:["BRA","Bra","Brazil"],FR:["Fra","FRA","France"]},e=Object.keys(o),r=["Alpha","Beta","Gamma","Delta","Epsilon","Zeta","Eta","Theta","Iota","Kappa"],l=[],n=[["TransactionID","Customer Name","Country","Date","Product/Code","Sales","Cost"]];function a(v,S){return new Date(v.getTime()+c()*(S.getTime()-v.getTime()))}function p(v){if(c()<.5){let S=String(v.getMonth()+1).padStart(2,"0"),k=String(v.getDate()).padStart(2,"0");return`${S}-${k}-${v.getFullYear()}`}else{let S=String(v.getMonth()+1).padStart(2,"0"),k=String(v.getDate()).padStart(2,"0");return`${v.getFullYear()}/${S}/${k}`}}let f=v=>" ".repeat(Math.floor(c()*4))+v+" ".repeat(Math.floor(c()*4));for(let v=1;v<=1e3;v++){let S=Math.floor(c()*9901)+100,k=c()<.1,P=k?S*.5:Math.floor(c()*4951)+50,j={TransactionID:v,"Customer Name":E(u,c),Country:E(e,c),Date:a(new Date(2022,0,1),new Date(2023,11,31)),Product:E(r,c),Sales:S,Cost:P};l.push(j),n.push([String(j.TransactionID).padStart(4,"0"),f(j["Customer Name"]),c()<.3?j.Country:E(o[j.Country],c),p(j.Date),j.Product+"/"+c().toString(36).substr(2,6),f(String(j.Sales))+" USD",k?"":j.Cost+" USD"])}let g=B.utils.book_new(),b=B.utils.aoa_to_sheet(n);B.utils.book_append_sheet(g,b,"RawData");let m=B.write(g,{bookType:"xlsx",type:"array"}),w=new Blob([m],{type:"application/octet-stream"}),T=E(e,c),y=E(r,c),h=a(new Date(2022,0,1),new Date(2023,11,31)),A=l.filter(v=>v.Country===T&&v.Product===y&&v.Date<=h).reduce((v,S)=>v+S.Sales,0),q=l.filter(v=>v.Country===T&&v.Product===y&&v.Date<=h).reduce((v,S)=>v+S.Cost,0),x=(A-q)/A,C=async v=>{if(v==null)throw new Error("Answer is required. Please enter the margin as a number or percentage.");let S;if(typeof v=="string"){let k=v.trim();if(k.endsWith("%")){let P=parseFloat(k.slice(0,-1));if(!Number.isFinite(P))throw new Error("Answer must be a numeric percentage (e.g. 12.34%) or decimal (e.g. 0.1234)");S=P/100}else{let P=parseFloat(k);if(!Number.isFinite(P))throw new Error("Answer must be a numeric percentage (e.g. 12.34%) or decimal (e.g. 0.1234)");S=P}}else if(typeof v=="number")S=v;else throw new Error("Answer must be a number or a numeric string (optionally ending with '%')");if(!Number.isFinite(S))throw new Error("Answer must be a finite number");if(Math.abs(S-x)>1e-4)throw new Error("Incorrect answer");return!0},z=na`
    <h2 id="improving-sales-data-accuracy-for-retailwise-inc-">Improving Sales Data Accuracy for RetailWise Inc.</h2>
    <p>
      <strong>RetailWise Inc.</strong> is a retail analytics firm that supports companies in optimizing their pricing,
      margins, and inventory decisions. Their reports depend on accurate historical sales data, but legacy data sources
      are often messy. Recently, RetailWise received an Excel sheet containing 1,000 transaction records that were
      generated from scanned receipts. Due to OCR inconsistencies and legacy formatting issues, the data in the Excel
      sheet is not clean.
    </p>
    <p>The Excel file has these columns, and they are messy:</p>
    <ul>
      <li><strong>Customer Name</strong>: Contains leading/trailing spaces.</li>
      <li>
        <strong>Country</strong>: Uses inconsistent representations. Instead of 2-letter abbreviations, it also contains
        other values like &quot;USA&quot; vs. &quot;US&quot;, &quot;UK&quot; vs. &quot;U.K&quot;, &quot;Fra&quot; for
        France, &quot;Bra&quot; for Brazil, &quot;Ind&quot; for India.
      </li>
      <li><strong>Date</strong>: Uses mixed formats like &quot;MM-DD-YYYY&quot;, &quot;YYYY/MM/DD&quot;, etc.</li>
      <li>
        <strong>Product</strong>: Includes a product name followed by a slash and a random code (e.g.,
        &quot;Theta/5x01vd&quot;). Only the product name part (before the slash) is relevant.
      </li>
      <li>
        <strong>Sales and Cost</strong>: Contain extra spaces and the currency string (&quot;USD&quot;). In some rows,
        the Cost field is missing. When the cost is missing, it should be treated as 50% of the Sales value.
      </li>
      <li>
        <strong>TransactionID</strong>: Though formatted as four-digit numbers, this field may have inconsistent
        spacing.
      </li>
    </ul>
    <h3 id="-your-task-"><strong>Your Task</strong></h3>
    <p>
      You need to clean this Excel data and calculate the total margin for all transactions that satisfy the following
      criteria:
    </p>
    <ul>
      <li>
        <strong>Time Filter:</strong> Sales that occurred up to and including a specified date
        (<strong>${h}</strong>).
      </li>
      <li>
        <strong>Product Filter:</strong> Transactions for a specific product (<strong>${y}</strong>). (Use only
        the product name before the slash.)
      </li>
      <li>
        <strong>Country Filter:</strong> Transactions from a specific country (<strong>${T}</strong>), after
        standardizing the country names.
      </li>
    </ul>
    <p>The <strong>total margin</strong> is defined as:</p>
    <p>
      <math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
        <semantics>
          <mrow>
            <mtext>Total&nbsp;Margin</mtext>
            <mo>=</mo>
            <mfrac>
              <mrow>
                <mtext>Total&nbsp;Sales</mtext>
                <mo>−</mo>
                <mtext>Total&nbsp;Cost</mtext>
              </mrow>
              <mtext>Total&nbsp;Sales</mtext>
            </mfrac>
          </mrow>
          <annotation encoding="application/x-tex">
            ext{Total Margin} = rac{ ext{Total Sales} - ext{Total Cost}}{ ext{Total Sales}}
          </annotation>
        </semantics>
      </math>
    </p>
    <p>Your solution should address the following challenges:</p>
    <ol>
      <li>
        <strong>Trim and Normalize Strings:</strong> Remove extra spaces from the <strong>Customer Name</strong> and
        <strong>Country</strong> fields. Map inconsistent country names (e.g., &quot;USA&quot;, &quot;U.S.A&quot;,
        &quot;US&quot;) to a standardized format.
      </li>
      <li>
        <strong>Standardize Date Formats:</strong> Detect and convert dates from &quot;MM-DD-YYYY&quot; and
        &quot;YYYY/MM/DD&quot; into a consistent date format (e.g., ISO 8601).
      </li>
      <li>
        <strong>Extract the Product Name:</strong> From the <strong>Product</strong> field, extract the portion before
        the slash (e.g., extract &quot;Theta&quot; from &quot;Theta/5x01vd&quot;).
      </li>
      <li>
        <strong>Clean and Convert Sales and Cost:</strong> Remove the &quot;USD&quot; text and extra spaces from the
        <strong>Sales</strong> and <strong>Cost</strong> fields. Convert these fields to numerical values. Handle
        missing Cost values appropriately (50% of Sales).
      </li>
      <li>
        <strong>Filter the Data:</strong> Include only transactions up to and including <strong>${h}</strong>,
        matching product <strong>${y}</strong>, and country <strong>${T}</strong>.
      </li>
      <li>
        <strong>Calculate the Margin:</strong> Sum the Sales and Cost for the filtered transactions. Compute the overall
        margin using the formula provided.
      </li>
    </ol>
    <p>By cleaning the data and calculating accurate margins, RetailWise Inc. can:</p>
    <ul>
      <li>
        <strong>Improve Decision Making:</strong> Provide clients with reliable margin analyses to optimize pricing and
        inventory.
      </li>
      <li>
        <strong>Enhance Reporting:</strong> Ensure historical data is consistent and accurate, boosting stakeholder
        confidence.
      </li>
      <li>
        <strong>Streamline Operations:</strong> Reduce the manual effort needed to clean data from legacy sources.
      </li>
    </ul>

    <div class="mb-3">
      <p>
        Download the Sales Excel file:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>_(w,`${t}.xlsx`)}>
          ${t}.xlsx
        </button>
      </p>
      <label for="${t}" class="form-label">
        What is the total margin for transactions before <strong>${h}</strong> for <strong>${y}</strong> sold
        in <strong>${T}</strong> (which may be spelt in different ways)?
      </label>
      <input class="form-control" id="${t}" name="${t}" required />
      <p class="text-muted">You can enter the margin as a percentage (e.g. 12.34%) or a decimal (e.g. 0.1234).</p>
    </div>
  `;return{id:t,title:d,weight:i,question:z,answer:C}}var Fe,Ge=I(()=>{"use strict";Fe=O(M(),1);G();H()});var Je={};L(Je,{default:()=>da});import{en as ia,Faker as la}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as ca}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function da({user:s,weight:i=1}){let t="q-clean-up-student-marks",d="Clean up student marks",c=(0,Be.default)(`${s.email}#${t}`),u=new la({locale:[ia],seed:Math.round(c()*1e6)}),o=a=>" ".repeat(Math.floor(c()*a)),e=[...new Set(Array.from({length:Math.floor(c()*200)},()=>u.string.alphanumeric({length:10,casing:"upper"})))],r=Array.from({length:1e4},()=>{let a=u.person.fullName(),p=E(e,c),f=Math.floor(c()*100),g=c()<.5?":":"";return`${o(2)}${a}${o(3)}-${o(2)}${p}${o(2)}${g}${o(1)}${g}Marks${o(2)}${f}
`}).join(`
`.repeat(1+Math.floor(c()*2))),l=e.length,n=ca`
    <div class="mb-3">
      <h2 id="streamlining-student-records-for-edutrack">Streamlining Student Records for EduTrack</h2>
      <p>
        <strong>EduTrack Systems</strong> is a leading provider of educational management software that helps schools
        and universities maintain accurate and up-to-date student records. EduTrack&#39;s platform is used by
        administrators to monitor academic performance, manage enrollment, and generate reports for compliance and
        strategic planning.
      </p>
      <p>
        In many educational institutions, student data is collected from multiple sources—such as handwritten forms,
        scanned documents, and digital submissions—which can lead to duplicate records. These duplicates cause
        inefficiencies in reporting and can lead to incorrect decision-making when it comes to resource allocation,
        student support, and performance analysis.
      </p>
      <p>
        Recently, EduTrack received a text file containing student exam results that were processed through Optical
        Character Recognition (OCR) from legacy documents. The file is formatted with lines structured as follows:
      </p>
      <p>NAME STUDENT ID Marks MARKS</p>
      <pre><code> Alice  - A293:Marks 32

Bob - BD29DMarks 53

Charlie - XF28:Marks40
</code></pre>
      <p>
        The data spans multiple subjects and time periods. The file will contain duplicate entries for the same student
        (identified by the second field), and it is crucial to count only unique students for accurate reporting.
      </p>
      <h2 id="your-task">Your Task</h2>
      <p>
        As a data analyst at EduTrack Systems, your task is to process this text file and determine the number of unique
        students based on their student IDs. This deduplication is essential to:
      </p>
      <ul>
        <li>
          <strong>Ensure Accurate Reporting:</strong> Avoid inflated counts in enrollment and performance reports.
        </li>
        <li>
          <strong>Improve Data Quality:</strong> Clean the dataset for further analytics, such as tracking academic
          progress or resource allocation.
        </li>
        <li>
          <strong>Optimize Administrative Processes:</strong> Provide administrators with reliable data to support
          decision-making.
        </li>
      </ul>
      <p>You need to do the following:</p>
      <ol>
        <li>
          <strong>Data Extraction:</strong> Read the text file line by line. Parse each line to extract the student ID.
        </li>
        <li><strong>Deduplication:</strong> Remove duplicates from the student ID list.</li>
        <li><strong>Reporting:</strong> Count the number of unique student IDs present in the file.</li>
      </ol>
      <p>By accurately identifying the number of unique students, EduTrack Systems will:</p>
      <ul>
        <li>
          <strong>Enhance Data Integrity:</strong> Ensure that subsequent analyses and reports reflect the true number
          of individual students.
        </li>
        <li>
          <strong>Reduce Administrative Errors:</strong> Minimize the risk of misinformed decisions that can arise from
          duplicate entries.
        </li>
        <li>
          <strong>Streamline Resource Allocation:</strong> Provide accurate student counts for budgeting, staffing, and
          planning academic programs.
        </li>
        <li>
          <strong>Improve Compliance Reporting:</strong> Ensure adherence to regulatory requirements by maintaining
          precise student records.
        </li>
      </ul>

      <p>
        Download the text file with student marks
        <button
          class="btn btn-sm btn-outline-primary"
          type="button"
          @click=${()=>_(new Blob([r],{type:"text/plain"}),`${t}.txt`)}
        >
          ${t}.txt
        </button>
      </p>

      <label for="${t}" class="form-label"> How many unique students are there in the file? </label>
      <input class="form-control" id="${t}" name="${t}" type="number" required />
    </div>
  `;return{id:t,title:d,weight:i,question:n,answer:l}}var Be,We=I(()=>{"use strict";Be=O(M(),1);G();H()});async function Y(s){let t=new TextEncoder().encode(s),d=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(d)).map(o=>o.toString(16).padStart(2,"0")).join("")}function Ke(s){return s.replace(/[a-zA-Z]/g,i=>String.fromCharCode(i.charCodeAt(0)+(i.toLowerCase()<"n"?13:-13)))}var V=I(()=>{"use strict"});var Ve={};L(Ve,{default:()=>pa});import{html as ua}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function pa({user:s,weight:i=1}){let t="q-apache-log-requests",d="Apache log requests",c=(0,Ye.default)(`${s.email}#${t}`),{folder:u,startHour:o,endHour:e,weekday:r,expected:l}=E(ga,c),n=async p=>{if(await Y(p)!==l)throw new Error("Incorrect answer");return!0},a=ua`
    <div class="mb-3">
      <h2 id="peak-usage-analysis-for-regional-content">Peak Usage Analysis for Regional Content</h2>
      <p>
        <strong>s-anand.net</strong> is a personal website that had region-specific music content. One of the site&#39;s
        key sections is <strong>${u}</strong>, which hosts music files and is especially popular among the local
        audience. The website is powered by robust Apache web servers that record detailed access logs. These logs are
        essential for understanding user behavior, server load, and content engagement.
      </p>
      <p>
        The author noticed unusual traffic patterns during weekend evenings. To better tailor their content and optimize
        server resources, they need to know precisely how many successful requests are made to the
        <strong>${u}</strong> section during peak hours on ${r}. Specifically, they are interested in:
      </p>
      <ul>
        <li>
          <strong>Time Window:</strong> From <strong>${o}</strong> until before <strong>${e}</strong>.
        </li>
        <li><strong>Request Type:</strong> Only <strong>GET</strong> requests.</li>
        <li>
          <strong>Success Criteria:</strong> Requests that return HTTP status codes between
          <strong>200 and 299</strong>.
        </li>
        <li>
          <strong>Data Source:</strong> The logs for May 2024 stored in a GZipped Apache log file containing 258,074
          rows.
        </li>
      </ul>
      <p>The challenge is further complicated by the nature of the log file:</p>
      <ul>
        <li>The logs are recorded in the GMT-0500 timezone.</li>
        <li>
          The file format is non-standard in that fields are separated by spaces, with most fields quoted by double
          quotes, except the <strong>Time</strong> field.
        </li>
        <li>Some lines have minor formatting issues (41 rows have unique quoting due to how quotes are escaped).</li>
      </ul>
      <h3 id="your-task">Your Task</h3>
      <p>
        As a data analyst, you are tasked with determining how many <strong>successful GET requests</strong> for pages
        under <strong>${u}</strong> were made on ${r} between <strong>${o}</strong> and
        <strong>${e}</strong> during May 2024. This metric will help:
      </p>
      <ul>
        <li>
          <strong>Scale Resources:</strong> Ensure that servers can handle the peak load during these critical hours.
        </li>
        <li>
          <strong>Content Planning:</strong> Determine the popularity of regional content to decide on future content
          investments.
        </li>
        <li><strong>Marketing Insights:</strong> Tailor promotional strategies for peak usage times.</li>
      </ul>
      <p>
        This
        <a href="https://drive.google.com/file/d/1xLx-odohCtdPYbpOTui23upsCSzMBlpN/view">GZipped Apache log file</a>
        (61MB) has 258,074 rows. Each row is an Apache web log entry for the site
        <a href="https://s-anand.net/">s-anand.net</a> in May 2024.
      </p>
      <p>Each row has these fields:</p>
      <ul>
        <li><strong>IP</strong>: The IP address of the visitor</li>
        <li><strong>Remote logname</strong>: The remote logname of the visitor. Typically &quot;-&quot;</li>
        <li><strong>Remote user</strong>: The remote user of the visitor. Typically &quot;-&quot;</li>
        <li>
          <strong>Time</strong>: The time of the visit. E.g. <strong>[01/May/2024:00:00:00 +0000]</strong>. Not that
          <strong>this is not quoted</strong> and you need to handle this.
        </li>
        <li>
          <strong>Request</strong>: The request made by the visitor. E.g. <strong>GET /blog/ HTTP/1.1</strong>. It has 3
          space-separated parts, namely (a) <strong>Method</strong>: The HTTP method. E.g. <strong>GET</strong> (b)
          <strong>URL</strong>: The URL visited. E.g. <strong>/blog/</strong> (c) <strong>Protocol</strong>: The HTTP
          protocol. E.g. <strong>HTTP/1.1</strong>
        </li>
        <li>
          <strong>Status</strong>: The HTTP status code. If <strong>200 &lt;= Status &lt; 300</strong> it is a
          successful request
        </li>
        <li><strong>Size</strong>: The size of the response in bytes. E.g. <strong>1234</strong></li>
        <li>
          <strong>Referer</strong>: The referer URL. E.g.
          <strong><a href="https://s-anand.net/">https://s-anand.net/</a></strong>
        </li>
        <li><strong>User agent</strong>: The browser used. This will contain spaces and might have escaped quotes.</li>
        <li><strong>Vhost</strong>: The virtual host. E.g. <strong>s-anand.net</strong></li>
        <li><strong>Server</strong>: The IP address of the server.</li>
      </ul>
      <p>
        The fields are separated by spaces and quoted by double quotes (<strong>&quot;</strong>). Unlike CSV files,
        quoted fields are escaped via <strong>\\&quot;</strong> and not <strong>&quot;&quot;</strong>. (This impacts 41
        rows.)
      </p>
      <p>All data is in the GMT-0500 timezone and the questions are based in this same timezone.</p>
      <p>By determining the number of successful GET requests under the defined conditions, we'll be able to:</p>
      <ul>
        <li>
          <strong>Optimize Infrastructure:</strong> Scale server resources effectively during peak traffic times,
          reducing downtime and improving user experience.
        </li>
        <li>
          <strong>Strategize Content Delivery:</strong> Identify popular content segments and adjust digital content
          strategies to better serve the audience.
        </li>
        <li>
          <strong>Improve Marketing Efforts:</strong> Focus marketing initiatives on peak usage windows to maximize
          engagement and conversion.
        </li>
      </ul>

      <label for="${t}" class="form-label">
        What is the number of successful GET requests for pages under <strong>/${u}/</strong> from
        <strong>${o}:00</strong> until before <strong>${e}:00</strong> on ${r}s?
      </label>
      <input class="form-control" id="${t}" name="${t}" type="number" required />
    </div>
  `;return{id:t,title:d,weight:i,question:a,answer:n}}var Ye,ga,Xe=I(()=>{"use strict";Ye=O(M(),1);V();H();ga=[{folder:"tamilmp3",startHour:3,endHour:20,weekday:"Friday",expected:"d80eae6e96d148b3b2abbbc6760077b66c4ea071f847dab573d507a32c4d99a5"},{folder:"telugu",startHour:5,endHour:10,weekday:"Sunday",expected:"5f9c4ab08cac7457e9111a30e4664920607ea2c115a1433d7be98e97e64244ca"},{folder:"hindi",startHour:12,endHour:22,weekday:"Monday",expected:"2811745d7b8d8874f6e653d176cefdd19e05e920ce389b9b7e83e5b2dfa546c7"},{folder:"tamilmp3",startHour:18,endHour:21,weekday:"Monday",expected:"b7a56873cd771f2c446d369b649430b65a756ba278ff97ec81bb6f55b2e73569"},{folder:"telugu",startHour:11,endHour:15,weekday:"Saturday",expected:"59e19706d51d39f66711c2653cd7eb1291c94d9b55eb14bda74ce4dc636d015a"},{folder:"tamilmp3",startHour:1,endHour:5,weekday:"Tuesday",expected:"624b60c58c9d8bfb6ff1886c2fd605d2adeb6ea4da576068201b6c6958ce93f4"},{folder:"malayalammp3",startHour:10,endHour:17,weekday:"Saturday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"hindi",startHour:20,endHour:23,weekday:"Thursday",expected:"80c3cd40fa35f9088b8741bd8be6153de05f661cfeeb4625ffbf5f4a6c3c02c4"},{folder:"malayalammp3",startHour:0,endHour:15,weekday:"Thursday",expected:"31489056e0916d59fe3add79e63f095af3ffb81604691f21cad442a85c7be617"},{folder:"telugu",startHour:10,endHour:15,weekday:"Friday",expected:"ff5a1ae012afa5d4c889c50ad427aaf545d31a4fac04ffc1c4d03d403ba4250a"},{folder:"tamilmp3",startHour:20,endHour:23,weekday:"Monday",expected:"535fa30d7e25dd8a49f1536779734ec8286108d115da5045d77f3b4185d8f790"},{folder:"hindi",startHour:15,endHour:21,weekday:"Tuesday",expected:"620c9c332101a5bae955c66ae72268fbcd3972766179522c8deede6a249addb7"},{folder:"tamil",startHour:7,endHour:9,weekday:"Thursday",expected:"3e1e967e9b793e908f8eae83c74dba9bcccce6a5535b4b462bd9994537bfe15c"},{folder:"kannadamp3",startHour:10,endHour:23,weekday:"Thursday",expected:"4fc82b26aecb47d2868c4efbe3581732a3e7cbcc6c2efb32062c08170a05eeb8"},{folder:"blog",startHour:19,endHour:22,weekday:"Friday",expected:"a4e00d7e6aa82111575438c5e5d3e63269d4c475c718b2389f6d02932c47f8a6"},{folder:"carnatic",startHour:18,endHour:20,weekday:"Monday",expected:"3fdba35f04dc8c462986c992bcf875546257113072a909c162f7e470e581e278"},{folder:"carnatic",startHour:20,endHour:23,weekday:"Thursday",expected:"7a61b53701befdae0eeeffaecc73f14e20b537bb0f8b91ad7c2936dc63562b25"},{folder:"blog",startHour:14,endHour:17,weekday:"Sunday",expected:"8b496bf96bbcc9e5ac11c068b6cfb00c32f9d163bb8a3d5af107217499de997a"},{folder:"hindi",startHour:10,endHour:20,weekday:"Friday",expected:"e7866fdc6672f827c76f6124ca3eeaff44aff8b7caf4ee1469b2ab887e7e7875"},{folder:"carnatic",startHour:17,endHour:21,weekday:"Saturday",expected:"9f14025af0065b30e47e23ebb3b491d39ae8ed17d33739e5ff3827ffb3634953"},{folder:"telugu",startHour:14,endHour:21,weekday:"Friday",expected:"031b4af5197ec30a926f48cf40e11a7dbc470048a21e4003b7a3c07c5dab1baa"},{folder:"hindi",startHour:3,endHour:8,weekday:"Wednesday",expected:"4a8596a7790b5ca9e067da401c018b3206befbcf95c38121854d1a0158e7678a"},{folder:"hindimp3",startHour:18,endHour:22,weekday:"Thursday",expected:"482d9673cfee5de391f97fde4d1c84f9f8d6f2cf0784fcffb958b4032de7236c"},{folder:"kannada",startHour:14,endHour:22,weekday:"Wednesday",expected:"71ee45a3c0db9a9865f7313dd3372cf60dca6479d46261f3542eb9346e4a04d6"},{folder:"kannada",startHour:5,endHour:14,weekday:"Sunday",expected:"81b8a03f97e8787c53fe1a86bda042b6f0de9b0ec9c09357e107c99ba4d6948a"},{folder:"blog",startHour:1,endHour:15,weekday:"Monday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"hindimp3",startHour:17,endHour:20,weekday:"Tuesday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"malayalam",startHour:0,endHour:6,weekday:"Wednesday",expected:"670671cd97404156226e507973f2ab8330d3022ca96e0c93bdbdb320c41adcaf"},{folder:"telugu",startHour:13,endHour:23,weekday:"Sunday",expected:"71ee45a3c0db9a9865f7313dd3372cf60dca6479d46261f3542eb9346e4a04d6"},{folder:"carnatic",startHour:7,endHour:14,weekday:"Wednesday",expected:"a21855da08cb102d1d217c53dc5824a3a795c1c1a44e971bf01ab9da3a2acbbf"},{folder:"telugu",startHour:3,endHour:11,weekday:"Monday",expected:"d59eced1ded07f84c145592f65bdf854358e009c5cd705f5215bf18697fed103"},{folder:"kannada",startHour:14,endHour:19,weekday:"Tuesday",expected:"580811fa95269f3ecd4f22d176e079d36093573680b6ef66fa341e687a15b5da"},{folder:"tamilmp3",startHour:13,endHour:23,weekday:"Sunday",expected:"3d914f9348c9cc0ff8a79716700b9fcd4d2f3e711608004eb8f138bcba7f14d9"},{folder:"telugu",startHour:16,endHour:23,weekday:"Tuesday",expected:"050a010ce24d0896056e9a36a1940738d38f469d644b3682cfcc47569739c525"},{folder:"tamilmp3",startHour:10,endHour:15,weekday:"Sunday",expected:"b7a56873cd771f2c446d369b649430b65a756ba278ff97ec81bb6f55b2e73569"},{folder:"malayalammp3",startHour:20,endHour:23,weekday:"Saturday",expected:"40f8d6d22b99ea3388538fd60bbf532256434b0eac401df1d9a2bdbb29354ae8"},{folder:"telugu",startHour:11,endHour:20,weekday:"Monday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"malayalammp3",startHour:15,endHour:22,weekday:"Saturday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"tamilmp3",startHour:5,endHour:17,weekday:"Monday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"tamil",startHour:5,endHour:11,weekday:"Tuesday",expected:"d6f0c71ef0c88e45e4b3a2118fcb83b0def392d759c901e9d755d0e879028727"},{folder:"tamil",startHour:17,endHour:22,weekday:"Friday",expected:"f369cb89fc627e668987007d121ed1eacdc01db9e28f8bb26f358b7d8c4f08ac"},{folder:"telugu",startHour:0,endHour:22,weekday:"Sunday",expected:"3038bfb575bee6a0e61945eff8784835bb2c720634e42734678c083994b7f018"},{folder:"telugump3",startHour:8,endHour:20,weekday:"Tuesday",expected:"d5b592c05dc25b5032553f1b27f4139be95e881f73db33b02b05ab20c3f9981e"},{folder:"hindi",startHour:14,endHour:18,weekday:"Thursday",expected:"bbb965ab0c80d6538cf2184babad2a564a010376712012bd07b0af92dcd3097d"},{folder:"kannadamp3",startHour:6,endHour:22,weekday:"Tuesday",expected:"98010bd9270f9b100b6214a21754fd33bdc8d41b2bc9f9dd16ff54d3c34ffd71"},{folder:"telugu",startHour:12,endHour:21,weekday:"Sunday",expected:"aea92132c4cbeb263e6ac2bf6c183b5d81737f179f21efdc5863739672f0f470"},{folder:"kannadamp3",startHour:1,endHour:16,weekday:"Wednesday",expected:"4fc82b26aecb47d2868c4efbe3581732a3e7cbcc6c2efb32062c08170a05eeb8"},{folder:"telugump3",startHour:10,endHour:21,weekday:"Saturday",expected:"b7a56873cd771f2c446d369b649430b65a756ba278ff97ec81bb6f55b2e73569"},{folder:"tamilmp3",startHour:17,endHour:22,weekday:"Thursday",expected:"41cfc0d1f2d127b04555b7246d84019b4d27710a3f3aff6e7764375b1e06e05d"},{folder:"blog",startHour:19,endHour:21,weekday:"Friday",expected:"6566230e3a3ce3774c1bbc7c18b590ae0f457bbcd511e90e3e7dca2a02e7addc"}]});var Ze={};L(Ze,{default:()=>ma});import{html as fa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function ma({user:s,weight:i=1}){let t="q-apache-log-downloads",d="Apache log downloads",c=(0,Qe.default)(`${s.email}#${t}`),{date:u,folder:o,expected:e}=E(ha,c),r=async n=>{if(await Y(n)!==e)throw new Error("Incorrect answer");return!0},l=fa`
    <div class="mb-3">
      <h2 id="peak-usage-analysis-for-regional-content">Bandwidth Analysis for Regional Content</h2>
      <p>
        <strong>s-anand.net</strong> is a personal website that had region-specific music content. One of the site&#39;s
        key sections is <strong>${o}</strong>, which hosts music files and is especially popular among the local
        audience. The website is powered by robust Apache web servers that record detailed access logs. These logs are
        essential for understanding user behavior, server load, and content engagement.
      </p>
      <p>
        By analyzing the server’s Apache log file, the author can identify heavy users and take measures to manage
        bandwidth, improve site performance, or even investigate potential abuse.
      </p>
      <h3 id="your-task">Your Task</h3>
      <p>
        This
        <a href="https://drive.google.com/file/d/1xLx-odohCtdPYbpOTui23upsCSzMBlpN/view">GZipped Apache log file</a>
        (61MB) has 258,074 rows. Each row is an Apache web log entry for the site
        <a href="https://s-anand.net/">s-anand.net</a> in May 2024.
      </p>
      <p>Each row has these fields:</p>
      <ul>
        <li><strong>IP</strong>: The IP address of the visitor</li>
        <li><strong>Remote logname</strong>: The remote logname of the visitor. Typically &quot;-&quot;</li>
        <li><strong>Remote user</strong>: The remote user of the visitor. Typically &quot;-&quot;</li>
        <li>
          <strong>Time</strong>: The time of the visit. E.g. <strong>[01/May/2024:00:00:00 +0000]</strong>. Not that
          <strong>this is not quoted</strong> and you need to handle this.
        </li>
        <li>
          <strong>Request</strong>: The request made by the visitor. E.g. <strong>GET /blog/ HTTP/1.1</strong>. It has 3
          space-separated parts, namely (a) <strong>Method</strong>: The HTTP method. E.g. <strong>GET</strong> (b)
          <strong>URL</strong>: The URL visited. E.g. <strong>/blog/</strong> (c) <strong>Protocol</strong>: The HTTP
          protocol. E.g. <strong>HTTP/1.1</strong>
        </li>
        <li>
          <strong>Status</strong>: The HTTP status code. If <strong>200 &lt;= Status &lt; 300</strong> it is a
          successful request
        </li>
        <li><strong>Size</strong>: The size of the response in bytes. E.g. <strong>1234</strong></li>
        <li>
          <strong>Referer</strong>: The referer URL. E.g.
          <strong><a href="https://s-anand.net/">https://s-anand.net/</a></strong>
        </li>
        <li><strong>User agent</strong>: The browser used. This will contain spaces and might have escaped quotes.</li>
        <li><strong>Vhost</strong>: The virtual host. E.g. <strong>s-anand.net</strong></li>
        <li><strong>Server</strong>: The IP address of the server.</li>
      </ul>
      <p>
        The fields are separated by spaces and quoted by double quotes (<strong>&quot;</strong>). Unlike CSV files,
        quoted fields are escaped via <strong>\\&quot;</strong> and not <strong>&quot;&quot;</strong>. (This impacts 41
        rows.)
      </p>
      <p>All data is in the GMT-0500 timezone and the questions are based in this same timezone.</p>
      <ol>
        <li>
          <strong>Filter the Log Entries:</strong> Extract only the requests where the URL starts with
          <strong>/${o}/</strong>. Include only those requests made on the specified <strong>${u}</strong>.
        </li>
        <li>
          <strong>Aggregate Data by IP:</strong> Sum the &quot;Size&quot; field for each unique IP address from the
          filtered entries.
        </li>
        <li>
          <strong>Identify the Top Data Consumer:</strong> Determine the IP address that has the highest total
          downloaded bytes. Reports the total number of bytes that this IP address downloaded.
        </li>
      </ol>

      <label for="${t}" class="form-label">
        Across all requests under <code>${o}/</code> on <code>${u}</code>, how many bytes did the top IP address
        (by volume of downloads) download?
      </label>
      <input class="form-control" id="${t}" name="${t}" type="number" required />
    </div>
  `;return{id:t,title:d,weight:i,question:l,answer:r}}var Qe,ha,et=I(()=>{"use strict";Qe=O(M(),1);V();H();ha=[{folder:"tamilmp3",date:"2024-05-23",expected:"24ed3fa31a50402dc751c033074f08dd636f59697b3c62ff179017ea588ebb72"},{folder:"telugump3",date:"2024-05-18",expected:"caa6a0f78b21879ac0cd9221fbf8a4ca335eb29e1f516cc201dffa3d96955817"},{folder:"hindimp3",date:"2024-05-18",expected:"93d842ed8c8969c60d6807c4438a3765fe93e0de68a3301f5a6c997a045d26aa"},{folder:"hindimp3",date:"2024-05-16",expected:"81a3ddf9bff6d08a522b62b4994f05f3301cf7a928807bd5bc27d0420a30a63b"},{folder:"malayalammp3",date:"2024-05-22",expected:"5f395d07369071a505ef926527de2ac53e8c29e103dc63398315bc276224b81a"},{folder:"telugump3",date:"2024-05-15",expected:"a0d9819c456947674a4e0356dbc93efd2ca257a164b5aedb6b8430dfa8ac15aa"},{folder:"telugu",date:"2024-05-31",expected:"a37868cf0b59792fa4c52602c4fbefe40219b0bb03cf761386a6285575e38dd6"},{folder:"hindimp3",date:"2024-05-12",expected:"5e4e7b5040b933b5a0f0d2357ed27ebec432c749b9d63ad395f059639a880253"},{folder:"kannada",date:"2024-05-02",expected:"5c5aacf014424848ecb8182d1153a8bd03afe9478d8f925725c04b0e39f51584"},{folder:"malayalam",date:"2024-05-18",expected:"1beb5c7aa41d256538879c508f5bae3f75ca21b2cb75ff0de2090b7019811c22"},{folder:"tamil",date:"2024-05-28",expected:"196822b32f2b49ef01a8c32990072be13079199cb4e89ff34ae386728c0ba505"},{folder:"tamilmp3",date:"2024-04-30",expected:"9eedf493e4d1273296de30e558bd8e042de8dbe7160ef6677c69c5c35bd1bd60"},{folder:"hindimp3",date:"2024-05-23",expected:"e43f9246b35b6b535a65e515283bc27e70369415ace34d498250d47f1cccdb60"},{folder:"malayalam",date:"2024-05-08",expected:"1bfcb4e431ff6acfcd25c555f88ac0d55eacaecd8867dc92273cb5880eaabb55"},{folder:"tamil",date:"2024-05-31",expected:"f88a751202f8f87cc58e7a5bc0f4595ce32a6ff3a676cf428ab31b16a9fa5e62"},{folder:"telugump3",date:"2024-05-05",expected:"cf5df267131383187bdb3d2c59a8718e37ac3103ae6612e9ee5fd113a75116e9"},{folder:"carnatic",date:"2024-05-06",expected:"f704946338203472fca4eea7bb838e2c4f4af6f92cee0790d1f4147053112a8e"},{folder:"tamilmp3",date:"2024-05-20",expected:"0409acd934fb893fd7ad623e1ea4b70cb84fe8fb53694cb8b4ea7ab027c2429f"},{folder:"tamil",date:"2024-05-20",expected:"950fb8185e719f1c2bb8a201b275c01e93e64ab2c6f4b0bda7a0f7be1ac3839d"},{folder:"kannadamp3",date:"2024-05-21",expected:"1ff0550ad2d240424c8c99f7c7e5e208984120cff5c12d07a6d85a37f1f77dca"},{folder:"telugump3",date:"2024-05-06",expected:"a2541e84e912f4f5dd32ce131abdb6b1fdc9cf315790f10c90e299cab67daa47"},{folder:"malayalammp3",date:"2024-05-01",expected:"64373b8be1b419b256e9af287df794cd3e6319662c21cf8136e93c5006e42fa9"},{folder:"malayalammp3",date:"2024-05-15",expected:"d26133fcfb775dc7d4145903aee318e4632fa02f488d9b6e6e03d51e734de350"},{folder:"kannadamp3",date:"2024-04-30",expected:"f214511db60e3b4eb57e040c6b936d2ba8d49afd109853c45d28aa9c3cf911b3"},{folder:"telugump3",date:"2024-05-13",expected:"a2541e84e912f4f5dd32ce131abdb6b1fdc9cf315790f10c90e299cab67daa47"},{folder:"carnatic",date:"2024-05-09",expected:"480ec4228ea35503bf34482bbd25f91d19de83a8b638123014890645ead08aa4"},{folder:"telugu",date:"2024-05-16",expected:"dd46cd698e0e2d7f8a2029fc7f2cc1c121811154a488df9847356666a13a1e45"},{folder:"tamilmp3",date:"2024-05-29",expected:"b903eceaae4690fafdc2fd76c23d1e44faf31bf0d1398078b967dcba01a11e6a"},{folder:"malayalammp3",date:"2024-05-12",expected:"dbc6b4b4035c531eb37f869dabb3433f4318f8136b2b7d0123e2212a6796e0b7"},{folder:"malayalammp3",date:"2024-05-06",expected:"0712b81e6bb4479baa360c0e77d6c8e3d98a1acafa0afe48b183663fb5f1ed90"},{folder:"carnatic",date:"2024-05-03",expected:"1e4e4e4bd73e838196470af5a830f4b0b048daf715cf34a823bd3dac8bcd6bb8"},{folder:"tamil",date:"2024-05-06",expected:"b45697dbcc1870dce16adb67df679fc1a7be53b4cca077fb0d19e8aa245095d5"},{folder:"malayalam",date:"2024-05-23",expected:"956fb62ae9cc5ac24d50f9a8390a84ba740bc131b4afda776f2da20645487b21"},{folder:"telugu",date:"2024-05-14",expected:"033523a893b9d4c4d67d3a484594de2225fee98f60cd0d142193ce08f8aa136b"},{folder:"kannada",date:"2024-05-04",expected:"07222184ac5b507947c160708a05a8c2b3e9e6af57b56a3083e7a39fb0f00bb8"},{folder:"telugu",date:"2024-05-13",expected:"285cd61ccbba9294f4a2041555271a8671c1ebf0abd33efb9073b240a7b6b5d0"},{folder:"telugu",date:"2024-05-26",expected:"2b910668f6f93ac55ec5f0137e7ba86e2c6df9197539865222a759a91f6fc11c"},{folder:"tamilmp3",date:"2024-05-15",expected:"b39bd3b25d52e8629e4325ffd7ccda2f6d8dd1fbed4879cd338492ec0db8465c"},{folder:"malayalam",date:"2024-05-27",expected:"e2955c25a15d5d1ab6716b31c4408d81f40e98ca29376adf4c918fc73380562f"},{folder:"carnatic",date:"2024-05-05",expected:"d93823ebdbde2e10f127caa62e6a23e2599252cc1582387869fac188c7560246"},{folder:"hindimp3",date:"2024-05-22",expected:"761e4ff50d78d9922933589856305e4fa0b4b6cc2457d2cd870388e81a58f66f"},{folder:"telugu",date:"2024-05-08",expected:"30ec0e326fc4035d23c3e9be6a9027dd0dfec386e31e1dd879b367b88e24a1c1"},{folder:"kannada",date:"2024-05-07",expected:"274e21d7e082c85c53ad3d1de42ba38ce469cd597925324f34a23690c97c3b76"},{folder:"kannada",date:"2024-05-15",expected:"dd2c71582793ed12c7dd9102e8ea3fdc22fffa3941e0fd62f50db80022aad6d4"},{folder:"telugump3",date:"2024-05-31",expected:"48f84ea6043f5313382811d79ec2ba3d163c943b0e33ca3fe2ba2e9a4f18e935"},{folder:"carnatic",date:"2024-05-07",expected:"8b85ada7dd37f055227cf697a85172e44a5b65244d5fb63b9062e329a2c544d4"},{folder:"kannada",date:"2024-05-21",expected:"4de345e8aac0e38b527300dbe5fcf629d2407d1c11479d8f8abaf11fa2e558e1"},{folder:"kannada",date:"2024-05-08",expected:"e0cddd776ae6656829247fea99ec2945ac2975d0c0180298fb3e29a8d5d51901"},{folder:"telugu",date:"2024-05-08",expected:"30ec0e326fc4035d23c3e9be6a9027dd0dfec386e31e1dd879b367b88e24a1c1"},{folder:"malayalam",date:"2024-05-16",expected:"7ac35f30c3aa2997fc8d3c577a49b6353588c1bc426045ae7d44044953549551"}]});var at={};L(at,{default:()=>wa});import{en as ba,Faker as ya}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as va}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function wa({user:s,weight:i=1}){let t="q-clean-up-sales-data",d="Clean up sales data",c=(0,tt.default)(`${s.email}#${t}`),u=new ya({locale:[ba],seed:Math.round(c()*1e6)}),o=[["Tokyo","Tokio","Tokeyo","Tokyoo","Toikyo","Tokyoo"],["Delhi","Deli","Dehli","Dhelhi","Delly","Dehly"],["Shanghai","Shangai","Shanhai","Shanghii","Shangaai","Shungai"],["S\xE3o Paulo","Sao Paulo","Sao Paolo","Sao Paoulo","Sau Paulo","Sao Pualo"],["Mumbai","Mumbay","Mombai","Mumby","Mumbbi","Mumbei"],["Beijing","Bejing","Bijing","Bejeing","Beijng","Bejjing"],["Cairo","Kairo","Kairoo","Ciro","Cairio","Caiiro"],["Dhaka","Daka","Dhaaka","Dhakaa","Dhacka","Dhaka"],["Mexico City","Mexico Cty","Mexiko City","Mexicocity","Mexicoo City","Mexico-City"],["Osaka","Osaca","Oosaka","Osakka","Osakkaa","Osakaa"],["Karachi","Karachee","Karrchi","Karachii","Karrachii","Karachi"],["Chongqing","Chongquin","Chongching","Chongching","Chongqinq","Chongquiing"],["Istanbul","Istambul","Istanbul","Istaanbul","Istanboul","Istnabul"],["Buenos Aires","Buenes Aires","Buenos Aeres","Buienos Aires","Buenos Airres","Buenoss Aires"],["Kolkata","Kolkotta","Kolkatta","Kolcata","Kolcotta","Kolkataa"],["Lagos","Lagoss","Laggos","Laggoss","Lagoss","Lagose"],["Kinshasa","Kinshasaa","Kinshasha","Kinshassa","Kinshas","Kinshasaa"],["Manila","Manilla","Manilaa","Manla","Manil","Mannila"],["Tianjin","Tianjin","Tianjing","Tiajin","Tianjjin","Tianjjin"],["Rio de Janeiro","Rio de Janero","Rio de Janeirro","Rio de Janiro","Rio de Janerio","Rio de Janiero"],["Guangzhou","Guangzho","Guangzou","Guangzhoo","Guanzhou","Gwangzhou"],["Lahore","Lahor","Lahoore","Lahoore","Lahorre","Lahhore"],["Bangalore","Banglore","Bangalor","Bengalore","Bangaloore","Bangaloree"],["Shenzhen","Shenzen","Shenzen","Shenzhen","ShenZhen","Shenzheen"],["Moscow","Moskow","Mosco","Moskoww","Moscow","Mowscow"],["Chennai","Chenai","Chennay","Chennnai","Chenaii","Chennnai"],["Bogot\xE1","Bogota","Bogotaa","Bogotta","Bogata","Bogotaa"],["Paris","Parris","Parris","Pariss","Paris","Paries"],["Jakarta","Jakarata","Jakata","Jakkarta","Jakarata","Jakkarta"],["London","Londen","Londn","Lonndon","Londonn","Londdon"]],e=Array.from({length:10},()=>u.commerce.product()),r=[],l=Math.floor(c()*200),n=E(o,c)[0],a=E(e,c),p=0;for(let g=0;g<2500;g++){let b=E(o,c),m=Math.floor(c()*1e3),w={city:E(b,c),product:E(e,c),sales:m};r.push(w),m>=l&&b[0]===n&&w.product===a&&(p+=m)}let f=va`
    <div class="mb-3">
      <h2>Sales Analytics at GlobalRetail Insights</h2>
      <p>
        <strong>GlobalRetail Insights</strong> is a market research and analytics firm specializing in providing
        data-driven insights for multinational retail companies. Their clients rely on accurate, detailed sales reports
        to make strategic decisions regarding product placement, inventory management, and marketing campaigns. However,
        the quality of these insights depends on the reliability of the underlying sales data.
      </p>
      <p>
        One major challenge GlobalRetail faces is the inconsistent recording of city names in sales data. Due to human
        error and regional differences, city names can be mis-spelt (e.g., &quot;Tokio&quot; instead of
        &quot;Tokyo&quot;). This inconsistency complicates the process of aggregating sales data by city, which is
        crucial for identifying regional trends and opportunities.
      </p>
      <p>
        GlobalRetail Insights recently received a dataset named
        <button
          class="btn btn-sm btn-outline-primary"
          type="button"
          @click=${()=>_(new Blob([JSON.stringify(r)],{type:"application/json"}),`${t}.json`)}
        >
          ${t}.json
        </button>
        from one of its large retail clients. The dataset consists of 2,500 sales entries, each containing the following
        fields:
      </p>
      <ul>
        <li>
          <strong>city</strong>: The city where the sale was made. Note that city names may be mis-spelt phonetically
          (e.g., &quot;Tokio&quot; instead of &quot;Tokyo&quot;).
        </li>
        <li><strong>product</strong>: The product sold. This field is consistently spelled.</li>
        <li><strong>sales</strong>: The number of units sold.</li>
      </ul>
      <p>
        The client&#39;s goal is to evaluate the performance of a specific product across various regions. However, due
        to the mis-spelled city names, directly aggregating sales by city would lead to fragmented and misleading
        insights.
      </p>
      <h2>Your Task</h2>
      <p>
        As a data analyst at GlobalRetail Insights, you are tasked with extracting meaningful insights from this
        dataset. Specifically, you need to:
      </p>
      <ol>
        <li>
          <strong>Group Mis-spelt City Names:</strong> Use phonetic clustering algorithms to group together entries that
          refer to the same city despite variations in spelling. For instance, cluster &quot;Tokyo&quot; and
          &quot;Tokio&quot; as one.
        </li>
        <li>
          <strong>Filter Sales Entries:</strong> Select all entries where:
          <ul>
            <li>The product sold is <strong>${a}</strong>.</li>
            <li>The number of units sold is at least <strong>${l}</strong>.</li>
          </ul>
        </li>
        <li>
          <strong>Aggregate Sales by City:</strong> After clustering city names, group the filtered sales entries by
          city and calculate the total units sold for each city.
        </li>
      </ol>
      <p>By performing this analysis, GlobalRetail Insights will be able to:</p>
      <ul>
        <li>
          <strong>Improve Data Accuracy:</strong> Correct mis-spellings and inconsistencies in the dataset, leading to
          more reliable insights.
        </li>
        <li>
          <strong>Target Marketing Efforts:</strong> Identify high-performing regions for the specific product, enabling
          targeted promotional strategies.
        </li>
        <li>
          <strong>Optimize Inventory Management:</strong> Ensure that inventory allocations reflect the true demand in
          each region, reducing wastage and stockouts.
        </li>
        <li>
          <strong>Drive Strategic Decision-Making:</strong> Provide actionable intelligence to clients that supports
          strategic planning and competitive advantage in the market.
        </li>
      </ul>

      <label for="${t}" class="form-label">
        How many units of ${a} were sold in ${n} on transactions with at least ${l} units?
      </label>
      <input class="form-control" id="${t}" name="${t}" type="number" required />
    </div>
  `;return{id:t,title:d,weight:i,question:f,answer:p}}var tt,rt=I(()=>{"use strict";tt=O(M(),1);G();H()});var nt={};L(nt,{default:()=>Sa});import{en as qa,Faker as xa}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as Ta}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Sa({user:s,weight:i=1}){let t="q-parse-partial-json",d="Parse partial JSON",c=(0,ot.default)(`${s.email}#${t}`),u=new xa({locale:[qa],seed:Math.round(c()*1e6)}),o=0,e=Array.from({length:100},()=>{let l=u.number.int({min:100,max:1e3});o+=l;let n={city:u.location.city(),product:u.commerce.product(),sales:l},a={};for(let f of $e(Object.keys(n),6,c))a[f]=n[f];a.id=u.string.uuid();let p=JSON.stringify(a);return p.slice(0,p.length-Math.floor(c()*44))}).join(`
`),r=Ta`
    <div class="mb-3">
      <h2>
        <strong>Case Study: Recovering Sales Data for ReceiptRevive Analytics</strong>
      </h2>
      <p>
        <strong>ReceiptRevive Analytics</strong> is a data recovery and business intelligence firm specializing in
        processing legacy sales data from paper receipts. Many of the client companies have archives of receipts from
        past years, which have been digitized using OCR (Optical Character Recognition) techniques. However, due to the
        condition of some receipts (e.g., torn, faded, or partially damaged), the OCR process sometimes produces
        incomplete JSON data. These imperfections can lead to truncated fields or missing values, which complicates the
        process of data aggregation and analysis.
      </p>
      <p>
        One of ReceiptRevive’s major clients, <strong>RetailFlow Inc.</strong>, operates numerous brick-and-mortar
        stores and has an extensive archive of old receipts. RetailFlow Inc. needs to recover total sales information
        from a subset of these digitized receipts to analyze historical sales performance. The provided JSON data
        contains 100 rows, with each row representing a sales entry. Each entry is expected to include four keys:
      </p>
      <ul>
        <li><strong>city</strong>: The city where the sale was made.</li>
        <li><strong>product</strong>: The product that was sold.</li>
        <li><strong>sales</strong>: The number of units sold (or sales revenue).</li>
        <li><strong>id</strong>: A unique identifier for the receipt.</li>
      </ul>
      <p>
        Due to damage to some receipts during the digitization process, the JSON entries are truncated at the end, and
        the <code>id</code> field is missing. Despite this, RetailFlow Inc. is primarily interested in the aggregate
        sales value.
      </p>
      <h2>Your Task</h2>
      <p>As a data recovery analyst at ReceiptRevive Analytics, your task is to develop a program that will:</p>
      <ol>
        <li>
          <strong>Parse the Sales Data:</strong><br />Read the provided JSON file containing 100 rows of sales data.
          Despite the truncated data (specifically the missing <code>id</code>), you must accurately extract the
          <code>sales</code> figures from each row.
        </li>
        <li>
          <strong>Data Validation and Cleanup:</strong><br />Ensure that the data is properly handled even if some
          fields are incomplete. Since the <code>id</code> is missing for some entries, your focus will be solely on the
          <code>sales</code> values.
        </li>
        <li>
          <strong>Calculate Total Sales:</strong><br />Sum the <code>sales</code> values across all 100 rows to provide
          a single aggregate figure that represents the total sales recorded.
        </li>
      </ol>
      <p>
        By successfully recovering and aggregating the sales data, ReceiptRevive Analytics will enable RetailFlow Inc.
        to:
      </p>
      <ul>
        <li>
          <strong>Reconstruct Historical Sales Data:</strong> Gain insights into past sales performance even when
          original receipts are damaged.
        </li>
        <li>
          <strong>Inform Business Decisions:</strong> Use the recovered data to understand sales trends, adjust
          inventory, and plan future promotions.
        </li>
        <li>
          <strong>Enhance Data Recovery Processes:</strong> Improve methods for handling imperfect OCR data, reducing
          future data loss and increasing data accuracy.
        </li>
        <li>
          <strong>Build Client Trust:</strong> Demonstrate the ability to extract valuable insights from challenging
          datasets, thereby reinforcing client confidence in ReceiptRevive&#39;s services.
        </li>
      </ul>
      <p>
        Download the data from
        <button
          class="btn btn-sm btn-outline-primary"
          type="button"
          @click=${()=>_(new Blob([e],{type:"text/plain"}),`${t}.jsonl`)}
        >
          ${t}.jsonl
        </button>
      </p>
      <label for="${t}" class="form-label"> What is the total sales value? </label>
      <input class="form-control" id="${t}" name="${t}" type="number" required />
    </div>
  `;return{id:t,title:d,weight:i,question:r,answer:o}}var ot,st=I(()=>{"use strict";ot=O(M(),1);G();H()});var lt={};L(lt,{default:()=>Ca});import{en as ka,Faker as Ea}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as Aa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ca({user:s,weight:i=1}){let t="q-extract-nested-json-keys",d="Extract nested JSON keys",c=(0,it.default)(`${s.email}#${t}`),u=new Ea({locale:[ka],seed:Math.round(c()*1e6)}),o=Array.from({length:10},()=>u.string.alpha({length:{min:1,max:4},casing:"upper"}));function e(f,g){function b(w,T){let y=[];for(let q=0;q<T-1;q++)y.push(Math.floor(c()*(w-1))+1);y.sort((q,x)=>q-x);let h=[],A=0;for(let q of y)h.push(q-A),A=q;return h.push(w-A),h}function m(w){if(w===1)return E(g,c);let T=Math.min(w-1,4),y=Math.floor(c()*T)+1,h=b(w-1,y);if(c()<.5){let q={};for(let x=0;x<y;x++){let C=g[Math.floor(c()*g.length)];q[C]=m(h[x])}return q}else{let q=[];for(let x=0;x<y;x++)q.push(m(h[x]));return q}}return m(f)}let r=e(1e6,o),l=E(o,c),n=0;function a(f,g){if(Array.isArray(f))for(let b of f)a(b,g);else if(typeof f=="object"&&f!==null)for(let[b,m]of Object.entries(f))b===g&&(n+=1),a(m,g)}a(r,l);let p=Aa`
    <div class="mb-3">
      <h2 id="log-analysis-for-datasure-technologies">Log Analysis for DataSure Technologies</h2>
      <p>
        <strong>DataSure Technologies</strong> is a leading provider of IT infrastructure and software solutions, known
        for its robust systems and proactive maintenance practices. As part of their service offerings, DataSure
        collects extensive logs from thousands of servers and applications worldwide. These logs, stored in JSON format,
        are rich with information about system performance, error events, and user interactions. However, the logs are
        complex and deeply nested, which can make it challenging to quickly identify recurring issues or anomalous
        behavior.
      </p>
      <p>
        Recently, DataSure&#39;s operations team observed an increase in system alerts and minor anomalies reported by
        their monitoring tools. To diagnose these issues more effectively, the team needs to perform a detailed analysis
        of the log files. One critical step is to count how often a specific key (e.g.,
        <code>&quot;errorCode&quot;</code>, <code>&quot;criticalFlag&quot;</code>, or any other operational parameter
        represented by <code>${l}</code>) appears in the log entries.
      </p>
      <p>Key considerations include:</p>
      <ul>
        <li>
          <strong>Complex Structure:</strong> The log files are large and nested, with multiple levels of objects and
          arrays. The target key may appear at various depths.
        </li>
        <li>
          <strong>Key vs. Value:</strong> The key may also appear as a value within the logs, but only occurrences where
          it is a key should be counted.
        </li>
        <li>
          <strong>Operational Impact:</strong> Identifying the frequency of this key can help pinpoint common issues,
          guide system improvements, and inform maintenance strategies.
        </li>
      </ul>
      <h2 id="your-task">Your Task</h2>
      <p>
        As a data analyst at DataSure Technologies, you have been tasked with developing a script that processes a large
        JSON log file and counts the number of times a specific key, represented by the placeholder <code>${l}</code>,
        appears in the JSON structure. Your solution must:
      </p>
      <ol>
        <li>
          <strong>Parse the Large, Nested JSON:</strong> Efficiently traverse the JSON structure regardless of its
          complexity.
        </li>
        <li>
          <strong>Count Key Occurrences:</strong> Increment a count only when <code>${l}</code> is used as a key in
          the JSON object (ignoring occurrences of <code>${l}</code> as a value).
        </li>
        <li>
          <strong>Return the Count:</strong> Output the total number of occurrences, which will be used by the
          operations team to assess the prevalence of particular system events or errors.
        </li>
      </ol>
      <p>By accurately counting the occurrences of a specific key in the log files, DataSure Technologies can:</p>
      <ul>
        <li>
          <strong>Diagnose Issues:</strong> Quickly determine the frequency of error events or specific system flags
          that may indicate recurring problems.
        </li>
        <li>
          <strong>Prioritize Maintenance:</strong> Focus resources on addressing the most frequent issues as identified
          by the key count.
        </li>
        <li>
          <strong>Enhance Monitoring:</strong> Improve automated monitoring systems by correlating key occurrence data
          with system performance metrics.
        </li>
        <li>
          <strong>Inform Decision-Making:</strong> Provide data-driven insights that support strategic planning for
          system upgrades and operational improvements.
        </li>
      </ul>

      <p>
        Download the data from
        <button
          class="btn btn-sm btn-outline-primary"
          type="button"
          @click=${()=>_(new Blob([JSON.stringify(r)],{type:"application/json"}),`${t}.json`)}
        >
          ${t}.json
        </button>
      </p>
      <label for="${t}" class="form-label"> How many times does <code>${l}</code> appear as a key? </label>
      <input class="form-control" id="${t}" name="${t}" type="number" required />
    </div>
  `;return{id:t,title:d,weight:i,question:p,answer:n}}var it,ct=I(()=>{"use strict";it=O(M(),1);G();H()});function X(s,i,t={verbose:!1},d=""){if(!(s===null&&i===null)){if(s===null||i===null)throw new Error(`At ${d||"root"}: Expected ${s}, but got ${i}`);if(typeof s!="object"&&typeof i!="object"){if(s!==i)throw new Error(`At ${d||"root"}: Values don't match`+(t.verbose?`. Expected: ${JSON.stringify(s)}. Actual: ${JSON.stringify(i)}`:""));return}if(Array.isArray(s)!==Array.isArray(i))throw new Error(`At ${d||"root"}: Type mismatch - one is array, other is object`);if(Array.isArray(s)){if(s.length!==i.length)throw new Error(`At ${d||"root"}: Array length mismatch`+(t.verbose?`. Expected: ${s.length}. Actual: ${i.length}`:""));s.forEach((c,u)=>{X(c,i[u],t,`${d}[${u}]`)})}else{let c=Object.keys(s).sort(),u=Object.keys(i).sort();if(c.length!==u.length)throw new Error(`At ${d||"root"}: Different number of properties`+(t.verbose?`. Expected: ${c.length}. Actual: ${u.length}`:""));for(let o=0;o<c.length;o++)if(c[o]!==u[o])throw new Error(`At ${d||"root"}: Property name mismatch`+(t.verbose?`. Expected: ${JSON.stringify(c[o])}. Actual: ${JSON.stringify(u[o])}`:""));c.forEach(o=>{X(s[o],i[o],t,d?`${d}.${o}`:o)})}}}var dt=I(()=>{"use strict"});var pt={};L(pt,{default:()=>Oa});import*as $ from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm";import{en as Ia,Faker as Pa}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as za}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Oa({user:s,weight:i=1}){let t="q-duckdb-social-media-interactions",d="DuckDB: Social Media Interactions",c=(0,ut.default)(`${s.email}#${t}`),u=new Pa({locale:[Ia],seed:Math.round(c()*1e6)}),o=await Q.connect(),e=!1,r=Array.from({length:1e3},(g,b)=>({post_id:b+1,username:u.internet.username(),timestamp:u.date.recent({days:100}).toISOString(),comments:Array.from({length:Math.floor(c()*5)},()=>({commenter:u.internet.username(),text:u.lorem.sentence(),stars:{funny:u.number.int({min:0,max:5}),useful:u.number.int({min:0,max:5})}}))}));await o.query("CREATE TABLE social_media (post_id INTEGER, username VARCHAR, timestamp TIMESTAMP, comments JSON);"),await Q.registerFileText("rows.json",JSON.stringify(r)),await o.insertJSONFromPath("rows.json",{name:"rows"}),await o.query("INSERT INTO social_media SELECT post_id, username, timestamp, comments FROM rows;");let l=u.date.recent({days:100}).toISOString(),n=u.number.int({min:2,max:5}),a=r.filter(g=>g.timestamp>=l&&g.comments.some(b=>b.stars.useful>=n)).map(g=>g.post_id).sort((g,b)=>g-b).map(g=>({post_id:g})),p=async g=>{let b=await Q.connect();e||(await b.query("INSTALL json; LOAD json;"),e=!0);let m=await b.query(g);await b.close();let w=m.toArray().map(T=>T.toJSON());return console.table(w),X(a,w),!0},f=za`
    <div class="mb-3">
      <h2>Identifying High-Impact Social Media Posts for EngageMetrics</h2>
      <p>
        <strong>EngageMetrics</strong> is a digital marketing analytics firm that specializes in tracking and analyzing
        social media engagement. Their clients, ranging from major brands to local businesses, rely on data-driven
        insights to optimize content strategy, measure campaign performance, and identify posts that drive significant
        user interaction.
      </p>
      <p>
        Social media platforms generate vast amounts of user-generated content, including posts, comments, likes, and
        ratings. One key metric that EngageMetrics uses is the “usefulness” of comments on posts. A comment rated highly
        on usefulness is a strong indicator that a post is engaging and valuable to its audience.
      </p>
      <p>
        However, the raw data is complex and stored in a DuckDB table called <strong>social_media</strong>, which is
        generated by a simulated dataset. Each row in the table represents a post with the following fields:
      </p>
      <ul>
        <li><strong>post_id</strong>: A unique identifier for the post.</li>
        <li><strong>username</strong>: The user who created the post.</li>
        <li><strong>timestamp</strong>: The time when the post was made.</li>
        <li>
          <strong>comments</strong>: A JSON array containing comments. Each comment includes:
          <ul>
            <li><strong>commenter</strong>: The user who commented.</li>
            <li><strong>text</strong>: The comment text.</li>
            <li>
              <strong>stars</strong>: An object with two properties, <strong>funny</strong> and <strong>useful</strong>,
              representing the rating stars for that comment.
            </li>
          </ul>
        </li>
      </ul>
      <p>
        Due to the dynamic nature of social media, EngageMetrics wants to focus on the most recent posts and, within
        those, identify posts where at least one comment has received a high number of useful stars. This allows the
        firm to spotlight content that is not only fresh but also resonating well with the audience.
      </p>
      <h2>Your Task</h2>
      <p>Your task as a data analyst at EngageMetrics is to write a query that performs the following:</p>
      <ol>
        <li>
          <strong>Filter Posts by Date:</strong> Consider only posts with a <strong>timestamp</strong> greater than or
          equal to a specified minimum time (<code>${l}</code>), ensuring that the analysis focuses on recent
          posts.
        </li>
        <li>
          <strong>Evaluate Comment Quality:</strong> From these recent posts, identify posts where at least one comment
          has received more than a given number of useful stars (<code>${n}</code>). This criterion filters out
          posts with low or mediocre engagement.
        </li>
        <li>
          <strong>Extract and Sort Post IDs:</strong> Finally, extract all the <code>post_id</code> values of the posts
          that meet these criteria and sort them in ascending order.
        </li>
      </ol>
      <p>By accurately extracting these high-impact post IDs, EngageMetrics can:</p>
      <ul>
        <li>
          <strong>Enhance Reporting:</strong> Provide clients with focused insights on posts that are currently engaging
          audiences effectively.
        </li>
        <li>
          <strong>Target Content Strategy:</strong> Help marketing teams identify trending content themes that generate
          high-quality user engagement.
        </li>
        <li>
          <strong>Optimize Resource Allocation:</strong> Enable better prioritization for content promotion and further
          in-depth analysis of high-performing posts.
        </li>
      </ul>

      <label for="${t}" class="form-label">
        Write a DuckDB SQL query to find all posts IDs after ${l} with at least 1 comment with ${n} useful
        stars, sorted. The result should be a table with a single column called <code>post_id</code>, and the relevant
        post IDs should be sorted in ascending order.
      </label>
      <textarea class="form-control font-monospace text-bg-dark" rows="6" id="${t}" name="${t}"></textarea>
      <p class="text-muted">Check the console for the result of your query.</p>
    </div>
  `;return{id:t,title:d,weight:i,question:f,answer:p}}var ut,ja,ie,Ra,La,Ma,Q,gt=I(async()=>{"use strict";ut=O(M(),1);dt();ja=$.getJsDelivrBundles(),ie=await $.selectBundle(ja),Ra=URL.createObjectURL(new Blob([`importScripts("${ie.mainWorker}");`],{type:"text/javascript"})),La=new Worker(Ra),Ma=new $.ConsoleLogger,Q=new $.AsyncDuckDB(Ma,La);await Q.instantiate(ie.mainModule,ie.pthreadWorker)});var ht={};L(ht,{default:()=>Ga});import*as F from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm";import{en as _a,Faker as Da}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as Ha}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ga({user:s,weight:i=1}){let t="q-duckdb-customer-segmentation",d="DuckDB: Customer Segmentation Analytics",c=(0,ft.default)(`${s.email}#${t}`),u=new Da({locale:[_a],seed:Math.round(c()*1e6)}),o=await mt.connect(),e=Array.from({length:200},(g,b)=>{let m=c()*2e3+100;return{customer_id:`CUST-${String(b+1).padStart(4,"0")}`,full_name:"  "+u.person.fullName()+"  ",email:u.internet.email().toLowerCase(),phone:u.helpers.arrayElement([u.phone.number("###-###-####"),u.phone.number("(###) ###-####"),u.phone.number("###.###.####"),""]),total_spent:c()<.1?null:m,last_purchase_date:c()<.05?null:u.date.recent({days:365}).toISOString().split("T")[0],region:u.helpers.arrayElement(["North America","Europe","Asia Pacific","Latin America"]),status:u.helpers.arrayElement(["Active","ACTIVE","active","Inactive","INACTIVE","inactive"])}});await o.query(`
    CREATE TABLE customer_data (
      customer_id VARCHAR,
      full_name VARCHAR,
      email VARCHAR,
      phone VARCHAR,
      total_spent DECIMAL(10,2),
      last_purchase_date DATE,
      region VARCHAR,
      status VARCHAR
    );
  `);for(let g of e){let b=g.full_name.replace(/'/g,"''"),m=g.total_spent===null?"NULL":g.total_spent,w=g.last_purchase_date===null?"NULL":`'${g.last_purchase_date}'`;await o.query(`
      INSERT INTO customer_data VALUES (
        '${g.customer_id}',
        '${b}',
        '${g.email}',
        '${g.phone}',
        ${m},
        ${w},
        '${g.region}',
        '${g.status}'
      );
    `)}let r=u.helpers.arrayElement(["North America","Europe","Asia Pacific","Latin America"]),l=500,a=e.map(g=>({...g,full_name:g.full_name.trim(),total_spent:g.total_spent||0,status:g.status.toLowerCase(),has_phone:g.phone&&g.phone.trim()!=="",has_recent_purchase:g.last_purchase_date!==null})).filter(g=>g.region===r&&g.status==="active"&&g.total_spent>=l).reduce((g,b)=>(g.total_customers++,g.avg_spent+=b.total_spent,b.has_phone&&g.customers_with_phone++,b.has_recent_purchase&&g.customers_with_recent_purchase++,g),{total_customers:0,avg_spent:0,customers_with_phone:0,customers_with_recent_purchase:0});a.avg_spent=a.total_customers>0?a.avg_spent/a.total_customers:0;let p=async g=>{try{let m=(await o.query(g)).toArray().map(h=>h.toJSON());if(console.table(m),m.length!==1)throw new Error("Query should return exactly one row");let w=m[0],T=.01,y=["total_customers","avg_spent","customers_with_phone","customers_with_recent_purchase"];for(let h of y){if(!(h in w))throw new Error(`Missing column: ${h}`);if(w[h]=Number(w[h]),Math.abs(w[h]-a[h])>T)throw new Error(`Column ${h} is incorrect. Got ${w[h]}`)}return!0}catch(b){throw new Error(`Query error: ${b.message}`)}},f=Ha`
    <div class="mb-3">
      <h2>Customer Data Quality Analysis for RetailCorp</h2>
      <p>
        <strong>RetailCorp</strong> is a multinational retail company that needs to clean and analyze their customer
        database for a marketing campaign. The customer data has quality issues including inconsistent formatting,
        missing values, and extra whitespace that need to be addressed before analysis.
      </p>

      <p>The <strong>customer_data</strong> table contains:</p>
      <ul>
        <li><strong>customer_id</strong>: Unique customer identifier</li>
        <li><strong>full_name</strong>: Customer name (may have extra spaces)</li>
        <li><strong>email</strong>: Customer email address</li>
        <li><strong>phone</strong>: Phone number (various formats, some empty)</li>
        <li><strong>total_spent</strong>: Total amount spent (some NULL values)</li>
        <li><strong>last_purchase_date</strong>: Date of last purchase (some NULL values)</li>
        <li><strong>region</strong>: Geographic region</li>
        <li><strong>status</strong>: Customer status (inconsistent case: 'Active', 'ACTIVE', 'active', etc.)</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Write a DuckDB SQL query to analyze <strong>active customers</strong> in the
        <strong>${r}</strong> region who have spent at least <strong>$${l}</strong>. Your query
        should:
      </p>

      <ol>
        <li>
          <strong>Clean the data:</strong> Trim whitespace from names, normalize status to lowercase, handle NULL values
        </li>
        <li>
          <strong>Filter customers:</strong> Include only active customers in ${r} with total_spent >=
          ${l}
        </li>
        <li><strong>Calculate metrics:</strong></li>
        <ul>
          <li><strong>total_customers</strong>: Count of qualifying customers</li>
          <li><strong>avg_spent</strong>: Average amount spent (treat NULL as 0)</li>
          <li><strong>customers_with_phone</strong>: Count with non-empty phone numbers</li>
          <li><strong>customers_with_recent_purchase</strong>: Count with non-NULL last_purchase_date</li>
        </ul>
      </ol>

      <p>
        <strong>Data Quality Notes:</strong>
      </p>
      <ul>
        <li>Customer names may have leading/trailing spaces</li>
        <li>Status values are inconsistent case ('Active', 'ACTIVE', 'active')</li>
        <li>NULL total_spent should be treated as 0 for calculations</li>
        <li>Empty or NULL phone numbers should not be counted as "with phone"</li>
      </ul>

      <label for="${t}" class="form-label">
        Write a DuckDB SQL query to clean and analyze customer data for active customers in ${r}:
      </label>
      <textarea class="form-control font-monospace text-bg-dark" rows="10" id="${t}" name="${t}"></textarea>
      <p class="text-muted">Check the console for the result of your query.</p>
    </div>
  `;return{id:t,title:d,weight:i,question:f,answer:p}}var ft,Na,le,$a,Fa,Ua,mt,bt=I(async()=>{"use strict";ft=O(M(),1),Na=F.getJsDelivrBundles(),le=await F.selectBundle(Na),$a=URL.createObjectURL(new Blob([`importScripts("${le.mainWorker}");`],{type:"text/javascript"})),Fa=new Worker($a),Ua=new F.ConsoleLogger,mt=new F.AsyncDuckDB(Ua,Fa);await mt.instantiate(le.mainModule,le.pthreadWorker)});var vt={};L(vt,{default:()=>Ba});import{html as W}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ba({user:s,weight:i=1}){let t="q-dbt-customer-analytics",d="dbt: Customer Analytics Model",c=(0,yt.default)(`${s.email}#${t}`),o=E([{name:"e-commerce",metrics:["orders","revenue","cart_abandonment"]},{name:"SaaS",metrics:["subscriptions","mrr","churn_rate"]},{name:"marketplace",metrics:["transactions","gmv","seller_count"]},{name:"fintech",metrics:["transactions","volume","fees"]}],c),e=E(o.metrics,c),r=E(["daily","weekly","monthly"],c),l=E([30,60,90],c),a=E(["staging model","intermediate model","mart model"],c),p={"staging model":["select * from {{ source(","renamed as (","select * from renamed"],"intermediate model":["select * from {{ ref(","with","from source"],"mart model":["select * from {{ ref(","group by","order by"]},f=async b=>{let m=b.toLowerCase().trim();if(!m)throw new Error("Please provide a dbt model");if(!m.includes("{{")||!m.includes("}}"))throw new Error("dbt model should use Jinja templating with {{ }}");let w=p[a],T=0;for(let k of w)m.includes(k.toLowerCase())&&T++;if(T<2)throw new Error(`${a} should follow dbt best practices`);if(a==="staging model")if(m.includes("source(")){if(!m.includes("ref("))throw new Error(`${a} should reference other models using {{ ref() }}`)}else throw new Error("Staging model should reference sources using {{ source() }}");let A=({"e-commerce":["order","product","customer","cart","purchase"],SaaS:["subscription","user","account","billing","trial"],marketplace:["transaction","seller","buyer","listing","commission"],fintech:["transaction","payment","account","balance","fee"]}[o.name]||[]).some(k=>m.includes(k));if(a==="mart model"&&!A)throw new Error(`Mart model should include business context relevant to ${o.name} domain`);let C=({revenue:["sum(","total","amount","value"],mrr:["sum(","avg(","monthly","recurring"],volume:["sum(","total","amount"],orders:["count(","sum("],transactions:["count(","sum("],subscriptions:["count(","sum("],gmv:["sum(","total","value"],fees:["sum(","total"],cart_abandonment:["count(","rate","abandoned"],churn_rate:["count(","rate","churn"],seller_count:["count(","distinct"]}[e]||[]).some(k=>m.includes(k));if((a==="mart model"||a==="intermediate model"&&m.includes("group by"))&&!C)throw new Error(`Model should include logic appropriate for ${e} analysis`);let S=({daily:["date_trunc('day'","date(","::date"],weekly:["date_trunc('week'","extract(week","week"],monthly:["date_trunc('month'","extract(month","month"]}[r]||[]).some(k=>m.includes(k))||m.includes(r);if(a==="mart model"&&m.includes("group by")&&!S)throw new Error(`${r} aggregation should include appropriate time grouping logic`);if(a==="mart model"&&m.includes("where")&&!(m.includes("date")&&(m.includes(">=")||m.includes(">")||m.includes("between"))))throw new Error("Mart model should include date filtering for time-based analysis");if(r!=="daily"&&a==="mart model"&&!m.includes("group by"))throw new Error(`${r} aggregation typically requires GROUP BY clause`);return!0},g=W`
    <div class="mb-3">
      <h2>
        Building Customer Analytics with dbt for
        ${o.name.charAt(0).toUpperCase()+o.name.slice(1)} Business
      </h2>

      <p>
        You're working as a data engineer at a ${o.name} company that wants to build a robust data
        transformation pipeline using dbt (data build tool). The analytics team needs reliable, tested, and
        well-documented models to power their business intelligence dashboards.
      </p>

      <h3>Business Context</h3>
      <p>
        The company needs to track <strong>${e}</strong> metrics with
        <strong>${r}</strong> granularity. The analytics team wants to analyze trends over the last
        <strong>${l} days</strong> to make informed business decisions.
      </p>

      <h3>Your Task</h3>
      <p>
        Write a dbt <strong>${a}</strong> that transforms raw data for customer analytics. Your model
        should:
      </p>

      <ul>
        ${a==="staging model"?W`
              <li>Use <code>{{ source() }}</code> function to reference raw source tables</li>
              <li>Apply basic transformations like column renaming and data type casting</li>
              <li>Follow the pattern: select from source → rename columns → select from renamed</li>
              <li>Handle data quality issues like NULL values and inconsistent formatting</li>
            `:W`
              <li>Use <code>{{ ref() }}</code> function to reference upstream dbt models</li>
              <li>Implement business logic appropriate for ${e} analysis</li>
              ${a==="mart model"?W`
                    <li>Include aggregations grouped by ${r} periods</li>
                    <li>Calculate key metrics relevant to ${o.name} business</li>
                    <li>Order results chronologically for easy consumption by BI tools</li>
                  `:W`
                    <li>Prepare cleaned data for downstream mart models</li>
                    <li>Apply intermediate transformations and joins</li>
                  `}
            `}
      </ul>

      <h3>dbt Best Practices to Follow</h3>
      <ul>
        <li><strong>Use CTEs:</strong> Structure your SQL with Common Table Expressions for readability</li>
        <li><strong>Jinja templating:</strong> Use {{ }} syntax for dbt functions and macros</li>
        <li>
          <strong>Consistent naming:</strong> Follow dbt naming conventions (staging models: stg_, marts: fct_ or dim_)
        </li>
        <li><strong>Documentation:</strong> Add comments explaining complex business logic</li>
      </ul>

      <h3>Example ${a} structure:</h3>
      <pre class="bg-light p-3 rounded"><code>${a==="staging model"?`-- models/staging/stg_orders.sql
with source as (
    select * from {{ source('raw_data', 'orders') }}
),

renamed as (
    select
        order_id,
        customer_id,
        order_date,
        total_amount as order_value
    from source
)

select * from renamed`:a==="intermediate model"?`-- models/intermediate/int_customer_orders.sql
with orders as (
    select * from {{ ref('stg_orders') }}
),

customers as (
    select * from {{ ref('stg_customers') }}
),

joined as (
    select
        c.customer_id,
        c.customer_name,
        o.order_date,
        o.order_value
    from customers c
    left join orders o using (customer_id)
)

select * from joined`:`-- models/marts/fct_${r}_${e}.sql
with daily_orders as (
    select * from {{ ref('int_customer_orders') }}
),

aggregated as (
    select
        date_trunc('${r}', order_date) as period,
        count(*) as order_count,
        sum(order_value) as total_${e}
    from daily_orders
    where order_date >= current_date - ${l}
    group by 1
)

select * from aggregated
order by period`}</code></pre>

      <label for="${t}" class="form-label">
        Write a dbt ${a} for ${r} ${e} analysis:
      </label>
      <textarea
        class="form-control font-monospace text-bg-dark"
        rows="15"
        id="${t}"
        name="${t}"
        placeholder="-- models/${a.replace(" ","_")}/your_model_name.sql&#10;&#10;with source as (&#10;    -- Your dbt model code here&#10;)"
      ></textarea>

      <div class="mt-2">
        <small class="text-muted">
          <strong>Hint:</strong> Make sure to use proper dbt syntax with {{ }} for referencing sources or models, and
          structure your SQL with CTEs for better readability.
        </small>
      </div>
    </div>
  `;return{id:t,title:d,weight:i,question:g,answer:f}}var yt,wt=I(()=>{"use strict";yt=O(M(),1);H()});var xt={};L(xt,{default:()=>Ka});import{diffWords as Ja}from"https://cdn.jsdelivr.net/npm/diff@7/+esm";import{html as Wa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ka({user:s,weight:i=1}){let t="q-transcribe-youtube",d="Transcribe a YouTube video",c=(0,qt.default)(`${s.email}#${t}`),u=Math.floor(c()*(Z.length-40)),o=u+Math.floor(c()*30)+10,e=Z[u][0],r=Z[o][1],l=Z.slice(u,o+1).map(([,,p])=>p).join(`
`),n=async p=>{let b=Ja(Ke(l),p,{ignoreCase:!0}).filter(({added:w,removed:T})=>w||T).reduce((w,{count:T})=>w+T,0);if(b>1*(o-u))throw new Error(`${b} differences`);return!0},a=Wa`
    <div class="mb-3">
      <h2 id="enhancing-accessibility-and-content-analysis-for-mystery-audiobooks">
        Enhancing Accessibility and Content Analysis for Mystery Audiobooks
      </h2>
      <p>
        <strong>Mystery Tales Publishing</strong> is an independent publisher specializing in mystery and suspense
        audiobooks. To broaden their audience and improve accessibility, they have been uploading narrated versions of
        their stories to YouTube. In addition to reaching visually impaired users, they want to leverage transcripts for
        content summarization, search indexing, and social media promotion.
      </p>
      <p>
        The company has identified that certain segments of their mystery story audiobooks generate the most engagement.
        However, transcribing entire videos can be time-consuming and may include irrelevant content. Therefore, they
        have decided to focus on transcribing only the most compelling segments. For instance, a particular segment—from
        <strong>${e}</strong> to <strong>${r}</strong>—is known to captivate listeners with a twist in the
        plot. An accurate transcript of this segment will:
      </p>
      <ul>
        <li>Enhance accessibility by providing a text alternative for hearing-impaired users.</li>
        <li>Improve search engine optimization (SEO) through indexed keywords.</li>
        <li>Support content analysis and summarization for promotional purposes.</li>
      </ul>
      <p>
        As part of a pilot project, you are tasked with transcribing the YouTube video segment of a mystery story
        audiobook. You are provided with a sample video that features a narrated mystery story. Your focus will be on
        the segment starting at <strong>${e}</strong> and ending at <strong>${r}</strong>.
      </p>
      <p>Your transcription should:</p>
      <ul>
        <li>Accurately capture all spoken dialogue and descriptive narration.</li>
        <li>Include appropriate punctuation and paragraph breaks to reflect natural speech.</li>
        <li>Exclude any extraneous noise or background commentary not relevant to the narrative.</li>
      </ul>
      <h2 id="your-task">Your Task</h2>
      <ol>
        <li><strong>Access the Video:</strong> Use the provided YouTube link to access the mystery story audiobook.</li>
        <li>
          <strong>Convert to Audio:</strong> Extract the audio for the segment between <strong>${e}</strong> and
          <strong>${r}</strong>.
        </li>
        <li><strong>Transcribe the Segment:</strong> Utilize automated speech-to-text tools as needed.</li>
      </ol>
      <p>By producing an accurate transcript of this key segment, Mystery Tales Publishing will be able to:</p>
      <ul>
        <li>
          <strong>Boost Accessibility:</strong> Provide high-quality captions and text alternatives for hearing-impaired
          users.
        </li>
        <li>
          <strong>Enhance SEO:</strong> Improve the discoverability of their content through better keyword indexing.
        </li>
        <li>
          <strong>Drive Engagement:</strong> Use the transcript for social media snippets, summaries, and promotional
          materials.
        </li>
        <li>
          <strong>Enable Content Analysis:</strong> Facilitate further analysis such as sentiment analysis, topic
          modeling, and reader comprehension studies.
        </li>
      </ul>

      <label for="${t}" class="form-label">
        What is the text of the transcript of this
        <a href="https://youtu.be/NRntuOJu4ok">Mystery Story Audiobook</a> between ${e} and ${r} seconds?
      </label>
      <textarea class="form-control" id="${t}" name="${t}" rows="10" required></textarea>
    </div>
  `;return{id:t,title:d,weight:i,question:a,answer:n}}var qt,Z,Tt=I(()=>{"use strict";qt=O(M(),1);V();Z=[[0,4.6," Ba n fgbezl zvqavtug, Qrgrpgvir Zvenaqn Oynxr sbhaq n frnyrq rairybcr ba ure qbbefgrc."],[5,9.2," Vgf jnk vzcevag ober na hasnzvyvne perfg, naq gur abgr vafvqr juvfcrerq,"],[9.6,11.8," Hapbire gur gehgu oruvaq funqbjf cnfg."],[12.6,14," N zlfgrel unq whfg ortha."],[14.6,18.9," Ol qnja, phevbfvgl qebir Zvenaqn gb fghql gur abgr orarngu n syvpxrevat ynzc."],[19.4,21.8," Rnpu jbeq erfbangrq jvgu frpergf naq jneavatf,"],[21.8,26," nf vs qnevat ure gb pbasebag ohevrq zrzbevrf naq ybat-sbetbggra gernpurel."],[26.4,29.6," Gur abgr zragvbarq na nonaqbarq znabe ba gur bhgfxvegf bs gbja."],[30,35.8," Neevivat gurer, Zvenaqn sbhaq vil-pubxrq jnyyf naq fvyrag pbeevqbef gung frrzrq gb zhezhe"],[35.8,38.4," bs frpergf gbb qnatrebhf gb sbetrg."],[38.4,41.7," Va gur tenaq sblre, qhfg qnaprq va gur zbeavat yvtug."],[41.7,46.3," N pebbxrq cbegenvg bs n fgrea zna jngpurq bire gur fcnpr, uvf rlrf uvagvat ng hagbyq"],[46.3,51," fgbevrf bs cnffvba naq orgenlny uvqqra oruvaq uvf cnvagrq fzvyr."],[51,53.5," N pernxvat fgnvepnfr orpxbarq hcjneq."],[53.5,58.5," Rnpu fgrc rpubrq yvxr n urnegorng, nf vs gur znabe vgfrys chyfrq jvgu zrzbevrf bs pynaqrfgvar"],[58.5,65.1," zrrgvatf naq ybfg cebzvfrf, vaivgvat Zvenaqn gb qvfpbire vgf uvqqra gehguf. Va n sbetbggra fghql,"],[65.3,70.4," fgnpxf bs lryybjrq yrggref ynl fpnggrerq ba na napvrag qrfx. Ryrtnag unaqjevgvat qrgnvyrq"],[70.4,75.2," zvqavtug eraqrmibhf naq frperg cnpgf, uvagvat ng n orgenlny gung unq bapr ebpxrq gur znabe'f"],[75.2,82.2," sbhaqngvba. N qryvpngr zhfvp obk erfgrq va n funqbjrq pbeare. Jura bcrarq, vg cynlrq n unhagvat"],[82.2,87.9," zrybql gung fgveerq Zvenaqn'f fbhy, n ghar gung oevqtrq cnfg naq cerfrag jvgu rnpu gerzoyvat abgr."],[88.4,93.3," Bhgfvqr, gur jvaq ubjyrq guebhtu oebxra jvaqbjf, pneelvat zhezhef bs ibvprf ybat fvyraprq."],[93.8,97.2," Zvenaqn cnhfrq, jbaqrevat vs gur znabe vgfrys jnf gelvat gb fcrnx,"],[97.6,100.5," erirnyvat frpergf ybpxrq njnl va vgf pehzoyvat jnyyf."],[101.3,105.3," Va n qhfgl yvoenel, ebjf bs oevggyr qvnevrf naq napvrag gbzrf orpxbarq ure."],[105.9,108.4," Bar yrqtre, svyyrq jvgu pelcgvp ragevrf,"],[108.8,113," erpbhagrq frperg zrrgvatf naq juvfcrerq nyyvnaprf gung uvagrq ng n uvqqra fbpvrgl."],[113.4,116.3," Gur anzr Rqzhaq Oynpxjryy rzretrq ercrngrqyl."],[117,119.6," Uvf cerfrapr frrzrq jbira vagb gur znabe'f snoevp."],[120.2,125.6," Rnpu zragvba, yvxr n tubfg va gur erpbeqf, hetrq Zvenaqn gb cebor qrrcre vagb uvf zlfgrevbhf yrtnpl."],[125.6,131.1," Va gur znabe'f artyrpgrq tneqra, gnatyrq ivarf pbaprnyrq n fgbar fgnghr erfrzoyvat Rqzhaq."],[131.8,138," Vgf cbfgher cbvagrq gbjneq na biretebja cngu, nf gubhtu hetvat Zvenaqn gb sbyybj n genvy bs bofpherq uvfgbel."],[138.8,143.7," Iraghevat nybat gur uvqqra cngu, Zvenaqn qvfpbirerq n aneebj cnffntr orarngu gjvfgrq ebbgf."],[144.4,150.5," Qvz yvtug erirnyrq napvrag flzobyf rgpurq vagb fgbar, rnpu znex n fvyrag pyhr gb n cnfg fuebhqrq va ravtzn."],[151.1,169.6," Qrrc va gur cnffntr fur hapbirerq n frperg punzore svyyrq jvgu eryvpf snqrq cubgbtencuf na beangr cbpxrg jngpu naq n qvnel jvgu n ybpx gung unq arire xabja n xrl Uvfgbel cerffrq va sebz nyy fvqrf Gur qvnel sentvyr cntrf gbyq bs sbeovqqra ybir naq orgenlny Rqzhaq jbeqf urnil jvgu erterg"],[169.9,173.1," cnvagrq n cbegenvg bs n zna pbreprq vagb npgf ur arire qrfverq,"],[173.4,175.5," n cnja va n tnzr bs cbjre naq znavchyngvba."],[176.5,180.4," Nf gjvyvtug sryy, Zvenaqn ergenprq ure fgrcf guebhtu rpubvat pbeevqbef."],[181.1,182.9," Gur znabe frrzrq nyvir jvgu zrzbevrf."],[182.9,187.7," Rnpu pernx naq funqbj juvfcrerq sentzragf bs n gentrql gung fcnaarq trarengvbaf."],[187.7,195," Va gur tenaq qvavat unyy, n ybat-sbetbggra onadhrg gnoyr fgbbq frg jvgu puvccrq cbeprynva naq gneavfurq fvyirejner."],[195.6,201.2," Gur erzanagf bs n bapr-ivoenag pryroengvba uvagrq ng na riravat gung raqrq va hafcrnxnoyr fbeebj."],[201.9,204.9," Fhqqrayl, n funec penfu rpubrq sebz n fvqr jvat."],[205.6,208.9," Enpvat gbjneq gur fbhaq, Zvenaqn qvfpbirerq n funggrerq zveebe,"],[209.1,213.1," vgf fpnggrerq funeqf ersyrpgvat n qvfgbegrq vzntr bs gur znabe'f tevz frpergf."],[213.7,218.1," Bar funeq pncgherq gur ersyrpgvba bs n zlfgrevbhf svther va ivagntr nggver."],[218.6,221.2," Jnf vg Rqzhaq be nabgure fcrpgre bs gur cnfg?"],[222.1,226.5," Gur sentzrag'f wnttrq yvarf fhttrfgrq gung nccrnenaprf jrer nf sentzragrq nf gur gehgu."],[227,229.7," Qrgrezvarq gb haqrefgnaq, Zvenaqn tngurerq rirel pyhr."],[230.1,233.6," Gur abgr, gur zhfvp obk, gur qvnel, naq abj gur zveebe sentzrag."],[234,237.9," Rnpu cvrpr jnf n guernq va n gncrfgel bs qrprcgvba naq qnex nyyvnaprf."],[238.7,243.1," Gung avtug, va n penzcrq fghql bs gur znabe, Zvenaqn ynvq bhg gur eryvpf yvxr n chmmyr."],[243.9,248," Gur pbaarpgvbaf nzbat gurz ortna gb sbez n cvpgher bs orgenlny naq pbafcvenpl,"],[248.3,250.4," uvagvat ng n frperg fbpvrgl'f vasyhrapr."],[251.3,254.4," Na byq arjfcncre pyvccvat zragvbarq n ynivfu znfdhrenqr onyy"],[254.4,256," ubfgrq va gur znabe lrnef ntb."],[256.7,259.7," Ehzbef fjveyrq bs n fpnaqny vaibyivat Rqzhaq Oynpxjryy"],[259.7,263.1," naq n zlfgrevbhf thrfg jubfr vqragvgl unq ybat orra pbaprnyrq."],[264.1,269.2," Frrxvat zber nafjref, Zvenaqn fbhtug bhg gur znabe'f pnergnxre, Ze. Unetebir."],[269.2,274.4," Uvf jrngurerq snpr naq thneqrq gbar fhttrfgrq ur uryq gur xrl gb gnyrf bs fpnaqny naq ybff"],[274.4,275.6," juvfcrerq guebhtu gur unyyf."],[276.5,281.9," Ze. Unetebir erirnyrq gung Rqzhaq unq bapr orra npphfrq bs bepurfgengvat n pehry qrprcgvba"],[281.9,282.6," ng gur onyy."],[283,288.4," N thrfg unq inavfurq jvgubhg genpr, naq fhfcvpvba sryy ba uvz, gubhtu fbzr juvfcrerq bs sbeprf"],[288.4,290.3," sne qnexre guna fvzcyr orgenlny."],[291.1,295.2," Gur byq zna fcbxr bs n uvqqra fnsr oruvaq n cbegenvg va gur qenjvat ebbz."],[295.7,298.5," Vagevthrq, Zvenaqn anivtngrq jvaqvat unyyjnlf"],[298.5,301.1," hagvy fur sbhaq gur snqrq cbegenvg bs n aboyrjbzna"],[301.1,304," jvgu rlrf gung frrzrq gb cvrepr gur irvy bs gvzr."],[304.9,307.5," Jvgu n pnhgvbhf ght, gur cbegenvg fuvsgrq,"],[308.1,309.5," erirnyvat n erprffrq fnsr."],[310,313.2," Vafvqr ynl qbphzragf, yrggref, naq n unaq-qenja znc,"],[313.6,315.8," n thvqr gung uvagrq ng gur ybpngvba bs frpergf"],[315.8,318.2," pncnoyr bs funggrevat ybat-uryq vyyhfvbaf."],[319.1,321.8," Gur znc yrq Zvenaqn gb n frpyhqrq puncry"],[321.8,334.1," ng gur znabe rqtr Jrngurerq fgbar fgrcf ober fvyrag jvgarff gb trarengvbaf bs pynaqrfgvar zrrgvatf naq juvfcrerq pbasrffvbaf cebzvfvat zber nafjref orlbaq vgf qbbe Vafvqr gur puncry pnaqyryvtug qnaprq npebff"],[334.1,339.5," fgnvarq tynff jvaqbjf. Va n uvqqra nypbir oruvaq gur nygne, n frevrf bs flzobyf zngpurq gubfr"],[339.5,345.4," rgpurq va gur frperg cnffntr, qrrcravat gur zlfgrel bs sbeovqqra evghnyf. Rnpu flzoby erfbangrq jvgu"],[345.4,351.8," abgrf sebz Rqzhaq'f qvnel, nf vs gur puncry vgfrys rpubrq gur cnfg. Zvenaqn sryg n puvyy. Rnpu znex,"],[351.8,357.8," rnpu snqrq vafpevcgvba jnf n cvrpr bs n chmmyr zrnag gb erirny n uvqqra gehgu. Va gur nypbir,"],[357.9,364.1," n fznyy, vagevpngryl ybpxrq obk njnvgrq. Bcravat vg, Zvenaqn qvfpbirerq n qryvpngr arpxynpr naq"],[364.1,370.1," n snqrq cubgbtencu bs n fzvyvat jbzna jubfr rlrf ober fvyrag fgbevrf bs ybir naq ybff."],[370.7,375.6," Gur arpxynpr, n gernfherq snzvyl urveybbz, jnf ratenirq jvgu vavgvnyf zngpuvat gubfr va Rqzhaq'f"],[375.6,381.7," qvnel. Vg uvagrq ng n sbeovqqra ebznapr naq n ibj gb cebgrpg n gehgu gung pbhyq hcraq erchgngvba"],[381.7,383.4," naq vtavgr serfu fpnaqny."],[384,386.6," N pernx sebz gur puncry qbbe fgnegyrq Zvenaqn."],[387.1,389.8," Crrxvat bhg, fur fnj n funqbjrq irre inavfu vagb n pbeevqbe."],[390.7,393.3," Gur harkcrpgrq cerfrapr qrrcrarq gur vagevthr,"],[393.6,396.4," yrnivat ure gb jbaqre vs fur jnf orvat jngpurq be sbyybjrq."],[397.2,398.8," Qrgrezvarq gb pbasebag gur zlfgrel,"],[399.5,401.2," Zvenaqn sbyybjrq gur ryhfvir svther."],[402,404.9," Va gur qvz pbeevqbe, syrrgvat tyvzcfrf bs qrgrezvangvba"],[404.9,406.9," naq uvqqra fbeebj rzretrq,"],[407.5,410.1," punyyratvat ure nffhzcgvbaf nobhg sevraq naq sbr nyvxr."],[410.7,413.9," Gur chefhvg yrq ure gb n aneebj, jvaqvat cnffntr orarngu gur puncry."],[414.8,417.9," Va gur bccerffvir qnexarff, gur nve terj pbyq naq urnil,"],[418.2,423.5," naq rirel rpub bs ure sbbgfgrcf frrzrq gb juvfcre jneavatf bs frpergf orfg yrsg haqvfgheorq."],[424,426.9," Va n fhogreenarna punzore, gur funqbj svanyyl unygrq."],[427.2,429.1," Gur svther'f ibvpr rzretrq sebz gur tybbz."],[429.5,431.7," Lbh'er pybfr gb gur gehgu, ohg or jnearq,"],[431.7,434.8," fbzr frpergf, bapr hapbirerq, pna arire or ohevrq ntnva."],[435.7,438.5," Gur zlfgrevbhf fgenatre vagebqhprq uvzfrys nf Ivpgbe,"],[439.1,440.6," n sbezre pbasvqnag bs Rqzhaq."],[441.3,443.9," Uvf jbeqf cnvagrq n gnyr bs pbrepvba naq orgenlny,"],[444.3,448.6," n argjbex bs uvqqra nyyvnaprf gung unq sbeprq Rqzhaq vagb na vzcbffvoyr pubvpr."],[449.4,452.3," Ivpgbe qrgnvyrq pynaqrfgvar zrrgvatf, pelcgvp pbqrf,"],[452.3,456.1," naq n frperg fbpvrgl gung znavchyngrq sngr sebz oruvaq gur fprarf."],[457,461.4," Zvenaqn yvfgrarq, rnpu eriryngvba gvtugravat gur xabgf bs fhfcvpvba nebhaq ure zvaq."],[462.3,465.6," Sebz jvguva uvf jbea pbng, Ivpgbe cebqhprq n snqrq wbheany"],[465.6,468.7," oevzzvat jvgu anzrf, qngrf, naq ravtzngvp flzobyf."],[469.1,471.1," Vgf pbagragf zveeberq Rqzhaq'f qvnel,"],[471.6,474.6," fgeratguravat gur pnfr sbe n pbafcvenpl ebbgrq va gernpurel."],[475.6,478.3," Gur wbheany uvagrq ng n uvqqra inhyg orarngu gur znabe,"],[478.7,482," jurer gur frperg fbpvrgl fgberq rivqrapr bs gurve znavchyngvbaf."],[482.8,485.5," Zvenaqn'f chyfr dhvpxrarq ng gur gubhtug bs haznfxvat"],[485.5,499.7," gubfr erfcbafvoyr sbe qrpnqrf bs qrprvg Ergheavat gb gur znabe znva unyy Zvenaqn ergenprq ure fgrcf jvgu erarjrq erfbyir Rirel funqbj va gur pbeevqbe abj frrzrq punetrq jvgu zrnavat Rnpu pernx bs jbbq n ceryhqr"],[499.7,505.5," gb shegure eriryngvbaf. Va gur znabe'f onfrzrag, oruvaq n pbaprnyrq cnary, Zvenaqn qvfpbirerq na"],[505.5,510.5," veba qbbe nqbearq jvgu napvrag flzobyf. Zngpuvat gubfr sebz gur puncry naq frperg cnffntr,"],[510.5,515.6," vg cebzvfrq npprff gb ohevrq gehguf naq qnzavat rivqrapr. Jvgu pnershy crefvfgrapr,"],[516.1,519.6," fur haybpxrq gur qbbe gb erirny n inhyg svyyrq jvgu yrqtref,"],[520.1,521.9," cubgbtencuf, naq pbqrq zrffntrf."],[522.6,525.1," Gur pbagragf cnvagrq n cvpgher bs cbjreshy svtherf"],[525.1,527.8," jrnivat n jro bs znavchyngvba naq terrq."],[528.5,530.6," Nzbat gur qbphzragf jnf n yrggre sebz Rqzhaq."],[531,534.3," Va urnegsryg cebfr, ur qrgnvyrq uvf vaare gbezrag naq qrsvnapr"],[534.3,536.3," ntnvafg gubfr jub unq rkcybvgrq uvf gehfg."],[537,540.1," Uvf jbeqf rkhqrq obgu erzbefr naq n ybatvat sbe erqrzcgvba."],[540.4,543.5," Gur yrggre vzcyvpngrq n erfcrpgrq ybpny qvtavgnel"],[543.5,547," jubfr choyvp crefban znfxrq n uvfgbel bs pbeehcgvba."],[547.8,549.5," Zvenaqn'f zvaq enprq jvgu gur vzcyvpngvbaf,"],[550.2,554.6," n zna bs vasyhrapr pbaprnyvat gur irel frpergf gung pbhyq gbccyr rfgnoyvfurq cbjre."],[555.2,561.4," Nf gur cvrprf pbairetrq, Zvenaqn ernyvmrq gur qvtavgnel'f ernpu rkgraqrq qrrc vagb gur pbzzhavgl."],[562.1,565.7," Uvf gvrf gb gur frperg fbpvrgl guerngrarq abg bayl gur znabe'f yrtnpl,"],[566.1,568.5," ohg nyfb gur irel snoevp bs gur gbja'f fbpvny beqre."],[569.3,573," Hafher bs jubz gb gehfg, Zvenaqn pbagnpgrq na vairfgvtngvir wbheanyvfg"],[573,578.9," erabjarq sbe rkcbfvat pbeehcgvba. Gurve grafr zrrgvat penpxyrq jvgu thneqrq jbeqf naq fvyrag"],[578.9,585.5," guerngf, lrg n zhghny qrgrezvangvba gb harnegu gur gehgu cerinvyrq. Gbtrgure, gurl cbherq bire"],[585.5,591.7," rirel fpenc bs rivqrapr. Yrqtref, cubgbtencuf, naq pbqrq zrffntrf vagregjvarq gb sbez n aneengvir"],[591.7,597.5," bs pynaqrfgvar cbjre cynlf, n fgehttyr sbe pbageby gung fcnaarq qrpnqrf naq raqnatrerq yvirf."],[598.2,602.2," Nf gurve vairfgvtngvba tnvarq zbzraghz, bzvabhf jneavatf ortna gb fhesnpr."],[602.9,605.8," Nabalzbhf zrffntrf hetrq Zvenaqn gb prnfr ure vadhvevrf,"],[606.2,610.4," vzcylvat gung fbzr gehguf jrer gbb qnatrebhf gb rkcbfr naq jbhyq pbzr ng n qver pbfg."],[611.2,615.2," Bar avtug, ure bssvpr jnf enafnpxrq, yrnivat oruvaq n oybbq-erq abgr."],[616,618.4," Fvyrapr gur gehgu, be vg jvyy fvyrapr lbh."],[619.4,624.3," Gur puvyyvat guerng haqrefpberq gur crevy bs ure dhrfg naq fgrryrq ure erfbyir shegure."],[625.1,630.9," Jvgu rirel cvrpr bs rivqrapr abj va unaq naq gur wbheanyvfg ng ure fvqr, Zvenaqn cercnerq sbe gur hygvzngr pbasebagngvba."],[631.9,637.2," Gur frperg fbpvrgl'f vagevpngr jro bs yvrf jnf nobhg gb haeniry va gur unefu yvtug bs whfgvpr."],[637.9,642.9," Va gur svany erpxbavat, orarngu gur tyner bs choyvp fpehgval, gur uvqqra pnony jnf rkcbfrq."],[643.3,645.7," Gur qvtavgnel naq uvf pbubegf jrer uryq nppbhagnoyr."],[646,654.3," Gubhtu fpneerq ol gur beqrny, Zvenaqn rzretrq nf n fgrnqsnfg thneqvna bs gehgu, ure yrtnpl sberire rgpurq va gur juvfcref bs zlfgrel."],[654.3,654.4," Gunax lbh."]]});var St,kt,Et=I(()=>{"use strict";St=s=>new Promise((i,t)=>{let d=new Image;d.onload=()=>i(d),d.onerror=t,d.src=s}),kt=s=>{let i=document.createElement("canvas"),t=i.getContext("2d");return i.width=s.width,i.height=s.height,t.drawImage(s,0,0),t.getImageData(0,0,i.width,i.height).data}});var Ct={};L(Ct,{default:()=>Ya});import{html as At}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Ya({weight:s=1}){let i="q-image-jigsaw",t="Reconstruct an image",d={"0,0":"2,1","0,1":"1,1","0,2":"4,1","0,3":"0,3","0,4":"0,1","1,0":"1,4","1,1":"2,0","1,2":"2,4","1,3":"4,2","1,4":"2,2","2,0":"0,0","2,1":"3,2","2,2":"4,3","2,3":"3,0","2,4":"3,4","3,0":"1,0","3,1":"2,3","3,2":"3,3","3,3":"4,4","3,4":"0,2","4,0":"3,1","4,1":"1,2","4,2":"1,3","4,3":"0,4","4,4":"4,0"},c=await fetch("jigsaw.webp").then(g=>g.blob()),u=await createImageBitmap(c),o=5,e=u.width/o,r=u.height/o,l=document.createElement("canvas");l.width=u.width,l.height=u.height;let n=l.getContext("2d");Object.entries(d).forEach(([g,b])=>{let[m,w]=g.split(",").map(Number),[T,y]=b.split(",").map(Number),h=w*e,A=m*r,q=y*e,x=T*r;n.drawImage(u,h,A,e,r,q,x,e,r)});let a=n.getImageData(0,0,l.width,l.height).data,p=async()=>{let g=document.getElementById(i);if(!g.files.length)throw new Error("No image uploaded");let b=g.files[0],m=await St(URL.createObjectURL(b)),w;try{w=kt(m)}catch(T){throw new Error(`Could not process image. Is it a browser-supported image? ${T.message}`)}if(!a.every((T,y)=>T===w[y]))throw new Error("Image pixels do not match the original");return!0},f=At`
    <div class="mb-3">
      <h2 id="image-reconstruction-for-forensic-analysis">Image Reconstruction for Forensic Analysis</h2>
      <p>
        <strong>PixelGuard Solutions</strong> is a digital forensics firm specializing in the recovery and analysis of
        visual evidence for law enforcement and corporate investigations. One of their recurring challenges involves
        reconstructing damaged or deliberately scrambled images to reveal hidden details critical to solving cases.
      </p>
      <p>
        In a recent investigation, law enforcement received an anonymous tip involving a scrambled image that appeared
        to contain sensitive information. The image had been deliberately cut into 25 (5x5) pieces and rearranged to
        obfuscate its content. Recovering the original image was essential for uncovering evidence related to the case.
      </p>
      <p>
        PixelGuard&#39;s forensic team extracted the scrambled pieces and obtained a mapping file that specifies the
        transformation from the original (row, col) positions to the new positions. However, the team now needs to
        reassemble the image according to this mapping to restore its original appearance.
      </p>
      <h2 id="your-task">Your Task</h2>
      <p>
        As a digital forensics analyst at PixelGuard Solutions, your task is to reconstruct the original image from its
        scrambled pieces. You are provided with:
      </p>
      <ul>
        <li>The 25 individual image pieces (put together as a single image).</li>
        <li>
          A mapping file detailing the original (row, col) position for each piece and its current (row, col) location.
        </li>
      </ul>
      <p>
        Your reconstructed image will be critical evidence in the investigation. Once assembled, the image must be
        uploaded to the secure case management system for further analysis by the investigative team.
      </p>
      <ol>
        <li>
          <strong>Understand the Mapping:</strong> Review the provided mapping file that shows how each piece&#39;s
          original coordinates (row, col) relate to its current scrambled position.
        </li>
        <li>
          <strong>Reassemble the Image:</strong> Using the mapping, reassemble the 5x5 grid of image pieces to
          reconstruct the original image. You may use an image processing library (e.g., Python&#39;s Pillow,
          ImageMagick, or a similar tool) to automate the reconstruction process.
        </li>
        <li>
          <strong>Output the Reconstructed Image:</strong> Save the reassembled image in a lossless format (e.g., PNG or
          WEBP). Upload the reconstructed image to the secure case management system as required by PixelGuard’s
          workflow.
        </li>
      </ol>
      <p>By accurately reconstructing the scrambled image, PixelGuard Solutions will:</p>
      <ul>
        <li>
          <strong>Reveal Critical Evidence:</strong> Provide investigators with a clear view of the original image,
          which may contain important details related to the case.
        </li>
        <li>
          <strong>Enhance Analytical Capabilities:</strong> Enable further analysis and digital enhancements that can
          lead to breakthroughs in the investigation.
        </li>
        <li>
          <strong>Maintain Chain of Custody:</strong> Ensure that the reconstruction process is documented and reliable,
          supporting the admissibility of the evidence in court.
        </li>
        <li>
          <strong>Improve Operational Efficiency:</strong> Demonstrate the effectiveness of automated image
          reconstruction techniques in forensic investigations.
        </li>
      </ul>

      <p>Here is the image. It is a 500x500 pixel image that has been cut into 25 (5x5) pieces:</p>
      <p><img src="jigsaw.webp" /></p>
      <p>Here is the mapping of each piece:</p>
      <table class="table table-sm">
        <thead>
          <tr>
            <th>Original Row</th>
            <th>Original Column</th>
            <th>Scrambled Row</th>
            <th>Scrambled Column</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(d).map(([g,b])=>At`<tr>
                <td>${b.split(",")[0]}</td>
                <td>${b.split(",")[1]}</td>
                <td>${g.split(",")[0]}</td>
                <td>${g.split(",")[1]}</td>
              </tr>`)}
        </tbody>
      </table>
      <label for="${i}" class="form-label">
        Upload the reconstructed image by moving the pieces from the scrambled position to the original position:
      </label>
      <input class="form-control" id="${i}" name="${i}" type="file" accept="image/*" />
    </div>
  `;return{id:i,title:t,weight:s,question:f,answer:p}}var It=I(()=>{"use strict";Et()});import{html as N,render as Ot}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var ce=(s,i)=>`${s} ${s==1?"mark":"marks"}`+(i===void 0?"":` \xB7 Bonus: ${i} ${i==1?"mark":"marks"}`);function de(s,i){let t=N`<ol class="mt-3">
    ${s.map(({id:u,title:o,weight:e,bonus:r})=>N`<li><a href="#h${u}">${o}</a> (${ce(e,r)})</li>`)}
  </ol>`,d=[N`<h1 class="display-6">Questions</h1>`,t,...s.map(({id:u,title:o,weight:e,bonus:r,bonusMessage:l,question:n,help:a},p)=>(a&&!Array.isArray(a)&&(a=[a]),N`
        <details class="card my-5" data-question="${u}" id="h${u}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${p+1}</span>
            <span class="flex-grow-1">${o} (${ce(e,r)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${r===void 0?"":N`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${l||(r?N`Students who attempted it will receive <strong>${r} bonus ${r==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:N`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${a?a.map(f=>N`<div class="card-body border-bottom">${f}</div>`):""}
          <div class="card-body">${n}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${u}">Check</button>
          </div>
        </details>
      `))],c={index:t,questions:d};for(let[u,o]of i)Ot(c[o],u)}import{unsafeHTML as _t}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as Dt}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var ue="https://tds.s-anand.net",pe=s=>s&&!s.match(/^(https?|mailto):/),Ht=new Dt({renderer:{image(s,i,t){return pe(s)&&(s=`${ue}/${s}`),`<img src="${s}" alt="${t}" ${i?`title="${i}"`:""} class="img-fluid" loading="lazy">`},link(s,i,t){return pe(s)&&(s=`${ue}/${s.endsWith(".md")?`#/${s.replace(/\.md$/,"")}`:s}`),`<a href="${s}" ${i?`title="${i}"`:""} target="_blank">${t}</a>`}}}),R=s=>_t(Ht.parse(s));var ge=`## Cleaning Data with OpenRefine

[![Cleaning data with OpenRefine](https://i.ytimg.com/vi_webp/zxEtfHseE84/sddefault.webp)](https://youtu.be/zxEtfHseE84)

This session covers the use of OpenRefine for data cleaning, focusing on resolving entity discrepancies:

- **Data Upload and Project Creation**: Import data into OpenRefine and create a new project for analysis.
- **Faceting Data**: Use text facets to group similar entries and identify frequency of address crumbs.
- **Clustering Methodology**: Apply clustering algorithms to merge similar entries with minor differences, such as punctuation.
- **Manual and Automated Clustering**: Learn to merge clusters manually or in one go, trusting the system's clustering accuracy.
- **Entity Resolution**: Clean and save the data by resolving multiple versions of the same entity using Open Refine.

Here are links used in the video:

- [OpenRefine software](https://openrefine.org)
- [Dataset for OpenRefine](https://drive.google.com/file/d/1ccu0Xxk8UJUa2Dz4lihmvzhLjvPy42Ai/view)
`;var fe=`## Data Aggregation in Excel

[![Data aggregation in Excel](https://i.ytimg.com/vi_webp/NkpT0dDU8Y4/sddefault.webp)](https://youtu.be/NkpT0dDU8Y4)

You'll learn data aggregation and visualization techniques in Excel, covering:

- **Data Cleanup**: Remove empty columns and rows with missing values.
- **Creating Excel Tables**: Convert raw data into tables for easier manipulation and formula application.
- **Date Manipulation**: Extract week, month, and year from date columns using Excel functions (WEEKNUM, TEXT).
- **Color Scales**: Apply color scales to visualize clusters and trends in data over time.
- **Pivot Tables**: Create pivot tables to aggregate data by location and date, summarizing values weekly and monthly.
- **Sparklines**: Use sparklines to visualize trends within pivot tables, making data patterns more apparent.
- **Data Bars**: Implement data bars for graphical illustrations of numerical columns, showing trends and waves.

Here are links used in the video:

- [COVID-19 data Excel file - raw data](https://docs.google.com/spreadsheets/d/14HLgSmME95q--6lcBv9pUstqHL183wTd/view)
`;var me=`## Data Cleansing in Excel

[![Clean up data in Excel](https://i.ytimg.com/vi_webp/7du7xkqeu4s/sddefault.webp)](https://youtu.be/7du7xkqeu4s)

You'll learn basic but essential data cleaning techniques in Excel, covering:

- **Find and Replace**: Use Ctrl+H to replace or remove specific terms (e.g., removing "[more]" from country names).
- **Changing Data Formats**: Convert columns from general to numerical format.
- **Removing Extra Spaces**: Use the TRIM function to clean up unnecessary spaces in text.
- **Identifying and Removing Blank Cells**: Highlight and delete entire rows with blank cells using the "Go To Special" function.
- **Removing Duplicates**: Use the "Remove Duplicates" feature to eliminate duplicate entries, demonstrated with country names.

Here are links used in the video:

- [List of Largest Cities Excel file](https://docs.google.com/spreadsheets/d/1jl8tHGoxmIba4J78aJVfT9jtZv7lfCbV/view)
`;var he=`## Data Preparation in DuckDB

[![DuckDB](https://i.ytimg.com/vi_webp/fZj6kTwXN1U/sddefault.webp)](https://www.youtube.com/watch?v=Fg8n-O0dhrI&list=PLw2SS5iImhEThtiGNPiNenOr2tVvLj6H7&index=2)

DuckDB's SQL engine can handle large files quickly. Below are common cleaning tasks using the DuckDB CLI.

### Create a Sample Dataset

Let's create a sample dataset that mimics real business data patterns - incomplete customer records, time-series orders, and regional variations. Before working with messy production data, you need a controlled environment to test data cleaning techniques. This sample represents common e-commerce scenarios: missing customer info (20% of orders), seasonal patterns (15-day cycles), and geographic segmentation that drive business decisions like inventory placement and marketing campaigns.

\`\`\`bash
duckdb sample.duckdb <<'SQL'
CREATE OR REPLACE TABLE orders AS
SELECT
  seq AS order_id,
  CASE WHEN seq % 5 = 0 THEN NULL ELSE 'Customer ' || seq END AS customer,
  date '2025-01-01' + CAST(seq % 15 AS INTEGER) AS order_date,
  CASE WHEN seq % 3 = 0 THEN 'Widget ' || seq ELSE 'Gadget ' || seq END AS product,
  round(random()*1000, 2) AS amount,
  CASE WHEN seq % 4 = 0 THEN 'EU' ELSE 'US' END AS region
FROM range(1, 50) tbl(seq);
SQL
\`\`\`

### Create a Messy CSV

Let's also simulate real-world data export issues - unescaped quotes, missing delimiters, and malformed records that break standard CSV parsers. Data rarely arrives clean. Export systems fail, manual data entry introduces errors, and third-party integrations send malformed files. Learning to handle corrupted CSV files prevents hours of debugging and ensures your data pipeline doesn't break when inevitably receiving bad data from vendors, APIs, or legacy systems.

\`\`\`bash
cat <<'EOF' > messy_orders.csv
order_id,customer,order_date,product,amount,region
1,Customer 1,2025-01-01,Widget 1,100,US
"2,Customer 2,2025-01-02,Gadget 2,200,US
3,Customer 3,2025-01-03,Gadget 3,300,EU
EOF
\`\`\`

### Create a Big CSV

Next, we'll create a large dataset to practice memory-efficient processing techniques that handle files too big to fit in RAM. When working with millions of customer records, transaction logs, or sensor data, traditional tools crash or run out of memory. DuckDB's streaming capabilities let you process 100GB+ files on laptops by reading data in chunks, making big data analysis accessible without expensive infrastructure.

\`\`\`bash
duckdb sample.duckdb <<'SQL'
COPY (SELECT seq AS id, random() AS val FROM range(100000)) TO 'big.csv';
SQL
\`\`\`

### Exploratory Data Analysis

We need to examine our data structure and quality before making business decisions. Every data analysis starts with understanding what you have - missing values can skew customer segmentation, outliers affect revenue forecasting, and data types determine which analytical techniques work. Quick EDA prevents costly mistakes like launching marketing campaigns based on incomplete customer data or setting prices using corrupted transaction amounts.

\`\`\`sql
-- Preview and get stats
SELECT * FROM orders LIMIT 5;
DESCRIBE orders;
SELECT COUNT(*) AS n, AVG(amount) AS avg_amount FROM orders;
\`\`\`

### Converting Data to Other Formats

Let's export cleaned data to formats optimized for different business needs. Analytics teams need Parquet for fast querying, APIs require JSON for web integration, and executives want CSV for Excel compatibility. Format conversion ensures your cleaned data reaches every stakeholder in their preferred format, enabling faster decision-making across departments without forcing everyone to learn SQL.

\`\`\`sql
COPY (SELECT * FROM orders) TO 'orders.json' (FORMAT JSON);
COPY (SELECT * FROM orders) TO 'orders.parquet' (FORMAT PARQUET);
\`\`\`

### Reading Messy CSV

We need to handle corrupted files that would normally crash your data pipeline. Real-world CSV files from vendors, legacy systems, or manual exports often contain malformed rows that break standard parsers. Instead of spending hours manually fixing files or losing critical business data, DuckDB's error handling lets you salvage usable records while identifying problem areas for follow-up with data providers.

\`\`\`sql
-- Skip bad lines while loading
SELECT *
FROM read_csv_auto('messy_orders.csv', ignore_errors=true);
\`\`\`

### Handling Missing Values

It's important to address incomplete data that could lead to wrong business conclusions. Missing customer names prevent personalized marketing, absent transaction amounts skew revenue calculations, and incomplete addresses block shipping. Rather than excluding entire records and losing valuable information, strategic imputation preserves data for analysis while clearly marking assumptions made during the cleaning process.

\`\`\`sql
-- Replace null customer names
SELECT COALESCE(customer, 'Unknown') AS customer FROM orders;
\`\`\`

### String Operations

It's common to standardize text data that comes from multiple sources with inconsistent formatting. Product names from different suppliers use varying cases, customer entries have extra spaces, and imported data contains mixed formatting. Clean, consistent strings enable accurate grouping for inventory management, prevent duplicate customer records, and ensure search functionality works properly across your application.

\`\`\`sql
SELECT DISTINCT TRIM(LOWER(product)) AS clean_product FROM orders;
\`\`\`

### Date Parsing and Conversion

Typically, we transform dates into different formats that enable time-based business analysis. Raw date strings from different systems use various formats that prevent proper sorting and filtering. Converting to standard formats enables monthly sales reporting, seasonal trend analysis, and time-based customer segmentation - critical for inventory planning, marketing campaigns, and financial forecasting.

\`\`\`sql
SELECT order_id, STRFTIME(order_date, '%Y-%m') AS order_month FROM orders;
\`\`\`

### Conditional Logic and Binning

A common task is to categorize continuous data into meaningful business segments that drive decision-making. Converting exact dollar amounts into price tiers enables targeted marketing (premium vs budget customers), inventory classification (high/medium/low value items), and commission structures. This segmentation forms the foundation for personalized pricing, customer targeting, and performance analysis.

\`\`\`sql
SELECT
  order_id,
  CASE WHEN amount > 700 THEN 'high' WHEN amount > 300 THEN 'medium' ELSE 'low' END AS price_band
FROM orders;
\`\`\`

### Regex Search and Replace

We often need to clean complex text patterns that simple string operations can't handle. Product descriptions contain multiple spaces, phone numbers have inconsistent formatting, and addresses mix abbreviations with full words. Regular expressions fix these patterns systematically, ensuring consistent data quality for customer communications, shipping integrations, and search functionality.

\`\`\`sql
SELECT REGEXP_REPLACE(product, '\\\\s+', ' ', 'g') AS tidy_product FROM orders;
\`\`\`

### Working with Multiple Formats

Let's combine data from different sources that use various file formats. Modern businesses receive data as CSV exports, JSON from APIs, and Parquet from data warehouses. Rather than maintaining separate processing pipelines, DuckDB's format flexibility lets you join orders from your CSV exports with customer data from JSON APIs and inventory levels from Parquet files in a single query.

\`\`\`sql
CREATE TABLE json_orders AS SELECT * FROM read_json_auto('orders.json');
CREATE TABLE parquet_orders AS SELECT * FROM read_parquet('orders.parquet');
SELECT * FROM orders UNION ALL SELECT * FROM parquet_orders;
\`\`\`

### Processing in Chunks

We handle massive datasets that exceed available memory by processing them in manageable segments. When analyzing years of transaction logs, customer behavior data, or sensor readings, loading everything at once crashes systems. Chunk processing enables analysis of terabyte-scale datasets on standard hardware, making enterprise-level data analysis accessible for fraud detection, customer lifetime value calculations, and operational analytics.

\`\`\`sql
SELECT * FROM read_csv_auto('big.csv') LIMIT 1000 OFFSET 0;
SELECT * FROM read_csv_auto('big.csv') LIMIT 1000 OFFSET 1000;
\`\`\`

### Filtering Rows and Dropping Columns

We'll focus analysis on relevant data subsets while removing sensitive or unnecessary information. Business analysis rarely needs all data - marketing teams want current customers, finance needs profitable regions, and product managers focus on active items. Efficient filtering reduces processing time, protects sensitive data (removing PII columns), and ensures analysis focuses on business-relevant subsets rather than getting lost in comprehensive but unfocused datasets.

\`\`\`sql
SELECT order_id, amount FROM orders WHERE region = 'US';
SELECT * EXCLUDE region FROM orders;
\`\`\`

### Derived Columns

Now, let's create new business metrics from existing data that drive key performance indicators. Raw transaction amounts become profit margins with tax calculations, customer regions enable territory-based analysis, and dates support seasonal comparisons. These derived metrics power executive dashboards, sales team performance tracking, and automated business rules without requiring manual calculations or separate reporting tools.

\`\`\`sql
SELECT *, amount * 0.1 AS tax, UPPER(region) AS region_code FROM orders;
\`\`\`

### Summaries and Pivots

A big part of data preparation is to transform detailed transaction data into executive-level insights that inform strategic decisions. Converting thousands of individual orders into regional sales summaries, customer segment performance, and product category trends enables quick identification of growth opportunities, underperforming markets, and inventory optimization needs. These aggregations become the foundation for board presentations, budget planning, and strategic initiatives.

\`\`\`sql
-- Aggregation
SELECT region, COUNT(*) AS n_orders, SUM(amount) AS total FROM orders GROUP BY region;

-- Pivot by region
SELECT *
FROM orders
PIVOT(COUNT(*) FOR region IN ('US', 'EU'));
\`\`\`

Useful links:

- [DuckDB Documentation](https://duckdb.org/docs/)
- [SQL Functions](https://duckdb.org/docs/sql/functions/overview)
- [DuckDB Extensions](https://duckdb.org/docs/extensions/overview)
`;var be=`## Data Preparation in the Editor

[![Data preparation in the editor](https://i.ytimg.com/vi_webp/99lYu43L9uM/sddefault.webp)](https://youtu.be/99lYu43L9uM)

You'll learn how to use a text editor [Visual Studio Code](https://code.visualstudio.com/) to process and clean data, covering:

- **Format** JSON files
- **Find all** and multiple cursors to extract specific fields
- **Sort** lines
- **Delete duplicate** lines
- **Replace** text with multiple cursors

Here are the links used in the video:

- [City-wise product sales JSON](https://drive.google.com/file/d/1VEnKChf4i04iKsQfw0MwoJlfkOBGQ65B/view?usp=drive_link)
`;var ye=`## Data Preparation in the Shell

[![Data preparation in the shell](https://i.ytimg.com/vi_webp/XEdy4WK70vU/sddefault.webp)](https://youtu.be/XEdy4WK70vU)

You'll learn how to use UNIX tools to process and clean data, covering:

- \`curl\` (or \`wget\`) to fetch data from websites.
- \`gzip\` (or \`xz\`) to compress and decompress files.
- \`wc\` to count lines, words, and characters in text.
- \`head\` and \`tail\` to get the start and end of files.
- \`cut\` to extract specific columns from text.
- \`uniq\` to de-duplicate lines.
- \`sort\` to sort lines.
- \`grep\` to filter lines containing specific text.
- \`sed\` to search and replace text.
- \`awk\` for more complex text processing.

[Data preparation in the shell - Notebook](https://colab.research.google.com/drive/1KSFkQDK0v__XWaAaHKeQuIAwYV0dkTe8)

UNIX has a great set of tools to clean and analyze data.

This is important because [these tools are](https://jeroenjanssens.com/dsatcl/chapter-1-introduction#why-data-science-at-the-command-line):

- **Agile**: You can quickly explore data and see the results.
- **Fast**: They're written in C. They're easily parallelizable.
- **Popular**: Most systems and languages support shell commands.

In [this notebook](https://colab.research.google.com/drive/1KSFkQDK0v__XWaAaHKeQuIAwYV0dkTe8), we'll explore log files with these shell-based commands.

## Download logs

[This file](https://drive.google.com/file/d/1J1ed4iHFAiS1Xq55aP858OEyEMQ-uMnE/view) has Apache web server logs for the site [s-anand.net](https://s-anand.net/) in the month of April 2024.

You can download files using \`wget\` or \`curl\`. One of these is usually available by default on most systems.

We'll use \`curl\` to download the file from the URL \`https://drive.usercontent.google.com/uc?id=1J1ed4iHFAiS1Xq55aP858OEyEMQ-uMnE&export=download\`

\`\`\`python
# curl has LOTs of options. You won't remember most, but it's fun to geek out.
!curl --help all
\`\`\`

    Usage: curl [options...] <url>
         --abstract-unix-socket <path> Connect via abstract Unix domain socket
         --alt-svc <file name> Enable alt-svc with this cache file
         --anyauth            Pick any authentication method
     -a, --append             Append to target file when uploading
         --aws-sigv4 <provider1[:provider2[:region[:service]]]> Use AWS V4 signature authentication
         --basic              Use HTTP Basic Authentication
         --cacert <file>      CA certificate to verify peer against
         --capath <dir>       CA directory to verify peer against
     -E, --cert <certificate[:password]> Client certificate file and password
         --cert-status        Verify the status of the server cert via OCSP-staple
         --cert-type <type>   Certificate type (DER/PEM/ENG)
         --ciphers <list of ciphers> SSL ciphers to use
         --compressed         Request compressed response
         --compressed-ssh     Enable SSH compression
     -K, --config <file>      Read config from a file
         --connect-timeout <fractional seconds> Maximum time allowed for connection
         --connect-to <HOST1:PORT1:HOST2:PORT2> Connect to host
     -C, --continue-at <offset> Resumed transfer offset
     -b, --cookie <data|filename> Send cookies from string/file
     -c, --cookie-jar <filename> Write cookies to <filename> after operation
         --create-dirs        Create necessary local directory hierarchy
         --create-file-mode <mode> File mode for created files
         --crlf               Convert LF to CRLF in upload
         --crlfile <file>     Use this CRL list
         --curves <algorithm list> (EC) TLS key exchange algorithm(s) to request
     -d, --data <data>        HTTP POST data
         --data-ascii <data>  HTTP POST ASCII data
         --data-binary <data> HTTP POST binary data
         --data-raw <data>    HTTP POST data, '@' allowed
         --data-urlencode <data> HTTP POST data url encoded
         --delegation <LEVEL> GSS-API delegation permission
         --digest             Use HTTP Digest Authentication
     -q, --disable            Disable .curlrc
         --disable-eprt       Inhibit using EPRT or LPRT
         --disable-epsv       Inhibit using EPSV
         --disallow-username-in-url Disallow username in url
         --dns-interface <interface> Interface to use for DNS requests
         --dns-ipv4-addr <address> IPv4 address to use for DNS requests
         --dns-ipv6-addr <address> IPv6 address to use for DNS requests
         --dns-servers <addresses> DNS server addrs to use
         --doh-cert-status    Verify the status of the DoH server cert via OCSP-staple
         --doh-insecure       Allow insecure DoH server connections
         --doh-url <URL>      Resolve host names over DoH
     -D, --dump-header <filename> Write the received headers to <filename>
         --egd-file <file>    EGD socket path for random data
         --engine <name>      Crypto engine to use
         --etag-compare <file> Pass an ETag from a file as a custom header
         --etag-save <file>   Parse ETag from a request and save it to a file
         --expect100-timeout <seconds> How long to wait for 100-continue
     -f, --fail               Fail silently (no output at all) on HTTP errors
         --fail-early         Fail on first transfer error, do not continue
         --fail-with-body     Fail on HTTP errors but save the body
         --false-start        Enable TLS False Start
     -F, --form <name=content> Specify multipart MIME data
         --form-escape        Escape multipart form field/file names using backslash
         --form-string <name=string> Specify multipart MIME data
         --ftp-account <data> Account data string
         --ftp-alternative-to-user <command> String to replace USER [name]
         --ftp-create-dirs    Create the remote dirs if not present
         --ftp-method <method> Control CWD usage
         --ftp-pasv           Use PASV/EPSV instead of PORT
     -P, --ftp-port <address> Use PORT instead of PASV
         --ftp-pret           Send PRET before PASV
         --ftp-skip-pasv-ip   Skip the IP address for PASV
         --ftp-ssl-ccc        Send CCC after authenticating
         --ftp-ssl-ccc-mode <active/passive> Set CCC mode
         --ftp-ssl-control    Require SSL/TLS for FTP login, clear for transfer
     -G, --get                Put the post data in the URL and use GET
     -g, --globoff            Disable URL sequences and ranges using {} and []
         --happy-eyeballs-timeout-ms <milliseconds> Time for IPv6 before trying IPv4
         --haproxy-protocol   Send HAProxy PROXY protocol v1 header
     -I, --head               Show document info only
     -H, --header <header/@file> Pass custom header(s) to server
     -h, --help <category>    Get help for commands
         --hostpubmd5 <md5>   Acceptable MD5 hash of the host public key
         --hostpubsha256 <sha256> Acceptable SHA256 hash of the host public key
         --hsts <file name>   Enable HSTS with this cache file
         --http0.9            Allow HTTP 0.9 responses
     -0, --http1.0            Use HTTP 1.0
         --http1.1            Use HTTP 1.1
         --http2              Use HTTP 2
         --http2-prior-knowledge Use HTTP 2 without HTTP/1.1 Upgrade
         --http3              Use HTTP v3
         --ignore-content-length Ignore the size of the remote resource
     -i, --include            Include protocol response headers in the output
     -k, --insecure           Allow insecure server connections
         --interface <name>   Use network INTERFACE (or address)
     -4, --ipv4               Resolve names to IPv4 addresses
     -6, --ipv6               Resolve names to IPv6 addresses
     -j, --junk-session-cookies Ignore session cookies read from file
         --keepalive-time <seconds> Interval time for keepalive probes
         --key <key>          Private key file name
         --key-type <type>    Private key file type (DER/PEM/ENG)
         --krb <level>        Enable Kerberos with security <level>
         --libcurl <file>     Dump libcurl equivalent code of this command line
         --limit-rate <speed> Limit transfer speed to RATE
     -l, --list-only          List only mode
         --local-port <num/range> Force use of RANGE for local port numbers
     -L, --location           Follow redirects
         --location-trusted   Like --location, and send auth to other hosts
         --login-options <options> Server login options
         --mail-auth <address> Originator address of the original email
         --mail-from <address> Mail from this address
         --mail-rcpt <address> Mail to this address
         --mail-rcpt-allowfails Allow RCPT TO command to fail for some recipients
     -M, --manual             Display the full manual
         --max-filesize <bytes> Maximum file size to download
         --max-redirs <num>   Maximum number of redirects allowed
     -m, --max-time <fractional seconds> Maximum time allowed for transfer
         --metalink           Process given URLs as metalink XML file
         --negotiate          Use HTTP Negotiate (SPNEGO) authentication
     -n, --netrc              Must read .netrc for user name and password
         --netrc-file <filename> Specify FILE for netrc
         --netrc-optional     Use either .netrc or URL
     -:, --next               Make next URL use its separate set of options
         --no-alpn            Disable the ALPN TLS extension
     -N, --no-buffer          Disable buffering of the output stream
         --no-keepalive       Disable TCP keepalive on the connection
         --no-npn             Disable the NPN TLS extension
         --no-progress-meter  Do not show the progress meter
         --no-sessionid       Disable SSL session-ID reusing
         --noproxy <no-proxy-list> List of hosts which do not use proxy
         --ntlm               Use HTTP NTLM authentication
         --ntlm-wb            Use HTTP NTLM authentication with winbind
         --oauth2-bearer <token> OAuth 2 Bearer Token
     -o, --output <file>      Write to file instead of stdout
         --output-dir <dir>   Directory to save files in
     -Z, --parallel           Perform transfers in parallel
         --parallel-immediate Do not wait for multiplexing (with --parallel)
         --parallel-max <num> Maximum concurrency for parallel transfers
         --pass <phrase>      Pass phrase for the private key
         --path-as-is         Do not squash .. sequences in URL path
         --pinnedpubkey <hashes> FILE/HASHES Public key to verify peer against
         --post301            Do not switch to GET after following a 301
         --post302            Do not switch to GET after following a 302
         --post303            Do not switch to GET after following a 303
         --preproxy [protocol://]host[:port] Use this proxy first
     -#, --progress-bar       Display transfer progress as a bar
         --proto <protocols>  Enable/disable PROTOCOLS
         --proto-default <protocol> Use PROTOCOL for any URL missing a scheme
         --proto-redir <protocols> Enable/disable PROTOCOLS on redirect
     -x, --proxy [protocol://]host[:port] Use this proxy
         --proxy-anyauth      Pick any proxy authentication method
         --proxy-basic        Use Basic authentication on the proxy
         --proxy-cacert <file> CA certificate to verify peer against for proxy
         --proxy-capath <dir> CA directory to verify peer against for proxy
         --proxy-cert <cert[:passwd]> Set client certificate for proxy
         --proxy-cert-type <type> Client certificate type for HTTPS proxy
         --proxy-ciphers <list> SSL ciphers to use for proxy
         --proxy-crlfile <file> Set a CRL list for proxy
         --proxy-digest       Use Digest authentication on the proxy
         --proxy-header <header/@file> Pass custom header(s) to proxy
         --proxy-insecure     Do HTTPS proxy connections without verifying the proxy
         --proxy-key <key>    Private key for HTTPS proxy
         --proxy-key-type <type> Private key file type for proxy
         --proxy-negotiate    Use HTTP Negotiate (SPNEGO) authentication on the proxy
         --proxy-ntlm         Use NTLM authentication on the proxy
         --proxy-pass <phrase> Pass phrase for the private key for HTTPS proxy
         --proxy-pinnedpubkey <hashes> FILE/HASHES public key to verify proxy with
         --proxy-service-name <name> SPNEGO proxy service name
         --proxy-ssl-allow-beast Allow security flaw for interop for HTTPS proxy
         --proxy-ssl-auto-client-cert Use auto client certificate for proxy (Schannel)
         --proxy-tls13-ciphers <ciphersuite list> TLS 1.3 proxy cipher suites
         --proxy-tlsauthtype <type> TLS authentication type for HTTPS proxy
         --proxy-tlspassword <string> TLS password for HTTPS proxy
         --proxy-tlsuser <name> TLS username for HTTPS proxy
         --proxy-tlsv1        Use TLSv1 for HTTPS proxy
     -U, --proxy-user <user:password> Proxy user and password
         --proxy1.0 <host[:port]> Use HTTP/1.0 proxy on given port
     -p, --proxytunnel        Operate through an HTTP proxy tunnel (using CONNECT)
         --pubkey <key>       SSH Public key file name
     -Q, --quote <command>    Send command(s) to server before transfer
         --random-file <file> File for reading random data from
     -r, --range <range>      Retrieve only the bytes within RANGE
         --raw                Do HTTP "raw"; no transfer decoding
     -e, --referer <URL>      Referrer URL
     -J, --remote-header-name Use the header-provided filename
     -O, --remote-name        Write output to a file named as the remote file
         --remote-name-all    Use the remote file name for all URLs
     -R, --remote-time        Set the remote file's time on the local output
     -X, --request <method>   Specify request method to use
         --request-target <path> Specify the target for this request
         --resolve <[+]host:port:addr[,addr]...> Resolve the host+port to this address
         --retry <num>        Retry request if transient problems occur
         --retry-all-errors   Retry all errors (use with --retry)
         --retry-connrefused  Retry on connection refused (use with --retry)
         --retry-delay <seconds> Wait time between retries
         --retry-max-time <seconds> Retry only within this period
         --sasl-authzid <identity> Identity for SASL PLAIN authentication
         --sasl-ir            Enable initial response in SASL authentication
         --service-name <name> SPNEGO service name
     -S, --show-error         Show error even when -s is used
     -s, --silent             Silent mode
         --socks4 <host[:port]> SOCKS4 proxy on given host + port
         --socks4a <host[:port]> SOCKS4a proxy on given host + port
         --socks5 <host[:port]> SOCKS5 proxy on given host + port
         --socks5-basic       Enable username/password auth for SOCKS5 proxies
         --socks5-gssapi      Enable GSS-API auth for SOCKS5 proxies
         --socks5-gssapi-nec  Compatibility with NEC SOCKS5 server
         --socks5-gssapi-service <name> SOCKS5 proxy service name for GSS-API
         --socks5-hostname <host[:port]> SOCKS5 proxy, pass host name to proxy
     -Y, --speed-limit <speed> Stop transfers slower than this
     -y, --speed-time <seconds> Trigger 'speed-limit' abort after this time
         --ssl                Try SSL/TLS
         --ssl-allow-beast    Allow security flaw to improve interop
         --ssl-auto-client-cert Use auto client certificate (Schannel)
         --ssl-no-revoke      Disable cert revocation checks (Schannel)
         --ssl-reqd           Require SSL/TLS
         --ssl-revoke-best-effort Ignore missing/offline cert CRL dist points
     -2, --sslv2              Use SSLv2
     -3, --sslv3              Use SSLv3
         --stderr <file>      Where to redirect stderr
         --styled-output      Enable styled output for HTTP headers
         --suppress-connect-headers Suppress proxy CONNECT response headers
         --tcp-fastopen       Use TCP Fast Open
         --tcp-nodelay        Use the TCP_NODELAY option
     -t, --telnet-option <opt=val> Set telnet option
         --tftp-blksize <value> Set TFTP BLKSIZE option
         --tftp-no-options    Do not send any TFTP options
     -z, --time-cond <time>   Transfer based on a time condition
         --tls-max <VERSION>  Set maximum allowed TLS version
         --tls13-ciphers <ciphersuite list> TLS 1.3 cipher suites to use
         --tlsauthtype <type> TLS authentication type
         --tlspassword <string> TLS password
         --tlsuser <name>     TLS user name
     -1, --tlsv1              Use TLSv1.0 or greater
         --tlsv1.0            Use TLSv1.0 or greater
         --tlsv1.1            Use TLSv1.1 or greater
         --tlsv1.2            Use TLSv1.2 or greater
         --tlsv1.3            Use TLSv1.3 or greater
         --tr-encoding        Request compressed transfer encoding
         --trace <file>       Write a debug trace to FILE
         --trace-ascii <file> Like --trace, but without hex output
         --trace-time         Add time stamps to trace/verbose output
         --unix-socket <path> Connect through this Unix domain socket
     -T, --upload-file <file> Transfer local FILE to destination
         --url <url>          URL to work with
     -B, --use-ascii          Use ASCII/text transfer
     -u, --user <user:password> Server user and password
     -A, --user-agent <name>  Send User-Agent <name> to server
     -v, --verbose            Make the operation more talkative
     -V, --version            Show version number and quit
     -w, --write-out <format> Use output FORMAT after completion
         --xattr              Store metadata in extended file attributes

\`\`\`python
# We're using 3 curl options here:
#   --continue-at - continues the download from where it left off. It won't download if already downloaded
#   --location downloads the file even if the link sends us somewhere else
#   --output FILE saves the downloaded output as
!curl --continue-at - \\
  --location \\
  --output s-anand.net-Apr-2024.gz \\
  https://drive.usercontent.google.com/uc?id=1J1ed4iHFAiS1Xq55aP858OEyEMQ-uMnE&export=download
\`\`\`

      % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                     Dload  Upload   Total   Spent    Left  Speed
      0     0    0     0    0     0      0      0 --:--:-- --:--:-- --:--:--     0
    100 5665k  100 5665k    0     0  3139k      0  0:00:01  0:00:01 --:--:-- 9602k

## List files

\`ls\` lists files. It too has lots of options.

\`\`\`python
!ls --help
\`\`\`

    Usage: ls [OPTION]... [FILE]...
    List information about the FILEs (the current directory by default).
    Sort entries alphabetically if none of -cftuvSUX nor --sort is specified.

    Mandatory arguments to long options are mandatory for short options too.
      -a, --all                  do not ignore entries starting with .
      -A, --almost-all           do not list implied . and ..
          --author               with -l, print the author of each file
      -b, --escape               print C-style escapes for nongraphic characters
          --block-size=SIZE      with -l, scale sizes by SIZE when printing them;
                                   e.g., '--block-size=M'; see SIZE format below
      -B, --ignore-backups       do not list implied entries ending with ~
      -c                         with -lt: sort by, and show, ctime (time of last
                                   modification of file status information);
                                   with -l: show ctime and sort by name;
                                   otherwise: sort by ctime, newest first
      -C                         list entries by columns
          --color[=WHEN]         colorize the output; WHEN can be 'always' (default
                                   if omitted), 'auto', or 'never'; more info below
      -d, --directory            list directories themselves, not their contents
      -D, --dired                generate output designed for Emacs' dired mode
      -f                         do not sort, enable -aU, disable -ls --color
      -F, --classify             append indicator (one of */=>@|) to entries
          --file-type            likewise, except do not append '*'
          --format=WORD          across -x, commas -m, horizontal -x, long -l,
                                   single-column -1, verbose -l, vertical -C
          --full-time            like -l --time-style=full-iso
      -g                         like -l, but do not list owner
          --group-directories-first
                                 group directories before files;
                                   can be augmented with a --sort option, but any
                                   use of --sort=none (-U) disables grouping
      -G, --no-group             in a long listing, don't print group names
      -h, --human-readable       with -l and -s, print sizes like 1K 234M 2G etc.
          --si                   likewise, but use powers of 1000 not 1024
      -H, --dereference-command-line
                                 follow symbolic links listed on the command line
          --dereference-command-line-symlink-to-dir
                                 follow each command line symbolic link
                                   that points to a directory
          --hide=PATTERN         do not list implied entries matching shell PATTERN
                                   (overridden by -a or -A)
          --hyperlink[=WHEN]     hyperlink file names; WHEN can be 'always'
                                   (default if omitted), 'auto', or 'never'
          --indicator-style=WORD  append indicator with style WORD to entry names:
                                   none (default), slash (-p),
                                   file-type (--file-type), classify (-F)
      -i, --inode                print the index number of each file
      -I, --ignore=PATTERN       do not list implied entries matching shell PATTERN
      -k, --kibibytes            default to 1024-byte blocks for disk usage;
                                   used only with -s and per directory totals
      -l                         use a long listing format
      -L, --dereference          when showing file information for a symbolic
                                   link, show information for the file the link
                                   references rather than for the link itself
      -m                         fill width with a comma separated list of entries
      -n, --numeric-uid-gid      like -l, but list numeric user and group IDs
      -N, --literal              print entry names without quoting
      -o                         like -l, but do not list group information
      -p, --indicator-style=slash
                                 append / indicator to directories
      -q, --hide-control-chars   print ? instead of nongraphic characters
          --show-control-chars   show nongraphic characters as-is (the default,
                                   unless program is 'ls' and output is a terminal)
      -Q, --quote-name           enclose entry names in double quotes
          --quoting-style=WORD   use quoting style WORD for entry names:
                                   literal, locale, shell, shell-always,
                                   shell-escape, shell-escape-always, c, escape
                                   (overrides QUOTING_STYLE environment variable)
      -r, --reverse              reverse order while sorting
      -R, --recursive            list subdirectories recursively
      -s, --size                 print the allocated size of each file, in blocks
      -S                         sort by file size, largest first
          --sort=WORD            sort by WORD instead of name: none (-U), size (-S),
                                   time (-t), version (-v), extension (-X)
          --time=WORD            change the default of using modification times;
                                   access time (-u): atime, access, use;
                                   change time (-c): ctime, status;
                                   birth time: birth, creation;
                                 with -l, WORD determines which time to show;
                                 with --sort=time, sort by WORD (newest first)
          --time-style=TIME_STYLE  time/date format with -l; see TIME_STYLE below
      -t                         sort by time, newest first; see --time
      -T, --tabsize=COLS         assume tab stops at each COLS instead of 8
      -u                         with -lt: sort by, and show, access time;
                                   with -l: show access time and sort by name;
                                   otherwise: sort by access time, newest first
      -U                         do not sort; list entries in directory order
      -v                         natural sort of (version) numbers within text
      -w, --width=COLS           set output width to COLS.  0 means no limit
      -x                         list entries by lines instead of by columns
      -X                         sort alphabetically by entry extension
      -Z, --context              print any security context of each file
      -1                         list one file per line.  Avoid '\\n' with -q or -b
          --help     display this help and exit
          --version  output version information and exit

    The SIZE argument is an integer and optional unit (example: 10K is 10*1024).
    Units are K,M,G,T,P,E,Z,Y (powers of 1024) or KB,MB,... (powers of 1000).
    Binary prefixes can be used, too: KiB=K, MiB=M, and so on.

    The TIME_STYLE argument can be full-iso, long-iso, iso, locale, or +FORMAT.
    FORMAT is interpreted like in date(1).  If FORMAT is FORMAT1<newline>FORMAT2,
    then FORMAT1 applies to non-recent files and FORMAT2 to recent files.
    TIME_STYLE prefixed with 'posix-' takes effect only outside the POSIX locale.
    Also the TIME_STYLE environment variable sets the default style to use.

    Using color to distinguish file types is disabled both by default and
    with --color=never.  With --color=auto, ls emits color codes only when
    standard output is connected to a terminal.  The LS_COLORS environment
    variable can change the settings.  Use the dircolors command to set it.

    Exit status:
     0  if OK,
     1  if minor problems (e.g., cannot access subdirectory),
     2  if serious trouble (e.g., cannot access command-line argument).

    GNU coreutils online help: <https://www.gnu.org/software/coreutils/>
    Full documentation <https://www.gnu.org/software/coreutils/ls>
    or available locally via: info '(coreutils) ls invocation'

\`\`\`python
# By default, it just lists all file names
!ls
\`\`\`

    sample_data  s-anand.net-Apr-2024.gz

\`\`\`python
# If we want to see the size of the file, use \`-l\` for the long-listing format
!ls -l
\`\`\`

    total 5672
    drwxr-xr-x 1 root root    4096 Jun  6 14:21 sample_data
    -rw-r--r-- 1 root root 5801198 Jun  9 05:18 s-anand.net-Apr-2024.gz

## Uncompress the log file

\`gzip\` is the most popular compression format on the web. It's fast and pretty good. (\`xz\` is much better but slower.)

Since the file has a \`.gz\` extension, we know it's compressed using \`gzip\`. We can use \`gzip -d FILE.gz\` to decompress the file. It'll replace \`FILE.gz\` with \`FILE\`.

(Compression works the opposite way. \`gzip FILE\` replaces \`FILE\` with \`FILE.gz\`)[link text](https://)

\`\`\`python
# gzip -d is the same as gunzip. They both decompress a GZIP-ed file
!gzip -d s-anand.net-Apr-2024.gz
\`\`\`

\`\`\`python
# Let's list the files and see the size
!ls -l
\`\`\`

    total 50832
    drwxr-xr-x 1 root root     4096 Jun  6 14:21 sample_data
    -rw-r--r-- 1 root root 52044491 Jun  9 05:18 s-anand.net-Apr-2024

In this case, a file that was ~5.8MiB became ~52MiB, roughly 10 times larger. Clearly, it's more efficient to store and transport compressed files -- especitally if they're plain text.

## Preview the logs

To see the first few lines or the last few lines of a text file, use \`head\` or \`tail\` _italicized text_

\`\`\`python
# Show the first 5 lines
!head -n 5 s-anand.net-Apr-2024
\`\`\`

    17.241.219.11 - - [31/Mar/2024:07:16:50 -0500] "GET /hindi/Hari_Puttar_-_A_Comedy_of_Terrors~Meri_Yaadon_Mein_Hai_Tu HTTP/1.1" 200 2839 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)" www.s-anand.net 192.254.190.216
    17.241.75.154 - - [31/Mar/2024:07:17:40 -0500] "GET /hindimp3/~AAN_MILO_SAJNA%3DRANG_RANG_KE_PHOOL_KHILE HTTP/1.1" 200 2786 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)" www.s-anand.net 192.254.190.216
    101.44.248.120 - - [31/Mar/2024:07:19:03 -0500] "GET /hindi/BRAHMCHARI HTTP/1.1" 200 2757 "http://www.s-anand.net/hindi/BRAHMCHARI" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36" www.s-anand.net 192.254.190.216
    17.241.227.200 - - [31/Mar/2024:07:19:31 -0500] "GET /malayalam/Kaarunyam~Valampiri_Sangil HTTP/1.1" 200 2749 "-" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [31/Mar/2024:07:19:41 -0500] "GET /blog/matching-misspelt-tamil-movie-names/feed/ HTTP/1.1" 200 1105 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216

\`\`\`python
# Show the last 5 files
!tail -n 5 s-anand.net-Apr-2024
\`\`\`

    47.128.125.180 - - [30/Apr/2024:07:07:47 -0500] "GET /tamil/Subramaniyapuram HTTP/1.1" 406 226 "-" "Mozilla/5.0 (compatible; Bytespider; spider-feedback@bytedance.com) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.0.0 Safari/537.36" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [30/Apr/2024:07:10:27 -0500] "GET /blog/bollywood-actress-jigsaw-quiz/feed/ HTTP/1.1" 200 1072 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216
    40.77.167.48 - - [30/Apr/2024:07:11:10 -0500] "GET /tamilmp3 HTTP/1.1" 200 4157 "-" "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36" www.s-anand.net 192.254.190.216
    52.167.144.19 - - [30/Apr/2024:07:11:15 -0500] "GET /malayalam/Ayirathil%20Oruvan HTTP/1.1" 403 450 "-" "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [30/Apr/2024:07:11:31 -0500] "GET /blog/2003-mumbai-bloggers-meet-photos/feed/ HTTP/1.1" 200 686 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216

Clearly, the data is from around 31 Mar 2024 a bit after 7 am EST (GMT-5) until 30 Apr 2024, a bit after 7 am EST.

Each line is an Apache log record. It has a lot of data. Some are clear. For example, taking the last row:

- \`37.59.21.100\` is the IP address that made a request. That's from [OVH](https://www.whois.com/whois/37.59.21.100) - a French cloud provider. Maybe a bot.
- \`[30/Apr/2024:07:11:31 -0500]\` is the time of the request
- \`"GET /blog/2003-mumbai-bloggers-meet-photos/feed/ HTTP/1.1"\` is the request made to [this page](https://s-anand.net/blog/2003-mumbai-bloggers-meet-photos/feed/)
- \`200\` is the HTTP reponse status code, indicating that all's well
- \`686\` bytes was the size of the response
- \`"Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36"\` is the user agent. That's Chrome 30 -- a really old versio of Chrome on Linux. Very likely a bot.

## Count requests

\`wc\` counts the number of lines, words, and characters in a file. The number of lines is most often used with data.

\`\`\`python
!wc s-anand.net-Apr-2024
\`\`\`

    208539  4194545 52044491 s-anand.net-Apr-2024

So, in Apr 2024, there were ~208K requests to the site. Useful to know.

I wonder: **Who is sending most of these requests?**

Let's extract the IP addresses and count them.

## Extract the \`IP\` column

We'll use \`cut\` to cut the first column. It has 2 options that we'll use.

\`--delimiter\` is the character that splits fields. In the log file, it's a space. (We'll confirm this shortly.)
\`--fields\` picks the field to cut. We want field 1 (IP address)

Let's preview this:

\`\`\`python
# Preview just the IP addresses from the logs
!cut --delimiter " " --fields 1 s-anand.net-Apr-2024 | head -n 5
\`\`\`

    17.241.219.11
    17.241.75.154
    101.44.248.120
    17.241.227.200
    37.59.21.100

We used the \`|\` operator. That passes the output to the next command, \`head -n 5\`, and gives us first 5 lines. This is called **piping** and is the equivalent of calling a function inside another in programming languages.

We'll use \`sort\` to sort these IP addresses. That puts the same IP addresses next to each other.

\`\`\`python
# Preview the SORTED IP addresses from the logs
!cut --delimiter " " --fields 1 s-anand.net-Apr-2024 | sort | head -n 5
\`\`\`

    100.20.65.50
    100.43.111.139
    101.100.145.51
    101.115.156.11
    101.115.205.68

There are no duplicates there... maybe we need to go a bit further? Let's check the top 25 lines.

\`\`\`python
# Preview the SORTED IP addresses from the logs
!cut --delimiter " " --fields 1 s-anand.net-Apr-2024 | sort | head -n 25
\`\`\`

    100.20.65.50
    100.43.111.139
    101.100.145.51
    101.115.156.11
    101.115.205.68
    101.126.25.225
    101.132.248.41
    101.166.40.221
    101.166.6.221
    101.183.40.167
    101.185.221.147
    101.188.225.246
    101.200.218.166
    101.201.66.35
    101.2.187.83
    101.2.187.83
    101.2.187.83
    101.2.187.83
    101.2.187.83
    101.2.187.83
    101.2.187.83
    101.44.160.158
    101.44.160.158
    101.44.160.177
    101.44.160.177

OK, there are some duplicates. Good to know.

We'll use \`uniq\` to count the unique IP addresses. It has a \`--count\` option that displays the number of unique values.

**NOTE**: \`uniq\` works ONLY on sorted files. You NEED to \`sort\` first.

\`\`\`python
!cut --delimiter " " --fields 1 s-anand.net-Apr-2024 | sort | uniq --count | head -n 25
\`\`\`

    1 100.20.65.50
    1 100.43.111.139
    1 101.100.145.51
    1 101.115.156.11
    1 101.115.205.68
    1 101.126.25.225
    1 101.132.248.41
    1 101.166.40.221
    1 101.166.6.221
    1 101.183.40.167
    1 101.185.221.147
    1 101.188.225.246
    1 101.200.218.166
    1 101.201.66.35
    7 101.2.187.83
    2 101.44.160.158
    2 101.44.160.177
    2 101.44.160.189
    3 101.44.160.20
    2 101.44.160.41
    1 101.44.161.208
    1 101.44.161.71
    3 101.44.161.77
    2 101.44.161.93
    2 101.44.162.166

That's useful. [101.2.187.83](https://www.whois.com/whois/101.2.187.83) from Colombo visited 7 times.

But I'd like to know who visited the MOST. So let's \`sort\` it further.

\`sort\` has an option \`--key 1n\` that sorts by field \`1\` -- the count of IP addresses in this case. The \`n\` indicates that it's a numeric sort (so 11 appears AFTER 2).

Also, we'll use \`tail\` instead of \`head\` to get the highest entries.

\`\`\`python
# Show the top 5 IP addresses by visits
!cut --delimiter " " --fields 1 s-anand.net-Apr-2024 | sort | uniq --count | sort --key 1n | tail -n 5
\`\`\`

      2560 66.249.70.6
      3010 148.251.241.12
      4245 35.86.164.73
      7800 37.59.21.100
    101255 136.243.228.193

WOW! [136.243.228.193](https://www.whois.com/whois/136.243.228.193) from Dataforseo, Ukraine, sent roughly HALF of ALL the requests!

I wonder if we can figure out what User Agent they send. Is it something that identifies itself as a bot of some kind?

## Find lines matching an IP

\`grep\` searches for text in files. It uses [Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions) which are a powerful set of wildcards.

\u{1F4A1} TIP: You **MUST** learn regular expressions. They're very helpful.

Here, we'll search for all lines BEGINNING with 136.243.228.193 and having a space after that. That's \`"^136.243.228.193 "\`. The \`^\` at the beginning matches the start of a line.

\`\`\`python
# Preview lines that begin with 136.243.228.193
!grep "^136.243.228.193 " s-anand.net-Apr-2024 | head -n 5
\`\`\`

    136.243.228.193 - - [31/Mar/2024:11:27:43 -0500] "GET /kannadamp3 HTTP/1.1" 200 4162 "-" "Mozilla/5.0 (compatible; DataForSeoBot/1.0; +https://dataforseo.com/dataforseo-bot)" www.s-anand.net 192.254.190.216
    136.243.228.193 - - [31/Mar/2024:11:31:07 -0500] "GET /kannadamp3 HTTP/1.1" 200 4162 "-" "Mozilla/5.0 (compatible; DataForSeoBot/1.0; +https://dataforseo.com/dataforseo-bot)" www.s-anand.net 192.254.190.216
    136.243.228.193 - - [03/Apr/2024:17:46:42 -0500] "GET /robots.txt HTTP/1.1" 200 195 "-" "Mozilla/5.0 (compatible; DataForSeoBot/1.0; +https://dataforseo.com/dataforseo-bot)" www.s-anand.net 192.254.190.216
    136.243.228.193 - - [06/Apr/2024:02:58:43 -0500] "GET /Statistically_improbable_phrases.html HTTP/1.1" 301 - "-" "Mozilla/5.0 (compatible; DataForSeoBot/1.0; +https://dataforseo.com/dataforseo-bot)" www.s-anand.net 192.254.190.216
    136.243.228.193 - - [08/Apr/2024:22:38:25 -0500] "GET /robots.txt HTTP/1.1" 200 195 "-" "Mozilla/5.0 (compatible; DataForSeoBot/1.0; +https://dataforseo.com/dataforseo-bot)" www.s-anand.net 192.254.190.216

These requests have clearly identified themselves as \`DataForSeoBot/1.0\`, which is helpful. It also seems to be crawling \`robots.txt\` to check if it's allowed to crawl the site, which is polite.

Let's look at the second IP address: [37.59.21.100](https://www.whois.com/whois/37.59.21.100). That seems to be from OVH, a French cloud hosting provider. Is that a bot, too?

\`\`\`python
# Preview lines that begin with 37.59.21.100
!grep "^37.59.21.100 " s-anand.net-Apr-2024 | head -n 5
\`\`\`

    37.59.21.100 - - [31/Mar/2024:07:19:41 -0500] "GET /blog/matching-misspelt-tamil-movie-names/feed/ HTTP/1.1" 200 1105 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [31/Mar/2024:07:19:53 -0500] "GET /blog/hindi-songs-online/feed/ HTTP/1.1" 200 1382 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [31/Mar/2024:07:24:26 -0500] "GET /blog/check-your-mobile-phones-serial-number/feed/ HTTP/1.1" 200 1572 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [31/Mar/2024:07:33:10 -0500] "GET /blog/classical-ilayaraja-2/feed/ HTTP/1.1" 200 1286 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216
    37.59.21.100 - - [31/Mar/2024:07:36:33 -0500] "GET /blog/correlating-subjects/feed/ HTTP/1.1" 200 2257 "-" "Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36" www.s-anand.net 192.254.190.216

Looking at the user agent, \`Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/30.0.1599.66 Safari/537.36\`, it looks like Chrome 30 -- a very old version.

Personally, I believe it's more likely to be a bot than a French human so interested in my website that they made over 250 requests _every day_.

## Find bots

But, I'm curious. What are the user agents that DO identify themselves as bots? Let's use \`grep\` to find all words that match bot.

\`grep --only-matching\` will show only the matches, not the entire line.

The regular expression \`'\\S*bot\\S*'\` (which ChatGPT generated) finds all words that have bot.

- \`\\S\` matches non-space characters
- \`\\S*\` matches 0 or more non-space characters

\`\`\`python
# Find all words with \`bot\` in it
!grep --only-matching '\\b\\w*bot\\w*\\b' s-anand.net-Apr-2024 | head
\`\`\`

    Applebot
    applebot
    Applebot
    applebot
    Applebot
    applebot
    Applebot
    applebot
    Applebot
    applebot

\`\`\`python
# Count frequency of all words with \`bot\` in it and show the top 10
!grep --only-matching '\\S*bot\\S*' s-anand.net-Apr-2024 | sort | uniq --count | sort --key 1n | tail
\`\`\`

      4134 PetalBot;+https://webmaster.petalsearch.com/site/petalbot)"
      4307 /robots.txt
      5664 bingbot/2.0;
      5664 +http://www.bing.com/bingbot.htm)
      8771 +claudebot@anthropic.com)"
      8827 +http://www.google.com/bot.html)"
      8830 Googlebot/2.1;
     13798 (Applebot/0.1;
     13798 +http://www.apple.com/go/applebot)"
    101262 +https://dataforseo.com/dataforseo-bot)"

That gives me a rough sense of who's crawling my site.

1. [DataForSEO](https://dataforseo.com/)
2. [Apple](https://www.apple.com/)
3. [Google](https://www.google.com/)
4. [Anthropic](https://www.anthropic.com/)
5. [Bing](https://www.bing.com/)
6. [PetalBot](https://aspiegel.com/petalbot)

## Convert logs to CSV

This file is _almost_ a CSV file separated by spaces instead of commas.

The main problem is the date. Instead of \`[31/Mar/2024:11:27:43 -0500]\` it should have been \`"31/Mar/2024:11:27:43 -0500"\`

We'll use \`sed\` (stream editor) to replace the characters. \`sed\` is like \`grep\` but lets you replace, not just search.

(Actually, \`sed\` can do a lot more. It's a full-fledged editor. You can insert, delete, edit, etc. programmatically. In fact, \`sed\` has truly remarkable features that this paragraph is too small to contain.)

The regular expression we will use is \`\\[\\([^]]*\\)\\]\`. The way this works is:

- \`\\[\`: Match the opening square bracket.
- \`\\([^]]*\\)\`: Capture everything inside the square brackets (non-greedy match for any character except \`]\`).
- \`\\]\`: Match the closing square bracket.

BTW, I didn't create this. [ChatGPT did](https://chatgpt.com/share/7f14e9d2-15ec-4562-b263-61547d2230f3).

\`sed "s/abc/xyz/" FILE\` replaces \`abc\` with \`xyz\` in the file. We can use the regular expression above for the search and \`"\\1"\` for the value -- it inserts captured group enclosed in double quotes.

\`\`\`python
# Replace [datetime] etc. with "datetime" and save as log.csv
!sed 's/\\[\\([^]]*\\)\\]/"\\1"/' s-anand.net-Apr-2024 > log.csv
\`\`\`

\`\`\`python
# We should now have a log.csv that's roughly the same size as the original file.
!ls -l
\`\`\`

    total 101660
    -rw-r--r-- 1 root root 52044491 Jun  9 05:19 log.csv
    drwxr-xr-x 1 root root     4096 Jun  6 14:21 sample_data
    -rw-r--r-- 1 root root 52044491 Jun  9 05:18 s-anand.net-Apr-2024

You can download this \`log.csv\` and open it in Excel as a CSV file with space as the delimiter.

But when I did that, I faced another problem. Some of the lines had extra columns.

That's because the "User Agent" values sometimes contain a quote. CSV files are supposed to escape quotes with \`""\` -- two double quotes. But Apache uses \`\\"\` instead.

I'll leave it as an exercise for you to fix that.

## More commands

We've covered the commands most often used to process data before analysis.

Here are a few more that you'll find useful.

- \`cat\` concatenates multiple files. You can join multiple log files with this, for example
- \`awk\` is almost a full-fledged programming interface. It's often used for summing up values
- \`less\` lets you open and read files, scrolling through it

You can read the book [Data Science at the Command Line](https://jeroenjanssens.com/dsatcl/) for more tools and examples.
`;var ve=`## Data Transformation in Excel

[![Data transformation in Excel](https://i.ytimg.com/vi_webp/gR2IY5Naja0/sddefault.webp)](https://youtu.be/gR2IY5Naja0)

You'll learn data transformation techniques in Excel, covering:

- **Calculating Ratios**: Compute metro area to city area and metro population to city population ratios.
- **Using Pivot Tables**: Create pivot tables to aggregate data and identify outliers.
- **Filtering Data**: Apply filters in pivot tables to analyze specific subsets of data.
- **Counting Data Occurrences**: Use pivot tables to count the frequency of specific entries.
- **Creating Charts**: Generate charts from pivot table data to visualize distributions and outliers.

Here are links used in the video:

- [List of Largest Cities Excel file](https://docs.google.com/spreadsheets/d/1jl8tHGoxmIba4J78aJVfT9jtZv7lfCbV/view)
`;var we=`## Data Transformation with dbt

[![Data Transformation with dbt](https://i.ytimg.com/vi_webp/5rNquRnNb4E/sddefault.webp)](https://youtu.be/5rNquRnNb4E)

You'll learn how to transform data using dbt (data build tool), covering:

- **dbt Fundamentals**: Understand what dbt is and how it brings software engineering practices to data transformation
- **Project Setup**: Learn how to initialize a dbt project, configure your warehouse connection, and structure your models
- **Models and Materialization**: Create your first dbt models and understand different materialization strategies (view, table, incremental)
- **Testing and Documentation**: Implement data quality tests and auto-generate documentation for your data models
- **Jinja Templating**: Use Jinja for dynamic SQL generation, making your transformations more maintainable and reusable
- **References and Dependencies**: Learn how to reference other models and manage model dependencies
- **Sources and Seeds**: Configure source data connections and manage static reference data
- **Macros and Packages**: Create reusable macros and leverage community packages to extend functionality
- **Incremental Models**: Optimize performance by only processing new or changed data
- **Deployment and Orchestration**: Set up dbt Cloud or integrate with Airflow for production deployment

Here's a minimal dbt model example, \`models/staging/stg_customers.sql\`:

\`\`\`sql
with source as (
    select * from {{ source('raw', 'customers') }}
),

renamed as (
    select
        id as customer_id,
        first_name,
        last_name,
        email,
        created_at
    from source
)

select * from renamed
\`\`\`

Tools and Resources:

- [dbt Core](https://github.com/dbt-labs/dbt-core) - The open-source transformation tool
- [dbt Cloud](https://www.getdbt.com/product/dbt-cloud) - Hosted platform for running dbt
- [dbt Packages](https://hub.getdbt.com/) - Reusable modules from the community
- [dbt Documentation](https://docs.getdbt.com/) - Comprehensive guides and references
- [Jaffle Shop](https://github.com/dbt-labs/jaffle_shop) - Example dbt project for learning
- [dbt Slack Community](https://www.getdbt.com/community/) - Active community for support and discussions

Watch this dbt Fundamentals Course (90 min):

[![dbt Fundamentals Course](https://i.ytimg.com/vi_webp/5rNquRnNb4E/sddefault.webp)](https://youtu.be/5rNquRnNb4E)
`;var qe=`## Extracting Audio and Transcripts

## Media Processing: FFmpeg

[FFmpeg](https://ffmpeg.org/) is the standard command-line tool for processing video and audio files. It's essential for data scientists working with media files for:

- Extracting audio/video for machine learning
- Converting formats for web deployment
- Creating visualizations and presentations
- Processing large media datasets

Basic Operations:

\`\`\`bash
# Basic conversion
ffmpeg -i input.mp4 output.avi

# Extract audio
ffmpeg -i input.mp4 -vn output.mp3

# Convert format without re-encoding
ffmpeg -i input.mkv -c copy output.mp4

# High quality encoding (crf: 0-51, lower is better)
ffmpeg -i input.mp4 -preset slower -crf 18 output.mp4
\`\`\`

Common Data Science Tasks:

\`\`\`bash
# Extract frames for computer vision
ffmpeg -i input.mp4 -vf "fps=1" frames_%04d.png    # 1 frame per second
ffmpeg -i input.mp4 -vf "select='eq(n,0)'" -vframes 1 first_frame.jpg

# Create video from image sequence
ffmpeg -r 1/5 -i img%03d.png -c:v libx264 -vf fps=25 output.mp4

# Extract audio for speech recognition
ffmpeg -i input.mp4 -ar 16000 -ac 1 audio.wav      # 16kHz mono

# Trim video/audio for training data
ffmpeg -ss 00:01:00 -i input.mp4 -t 00:00:30 -c copy clip.mp4
\`\`\`

Processing Multiple Files:

\`\`\`bash
# Concatenate videos (first create files.txt with list of files)
echo "file 'input1.mp4'
file 'input2.mp4'" > files.txt
ffmpeg -f concat -i files.txt -c copy output.mp4

# Batch process with shell loop
for f in *.mp4; do
    ffmpeg -i "$f" -vn "audio/\${f%.mp4}.wav"
done
\`\`\`

Data Analysis Features:

\`\`\`bash
# Get media file information
ffprobe -v quiet -print_format json -show_format -show_streams input.mp4

# Display frame metadata
ffprobe -v quiet -print_format json -show_frames input.mp4

# Generate video thumbnails
ffmpeg -i input.mp4 -vf "thumbnail" -frames:v 1 thumb.jpg
\`\`\`

Watch this introduction to FFmpeg (12 min):

[![FFmpeg in 12 Minutes](https://i.ytimg.com/vi_webp/MPV7JXTWPWI/sddefault.webp)](https://youtu.be/MPV7JXTWPWI)

Tools:

- [FFmpeg Explorer](https://ffmpeg.lav.io/): Interactive command builder
- [FFmpeg Commander](https://github.com/alfg/ffmpeg-commander): Visual FFmpeg command generator
- [FFmpeg Buddy](https://evanhahn.github.io/ffmpeg-buddy/): Simple command generator

Tips:

1. Use \`-c copy\` when possible to avoid re-encoding
2. Monitor progress with \`-progress pipe:1\`
3. Use \`-hide_banner\` to reduce output verbosity
4. Test commands with small clips first
5. Use hardware acceleration when available (-hwaccel auto)

Error Handling:

\`\`\`bash
# Validate file before processing
ffprobe input.mp4 2>&1 | grep "Invalid"

# Fail fast on errors during batch processing
ffmpeg -xerror -i input.mp4 output.mp4

# Get detailed error information
ffmpeg -v error -i input.mp4 2>&1 | grep -A2 "Error"
\`\`\`

<!-- Assessment: Share output of \`ffprobe -v quiet -print_format json -show_format {video}\` -->
<!-- Assessment: Share output of \`ffmpeg -i {video} -vf "select='eq(n,0)'" -vframes 1 {email}.jpg\` -->

## Media tools: yt-dlp

[yt-dlp](https://github.com/yt-dlp/yt-dlp) is a feature-rich command-line tool for downloading audio/video from thousands of sites. It's particularly useful for extracting audio and transcripts from videos.

Install using your package manager:

\`\`\`bash
# macOS
brew install yt-dlp

# Linux
curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o ~/.local/bin/yt-dlp
chmod a+rx ~/.local/bin/yt-dlp

# Windows
winget install yt-dlp
\`\`\`

Common operations for extracting audio and transcripts:

\`\`\`bash
# Download audio only at lowest quality suitable for speech
yt-dlp -f "ba[abr<50]/worstaudio" \\
       --extract-audio \\
       --audio-format mp3 \\
       --audio-quality 32k \\
       "https://www.youtube.com/watch?v=VIDEO_ID"

# Download auto-generated subtitles
yt-dlp --write-auto-sub \\
       --skip-download \\
       --sub-format "srt" \\
       "https://www.youtube.com/watch?v=VIDEO_ID"

# Download both audio and subtitles with custom output template
yt-dlp -f "ba[abr<50]/worstaudio" \\
       --extract-audio \\
       --audio-format mp3 \\
       --audio-quality 32k \\
       --write-auto-sub \\
       --sub-format "srt" \\
       -o "%(title)s.%(ext)s" \\
       "https://www.youtube.com/watch?v=VIDEO_ID"

# Download entire playlist's audio
yt-dlp -f "ba[abr<50]/worstaudio" \\
       --extract-audio \\
       --audio-format mp3 \\
       --audio-quality 32k \\
       -o "%(playlist_index)s-%(title)s.%(ext)s" \\
       "https://www.youtube.com/playlist?list=PLAYLIST_ID"
\`\`\`

For Python integration:

\`\`\`python
# /// script
# requires-python = ">=3.9"
# dependencies = ["yt-dlp"]
# ///

import yt_dlp


def download_audio(url: str) -> None:
    """Download audio at speech-optimized quality."""
    ydl_opts = {
        "format": "ba[abr<50]/worstaudio",
        "postprocessors": [
            {"key": "FFmpegExtractAudio", "preferredcodec": "mp3", "preferredquality": "32"}
        ],
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        ydl.download([url])


# Example usage
download_audio("https://www.youtube.com/watch?v=VIDEO_ID")
\`\`\`

Tools:

- [ffmpeg](https://ffmpeg.org/): Required for audio extraction and conversion
- [whisper](https://github.com/openai/whisper): Can be used with yt-dlp for speech-to-text
- [gallery-dl](https://github.com/mikf/gallery-dl): Alternative for image-focused sites

Note: Always respect copyright and terms of service when downloading content.

## Whisper transcription

[Faster Whisper](https://github.com/SYSTRAN/faster-whisper) is a highly optimized implementation of OpenAI's [Whisper model](https://github.com/openai/whisper), offering up to 4x faster transcription while using less memory.

You can install it via:

- \`pip install faster-whisper\`
- [Download Windows Standalone](https://github.com/Purfview/whisper-standalone-win/releases)

Here's a basic CLI example:

\`\`\`bash
faster-whisper "video.mp4" --model medium --language en
\`\`\`

Here's my recommendation for transcribing videos. This saves the output in JSON as well as SRT format in the source directory.

\`\`\`bash
faster-whisper-xxl --print_progress --output_dir source --batch_recursive \\
                   --check_files --standard --output_format json srt \\
                   --model medium --language en $FILE
\`\`\`

- \`--model\`: The OpenAI Whisper model to use. You can choose from:
  - \`tiny\`: Fastest but least accurate
  - \`base\`: Good for simple audio
  - \`small\`: Balanced speed/accuracy
  - \`medium\`: Recommended default
  - \`large-v3\`: Most accurate but slowest
- \`--output_format\`: The output format to use. You can pick multiple formats from:
  - \`json\`: Has the most detailed information including timing, text, quality, etc.
  - \`srt\`: A popular subtitle format. You can use this in YouTube, for example.
  - \`vtt\`: A modern subtitle format.
  - \`txt\`: Just the text transcript
- \`--output_dir\`: The directory to save the output files. \`source\` indicates the source directory, i.e. where the input \`$FILE\` is
- \`--language\`: The language of the input file. If you don't specify it, it analyzes the first 30 seconds to auto-detect. You can speed it up by specifying it.

Run \`faster-whisper-xxl --help\` for more options.

## Gemini transcription

The [Gemini](https://gemini.google.com/) models from Google are notable in two ways:

1. They have a _huge_ input context window. Gemini 2.0 Flash can accept 1M tokens, for example.
2. They can handle audio input.

This allows us to use Gemini to transcribe audio files.

LLMs are not good at transcribing audio _faithfully_. They tend to correct errors and meander from what was said. But they are intelligent. That enables a few powerful workflows. Here are some examples:

1. **Transcribe into other languages**. Gemini will handle the transcription and translation in a single step.
2. **Summarize audio transcripts**. For example, convert a podcast into a tutorial, or a meeting recording into actions.
3. **Legal Proceeding Analysis**. Extract case citations, dates, and other details from a legal debate.
4. **Medical Consultation Summary**. Extract treatments, medications, details of next visit, etc. from a medical consultation.

Here's how to use Gemini to transcribe audio files.

1. Get a [Gemini API key](https://aistudio.google.com/app/apikey) from Google AI Studio.
2. Set the \`GEMINI_API_KEY\` environment variable to the API key.
3. Set the \`MP3_FILE\` environment variable to the path of the MP3 file you want to transcribe.
4. Run this code:
   \`\`\`bash
   curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-002:streamGenerateContent?alt=sse \\
     -H "X-Goog-API-Key: $GEMINI_API_KEY" \\
     -H "Content-Type: application/json" \\
     -d "$(cat << EOF
   {
     "contents": [
       {
         "role": "user",
         "parts": [
           {
             "inline_data": {
               "mime_type": "audio/mp3",
               "data": "$(base64 --wrap=0 $MP3_FILE)"
             }
           },
           {"text": "Transcribe this"}
         ]
       }
     ]
   }
   EOF
   )"
   \`\`\`
`;var xe=`## Parsing JSON

JSON is everywhere\u2014APIs, logs, configuration files\u2014and its nested or large structure can challenge memory and processing. In this tutorial, we'll explore tools to flatten, stream, and query JSON data efficiently.

For example, we'll often need to process a multi-gigabyte log file from a web service where each record is a JSON object.

[![JSON Parsing in Python](https://i.ytimg.com/vi/1lxrb_ezP-g/sddefault.jpg)](https://youtu.be/1lxrb_ezP-g)

This requires us to handle complex nested structures, large files that don't fit in memory, or extract specific fields. Here are the key tools and techniques for efficient JSON parsing:

| Tool                                        | Extract from JSON...   | Why                                                               |
| ------------------------------------------- | ---------------------- | ----------------------------------------------------------------- |
| [jq](#command-line-json-processing-with-jq) | JSON in the shell      | Quick data exploration and pipeline processing                    |
| [JMESPath](#jmespath-queries)               | JSON in Python         | Handle complex queries with a clean syntax                        |
| [ijson](#streaming-with-ijson)              | JSON streams in Python | Parse streaming/large JSON files memory-efficiently               |
| [Pandas](#pandas-json-columns)              | JSON columns in Python | Fast analysis of structured data                                  |
| [SQL JSON](#sql-json-functions)             | JSON in databases      | Combine structured and semi-structured data                       |
| [DuckDB](#duckdb-json-processing)           | JSON anywhere          | Fast analysis of JSON files / databases without loading to memory |

**Examples:**

- Use Pandas when you need to transform API responses into a DataFrame for further analysis.
- Leverage ijson when dealing with huge JSON logs where memory is at a premium.
- Apply jq for quick, iterative exploration directly in your terminal.

Practice with these resources:

- [JSONPath Online Evaluator](https://jsonpath.com/): Test JSON queries
- [jq play](https://jqplay.org/): Interactive jq query testing
- [DuckDB JSON Tutorial](https://duckdb.org/docs/data/json): Learn DuckDB JSON functions

### Command-line JSON Processing with jq

[jq](https://jqlang.org/) is a versatile command-line tool for slicing, filtering, and transforming JSON. It excels in quick data exploration and can be integrated into shell scripts for automated data pipelines.

**Example:** Sifting through server logs in JSON Lines format to extract error messages or aggregate metrics without launching a full-scale ETL process.

\`\`\`bash
# Extract specific fields from JSONL
cat data.jsonl | jq -c 'select(.type == "user") | {id, name}'

# Transform JSON structure
cat data.json | jq '.items[] | {name: .name, count: .details.count}'

# Filter and aggregate
cat events.jsonl | jq -s 'group_by(.category) | map({category: .[0].category, count: length})'
\`\`\`

### JMESPath Queries

[JMESPath](https://jmespath.org/) offers a declarative query language to extract and transform data from nested JSON structures without needing verbose code. It's a neat alternative when you want to quickly pull out specific values or filter collections based on conditions.

**Example:** Extracting user emails or filtering out inactive records from a complex JSON payload received from a cloud service.

\`\`\`python
import jmespath

# Example queries
data = {
    "locations": [
        {"name": "Seattle", "state": "WA", "info": {"population": 737015}},
        {"name": "Portland", "state": "OR", "info": {"population": 652503}},
    ]
}

# Find all cities with population > 700000
cities = jmespath.search("locations[?info.population > \`700000\`].name", data)
\`\`\`

### Streaming with ijson

Loading huge JSON files all at once can quickly exhaust system memory. [ijson](https://pypi.org/project/ijson/) lets you stream and process JSON incrementally. This method is ideal when your JSON file is too large or when you only need to work with part of the data.

**Example:** Processing a continuous feed from an API that returns a large JSON array, such as sensor data or event logs, while filtering on the fly.

\`\`\`python
import ijson


def process_large_json(filepath: str) -> list:
    """Process a large JSON file without loading it entirely into memory."""
    results = []

    with open(filepath, "rb") as file:
        # Stream objects under the 'items' key
        parser = ijson.items(file, "items.item")
        for item in parser:  # ijson yields items synchronously
            if item.get("value", 0) > 100:  # Process conditionally
                results.append(item)

    return results
\`\`\`

### Pandas JSON Columns

[Pandas](https://pandas.pydata.org/) makes it easy to work with tabular data that includes JSON strings. When you receive API data where one column holds nested JSON, flattening these structures lets you analyze and visualize the data using familiar DataFrame operations.

**Example:** Flattening customer records stored as nested JSON in a CSV file to extract demographic details and spending patterns.

\`\`\`python
import json
import pandas as pd

# Parse JSON strings in a column, expand to columns
df = pd.DataFrame({"json_col": ['{"name": "Alice", "age": 30}', '{"name": "Bob", "age": 25}']})
expanded = pd.json_normalize(df["json_col"].apply(json.loads))

# Normalize nested JSON from another dataframe column
df = pd.read_csv("data.csv")
df_normalized = pd.json_normalize(
    df["nested_json"].apply(json.loads),
    record_path=["items"],  # List of nested objects to unpack
    meta=["id", "timestamp"],  # Keep these columns from parent
)
\`\`\`

### SQL JSON Functions

[SQL](https://en.wikipedia.org/wiki/SQL:2016) supports built-in JSON functions allow you to query and manipulate JSON stored within relational databases.
These are implemented by most popular databases, including
[SQLite](https://www.sqlite.org/json1.html),
[PostgreSQL](https://www.postgresql.org/docs/current/functions-json.html), and
[MySQL](https://dev.mysql.com/doc/refman/8.4/en/json-function-reference.html).
This is especially handy when you have a hybrid data model, combining structured tables with semi-structured JSON columns.

**Example:** An application that stores user settings or application logs as JSON in a SQLite database, enabling quick lookups and modifications without external JSON parsing libraries.

\`\`\`sql
SELECT
    json_extract(data, '$.name') as name,
    json_extract(data, '$.details.age') as age
FROM users
WHERE json_extract(data, '$.active') = true
\`\`\`

### DuckDB JSON Processing

[DuckDB](https://duckdb.org/) shines when analyzing JSON/JSONL files directly, making it a powerful tool for data analytics without the overhead of loading entire datasets into memory. Its SQL-like syntax simplifies exploratory analysis on nested data.

**Example:** Performing ad-hoc analytics on streaming JSON logs from a web service, such as calculating average response times or aggregating user behavior metrics.

\`\`\`sql
SELECT
    json_extract_string(data, '$.user.name') as name,
    avg(json_extract_float(data, '$.metrics.value')) as avg_value
FROM read_json_auto('data/*.jsonl')
GROUP BY 1
HAVING avg_value > 100
\`\`\`
`;var Te=`## Splitting Text in Excel

[![Convert text-to-columns in Excel](https://i.ytimg.com/vi_webp/fQeADnqiOAg/sddefault.webp)](https://youtu.be/fQeADnqiOAg)

You'll learn how to transform a single-column data set into multiple, organized columns based on specific delimiters using the "Text to Columns" feature.

Here are links used in the video:

- [US Senate Legislation - Votes](https://www.senate.gov/legislative/votes_new.htm)
`;var Se=`## Transforming Images

### Image Processing with PIL (Pillow)

[![Python Tutorial: Image Manipulation with Pillow (16 min)](https://i.ytimg.com/vi_webp/6Qs3wObeWwc/sddefault.webp)](https://youtu.be/6Qs3wObeWwc)

[Pillow](https://pypi.org/project/pillow/) is Python's leading library for image processing, offering powerful tools for editing, analyzing, and generating images. It handles various formats (PNG, JPEG, GIF, etc.) and provides operations from basic resizing to complex filters.

Here's a minimal example showing common operations:

\`\`\`python
# /// script
# requires-python = ">=3.11"
# dependencies = ["Pillow"]
# ///

from PIL import Image, ImageEnhance, ImageFilter


async def process_image(path: str) -> Image.Image:
    """Process an image with basic enhancements."""
    with Image.open(path) as img:
        # Convert to RGB to ensure compatibility
        img = img.convert("RGB")

        # Resize maintaining aspect ratio
        img.thumbnail((800, 800))

        # Apply enhancements
        img = ImageEnhance.Contrast(img).enhance(1.2)

        return img.filter(ImageFilter.SHARPEN)


if __name__ == "__main__":
    import asyncio

    img = asyncio.run(process_image("input.jpg"))
    img.save("output.jpg", quality=85)
\`\`\`

Key features and techniques you'll learn:

- **Image Loading and Saving**: Handle various formats with automatic conversion
- **Basic Operations**: Resize, rotate, crop, and flip images
- **Color Manipulation**: Adjust brightness, contrast, and color balance
- **Filters and Effects**: Apply blur, sharpen, and other visual effects
- **Drawing**: Add text, shapes, and overlays to images
- **Batch Processing**: Handle multiple images efficiently
- **Memory Management**: Process large images without memory issues

### Basic Image Operations

Common operations for resizing, cropping, and rotating images:

\`\`\`python
from PIL import Image


async def transform_image(path: str, size: tuple[int, int], rotation: float = 0) -> Image.Image:
    """Transform image with basic operations."""
    with Image.open(path) as img:
        # Resize with anti-aliasing
        img = img.resize(size, Image.LANCZOS)

        # Rotate around center
        if rotation:
            img = img.rotate(rotation, expand=True)

        # Auto-crop empty edges
        img = img.crop(img.getbbox())

        return img
\`\`\`

### Color and Enhancement

Adjust image appearance with built-in enhancement tools:

\`\`\`python
from PIL import ImageEnhance, ImageOps


async def enhance_image(
    img: Image.Image, brightness: float = 1.0, contrast: float = 1.0, saturation: float = 1.0
) -> Image.Image:
    """Apply color enhancements to image."""
    enhancers = [
        (ImageEnhance.Brightness, brightness),
        (ImageEnhance.Contrast, contrast),
        (ImageEnhance.Color, saturation),
    ]

    for Enhancer, factor in enhancers:
        if factor != 1.0:
            img = Enhancer(img).enhance(factor)

    return img
\`\`\`

### Filters and Effects

Apply visual effects and filters to images:

\`\`\`python
from PIL import ImageFilter


def apply_effects(img: Image.Image) -> Image.Image:
    """Apply various filters and effects."""
    effects = {
        "blur": ImageFilter.GaussianBlur(radius=2),
        "sharpen": ImageFilter.SHARPEN,
        "edge": ImageFilter.FIND_EDGES,
        "emboss": ImageFilter.EMBOSS,
    }

    return {name: img.filter(effect) for name, effect in effects.items()}
\`\`\`

### Drawing and Text

Add text, shapes, and overlays to images:

\`\`\`python
from PIL import Image, ImageDraw, ImageFont


async def add_watermark(img: Image.Image, text: str, font_size: int = 30) -> Image.Image:
    """Add text watermark to image."""
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype("arial.ttf", font_size)

    # Calculate text size and position
    text_bbox = draw.textbbox((0, 0), text, font=font)
    text_width = text_bbox[2] - text_bbox[0]
    text_height = text_bbox[3] - text_bbox[1]

    # Position text at bottom-right
    x = img.width - text_width - 10
    y = img.height - text_height - 10

    # Add text with shadow
    draw.text((x + 2, y + 2), text, font=font, fill="black")
    draw.text((x, y), text, font=font, fill="white")

    return img
\`\`\`

### Memory-Efficient Processing

Handle large images without loading them entirely into memory:

\`\`\`python
from PIL import Image
import os


async def process_large_images(input_dir: str, output_dir: str, max_size: tuple[int, int]) -> None:
    """Process multiple large images efficiently."""
    os.makedirs(output_dir, exist_ok=True)

    for filename in os.listdir(input_dir):
        if not filename.lower().endswith((".png", ".jpg", ".jpeg")):
            continue

        input_path = os.path.join(input_dir, filename)
        output_path = os.path.join(output_dir, filename)

        with Image.open(input_path) as img:
            # Process in chunks using thumbnail
            img.thumbnail(max_size)
            img.save(output_path, optimize=True)
\`\`\`

Practice with these resources:

- [Pillow Documentation](https://pillow.readthedocs.io/): Complete API reference
- [Python Image Processing Tutorial](https://realpython.com/image-processing-with-the-python-pillow-library/): In-depth guide
- [Sample Images Dataset](https://www.kaggle.com/datasets/jessicali9530/celeba-dataset): Test images for practice

Watch these tutorials for hands-on demonstrations:

[![Image Processing Tutorial for beginners with Python PIL in 30 mins](https://i.ytimg.com/vi_webp/dkp4wUhCwR4/sddefault.webp)](https://youtu.be/dkp4wUhCwR4)

### Image Processing with ImageMagick

[ImageMagick](https://imagemagick.org/) is a powerful command-line tool for image manipulation, offering features beyond what's possible with Python libraries. It's particularly useful for:

- Batch processing large image collections
- Complex image transformations
- High-quality format conversion
- Creating image thumbnails
- Adding text and watermarks

Basic Operations:

\`\`\`bash
# Format conversion
convert input.png output.jpg

# Resize image (maintains aspect ratio)
convert input.jpg -resize 800x600 output.jpg

# Compress image quality
convert input.jpg -quality 85 output.jpg

# Rotate image
convert input.jpg -rotate 90 output.jpg
\`\`\`

Common Data Science Tasks:

\`\`\`bash
# Create thumbnails for dataset preview
convert input.jpg -thumbnail 200x200^ -gravity center -extent 200x200 thumb.jpg

# Normalize image for ML training
convert input.jpg -normalize -strip output.jpg

# Extract dominant colors
convert input.jpg -colors 5 -unique-colors txt:

# Generate image statistics
identify -verbose input.jpg | grep -E "Mean|Standard|Kurtosis"
\`\`\`

Batch Processing:

\`\`\`bash
# Convert all images in a directory
mogrify -format jpg *.png

# Resize multiple images
mogrify -resize 800x600 -path output/ *.jpg

# Add watermark to images
for f in *.jpg; do
    convert "$f" -gravity southeast -draw "text 10,10 'Copyright'" "watermarked/$f"
done
\`\`\`

Advanced Features:

\`\`\`bash
# Apply image effects
convert input.jpg -blur 0x3 blurred.jpg
convert input.jpg -sharpen 0x3 sharp.jpg
convert input.jpg -edge 1 edges.jpg

# Create image montage
montage *.jpg -geometry 200x200+2+2 montage.jpg

# Extract image channels
convert input.jpg -separate channels_%d.jpg

# Composite images
composite overlay.png -gravity center base.jpg output.jpg
\`\`\`

Watch this ImageMagick tutorial (16 min):

[![ImageMagick Introduction (16 min)](https://i.ytimg.com/vi_webp/wjcBOoReYc0/sddefault.webp)](https://youtu.be/wjcBOoReYc0)

Tools:

- [Fred's ImageMagick Scripts](http://www.fmwconcepts.com/imagemagick/): Useful script collection
- [ImageMagick Online Studio](https://magickstudio.imagemagick.org/): Visual command builder

Tips:

1. Use \`-strip\` to remove metadata and reduce file size
2. Monitor memory usage with \`-limit memory 1GB\`
3. Use \`-define\` for format-specific options
4. Process in parallel with \`-parallel\`
5. Use \`-monitor\` to track progress

Error Handling:

\`\`\`bash
# Check image validity
identify -regard-warnings input.jpg

# Get detailed error information
convert input.jpg output.jpg 2>&1 | grep -i "error"

# Set resource limits
convert -limit memory 1GB -limit map 2GB input.jpg output.jpg
\`\`\`

For Python integration:

\`\`\`python
# /// script
# requires-python = ">=3.9"
# dependencies = ["Wand"]
# ///

from wand.image import Image


async def process_image(path: str) -> None:
    """Process image with ImageMagick via Wand."""
    with Image(filename=path) as img:
        # Basic operations
        img.resize(800, 600)
        img.normalize()

        # Apply effects
        img.sharpen(radius=0, sigma=3)

        # Save with compression
        img.save(filename="output.jpg")
\`\`\`

Note: Always install ImageMagick before using the Wand Python binding.
`;async function wo(s,i){let t=[{...await Promise.resolve().then(()=>(Ge(),Ue)).then(d=>d.default({user:s,weight:.5})),help:[R(me),R(ve),R(Te),R(fe)]},{...await Promise.resolve().then(()=>(We(),Je)).then(d=>d.default({user:s,weight:.5})),help:R(be)},{...await Promise.resolve().then(()=>(Xe(),Ve)).then(d=>d.default({user:s,weight:1})),help:R(ye)},{...await Promise.resolve().then(()=>(et(),Ze)).then(d=>d.default({user:s,weight:.5}))},{...await Promise.resolve().then(()=>(rt(),at)).then(d=>d.default({user:s,weight:1})),help:R(ge)},{...await Promise.resolve().then(()=>(st(),nt)).then(d=>d.default({user:s,weight:1})),help:R(xe)},{...await Promise.resolve().then(()=>(ct(),lt)).then(d=>d.default({user:s,weight:.5}))},{...await gt().then(()=>pt).then(d=>d.default({user:s,weight:1}))},{...await bt().then(()=>ht).then(d=>d.default({user:s,weight:1})),help:R(he)},{...await Promise.resolve().then(()=>(wt(),vt)).then(d=>d.default({user:s,weight:1})),help:R(we)},{...await Promise.resolve().then(()=>(Tt(),xt)).then(d=>d.default({user:s,weight:1})),help:R(qe)},{...await Promise.resolve().then(()=>(It(),Ct)).then(d=>d.default({user:s,weight:1})),help:R(Se)}];return de(t,i),Object.fromEntries(t.map(({id:d,...c})=>[d,c]))}export{wo as questions};
