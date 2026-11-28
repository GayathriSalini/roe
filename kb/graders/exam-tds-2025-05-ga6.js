var Oe=Object.create;var rt=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var ze=Object.getPrototypeOf,Ye=Object.prototype.hasOwnProperty;var L=(m,v)=>()=>(m&&(v=m(m=0)),v);var U=(m,v)=>()=>(v||m((v={exports:{}}).exports,v),v.exports),I=(m,v)=>{for(var e in v)rt(m,e,{get:v[e],enumerable:!0})},He=(m,v,e,b)=>{if(v&&typeof v=="object"||typeof v=="function")for(let n of Be(v))!Ye.call(m,n)&&n!==e&&rt(m,n,{get:()=>v[n],enumerable:!(b=Ue(v,n))||b.enumerable});return m};var X=(m,v,e)=>(e=m!=null?Oe(ze(m)):{},He(v||!m||!m.__esModule?rt(e,"default",{value:m,enumerable:!0}):e,m));var Dt=U((At,it)=>{(function(m,v,e){function b(t){var o=this,r=d();o.next=function(){var a=2091639*o.s0+o.c*23283064365386963e-26;return o.s0=o.s1,o.s1=o.s2,o.s2=a-(o.c=a|0)},o.c=1,o.s0=r(" "),o.s1=r(" "),o.s2=r(" "),o.s0-=r(t),o.s0<0&&(o.s0+=1),o.s1-=r(t),o.s1<0&&(o.s1+=1),o.s2-=r(t),o.s2<0&&(o.s2+=1),r=null}function n(t,o){return o.c=t.c,o.s0=t.s0,o.s1=t.s1,o.s2=t.s2,o}function y(t,o){var r=new b(t),a=o&&o.state,s=r.next;return s.int32=function(){return r.next()*4294967296|0},s.double=function(){return s()+(s()*2097152|0)*11102230246251565e-32},s.quick=s,a&&(typeof a=="object"&&n(a,r),s.state=function(){return n(r,{})}),s}function d(){var t=4022871197,o=function(r){r=String(r);for(var a=0;a<r.length;a++){t+=r.charCodeAt(a);var s=.02519603282416938*t;t=s>>>0,s-=t,s*=t,t=s>>>0,s-=t,t+=s*4294967296}return(t>>>0)*23283064365386963e-26};return o}v&&v.exports?v.exports=y:e&&e.amd?e(function(){return y}):this.alea=y})(At,typeof it=="object"&&it,typeof define=="function"&&define)});var Ct=U((Rt,lt)=>{(function(m,v,e){function b(d){var t=this,o="";t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var a=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^a^a>>>8},d===(d|0)?t.x=d:o+=d;for(var r=0;r<o.length+64;r++)t.x^=o.charCodeAt(r)|0,t.next()}function n(d,t){return t.x=d.x,t.y=d.y,t.z=d.z,t.w=d.w,t}function y(d,t){var o=new b(d),r=t&&t.state,a=function(){return(o.next()>>>0)/4294967296};return a.double=function(){do var s=o.next()>>>11,f=(o.next()>>>0)/4294967296,g=(s+f)/(1<<21);while(g===0);return g},a.int32=o.next,a.quick=a,r&&(typeof r=="object"&&n(r,o),a.state=function(){return n(o,{})}),a}v&&v.exports?v.exports=y:e&&e.amd?e(function(){return y}):this.xor128=y})(Rt,typeof lt=="object"&&lt,typeof define=="function"&&define)});var qt=U((Tt,ct)=>{(function(m,v,e){function b(d){var t=this,o="";t.next=function(){var a=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^(a^a<<1))|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,d===(d|0)?t.x=d:o+=d;for(var r=0;r<o.length+64;r++)t.x^=o.charCodeAt(r)|0,r==o.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function n(d,t){return t.x=d.x,t.y=d.y,t.z=d.z,t.w=d.w,t.v=d.v,t.d=d.d,t}function y(d,t){var o=new b(d),r=t&&t.state,a=function(){return(o.next()>>>0)/4294967296};return a.double=function(){do var s=o.next()>>>11,f=(o.next()>>>0)/4294967296,g=(s+f)/(1<<21);while(g===0);return g},a.int32=o.next,a.quick=a,r&&(typeof r=="object"&&n(r,o),a.state=function(){return n(o,{})}),a}v&&v.exports?v.exports=y:e&&e.amd?e(function(){return y}):this.xorwow=y})(Tt,typeof ct=="object"&&ct,typeof define=="function"&&define)});var Pt=U((Lt,dt)=>{(function(m,v,e){function b(d){var t=this;t.next=function(){var r=t.x,a=t.i,s,f,g;return s=r[a],s^=s>>>7,f=s^s<<24,s=r[a+1&7],f^=s^s>>>10,s=r[a+3&7],f^=s^s>>>3,s=r[a+4&7],f^=s^s<<7,s=r[a+7&7],s=s^s<<13,f^=s^s<<9,r[a]=f,t.i=a+1&7,f};function o(r,a){var s,f,g=[];if(a===(a|0))f=g[0]=a;else for(a=""+a,s=0;s<a.length;++s)g[s&7]=g[s&7]<<15^a.charCodeAt(s)+g[s+1&7]<<13;for(;g.length<8;)g.push(0);for(s=0;s<8&&g[s]===0;++s);for(s==8?f=g[7]=-1:f=g[s],r.x=g,r.i=0,s=256;s>0;--s)r.next()}o(t,d)}function n(d,t){return t.x=d.x.slice(),t.i=d.i,t}function y(d,t){d==null&&(d=+new Date);var o=new b(d),r=t&&t.state,a=function(){return(o.next()>>>0)/4294967296};return a.double=function(){do var s=o.next()>>>11,f=(o.next()>>>0)/4294967296,g=(s+f)/(1<<21);while(g===0);return g},a.int32=o.next,a.quick=a,r&&(r.x&&n(r,o),a.state=function(){return n(o,{})}),a}v&&v.exports?v.exports=y:e&&e.amd?e(function(){return y}):this.xorshift7=y})(Lt,typeof dt=="object"&&dt,typeof define=="function"&&define)});var Xt=U((It,ut)=>{(function(m,v,e){function b(d){var t=this;t.next=function(){var r=t.w,a=t.X,s=t.i,f,g;return t.w=r=r+1640531527|0,g=a[s+34&127],f=a[s=s+1&127],g^=g<<13,f^=f<<17,g^=g>>>15,f^=f>>>12,g=a[s]=g^f,t.i=s,g+(r^r>>>16)|0};function o(r,a){var s,f,g,k,D,_=[],$=128;for(a===(a|0)?(f=a,a=null):(a=a+"\0",f=0,$=Math.max($,a.length)),g=0,k=-32;k<$;++k)a&&(f^=a.charCodeAt((k+32)%a.length)),k===0&&(D=f),f^=f<<10,f^=f>>>15,f^=f<<4,f^=f>>>13,k>=0&&(D=D+1640531527|0,s=_[k&127]^=f+D,g=s==0?g+1:0);for(g>=128&&(_[(a&&a.length||0)&127]=-1),g=127,k=512;k>0;--k)f=_[g+34&127],s=_[g=g+1&127],f^=f<<13,s^=s<<17,f^=f>>>15,s^=s>>>12,_[g]=f^s;r.w=D,r.X=_,r.i=g}o(t,d)}function n(d,t){return t.i=d.i,t.w=d.w,t.X=d.X.slice(),t}function y(d,t){d==null&&(d=+new Date);var o=new b(d),r=t&&t.state,a=function(){return(o.next()>>>0)/4294967296};return a.double=function(){do var s=o.next()>>>11,f=(o.next()>>>0)/4294967296,g=(s+f)/(1<<21);while(g===0);return g},a.int32=o.next,a.quick=a,r&&(r.X&&n(r,o),a.state=function(){return n(o,{})}),a}v&&v.exports?v.exports=y:e&&e.amd?e(function(){return y}):this.xor4096=y})(It,typeof ut=="object"&&ut,typeof define=="function"&&define)});var Nt=U((Ft,pt)=>{(function(m,v,e){function b(d){var t=this,o="";t.next=function(){var a=t.b,s=t.c,f=t.d,g=t.a;return a=a<<25^a>>>7^s,s=s-f|0,f=f<<24^f>>>8^g,g=g-a|0,t.b=a=a<<20^a>>>12^s,t.c=s=s-f|0,t.d=f<<16^s>>>16^g,t.a=g-a|0},t.a=0,t.b=0,t.c=-1640531527,t.d=1367130551,d===Math.floor(d)?(t.a=d/4294967296|0,t.b=d|0):o+=d;for(var r=0;r<o.length+20;r++)t.b^=o.charCodeAt(r)|0,t.next()}function n(d,t){return t.a=d.a,t.b=d.b,t.c=d.c,t.d=d.d,t}function y(d,t){var o=new b(d),r=t&&t.state,a=function(){return(o.next()>>>0)/4294967296};return a.double=function(){do var s=o.next()>>>11,f=(o.next()>>>0)/4294967296,g=(s+f)/(1<<21);while(g===0);return g},a.int32=o.next,a.quick=a,r&&(typeof r=="object"&&n(r,o),a.state=function(){return n(o,{})}),a}v&&v.exports?v.exports=y:e&&e.amd?e(function(){return y}):this.tychei=y})(Ft,typeof pt=="object"&&pt,typeof define=="function"&&define)});var Qt=U(()=>{});var Ut=U((Ot,ot)=>{(function(m,v,e){var b=256,n=6,y=52,d="random",t=e.pow(b,n),o=e.pow(2,y),r=o*2,a=b-1,s;function f(M,w,x){var c=[];w=w==!0?{entropy:!0}:w||{};var i=_(D(w.entropy?[M,E(v)]:M??$(),3),c),u=new g(c),p=function(){for(var h=u.g(n),l=t,S=0;h<o;)h=(h+S)*b,l*=b,S=u.g(1);for(;h>=r;)h/=2,l/=2,S>>>=1;return(h+S)/l};return p.int32=function(){return u.g(4)|0},p.quick=function(){return u.g(4)/4294967296},p.double=p,_(E(u.S),v),(w.pass||x||function(h,l,S,A){return A&&(A.S&&k(A,u),h.state=function(){return k(u,{})}),S?(e[d]=h,l):h})(p,i,"global"in w?w.global:this==e,w.state)}function g(M){var w,x=M.length,c=this,i=0,u=c.i=c.j=0,p=c.S=[];for(x||(M=[x++]);i<b;)p[i]=i++;for(i=0;i<b;i++)p[i]=p[u=a&u+M[i%x]+(w=p[i])],p[u]=w;(c.g=function(h){for(var l,S=0,A=c.i,R=c.j,q=c.S;h--;)l=q[A=a&A+1],S=S*b+q[a&(q[A]=q[R=a&R+l])+(q[R]=l)];return c.i=A,c.j=R,S})(b)}function k(M,w){return w.i=M.i,w.j=M.j,w.S=M.S.slice(),w}function D(M,w){var x=[],c=typeof M,i;if(w&&c=="object")for(i in M)try{x.push(D(M[i],w-1))}catch{}return x.length?x:c=="string"?M:M+"\0"}function _(M,w){for(var x=M+"",c,i=0;i<x.length;)w[a&i]=a&(c^=w[a&i]*19)+x.charCodeAt(i++);return E(w)}function $(){try{var M;return s&&(M=s.randomBytes)?M=M(b):(M=new Uint8Array(b),(m.crypto||m.msCrypto).getRandomValues(M)),E(M)}catch{var w=m.navigator,x=w&&w.plugins;return[+new Date,m,x,m.screen,E(v)]}}function E(M){return String.fromCharCode.apply(0,M)}if(_(e.random(),v),typeof ot=="object"&&ot.exports){ot.exports=f;try{s=Qt()}catch{}}else typeof define=="function"&&define.amd?define(function(){return f}):e["seed"+d]=f})(typeof self<"u"?self:Ot,[],Math)});var P=U((qo,Bt)=>{var ra=Dt(),ia=Ct(),la=qt(),ca=Pt(),da=Xt(),ua=Nt(),W=Ut();W.alea=ra;W.xor128=ia;W.xorwow=la;W.xorshift7=ca;W.xor4096=da;W.tychei=ua;Bt.exports=W});function C(m,v){let e=URL.createObjectURL(m),b=document.createElement("a");b.href=e,b.download=v,document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(e)}var F=L(()=>{"use strict"});var Yt={};I(Yt,{default:()=>ga});import{html as pa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleCorrelation as ha}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as j from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function ga({user:m,weight:v=1}){let e="q-correlate-pair",b="Correlation Analysis: Health Data",n=(0,zt.default)(`${m.email}#${e}`),y=-.3-n()*.4,d=50+Math.floor(n()*50),t=[["Vaccination_Rate","Mortality_Rate"]],o=[],r=[];for(let $=0;$<d;$++){let E=30+n()*60,M=5+n()*10,w=y*(E-60)/20,x=(n()-.5)*4,c=Math.max(0,M+w+x);o.push(E),r.push(c),t.push([Math.round(E*10)/10,Math.round(c*10)/10])}let a=ha(o,r),s=j.utils.book_new(),f=j.utils.aoa_to_sheet(t);j.utils.book_append_sheet(s,f,"Health_Data");let g=j.write(s,{bookType:"xlsx",type:"array"}),k=new Blob([g],{type:"application/octet-stream"}),D=async $=>{let E=parseFloat($.replace(/[%,\s]/g,""));if(isNaN(E))throw new Error("Please enter a valid number");if($.includes("%")&&Math.abs(E)>1&&(E=E/100),Math.abs(E-a)>.005)throw new Error("Correlation coefficient is not within expected range.");return!0},_=pa`
    <div class="mb-3">
      <h2>Public Health Analytics: COVID-19 Vaccination and Mortality Analysis</h2>
      <p>
        <strong>HealthMetrics Analytics</strong> is a public health consulting firm working with the Department of
        Health to analyze the relationship between COVID-19 vaccination rates and mortality data across different
        regions. The goal is to understand correlations between these variables to inform policy recommendations and
        resource allocation.
      </p>

      <h3>Business Context</h3>
      <p>
        The consulting firm has collected data from ${d} different regions, including vaccination coverage rates (% of
        population) and mortality rates (deaths per 100,000 population). Understanding the strength and direction of the
        relationship between these variables is crucial for:
      </p>
      <ul>
        <li><strong>Policy Development:</strong> Evidence-based vaccination campaigns</li>
        <li><strong>Resource Allocation:</strong> Prioritizing regions for intervention</li>
        <li><strong>Public Communication:</strong> Clear messaging about vaccination benefits</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Using Excel's correlation analysis tools, calculate the Pearson correlation coefficient between vaccination
        rates and mortality rates in the provided dataset.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing the health data</li>
        <li>Use Excel's CORREL function: <code>=CORREL(array1, array2)</code></li>
        <li>Calculate the correlation between Vaccination_Rate and Mortality_Rate columns</li>
        <li>Interpret the strength and direction of the relationship</li>
      </ol>

      <p>
        <strong>Excel Methods:</strong>
      </p>
      <ul>
        <li><strong>Function:</strong> =CORREL(Vaccination_Rate_range, Mortality_Rate_range)</li>
        <li><strong>Data Analysis:</strong> Data → Data Analysis → Correlation</li>
        <li><strong>Chart:</strong> Create scatter plot to visualize the relationship</li>
      </ul>

      <p>
        Download the health dataset:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(k,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label">
        What is the Pearson correlation coefficient between vaccination rates and mortality rates?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the correlation coefficient rounded to 3 decimal places (e.g., -0.456). Use Excel's CORREL function to
        ensure accuracy matching Excel's calculation method.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:_,answer:D}}var zt,Ht=L(()=>{"use strict";zt=X(P(),1);F()});var Wt={};I(Wt,{default:()=>fa});import{html as ma}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleCorrelation as nt}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as G from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function fa({user:m,weight:v=1}){let e="q-correlation-matrix",b="Correlation Matrix: Marketing Analytics",n=(0,Vt.default)(`${m.email}#${e}`),y=60+Math.floor(n()*40),t=[["Ad_Spend","Social_Engagement","Website_Traffic","Email_Opens","Sales_Revenue"]],o=[];for(let x=0;x<y;x++){let c=1e3+n()*4e3,u=500+n()*1500+(c-3e3)*.3+(n()-.5)*400,p=2e3+u*.8+(n()-.5)*800,h=200+c*.05+(n()-.5)*100,l=5e3+c*1.2+p*.6+(n()-.5)*2e3,S=[Math.round(c),Math.round(Math.max(0,u)),Math.round(Math.max(0,p)),Math.round(Math.max(0,h)),Math.round(Math.max(0,l))];o.push({adSpend:S[0],socialEngagement:S[1],websiteTraffic:S[2],emailOpens:S[3],salesRevenue:S[4]}),t.push(S)}let r=o.map(x=>x.adSpend),a=o.map(x=>x.socialEngagement),s=o.map(x=>x.websiteTraffic),f=o.map(x=>x.salesRevenue),k=[{pair:"Ad_Spend-Social_Engagement",value:nt(r,a)},{pair:"Ad_Spend-Sales_Revenue",value:nt(r,f)},{pair:"Social_Engagement-Website_Traffic",value:nt(a,s)},{pair:"Website_Traffic-Sales_Revenue",value:nt(s,f)}].reduce((x,c)=>Math.abs(c.value)>Math.abs(x.value)?c:x),D=G.utils.book_new(),_=G.utils.aoa_to_sheet(t);G.utils.book_append_sheet(D,_,"Marketing_Data");let $=G.write(D,{bookType:"xlsx",type:"array"}),E=new Blob([$],{type:"application/octet-stream"}),M=async x=>{let c=parseFloat(x.replace(/[%,\s]/g,""));if(isNaN(c))throw new Error("Please enter a valid number");if(x.includes("%")&&Math.abs(c)>1&&(c=c/100),Math.abs(c-k.value)>.001)throw new Error("Correlation coefficient is not within expected range.");return!0},w=ma`
    <div class="mb-3">
      <h2>Marketing Analytics: Multi-Channel Performance Analysis</h2>
      <p>
        <strong>DigitalMax Marketing</strong> is a marketing analytics company that helps businesses understand
        relationships between different marketing channels and sales performance. They need to analyze correlations
        across multiple variables to optimize advertising spend allocation and identify the strongest performance
        drivers.
      </p>

      <h3>Business Context</h3>
      <p>The company has collected data from ${y} marketing campaigns across different channels, measuring:</p>
      <ul>
        <li><strong>Ad_Spend:</strong> Monthly advertising budget ($)</li>
        <li><strong>Social_Engagement:</strong> Social media interactions (likes, shares, comments)</li>
        <li><strong>Website_Traffic:</strong> Monthly unique website visitors</li>
        <li><strong>Email_Opens:</strong> Email newsletter open rates</li>
        <li><strong>Sales_Revenue:</strong> Monthly sales revenue ($)</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Create a correlation matrix in Excel to analyze relationships between all marketing variables, then identify the
        <strong>strongest correlation</strong> among these specific pairs:
      </p>
      <ul>
        <li>Ad_Spend ↔ Social_Engagement</li>
        <li>Ad_Spend ↔ Sales_Revenue</li>
        <li>Social_Engagement ↔ Website_Traffic</li>
        <li>Website_Traffic ↔ Sales_Revenue</li>
      </ul>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing the marketing data</li>
        <li>Create a correlation matrix using Data → Data Analysis → Correlation</li>
        <li>Calculate correlations for the four specified pairs using CORREL function</li>
        <li>Compare absolute values to find the strongest correlation</li>
        <li>Report the correlation coefficient of the strongest relationship</li>
      </ol>

      <p>
        <strong>Excel Methods:</strong>
      </p>
      <ul>
        <li><strong>Matrix:</strong> Data → Data Analysis → Correlation (select all 5 columns)</li>
        <li><strong>Individual:</strong> =CORREL(column1, column2) for each pair</li>
        <li><strong>Comparison:</strong> Use ABS() function to compare absolute correlation strengths</li>
      </ul>

      <p>
        Download the marketing dataset:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(E,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label">
        What is the value of the strongest correlation among the four specified pairs?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the correlation coefficient of the strongest relationship rounded to 3 decimal places (e.g., 0.756 or
        -0.456). Compare the absolute values of all four correlations to determine which is strongest.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:w,answer:M}}var Vt,jt=L(()=>{"use strict";Vt=X(P(),1);F()});var Kt={};I(Kt,{default:()=>ba});import{html as ya}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleCorrelation as st}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as K from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function ba({user:m,weight:v=1}){let e="q-correlation-strength",b="HR Analytics: Employee Satisfaction Factors",n=(0,Gt.default)(`${m.email}#${e}`),y=80+Math.floor(n()*40),t=[["Salary","Work_Hours","Commute_Time","Team_Size"].concat(["Satisfaction_Score"])],o=[];for(let x=0;x<y;x++){let c=4e4+n()*6e4,i=35+n()*20,u=10+n()*60,p=3+Math.floor(n()*15),h=5;h+=(c-7e4)/3e4*1.5,h-=(i-40)/10*1.8,h-=(u-40)/60*.8,h+=(p-10)/10*.3,h+=(n()-.5)*2,h=Math.max(1,Math.min(10,h));let l=[Math.round(c),Math.round(i*10)/10,Math.round(u),p,Math.round(h*10)/10];o.push({salary:l[0],workHours:l[1],commuteTime:l[2],teamSize:l[3],satisfaction:l[4]}),t.push(l)}let r=o.map(x=>x.satisfaction),a=[{variable:"Salary",value:st(o.map(x=>x.salary),r)},{variable:"Work_Hours",value:st(o.map(x=>x.workHours),r)},{variable:"Commute_Time",value:st(o.map(x=>x.commuteTime),r)},{variable:"Team_Size",value:st(o.map(x=>x.teamSize),r)}],s=a.reduce((x,c)=>Math.abs(c.value)>Math.abs(x.value)?c:x),f=a.reduce((x,c)=>Math.abs(c.value)<Math.abs(x.value)?c:x),g=n()>.5?"strongest":"weakest",k=g==="strongest"?s.variable:f.variable,D=K.utils.book_new(),_=K.utils.aoa_to_sheet(t);K.utils.book_append_sheet(D,_,"Employee_Survey");let $=K.write(D,{bookType:"xlsx",type:"array"}),E=new Blob([$],{type:"application/octet-stream"}),M=async x=>{let c=x.replace(/[^a-zA-Z]/g,"").toLowerCase(),i=k.replace(/[^a-zA-Z]/g,"").toLowerCase();return c===i},w=ya`
    <div class="mb-3">
      <h2>HR Analytics: Employee Satisfaction Factors</h2>
      <p>
        <strong>TalentMetrics HR Consulting</strong> is helping a mid-size technology company analyze employee
        satisfaction factors to improve retention rates. They've conducted a comprehensive survey of ${y} employees
        measuring various workplace factors and their correlation with overall job satisfaction scores.
      </p>

      <h3>Business Context</h3>
      <p>The HR team has collected data on key workplace factors that potentially influence employee satisfaction:</p>
      <ul>
        <li><strong>Salary:</strong> Annual compensation ($)</li>
        <li><strong>Work_Hours:</strong> Average weekly working hours</li>
        <li><strong>Commute_Time:</strong> Daily commute time (minutes)</li>
        <li><strong>Team_Size:</strong> Number of people in immediate team</li>
        <li><strong>Satisfaction_Score:</strong> Overall job satisfaction (1-10 scale)</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Calculate the correlation between each workplace factor and the satisfaction score, then identify which factor
        has the <strong>${g}</strong> correlation (by absolute value) with employee satisfaction.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing the employee survey data</li>
        <li>Calculate correlations between each factor and Satisfaction_Score using CORREL function</li>
        <li>Compare the absolute values of all correlations</li>
        <li>Identify which variable has the ${g} correlation with satisfaction</li>
      </ol>

      <p>
        <strong>Excel Methods:</strong>
      </p>
      <ul>
        <li><strong>Function:</strong> =CORREL(factor_column, Satisfaction_Score)</li>
        <li><strong>Comparison:</strong> =ABS(correlation_value) to compare strengths</li>
        <li><strong>Matrix:</strong> Data → Data Analysis → Correlation for all at once</li>
      </ul>

      <p>
        <strong>Business Implications:</strong> Understanding which factors most strongly influence satisfaction helps
        HR prioritize initiatives for retention and employee engagement.
      </p>

      <p>
        Download the employee survey data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(E,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label">
        Which workplace factor has the ${g} correlation with employee satisfaction?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the variable name exactly as it appears in the dataset (e.g., "Work_Hours", "Salary", etc.). Compare
        absolute correlation values to determine the ${g} relationship.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:w,answer:M}}var Gt,Jt=L(()=>{"use strict";Gt=X(P(),1);F()});var te={};I(te,{default:()=>xa});import{html as wa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{linearRegression as va}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as J from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function xa({user:m,weight:v=1}){let e="q-regression-pair",b="Real Estate Analytics: Price Prediction",n=(0,Zt.default)(`${m.email}#${e}`),y=15e4+n()*1e5,d=80+n()*120,t=15e3+n()*1e4,o=50+Math.floor(n()*30),r=[["Square_Footage","Sale_Price"]],a=[],s=[];for(let w=0;w<o;w++){let x=800+n()*2200,c=y+d*x,i=(n()-.5)*2*t,u=Math.max(5e4,c+i);a.push(x),s.push(u),r.push([Math.round(x),Math.round(u)])}let g=va(a.map((w,x)=>[w,s[x]])).m,k=J.utils.book_new(),D=J.utils.aoa_to_sheet(r);J.utils.book_append_sheet(k,D,"Property_Sales");let _=J.write(k,{bookType:"xlsx",type:"array"}),$=new Blob([_],{type:"application/octet-stream"}),E=async w=>{let x=parseFloat(w.replace(/[$,/sqft\s]/g,""));if(isNaN(x))throw new Error("Please enter a valid number");w.toLowerCase().includes("100")&&w.toLowerCase().includes("sq")&&(x=x/100);let c=Math.abs(g*.01);if(Math.abs(x-g)>c)throw new Error("Regression coefficient is not within expected range.");return!0},M=wa`
    <div class="mb-3">
      <h2>Real Estate Analytics: Property Price Prediction Model</h2>
      <p>
        <strong>PropertyMax Analytics</strong> is a real estate analytics firm that helps investors make data-driven
        property investment decisions. They need to build a predictive model to estimate house prices based on square
        footage to identify undervalued properties and investment opportunities.
      </p>

      <h3>Business Context</h3>
      <p>
        The firm has collected sales data from ${o} recent property transactions in a specific metropolitan area.
        Understanding the price-per-square-foot relationship is crucial for:
      </p>
      <ul>
        <li><strong>Investment Analysis:</strong> Identifying undervalued properties</li>
        <li><strong>Price Estimation:</strong> Quick property valuation for clients</li>
        <li><strong>Market Analysis:</strong> Understanding local pricing trends</li>
        <li><strong>Risk Assessment:</strong> Evaluating fair market value</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Perform simple linear regression analysis using Excel to determine the relationship between square footage and
        sale price. Calculate the <strong>regression coefficient (slope)</strong> that represents the price increase per
        square foot.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing property sales data</li>
        <li>Use Excel's regression analysis tools to analyze Square_Footage vs Sale_Price</li>
        <li>Calculate the slope coefficient (price per square foot)</li>
        <li>Interpret the business meaning of the coefficient</li>
      </ol>

      <p>
        <strong>Excel Regression Methods:</strong>
      </p>
      <ul>
        <li><strong>Data Analysis:</strong> Data → Data Analysis → Regression</li>
        <li><strong>Function:</strong> =SLOPE(Sale_Price_range, Square_Footage_range)</li>
        <li><strong>Chart Method:</strong> Scatter plot → Add trendline → Display equation</li>
        <li><strong>LINEST:</strong> =LINEST(Sale_Price_range, Square_Footage_range) for detailed stats</li>
      </ul>

      <p>
        Download the property sales data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C($,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label">
        What is the regression coefficient (slope) representing the price increase per square foot?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the slope coefficient rounded to 2 decimal places (e.g., 125.50). This value represents how much the sale
        price increases for each additional square foot.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:M,answer:E}}var Zt,ee=L(()=>{"use strict";Zt=X(P(),1);F()});var oe={};I(oe,{default:()=>Ea});import{html as _a}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{linearRegression as Sa}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as z from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function Ea({user:m,weight:v=1}){let e="q-regression-strength",b="E-commerce Analytics: Conversion Rate Factors",n=(0,ae.default)(`${m.email}#${e}`),y=100+Math.floor(n()*50),d=[["Page_Load_Time","Product_Images","Price","Reviews","Conversion_Rate"]],t=[];for(let w=0;w<y;w++){let x=1+n()*4,c=1+Math.floor(n()*8),i=10+n()*190,u=Math.floor(n()*500),p=.05;p-=(x-2.5)*.015,p+=(c-4)*.003,p-=(i-100)/1e3*.002,p+=Math.min(u/500,1)*.02,p+=(n()-.5)*.01,p=Math.max(.01,Math.min(.15,p));let h=[Math.round(x*100)/100,c,Math.round(i*100)/100,u,Math.round(p*1e4)/100];t.push({loadTime:h[0],images:h[1],price:h[2],reviews:h[3],conversion:h[4]/100}),d.push(h)}let o=t.map(w=>w.conversion),a=[{variable:"Page_Load_Time",values:t.map(w=>w.loadTime)},{variable:"Product_Images",values:t.map(w=>w.images)},{variable:"Price",values:t.map(w=>w.price)},{variable:"Reviews",values:t.map(w=>w.reviews)}].map(w=>{let x=w.values.map((T,Q)=>[T,o[Q]]),c=Sa(x),i=c.m,u=w.values.map(T=>c.m*T+c.b),h=o.map((T,Q)=>T-u[Q]).reduce((T,Q)=>T+Q*Q,0)/(y-2),l=w.values.reduce((T,Q)=>T+Q,0)/y,S=w.values.reduce((T,Q)=>T+(Q-l)**2,0),A=Math.sqrt(h/S),R=i/A,N=Math.abs(R)>2.1?.01+n()*.04:.06+n()*.4;return{variable:w.variable,coefficient:i,standardError:A,tStatistic:R,pValue:N,significant:N<.05}}),s=a.filter(w=>w.significant).map(w=>w.variable),f=[["Variable","Coefficient","Std_Error","T_Statistic","P_Value","Significant"]];a.forEach(w=>{f.push([w.variable,Math.round(w.coefficient*1e5)/1e5,Math.round(w.standardError*1e5)/1e5,Math.round(w.tStatistic*1e3)/1e3,Math.round(w.pValue*1e3)/1e3,w.significant?"Yes":"No"])});let g=z.utils.book_new(),k=z.utils.aoa_to_sheet(d),D=z.utils.aoa_to_sheet(f);z.utils.book_append_sheet(g,k,"Conversion_Data"),z.utils.book_append_sheet(g,D,"Regression_Analysis");let _=z.write(g,{bookType:"xlsx",type:"array"}),$=new Blob([_],{type:"application/octet-stream"}),E=async w=>{let x=w.split(",").map(u=>u.trim().replace(/[^a-zA-Z_]/g,"")),c=s.map(u=>u.replace(/[^a-zA-Z_]/g,""));if(!(c.every(u=>x.some(p=>p.toLowerCase()===u.toLowerCase()))&&x.length===c.length))throw new Error("Please check your p-value calculations and identify variables with p < 0.05.");return!0},M=_a`
    <div class="mb-3">
      <h2>E-commerce Analytics: Conversion Rate Statistical Significance</h2>
      <p>
        <strong>ConvertMax Digital</strong> is an e-commerce optimization company helping online retailers understand
        which factors significantly impact their conversion rates using statistical hypothesis testing. They need to
        identify predictors that are statistically significant at the 95% confidence level (p < 0.05).
      </p>

      <h3>Business Context</h3>
      <p>
        The analytics team has collected data from ${y} product pages across various e-commerce sites, measuring factors
        that potentially influence conversion rates. Statistical significance testing helps determine which
        relationships are likely real versus due to random chance.
      </p>
      <ul>
        <li><strong>Page_Load_Time:</strong> Page loading speed (seconds)</li>
        <li><strong>Product_Images:</strong> Number of product images displayed</li>
        <li><strong>Price:</strong> Product price ($)</li>
        <li><strong>Reviews:</strong> Number of customer reviews</li>
        <li><strong>Conversion_Rate:</strong> Percentage of visitors who purchase (%)</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Perform regression analysis in Excel to identify which factors are
        <strong>statistically significant predictors</strong> of conversion rate. Look for variables with
        <strong>p-values < 0.05</strong> in the regression output.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file (check both sheets: data and analysis results)</li>
        <li>Use Data Analysis → Regression with Conversion_Rate as Y variable</li>
        <li>Include all four predictors as X variables</li>
        <li>Examine the p-values in the regression coefficients table</li>
        <li>Identify variables with p-values < 0.05 (statistically significant)</li>
      </ol>

      <p>
        <strong>Excel Statistical Analysis:</strong>
      </p>
      <ul>
        <li><strong>Regression Tool:</strong> Data → Data Analysis → Regression</li>
        <li><strong>P-values:</strong> Found in the regression output coefficients table</li>
        <li><strong>Significance Level:</strong> α = 0.05 (95% confidence)</li>
        <li><strong>Interpretation:</strong> p < 0.05 = statistically significant relationship</li>
      </ul>

      <p>
        <strong>Statistical Significance:</strong> A p-value < 0.05 means there's less than 5% probability that the
        observed relationship occurred by random chance, indicating a statistically significant predictor.
      </p>

      <p>
        Download the e-commerce dataset with analysis:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C($,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label">
        Which variables have p-values < 0.05 and are statistically significant predictors?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the variable names separated by commas (e.g., "Page_Load_Time, Reviews"). Include only variables with
        p-values less than 0.05 in the regression analysis.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:M,answer:E}}var ae,ne=L(()=>{"use strict";ae=X(P(),1);F()});var re={};I(re,{default:()=>Da});import{html as Ma}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{linearRegression as ka,linearRegressionLine as $a,rSquared as Aa}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as Z from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function Da({user:m,weight:v=1}){let e="q-regression-fit",b="Manufacturing Analytics: Equipment Maintenance Costs",n=(0,se.default)(`${m.email}#${e}`),y=70+Math.floor(n()*30),d=[["Equipment_Age","Usage_Hours","Temperature","Maintenance_Cost"]],t=[],o=.6+n()*.3,r=1-o;for(let c=0;c<y;c++){let i=1+n()*10,u=1e3+n()*7e3,p=60+n()*40,h=1e3;h+=i*300,h+=u*.08,h+=(p-80)*15;let l=h*h,S=Math.sqrt(l*r/o),A=(n()-.5)*2*S;h=Math.max(500,h+A);let R=[Math.round(i*10)/10,Math.round(u),Math.round(p*10)/10,Math.round(h)];t.push({age:R[0],usage:R[1],temp:R[2],cost:R[3]}),d.push(R)}let a=t.map(c=>c.age),s=t.map(c=>c.cost),f=a.map((c,i)=>[c,s[i]]),g=ka(f),k=$a(g),D=Aa(f,k),_=Z.utils.book_new(),$=Z.utils.aoa_to_sheet(d);Z.utils.book_append_sheet(_,$,"Equipment_Data");let E=Z.write(_,{bookType:"xlsx",type:"array"}),M=new Blob([E],{type:"application/octet-stream"}),w=async c=>{let i=parseFloat(c.replace(/[%,\s]/g,""));if(isNaN(i))throw new Error("Please enter a valid number");if(c.includes("%"),i>1&&(i=i/100),Math.abs(i-D)>.005)throw new Error("R-squared value is not within expected range.");return!0},x=Ma`
    <div class="mb-3">
      <h2>Manufacturing Analytics: Equipment Maintenance Cost Prediction</h2>
      <p>
        <strong>IndustrialMax Analytics</strong> is helping a manufacturing company predict equipment maintenance costs
        based on operational variables to support budget planning and preventive maintenance scheduling. They need to
        assess how well their predictive model explains the variation in maintenance costs.
      </p>

      <h3>Business Context</h3>
      <p>
        The manufacturing facility has collected data from ${y} pieces of industrial equipment, measuring factors that
        influence annual maintenance costs:
      </p>
      <ul>
        <li><strong>Equipment_Age:</strong> Age of equipment (years)</li>
        <li><strong>Usage_Hours:</strong> Annual operating hours</li>
        <li><strong>Temperature:</strong> Average operating temperature (°F)</li>
        <li><strong>Maintenance_Cost:</strong> Annual maintenance cost ($)</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Perform simple linear regression analysis in Excel to predict maintenance costs using
        <strong>Equipment_Age</strong> as the predictor variable, then calculate the <strong>R-squared value</strong>
        to determine how well equipment age explains the variation in maintenance costs.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing the equipment data</li>
        <li>Use Data Analysis → Regression with Maintenance_Cost as the Y variable</li>
        <li>Use Equipment_Age as the single X variable</li>
        <li>Find the R-squared value in the regression output summary</li>
        <li>Interpret what percentage of cost variation is explained by age</li>
      </ol>

      <p>
        <strong>R-squared Interpretation:</strong>
      </p>
      <ul>
        <li><strong>0.0 - 0.3:</strong> Weak model fit</li>
        <li><strong>0.3 - 0.7:</strong> Moderate model fit</li>
        <li><strong>0.7 - 1.0:</strong> Strong model fit</li>
      </ul>

      <p>
        <strong>Excel Methods:</strong>
      </p>
      <ul>
        <li><strong>Regression Tool:</strong> Data → Data Analysis → Regression</li>
        <li><strong>Function:</strong> =RSQ(actual_values, predicted_values)</li>
        <li><strong>Output:</strong> Look for "R Square" in regression summary statistics</li>
      </ul>

      <p>
        <strong>Business Value:</strong> R-squared indicates what percentage of maintenance cost variation is explained
        by equipment age alone, helping assess whether age is a reliable predictor.
      </p>

      <p>
        Download the equipment dataset:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(M,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label"> What is the R-squared value for this regression model? </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the R-squared value as a decimal (e.g., 0.756) or percentage (e.g., 75.6%). This represents the proportion
        of variance in maintenance costs explained by the model.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:x,answer:w}}var se,ie=L(()=>{"use strict";se=X(P(),1);F()});var ce={};I(ce,{default:()=>qa});import{html as Ra}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{linearRegression as Ca,linearRegressionLine as Ta}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as tt from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function qa({user:m,weight:v=1}){let e="q-forecast-linear",b="Supply Chain Forecasting: Product Demand",n=(0,le.default)(`${m.email}#${e}`),y=1e3+n()*2e3,d=20+n()*60,t=50+n()*100,o=18+Math.floor(n()*6),r=[["Month","Product_Demand"]],a=[];for(let u=1;u<=o;u++){let p=y+d*u,h=(n()-.5)*2*t,l=Math.max(100,p+h);a.push(l),r.push([u,Math.round(l)])}let s=a.length,g=Array.from({length:s},(u,p)=>p+1).map((u,p)=>[u,a[p]]),k=Ca(g),D=Ta(k),_=o+1,$=D(_),E=tt.utils.book_new(),M=tt.utils.aoa_to_sheet(r);tt.utils.book_append_sheet(E,M,"Demand_History");let w=tt.write(E,{bookType:"xlsx",type:"array"}),x=new Blob([w],{type:"application/octet-stream"}),c=async u=>{let p=parseFloat(u.replace(/[,\s]/g,""));if(isNaN(p))throw new Error("Please enter a valid number");let h=Math.abs($*.1);if(Math.abs(p-$)>h)throw new Error("Forecast value is not within expected range.");return!0},i=Ra`
    <div class="mb-3">
      <h2>Supply Chain Management: Seasonal Product Demand Forecasting</h2>
      <p>
        <strong>SupplyChain Dynamics</strong> is helping a consumer goods company forecast monthly demand for seasonal
        products to optimize inventory levels and reduce stockouts. They need accurate demand predictions to coordinate
        with suppliers and manage warehouse capacity efficiently.
      </p>

      <h3>Business Context</h3>
      <p>
        The company has collected ${o} months of historical demand data for a key product line. Accurate
        forecasting is critical for:
      </p>
      <ul>
        <li><strong>Inventory Management:</strong> Maintaining optimal stock levels</li>
        <li><strong>Supplier Planning:</strong> Coordinating raw material orders</li>
        <li><strong>Warehouse Operations:</strong> Capacity planning and staffing</li>
        <li><strong>Financial Planning:</strong> Cash flow and budget forecasting</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Use Excel's FORECAST function to predict the demand for <strong>Month ${_}</strong>
        based on the historical linear trend in the data.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing historical demand data</li>
        <li>Analyze the trend in Product_Demand over the months</li>
        <li>Use Excel's FORECAST function to predict demand for Month ${_}</li>
        <li>Validate your forecast using alternative Excel methods</li>
      </ol>

      <p>
        <strong>Excel Forecasting Methods:</strong>
      </p>
      <ul>
        <li><strong>FORECAST:</strong> =FORECAST(${_}, Product_Demand_range, Month_range)</li>
        <li><strong>TREND:</strong> =TREND(Product_Demand_range, Month_range, ${_})</li>
        <li><strong>Linear Regression:</strong> =INTERCEPT() + SLOPE() * ${_}</li>
        <li><strong>Chart Method:</strong> Line chart → Add trendline → Forecast 1 period</li>
      </ul>

      <p>
        Download the demand history data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(x,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label"> What is the forecasted demand for Month ${_}? </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the forecasted demand rounded to the nearest whole number (e.g., 2485). Use Excel's FORECAST function to
        ensure accuracy with Excel's calculation method.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:i,answer:c}}var le,de=L(()=>{"use strict";le=X(P(),1);F()});var pe={};I(pe,{default:()=>Ia});import{html as La}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{mean as Pa}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as et from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function Ia({user:m,weight:v=1}){let e="q-forecast-accuracy",b="Financial Forecasting: Model Accuracy Comparison",n=(0,ue.default)(`${m.email}#${e}`),y=24,d=.02+n()*.03,t=(n()-.5)*.001,o=[["Month","Actual","Linear","Moving_Average","Exponential"]],r=[],a=[],s=[],f=[];for(let h=1;h<=y;h++){let l=d+t*h,S=(n()-.5)*.01,A=Math.max(.001,l+S);r.push(A)}for(let h=1;h<=y;h++){let l=r[h-1],S=(n()-.5)*.008,A=Math.max(.001,l+S);a.push(A);let R=(n()-.5)*.012,q=Math.max(.001,l+R);s.push(q);let N=(n()-.5)*.006,T=Math.max(.001,l+N);f.push(T),o.push([h,Math.round(l*1e4)/100,Math.round(A*1e4)/100,Math.round(q*1e4)/100,Math.round(T*1e4)/100])}let g=(h,l)=>{let S=h.map((A,R)=>Math.abs(A-l[R]));return Pa(S)},k=g(r,a),D=g(r,s),_=g(r,f),M=[{name:"Linear",mae:k},{name:"Moving_Average",mae:D},{name:"Exponential",mae:_}].reduce((h,l)=>l.mae<h.mae?l:h).mae,w=et.utils.book_new(),x=et.utils.aoa_to_sheet(o);et.utils.book_append_sheet(w,x,"Forecast_Comparison");let c=et.write(w,{bookType:"xlsx",type:"array"}),i=new Blob([c],{type:"application/octet-stream"}),u=async h=>{let l=parseFloat(h.replace(/[%,\s]/g,""))/100;if(isNaN(l))throw new Error("Please enter a valid number");let S=M*.01;if(Math.abs(l-M)>S)throw new Error("MAE value is not within expected range.");return!0},p=La`
    <div class="mb-3">
      <h2>Financial Services: Loan Default Rate Forecasting Model Evaluation</h2>
      <p>
        <strong>RiskMetrics Financial</strong> is a financial services consultancy helping banks improve their loan
        default rate prediction models. They need to compare different forecasting methods to identify which approach
        provides the most accurate predictions for risk assessment and capital allocation.
      </p>

      <h3>Business Context</h3>
      <p>
        The consulting firm has tested three different forecasting methods on ${y} months of historical loan default
        rate data:
      </p>
      <ul>
        <li><strong>Linear Forecast:</strong> Simple linear trend projection</li>
        <li><strong>Moving Average Forecast:</strong> Average of recent periods</li>
        <li><strong>Exponential Forecast:</strong> Exponential smoothing method</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Compare the accuracy of the three forecasting methods by calculating the Mean Absolute Error (MAE) for each
        method, then identify which method provides the <strong>most accurate</strong> predictions (lowest MAE).
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing actual rates and forecasts</li>
        <li>Calculate the absolute errors for each forecasting method</li>
        <li>Calculate the Mean Absolute Error (MAE) for each method</li>
        <li>Compare MAE values to identify the most accurate method</li>
      </ol>

      <p>
        <strong>Excel Accuracy Calculations:</strong>
      </p>
      <ul>
        <li><strong>Absolute Error:</strong> =ABS(Actual - Forecast)</li>
        <li><strong>MAE:</strong> =AVERAGE(absolute_errors_range)</li>
        <li><strong>RMSE:</strong> =SQRT(AVERAGE((Actual - Forecast)^2))</li>
        <li><strong>MAPE:</strong> =AVERAGE(ABS((Actual - Forecast)/Actual))</li>
      </ul>

      <p>
        <strong>Accuracy Measures:</strong>
      </p>
      <ul>
        <li><strong>MAE (Mean Absolute Error):</strong> Average of absolute prediction errors</li>
        <li><strong>RMSE (Root Mean Square Error):</strong> Square root of average squared errors</li>
        <li><strong>MAPE (Mean Absolute Percentage Error):</strong> Percentage-based error measure</li>
      </ul>

      <p>
        <strong>Business Impact:</strong> Selecting the most accurate forecasting method improves risk assessment,
        reduces loan losses, and optimizes capital requirements.
      </p>

      <p>
        Download the forecast comparison data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(i,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label">
        What is the lowest Mean Absolute Error (MAE) value among the three forecasting methods?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the MAE value rounded to 4 decimal places (e.g., 0.0123). Calculate MAE for each method and report the
        smallest value.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:p,answer:u}}var ue,he=L(()=>{"use strict";ue=X(P(),1);F()});var fe={};I(fe,{default:()=>Fa});import{html as Xa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{quantile as ge}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";import*as at from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function Fa({user:m,weight:v=1}){let e="q-iqr",b="Quality Control: Pharmaceutical Batch Outlier Detection",n=(0,me.default)(`${m.email}#${e}`),y=95+n()*10,d=1+n()*2,t=80+Math.floor(n()*40),o=[["Batch_ID","Purity_Percentage"]],r=[],a=Math.floor(t*.9);for(let p=0;p<a;p++){let h=n(),l=n(),S=Math.sqrt(-2*Math.log(h))*Math.cos(2*Math.PI*l),A=y+S*d;r.push(Math.max(50,Math.min(110,A)))}let s=t-a;for(let p=0;p<s;p++){let h;n()>.5?h=y+4*d+n()*3*d:h=y-4*d-n()*3*d,h=Math.max(50,Math.min(110,h)),r.push(h)}for(let p=r.length-1;p>0;p--){let h=Math.floor(n()*(p+1));[r[p],r[h]]=[r[h],r[p]]}r.forEach((p,h)=>{o.push([`B${String(h+1).padStart(3,"0")}`,Math.round(p*100)/100])});let f=ge(r,.25),g=ge(r,.75),k=g-f,D=f-1.5*k,_=g+1.5*k,E=r.filter(p=>p<D||p>_).length,M=at.utils.book_new(),w=at.utils.aoa_to_sheet(o);at.utils.book_append_sheet(M,w,"QC_Measurements");let x=at.write(M,{bookType:"xlsx",type:"array"}),c=new Blob([x],{type:"application/octet-stream"}),i=async p=>{let h=parseInt(p.replace(/[^0-9]/g,""));if(isNaN(h))throw new Error("Please enter a valid number");if(Math.abs(h-E)>1)throw new Error("Outlier count is not within expected range.");return!0},u=Xa`
    <div class="mb-3">
      <h2>Quality Control: Pharmaceutical Manufacturing Batch Analysis</h2>
      <p>
        <strong>PharmaQuality Assurance</strong> is helping a pharmaceutical manufacturing company detect unusual batch
        test results to ensure product safety and regulatory compliance. They need to identify batches with purity
        measurements that deviate significantly from normal production standards.
      </p>

      <h3>Business Context</h3>
      <p>
        The quality control team has collected purity measurements from ${t} recent production batches. Identifying
        outliers is critical for:
      </p>
      <ul>
        <li><strong>Product Safety:</strong> Ensuring all batches meet safety standards</li>
        <li><strong>Regulatory Compliance:</strong> Meeting FDA and other regulatory requirements</li>
        <li><strong>Process Control:</strong> Identifying production issues early</li>
        <li><strong>Cost Management:</strong> Preventing waste from defective batches</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Use Excel's statistical functions to calculate the Interquartile Range (IQR) and identify outliers using the
        <strong>1.5 × IQR rule</strong>. Count how many batch measurements are considered outliers.
      </p>

      <p>
        <strong>Steps to complete:</strong>
      </p>
      <ol>
        <li>Download the Excel file containing batch purity measurements</li>
        <li>Calculate Q1 (25th percentile) and Q3 (75th percentile)</li>
        <li>Calculate IQR = Q3 - Q1</li>
        <li>Determine outlier boundaries: Q1 - 1.5×IQR and Q3 + 1.5×IQR</li>
        <li>Count measurements outside these boundaries</li>
      </ol>

      <p>
        <strong>Excel IQR Functions:</strong>
      </p>
      <ul>
        <li><strong>Q1:</strong> =QUARTILE(data_range, 1) or =PERCENTILE(data_range, 0.25)</li>
        <li><strong>Q3:</strong> =QUARTILE(data_range, 3) or =PERCENTILE(data_range, 0.75)</li>
        <li><strong>IQR:</strong> =Q3 - Q1</li>
        <li><strong>Outlier Bounds:</strong> Q1 - 1.5*IQR and Q3 + 1.5*IQR</li>
        <li>
          <strong>Count Outliers:</strong> =COUNTIFS(data_range, "<"&lower_bound) + COUNTIFS(data_range,
          ">"&upper_bound)
        </li>
      </ul>

      <p>
        <strong>Outlier Definition:</strong> Any value below Q1 - 1.5×IQR or above Q3 + 1.5×IQR is considered a mild
        outlier using the standard IQR method.
      </p>

      <p>
        Download the batch measurement data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(c,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <label for="${e}" class="form-label"> How many batch measurements are outliers using the 1.5 × IQR rule? </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the total count of outlier measurements (e.g., 7). Include both low outliers (below Q1 - 1.5×IQR) and high
        outliers (above Q3 + 1.5×IQR).
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:u,answer:i}}var me,ye=L(()=>{"use strict";me=X(P(),1);F()});var we={};I(we,{default:()=>Qa});import{html as Na}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Qa({user:m,weight:v=1}){let e="q-python-datetime-analysis",b="Python: Service Request DateTime Pattern Analysis",n=(0,be.default)(`${m.email}#${e}`),y=500+Math.floor(n()*300),d=new Date("2024-01-01"),t=[9,10,11,14,15,16],o=[],r=[];for(let _=0;_<y;_++){let $=Math.floor(n()*90),E=new Date(d);E.setDate(E.getDate()+$);let M;if(n()<.6?M=t[Math.floor(n()*t.length)]:M=Math.floor(n()*24),n()<.7){let S=Math.floor(n()*5);E.setDate(E.getDate()-E.getDay()+1+S)}let w=Math.floor(n()*60),x=Math.floor(n()*60);E.setHours(M,w,x);let c=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"numeric",hour12:!1}),i,u=n();if(u<.3)i=E.toISOString().slice(0,19);else if(u<.6)i=E.toUTCString("en-US");else if(u<.8){let S=String(E.getDate()).padStart(2,"0"),A=String(E.getMonth()+1).padStart(2,"0"),R=E.getFullYear(),q=E.toTimeString().slice(0,8);i=`${S}/${A}/${R} ${q}`}else i=c.format(E);let p=`REQ${String(_+1).padStart(4,"0")}`,h=["Low","Medium","High"][Math.floor(n()*3)],l=["Technical","Billing","General"][Math.floor(n()*3)];o.push(`${p},"${i}",${h},${l}`),r.push({id:p,timestamp:E,hour:E.getUTCHours(),dayOfWeek:E.getUTCDay(),priority:h,category:l})}let a={};r.forEach(_=>{a[_.hour]=(a[_.hour]||0)+1});let s=Object.entries(a).sort(([,_],[,$])=>$-_)[0][0],f=`Request_ID,Timestamp,Priority,Category
`+o.join(`
`),g=new Blob([f],{type:"text/csv"}),k=async _=>s==parseInt(_.trim()),D=Na`
    <div class="mb-3">
      <h2>Operations Analytics: Service Request Pattern Analysis</h2>
      <p>
        <strong>ServicePro Operations</strong> is an IT service management company that needs to optimize their staffing
        schedules based on service request patterns. They have ${y} service requests with timestamps in various formats
        and need to identify peak hours to allocate support staff efficiently.
      </p>

      <h3>Business Context</h3>
      <p>
        The operations team has collected service request data over the past quarter, but the timestamps are in mixed
        formats due to different data sources. Understanding temporal patterns is crucial for:
      </p>
      <ul>
        <li><strong>Staff Scheduling:</strong> Allocating support staff during peak hours</li>
        <li><strong>Resource Planning:</strong> Scaling infrastructure based on demand patterns</li>
        <li><strong>SLA Management:</strong> Ensuring adequate coverage during high-volume periods</li>
        <li><strong>Cost Optimization:</strong> Reducing overtime by proper shift planning</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Use Python to analyze the service request data and identify the <strong>peak hour</strong>
        (hour of day with the highest number of requests). The data contains mixed datetime formats that need to be
        standardized before analysis.
      </p>

      <p>
        <strong>Python Analysis Steps:</strong>
      </p>
      <ol>
        <li>Download the CSV file containing service request data</li>
        <li>Import pandas and parse the mixed datetime formats in the Timestamp column</li>
        <li>Extract the hour component from each timestamp</li>
        <li>Count requests by hour of day (0-23)</li>
        <li>Identify the hour with the highest request volume</li>
      </ol>

      <p>
        Download the service request data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(g,`${e}.csv`)}>
          ${e}.csv
        </button>
      </p>

      <label for="${e}" class="form-label">
        What hour of the day (0-23) has the highest number of service requests?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the hour as a number from 0-23 (e.g., 14 for 2 PM). Use Python datetime analysis to parse the mixed
        formats and extract hourly patterns.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:D,answer:k}}var be,ve=L(()=>{"use strict";be=X(P(),1);F()});var _e={};I(_e,{default:()=>Ba});import{html as Oa}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{sampleCorrelation as Ua}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";async function Ba({user:m,weight:v=1}){let e="q-sql-correlation",b="SQL: E-learning Platform Correlation Analysis",n=(0,xe.default)(`${m.email}#${e}`),y=200+Math.floor(n()*100),d=["student_id,study_hours_per_week,completion_rate"],t=[],o=[];for(let k=1;k<=y;k++){let D=5+n()*20,_=.3+D/25*.6;_+=(n()-.5)*.2,_=Math.max(.1,Math.min(.95,_));let $=Math.round(D*10)/10,E=Math.round(_*100);t.push($),o.push(E/100),d.push(`STU${String(k).padStart(3,"0")},${$},${E}`)}let r=Ua(t,o),a=`-- Student Learning Data for Correlation Analysis
-- Table: student_learning_data
-- Columns: student_id (TEXT), study_hours_per_week (REAL), completion_rate (INTEGER)

CREATE TABLE student_learning_data (
    student_id TEXT PRIMARY KEY,
    study_hours_per_week REAL,
    completion_rate INTEGER
);

${d.slice(1).map(k=>{let[D,_,$]=k.split(",");return`INSERT INTO student_learning_data VALUES ('${D}', ${_}, ${$});`}).join(`
`)}`,s=new Blob([a],{type:"application/sql"}),f=async k=>{let D=parseFloat(k.replace(/[%,\s]/g,""));if(isNaN(D))throw new Error("Please enter a valid number");if(k.includes("%")&&Math.abs(D)>1&&(D=D/100),Math.abs(D-r)>.001)throw new Error("Correlation coefficient is not within expected range.");return!0},g=Oa`
    <div class="mb-3">
      <h2>E-learning Analytics: Study Time vs Completion Rate Correlation</h2>
      <p>
        <strong>EduTech Analytics</strong> is an e-learning platform that wants to understand the relationship between
        student study time and course completion rates to create personalized learning paths. They need to use SQL
        statistical functions to analyze ${y} student records and calculate correlation coefficients.
      </p>

      <h3>Business Context</h3>
      <p>
        The analytics team has collected data on student study patterns and completion rates. Understanding this
        correlation helps with:
      </p>
      <ul>
        <li><strong>Personalized Learning:</strong> Recommending optimal study schedules</li>
        <li><strong>Risk Identification:</strong> Identifying students at risk of dropping out</li>
        <li><strong>Resource Allocation:</strong> Focusing support on students who need it most</li>
        <li><strong>Course Design:</strong> Optimizing course length and difficulty</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Use SQL statistical functions to calculate the <strong>Pearson correlation coefficient</strong>
        between study hours per week and completion rate percentage.
      </p>

      <p><strong>SQLite Setup:</strong> Download the .sql file and import it into SQLite:</p>
      <pre><code>sqlite3 correlation_analysis.db < q-sql-correlation.sql</code></pre>

      <p>Or in SQLite command line:</p>
      <pre><code>.read q-sql-correlation.sql</code></pre>

      <p>
        Use SQL to calculate the <strong>Pearson correlation coefficient</strong> between study_hours_per_week and
        completion_rate. Different databases support different correlation functions - choose the method that works for
        your SQL environment.
      </p>

      <p>
        Download the student learning data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(s,`${e}.sql`)}>
          ${e}.sql
        </button>
      </p>

      <label for="${e}" class="form-label">
        What is the Pearson correlation coefficient between study hours and completion rate?
      </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the correlation coefficient rounded to 3 decimal places (e.g., 0.756). Use SQL to calculate the
        correlation between study_hours_per_week and completion_rate.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:g,answer:f}}var xe,Se=L(()=>{"use strict";xe=X(P(),1);F()});var Me={};I(Me,{default:()=>Ha});import{html as za}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import{linearRegression as Ya}from"https://cdn.jsdelivr.net/npm/simple-statistics@7/+esm";async function Ha({user:m,weight:v=1}){let e="q-sql-regression",b="SQL: Logistics Delivery Time Regression Analysis",n=(0,Ee.default)(`${m.email}#${e}`),y=300+Math.floor(n()*200),d=["delivery_id,distance_km,traffic_factor,delivery_time_minutes"],t=[],o=[];for(let _=1;_<=y;_++){let $=2+n()*48,E=.8+n()*.4,M=15,w=$*2.5,x=w*(E-1),c=(n()-.5)*20,i=Math.max(10,M+w+x+c),u=Math.round($*10)/10,p=Math.round(E*100)/100,h=Math.round(i);t.push(u),o.push(h),d.push(`DEL${String(_).padStart(4,"0")},${u},${p},${h}`)}let r=t.map((_,$)=>[_,o[$]]),s=Ya(r).m,f=`-- Delivery Data for Regression Analysis
-- Table: delivery_data
-- Columns: delivery_id (TEXT), distance_km (REAL), traffic_factor (REAL), delivery_time_minutes (INTEGER)

CREATE TABLE delivery_data (
    delivery_id TEXT PRIMARY KEY,
    distance_km REAL,
    traffic_factor REAL,
    delivery_time_minutes INTEGER
);

${d.slice(1).map(_=>{let[$,E,M,w]=_.split(",");return`INSERT INTO delivery_data VALUES ('${$}', ${E}, ${M}, ${w});`}).join(`
`)}`,g=new Blob([f],{type:"application/sql"}),k=async _=>{let $=parseFloat(_.replace(/[,\s]/g,""));if(isNaN($))throw new Error("Please enter a valid number");let E=Math.abs(s*.01);if(Math.abs($-s)>E)throw new Error("Regression slope is not within expected range.");return!0},D=za`
    <div class="mb-3">
      <h2>Logistics Analytics: Delivery Time Regression with SQL</h2>
      <p>
        <strong>FastTrack Logistics</strong> is a delivery company that needs to analyze the relationship between
        delivery distance and delivery time to optimize route planning and provide accurate delivery estimates. They
        want to use SQL regression functions to calculate how delivery time increases with distance.
      </p>

      <h3>Business Context</h3>
      <p>
        The logistics team has collected data from ${y} deliveries including distance, traffic conditions, and actual
        delivery times. Understanding this relationship helps with:
      </p>
      <ul>
        <li><strong>Route Optimization:</strong> Planning efficient delivery routes</li>
        <li><strong>Time Estimation:</strong> Providing accurate delivery time predictions</li>
        <li><strong>Pricing Strategy:</strong> Setting distance-based delivery fees</li>
        <li><strong>Resource Planning:</strong> Allocating drivers and vehicles efficiently</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Use SQL to perform linear regression analysis and calculate the <strong>slope coefficient</strong>
        that represents how many additional minutes of delivery time are needed per additional kilometer of distance.
      </p>

      <p><strong>SQLite Setup:</strong> Download the .sql file and import it into SQLite:</p>
      <pre><code>sqlite3 regression_analysis.db < q-sql-regression.sql</code></pre>

      <p>Or in SQLite command line:</p>
      <pre><code>.read q-sql-regression.sql</code></pre>

      <p>
        Use SQL to perform linear regression analysis and calculate the <strong>slope coefficient</strong>
        that represents how many additional minutes of delivery time are needed per additional kilometer of distance.
        Different databases support different regression functions - choose the method that works for your SQL
        environment.
      </p>

      <p>
        <strong>Business Interpretation:</strong> The slope represents the average increase in delivery time (in
        minutes) for each additional kilometer of distance.
      </p>

      <p>
        Download the delivery analytics data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(g,`${e}.sql`)}>
          ${e}.sql
        </button>
      </p>

      <label for="${e}" class="form-label"> What is the regression slope (additional minutes per kilometer)? </label>
      <input class="form-control" id="${e}" name="${e}" required />
      <p class="text-muted">
        Enter the slope coefficient rounded to 2 decimal places (e.g., 1.23). This represents additional delivery time
        in minutes per additional kilometer of distance.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:D,answer:k}}var Ee,ke=L(()=>{"use strict";Ee=X(P(),1);F()});var De={};I(De,{default:()=>to});import*as Y from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm";import{en as Va,Faker as Wa}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as ja}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function to({user:m,weight:v=1}){let e="q-duckdb-correlation-analysis",b="DuckDB: Multi-Table Correlation Analysis with Mixed DateTime Formats",n=(0,$e.default)(`${m.email}#${e}`),y=new Wa({locale:[Va],seed:Math.round(n()*1e6)}),d=await Ae.connect(),t=Array.from({length:50},(l,S)=>({campaign_id:`CMP-${String(S+1).padStart(3,"0")}`,campaign_name:y.commerce.productName()+" Campaign",start_date:y.helpers.arrayElement([y.date.recent({days:180}).toISOString().split("T")[0],y.date.recent({days:180}).toLocaleDateString("en-US"),y.date.recent({days:180}).toLocaleDateString("en-GB")]),budget:parseFloat((n()*5e4+5e3).toFixed(2)),channel:y.helpers.arrayElement(["Email","Social Media","PPC","Display","SEO"])})),o=[];t.forEach(l=>{for(let S=0;S<30;S++){let A=new Date(2024,0,1+S);o.push({campaign_id:l.campaign_id,metric_date:y.helpers.arrayElement([A.toISOString().split("T")[0],A.toISOString(),`${A.getFullYear()}-${String(A.getMonth()+1).padStart(2,"0")}-${String(A.getDate()).padStart(2,"0")} ${String(A.getHours()).padStart(2,"0")}:${String(A.getMinutes()).padStart(2,"0")}:${String(A.getSeconds()).padStart(2,"0")}`]),impressions:Math.floor(n()*1e4+1e3),clicks:Math.floor(n()*500+50),conversions:Math.floor(n()*25+1),revenue:parseFloat((n()*2e3+100).toFixed(2))})}}),await d.query(`
    CREATE TABLE campaigns (
      campaign_id VARCHAR,
      campaign_name VARCHAR,
      start_date VARCHAR,
      budget DECIMAL(10,2),
      channel VARCHAR
    );
  `),await d.query(`
    CREATE TABLE performance_metrics (
      campaign_id VARCHAR,
      metric_date TIMESTAMP,
      impressions INTEGER,
      clicks INTEGER,
      conversions INTEGER,
      revenue DECIMAL(10,2)
    );
  `);for(let l of t){let S=l.campaign_name.replace(/'/g,"''");await d.query(`
      INSERT INTO campaigns VALUES (
        '${l.campaign_id}',
        '${S}',
        '${l.start_date}',
        ${l.budget},
        '${l.channel}'
      );
    `)}for(let l of o)await d.query(`
      INSERT INTO performance_metrics VALUES (
        '${l.campaign_id}',
        TIMESTAMP '${l.metric_date}',
        ${l.impressions},
        ${l.clicks},
        ${l.conversions},
        ${l.revenue}
      );
    `);let r=y.helpers.arrayElement(["Email","Social Media","PPC","Display"]),a=y.helpers.arrayElement([1e4,15e3,2e4,25e3]),s=y.date.recent({days:90}).toISOString().split("T")[0],f=t.filter(l=>l.channel===r&&l.budget>=a);if(f.length<10){let l=10-f.length;t.filter(A=>!(A.channel===r&&A.budget>=a)).slice(0,l).forEach(A=>{A.channel=r,A.budget=Math.max(A.budget,a+n()*5e3)})}let g={};t.filter(l=>l.channel===r&&l.budget>=a).forEach(l=>{g[l.campaign_id]={budget:l.budget,total_revenue:0}}),o.forEach(l=>{let S=new Date(l.metric_date),A=new Date(s);g[l.campaign_id]&&S>=A&&(g[l.campaign_id].total_revenue+=l.revenue)});let k=Object.values(g).map(l=>l.budget),D=Object.values(g).map(l=>l.total_revenue),_=k.length;if(_<2)throw new Error("Not enough data points for correlation");let $=k.reduce((l,S)=>l+S,0),E=D.reduce((l,S)=>l+S,0),M=k.reduce((l,S,A)=>l+S*D[A],0),w=k.reduce((l,S)=>l+S*S,0),x=D.reduce((l,S)=>l+S*S,0),c=_*M-$*E,i=Math.sqrt((_*w-$*$)*(_*x-E*E)),u=i===0?0:c/i,p=async l=>{try{let A=(await d.query(l)).toArray().map(T=>T.toJSON());if(console.table(A),A.length!==1)throw new Error("Query should return exactly one row");let R=A[0];if(!("correlation"in R))throw new Error("Missing column: correlation");let q=Number(R.correlation);if(Math.abs(q-u)>.05)throw new Error(`Correlation is incorrect. Expected ${u.toFixed(4)}, got ${q.toFixed(4)}`);return!0}catch(S){throw new Error(`Query error: ${S.message}`)}},h=ja`
    <div class="mb-3">
      <h2>Marketing Campaign Performance Correlation Analysis for AdTech Solutions</h2>
      <p>
        <strong>AdTech Solutions</strong> is a digital marketing agency that manages advertising campaigns across
        multiple channels for their clients. They need to analyze the relationship between campaign budgets and
        performance to optimize future investments and demonstrate ROI to stakeholders.
      </p>

      <p>
        The agency's data warehouse contains two tables with mixed datetime formats due to data coming from different
        sources:
      </p>

      <h3>Table: campaigns</h3>
      <ul>
        <li><strong>campaign_id</strong>: Unique campaign identifier</li>
        <li><strong>campaign_name</strong>: Name of the marketing campaign</li>
        <li><strong>start_date</strong>: Campaign start date (mixed formats: YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY)</li>
        <li><strong>budget</strong>: Total campaign budget in dollars</li>
        <li><strong>channel</strong>: Marketing channel (Email, Social Media, PPC, Display, SEO)</li>
      </ul>

      <h3>Table: performance_metrics</h3>
      <ul>
        <li><strong>campaign_id</strong>: Links to campaigns table</li>
        <li>
          <strong>metric_date</strong>: Date of metrics (formats: YYYY-MM-DD, ISO timestamps, YYYY-MM-DD HH:MM:SS)
        </li>
        <li><strong>impressions</strong>: Number of ad impressions</li>
        <li><strong>clicks</strong>: Number of clicks</li>
        <li><strong>conversions</strong>: Number of conversions</li>
        <li><strong>revenue</strong>: Revenue generated in dollars</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Write a DuckDB SQL query to calculate the Pearson correlation coefficient between
        <strong>campaign budget</strong> and <strong>total revenue per campaign</strong> for campaigns in the
        <strong>${r}</strong> channel with budget >= <strong>$${a}</strong> and performance metrics
        from <strong>${s}</strong> onwards. Your query should:
      </p>

      <ol>
        <li><strong>Join the tables:</strong> Combine campaigns and performance_metrics tables</li>
        <li><strong>Filter data:</strong> Include only ${r} campaigns with budget >= ${a}</li>
        <li>
          <strong>Handle datetime formats:</strong> Use DuckDB's date functions to filter metrics >= '${s}'
        </li>
        <li><strong>Aggregate revenue:</strong> Sum total revenue per campaign across qualifying dates</li>
        <li><strong>Calculate correlation:</strong> Compute Pearson correlation between budget and total_revenue</li>
        <li><strong>Return result:</strong> Single row with column named 'correlation'</li>
      </ol>

      <h3>Data Challenges</h3>
      <ul>
        <li>Various datetime formats can be handled with DuckDB's built-in date parsing</li>
        <li>Revenue must be aggregated across all performance dates per campaign</li>
        <li>Correlation calculation uses DuckDB's built-in statistical functions</li>
      </ul>

      <label for="${e}" class="form-label">
        Write a DuckDB SQL query to calculate the correlation between campaign budget and total revenue for
        ${r} campaigns with budget >= $${a} and metrics from ${s} onwards:
      </label>
      <textarea class="form-control font-monospace text-bg-dark" rows="12" id="${e}" name="${e}"></textarea>
      <p class="text-muted">Check the console for the result of your query.</p>
    </div>
  `;return{id:e,title:b,weight:v,question:h,answer:p}}var $e,Ga,ht,Ka,Ja,Za,Ae,Re=L(async()=>{"use strict";$e=X(P(),1),Ga=Y.getJsDelivrBundles(),ht=await Y.selectBundle(Ga),Ka=URL.createObjectURL(new Blob([`importScripts("${ht.mainWorker}");`],{type:"text/javascript"})),Ja=new Worker(Ka),Za=new Y.ConsoleLogger,Ae=new Y.AsyncDuckDB(Za,Ja);await Ae.instantiate(ht.mainModule,ht.pthreadWorker)});var qe={};I(qe,{default:()=>lo});import*as H from"https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.29.0/+esm";import{en as eo,Faker as ao}from"https://cdn.jsdelivr.net/npm/@faker-js/faker@9/+esm";import{html as oo}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function lo({user:m,weight:v=1}){let e="q-duckdb-regression-analysis",b="DuckDB: Multi-Table Linear Regression Analysis with Mixed DateTime Formats",n=(0,Ce.default)(`${m.email}#${e}`),y=new ao({locale:[eo],seed:Math.round(n()*1e6)}),d=await Te.connect(),t=Array.from({length:25},(i,u)=>({store_id:`STR-${String(u+1).padStart(3,"0")}`,store_name:y.company.name()+" Store",opening_date:y.helpers.arrayElement([y.date.past({years:2}).toISOString().split("T")[0],y.date.past({years:2}).toLocaleDateString("en-US"),y.date.past({years:2}).toLocaleDateString("en-GB")]),location:y.location.city(),square_footage:Math.floor(n()*5e3+2e3)})),o=[];t.forEach(i=>{for(let u=0;u<12;u++){let p=new Date(2024,u,1),h=i.square_footage*15+n()*2e4;o.push({store_id:i.store_id,sale_date:y.helpers.arrayElement([p.toISOString().split("T")[0],p.toISOString(),`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")} 00:00:00`]),monthly_sales:parseFloat(h.toFixed(2)),customer_count:Math.floor(h/25+n()*200),avg_transaction:parseFloat((h/(h/25)+n()*10).toFixed(2))})}});let r=[];t.forEach(i=>{for(let u=0;u<12;u++){let p=new Date(2024,u,1);r.push({store_id:i.store_id,spend_date:y.helpers.arrayElement([p.toISOString().split("T")[0],p.toISOString()]),marketing_spend:parseFloat((n()*5e3+1e3).toFixed(2)),advertising_channel:y.helpers.arrayElement(["Digital","Print","Radio","TV"])})}});let a=y.location.city(),s=y.helpers.arrayElement([2500,3e3,3500,4e3]),f=y.helpers.arrayElement([3,6,9]);t.slice(0,12).forEach(i=>{i.location=a,i.square_footage=Math.max(i.square_footage,s+Math.floor(n()*1e3))}),await d.query(`
    CREATE TABLE stores (
      store_id VARCHAR,
      store_name VARCHAR,
      opening_date VARCHAR,
      location VARCHAR,
      square_footage INTEGER
    );
  `),await d.query(`
    CREATE TABLE sales_data (
      store_id VARCHAR,
      sale_date TIMESTAMP,
      monthly_sales DECIMAL(10,2),
      customer_count INTEGER,
      avg_transaction DECIMAL(8,2)
    );
  `),await d.query(`
    CREATE TABLE marketing_spend (
      store_id VARCHAR,
      spend_date TIMESTAMP,
      marketing_spend DECIMAL(10,2),
      advertising_channel VARCHAR
    );
  `);for(let i of t){let u=i.store_name.replace(/'/g,"''"),p=i.location.replace(/'/g,"''");await d.query(`
      INSERT INTO stores VALUES (
        '${i.store_id}',
        '${u}',
        '${i.opening_date}',
        '${p}',
        ${i.square_footage}
      );
    `)}for(let i of o)await d.query(`
      INSERT INTO sales_data VALUES (
        '${i.store_id}',
        TIMESTAMP '${i.sale_date}',
        ${i.monthly_sales},
        ${i.customer_count},
        ${i.avg_transaction}
      );
    `);for(let i of r)await d.query(`
      INSERT INTO marketing_spend VALUES (
        '${i.store_id}',
        TIMESTAMP '${i.spend_date}',
        ${i.marketing_spend},
        '${i.advertising_channel}'
      );
    `);let D=`
    WITH store_totals AS (
      SELECT
        s.store_id,
        s.square_footage,
        SUM(sd.monthly_sales) as total_sales
      FROM stores s
      JOIN sales_data sd ON s.store_id = sd.store_id
      WHERE s.location = '${a.replace(/'/g,"''")}'
        AND s.square_footage >= ${s}
        AND EXTRACT(MONTH FROM sd.sale_date) >= ${f}
      GROUP BY s.store_id, s.square_footage
    )
    SELECT
      REGR_SLOPE(total_sales, square_footage) as slope,
      REGR_INTERCEPT(total_sales, square_footage) as intercept,
      REGR_R2(total_sales, square_footage) as r_squared
    FROM store_totals;
  `,$=(await d.query(D)).toArray().map(i=>i.toJSON());if($.length===0||!$[0].slope)throw new Error("Not enough data points for regression analysis");let E=Number($[0].slope),M=Number($[0].intercept),w=Number($[0].r_squared),x=async i=>{try{let p=(await d.query(i)).toArray().map(N=>N.toJSON());if(console.table(p),p.length!==1)throw new Error("Query should return exactly one row");let h=p[0],l=["slope","intercept","r_squared"];for(let N of l)if(!(N in h))throw new Error(`Missing column: ${N}`);let S=.001,A=Number(h.slope),R=Number(h.intercept),q=Number(h.r_squared);if(![A,R,q].every(Number.isFinite))throw new Error("Regression outputs must be finite numbers");if(Math.abs(A-E)>S)throw new Error(`Slope is incorrect. Expected ${E.toFixed(6)}, got ${A.toFixed(6)}`);if(Math.abs(R-M)>S)throw new Error(`Intercept is incorrect. Expected ${M.toFixed(6)}, got ${R.toFixed(6)}`);if(Math.abs(q-w)>S)throw new Error(`R-squared is incorrect. Expected ${w.toFixed(6)}, got ${q.toFixed(6)}`);return!0}catch(u){throw new Error(`Query error: ${u.message}`)}},c=oo`
    <div class="mb-3">
      <h2>Retail Store Performance Regression Analysis for RetailChain Analytics</h2>
      <p>
        <strong>RetailChain Analytics</strong> is the data science division of a major retail corporation that operates
        stores across multiple regions. They need to understand the relationship between store characteristics and sales
        performance to optimize new store planning and resource allocation.
      </p>

      <p>
        The company's data warehouse contains three related tables with mixed datetime formats from different legacy
        systems:
      </p>

      <h3>Table: stores</h3>
      <ul>
        <li><strong>store_id</strong>: Unique store identifier</li>
        <li><strong>store_name</strong>: Name of the retail store</li>
        <li><strong>opening_date</strong>: Store opening date (mixed formats: YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY)</li>
        <li><strong>location</strong>: City where store is located</li>
        <li><strong>square_footage</strong>: Total floor space in square feet</li>
      </ul>

      <h3>Table: sales_data</h3>
      <ul>
        <li><strong>store_id</strong>: Links to stores table</li>
        <li><strong>sale_date</strong>: Date of sales record (TIMESTAMP format)</li>
        <li><strong>monthly_sales</strong>: Total sales for the month</li>
        <li><strong>customer_count</strong>: Number of customers served</li>
        <li><strong>avg_transaction</strong>: Average transaction value</li>
      </ul>

      <h3>Table: marketing_spend</h3>
      <ul>
        <li><strong>store_id</strong>: Links to stores table</li>
        <li><strong>spend_date</strong>: Date of marketing spend (TIMESTAMP format)</li>
        <li><strong>marketing_spend</strong>: Amount spent on marketing</li>
        <li><strong>advertising_channel</strong>: Type of advertising channel</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Write a DuckDB SQL query to perform linear regression analysis examining the relationship between
        <strong>store square footage</strong> (independent variable) and <strong>total sales</strong> (dependent
        variable) for stores in <strong>${a}</strong> with square footage >=
        <strong>${s} sq ft</strong> and sales from month <strong>${f}</strong> onwards. Your
        query should:
      </p>

      <ol>
        <li><strong>Join multiple tables:</strong> Combine stores and sales_data tables</li>
        <li>
          <strong>Filter data:</strong> Include only stores in ${a} with square_footage >=
          ${s}
        </li>
        <li>
          <strong>Handle datetime formats:</strong> Use DuckDB's date functions to filter sales from month
          ${f} onwards
        </li>
        <li><strong>Aggregate sales:</strong> Sum qualifying sales per store</li>
        <li><strong>Calculate regression:</strong> Use DuckDB's REGR functions for slope, intercept, and R-squared</li>
        <li><strong>Return results:</strong> Single row with columns: 'slope', 'intercept', 'r_squared'</li>
      </ol>

      <h3>Analysis Requirements</h3>
      <ul>
        <li>Use square footage as the independent variable (x)</li>
        <li>Use total annual sales per store as the dependent variable (y)</li>
        <li>Calculate the linear regression equation: y = slope * x + intercept</li>
        <li>Include R-squared to measure goodness of fit</li>
      </ul>

      <h3>Data Processing Challenges</h3>
      <ul>
        <li>Date filtering using DuckDB's built-in EXTRACT and date functions</li>
        <li>Sales data must be aggregated per store across qualifying time periods</li>
        <li>Linear regression uses DuckDB's built-in REGR statistical functions</li>
      </ul>

      <label for="${e}" class="form-label">
        Write a DuckDB SQL query to calculate linear regression between store square footage and total sales for
        ${a} stores with >= ${s} sq ft and sales from month ${f} onwards:
      </label>
      <textarea class="form-control font-monospace text-bg-dark" rows="14" id="${e}" name="${e}"></textarea>
      <p class="text-muted">Check the console for the result of your query.</p>
    </div>
  `;return{id:e,title:b,weight:v,question:c,answer:x}}var Ce,no,gt,so,ro,io,Te,Le=L(async()=>{"use strict";Ce=X(P(),1),no=H.getJsDelivrBundles(),gt=await H.selectBundle(no),so=URL.createObjectURL(new Blob([`importScripts("${gt.mainWorker}");`],{type:"text/javascript"})),ro=new Worker(so),io=new H.ConsoleLogger,Te=new H.AsyncDuckDB(io,ro);await Te.instantiate(gt.mainModule,gt.pthreadWorker)});var Ie={};I(Ie,{default:()=>uo});import{html as co}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";import*as V from"https://cdn.jsdelivr.net/npm/xlsx/+esm";async function uo({user:m,weight:v=1}){let e="q-geospatial-excel-analysis",b="Excel: Geospatial Data Analysis",n=(0,Pe.default)(`${m.email}#${e}`),y=[{name:"New York",lat:40.7128,lon:-74.006,population:8e6},{name:"Los Angeles",lat:34.0522,lon:-118.2437,population:4e6},{name:"Chicago",lat:41.8781,lon:-87.6298,population:27e5},{name:"Houston",lat:29.7604,lon:-95.3698,population:23e5},{name:"Phoenix",lat:33.4484,lon:-112.074,population:16e5},{name:"Philadelphia",lat:39.9526,lon:-75.1652,population:15e5},{name:"San Antonio",lat:29.4241,lon:-98.4936,population:14e5},{name:"San Diego",lat:32.7157,lon:-117.1611,population:14e5},{name:"Dallas",lat:32.7767,lon:-96.797,population:13e5},{name:"Austin",lat:30.2672,lon:-97.7431,population:95e4}],d=[["Store_ID","Store_Name","City","Latitude","Longitude","Monthly_Sales","Customer_Count"]],t=[];y.forEach((c,i)=>{let u=2+Math.floor(n()*3);for(let p=0;p<u;p++){let h=`ST${String(i*10+p+1).padStart(3,"0")}`,l=`${c.name} ${["Downtown","Mall","Plaza","Center"][p]||"Outlet"}`,S=c.lat+(n()-.5)*.1,A=c.lon+(n()-.5)*.1,R=c.population/1e4*(.8+n()*.4),q=Math.round(R),N=Math.round(q/(50+n()*100)),T={store_id:h,store_name:l,city:c.name,latitude:parseFloat(S.toFixed(6)),longitude:parseFloat(A.toFixed(6)),monthly_sales:q,customer_count:N};t.push(T),d.push([T.store_id,T.store_name,T.city,T.latitude,T.longitude,T.monthly_sales,T.customer_count])}});let o=y[Math.floor(n()*y.length)],r=o.lat+(n()-.5)*.05,a=o.lon+(n()-.5)*.05;function s(c,i,u,p){let l=(u-c)*Math.PI/180,S=(p-i)*Math.PI/180,A=Math.sin(l/2)*Math.sin(l/2)+Math.cos(c*Math.PI/180)*Math.cos(u*Math.PI/180)*Math.sin(S/2)*Math.sin(S/2);return 3959*(2*Math.atan2(Math.sqrt(A),Math.sqrt(1-A)))}let f=null,g=1/0;t.forEach(c=>{let i=s(r,a,c.latitude,c.longitude);i<g&&(g=i,f=c)});let k=V.utils.book_new(),D=V.utils.aoa_to_sheet(d);V.utils.book_append_sheet(k,D,"Store_Locations");let _=[["Target_Location","Latitude","Longitude"],["New_Site",r.toFixed(6),a.toFixed(6)]],$=V.utils.aoa_to_sheet(_);V.utils.book_append_sheet(k,$,"Target_Location");let E=V.write(k,{bookType:"xlsx",type:"array"}),M=new Blob([E],{type:"application/octet-stream"}),w=async c=>{let i=c.trim().toUpperCase();if(!i)throw new Error("Please enter a Store ID");if(i!==f.store_id)throw new Error(`Incorrect store. Got: ${i}`);return!0},x=co`
    <div class="mb-3">
      <h2>Geospatial Analysis in Excel: Store Location Optimization</h2>
      <p>
        <strong>RetailChain Corp</strong> is planning to open a new distribution center and needs to identify which
        existing store location is closest to their proposed site. You have been provided with store location data
        including latitude and longitude coordinates, and need to perform geospatial analysis using Excel to find the
        nearest store.
      </p>

      <h3>Business Context</h3>
      <p>
        The company operates ${t.length} stores across major US cities. Finding the closest existing store to
        the new distribution center will help with:
      </p>
      <ul>
        <li><strong>Logistics Planning:</strong> Optimize delivery routes and timing</li>
        <li><strong>Inventory Management:</strong> Leverage existing store inventory</li>
        <li><strong>Market Analysis:</strong> Understand local competition and demand</li>
        <li><strong>Resource Allocation:</strong> Share operational resources when possible</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        Using Excel's mathematical functions, calculate the distance from the target location (${r.toFixed(4)},
        ${a.toFixed(4)}) to each store and identify the closest one.
      </p>

      <h3>Geospatial Analysis in Excel</h3>
      <p><strong>Haversine Formula for Distance Calculation:</strong></p>
      <pre class="bg-light p-3 rounded"><code>Distance = 2 * R * ASIN(SQRT(
  SIN((lat2-lat1)*PI()/180/2)^2 +
  COS(lat1*PI()/180) * COS(lat2*PI()/180) *
  SIN((lon2-lon1)*PI()/180/2)^2
))

Where R = 3959 miles (Earth's radius)</code></pre>

      <h3>Excel Functions to Use</h3>
      <ul>
        <li><strong>PI():</strong> Returns the value of π</li>
        <li><strong>SIN(), COS():</strong> Trigonometric functions</li>
        <li><strong>ASIN(), SQRT():</strong> Inverse sine and square root</li>
        <li><strong>POWER() or ^:</strong> Exponentiation</li>
        <li><strong>MIN():</strong> Find minimum distance</li>
        <li><strong>INDEX(), MATCH():</strong> Find corresponding store ID</li>
      </ul>

      <h3>Step-by-Step Approach</h3>
      <ol>
        <li>Download the Excel file with store locations and target location</li>
        <li>Create a new column for distance calculations</li>
        <li>Apply the Haversine formula to calculate distance from target to each store</li>
        <li>Use MIN() function to find the shortest distance</li>
        <li>Use INDEX/MATCH to find the Store_ID with the minimum distance</li>
      </ol>

      <p>
        Download the store location data:
        <button class="btn btn-sm btn-outline-primary" type="button" @click=${()=>C(M,`${e}.xlsx`)}>
          ${e}.xlsx
        </button>
      </p>

      <p class="text-muted"><strong>Target Location:</strong> ${r.toFixed(6)}, ${a.toFixed(6)}</p>

      <label for="${e}" class="form-label"> Which store (Store_ID) is closest to the target location? </label>
      <input class="form-control" id="${e}" name="${e}" required placeholder="e.g., ST001" />
      <p class="text-muted">
        Enter the Store_ID of the closest store. Use the Haversine formula to calculate distances accurately.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:x,answer:w}}var Pe,Xe=L(()=>{"use strict";Pe=X(P(),1);F()});var Ne={};I(Ne,{default:()=>mo});import{dijkstra as po}from"https://cdn.jsdelivr.net/npm/graphology-shortest-path@2.0.2/+esm";import ho from"https://cdn.jsdelivr.net/npm/graphology@0.25.4/+esm";import{html as go}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function mo({user:m,weight:v=1}){let e="q-network-shortest-path",b="Network Analysis: Shortest Path in Social Network Graph",n=(0,Fe.default)(`${m.email}#${e}`),y=950+Math.floor(n()*100),d=.006,t=new ho({type:"undirected"});for(let c=0;c<y;c++)t.addNode(`user_${c}`);let o=new Set,r=Array.from(t.nodes());for(let c=1;c<r.length;c++){let i=Math.floor(n()*c),u=Math.floor(n()*10)+1,p=r[i],h=r[c],l=p<h?`${p}-${h}`:`${h}-${p}`;o.has(l)||(o.add(l),t.addEdge(p,h,{weight:u}))}for(let c=0;c<y;c++)for(let i=c+1;i<y;i++)if(n()<d){let u=`user_${c}`,p=`user_${i}`,h=u<p?`${u}-${p}`:`${p}-${u}`;if(!o.has(h)){let l=Math.floor(n()*10)+1;o.add(h),t.addEdge(u,p,{weight:l})}}let a=t.nodes(),s=Math.floor(n()*a.length),f=Math.floor(n()*a.length);for(;f===s;)f=Math.floor(n()*a.length);let g=a[s],k=a[f],D=po.bidirectional(t,g,k,"weight"),_=D?D.reduce((c,i,u)=>u<D.length-1?c+t.getEdgeAttribute(i,D[u+1],"weight"):c,0):1/0,$={};t.forEachNode(c=>{$[c]=[]}),t.forEachEdge((c,i,u,p)=>{let h=i.weight;$[u].push({node:p,weight:h}),$[p].push({node:u,weight:h})});let E={nodes:t.nodes(),edges:t.mapEdges((c,i,u,p)=>({source:u,target:p,weight:i.weight})),adjacency_list:$,metadata:{num_nodes:t.order,num_edges:t.size,source_node:g,target_node:k}},M=new Blob([JSON.stringify(E,null,2)],{type:"application/json"}),w=async c=>{try{let i=c.trim();if(!i)throw new Error("Please enter the shortest path");let u=[];if(i.includes("->")?u=i.split("->").map(l=>l.trim()):i.includes(",")?u=i.split(",").map(l=>l.trim().replace(/['"[\]]/g,"")):i.includes(" ")?u=i.split(/\s+/).map(l=>l.trim().replace(/['"[\]]/g,"")):u=[i.replace(/['"[\]]/g,"")],u.length<2)throw new Error("Path should contain at least 2 nodes (source and target)");if(u[0]!==g)throw new Error(`Path should start with ${g}, but starts with ${u[0]}`);if(u[u.length-1]!==k)throw new Error(`Path should end with ${k}, but ends with ${u[u.length-1]}`);for(let l of u)if(!t.hasNode(l))throw new Error(`Node ${l} does not exist in the graph`);for(let l=0;l<u.length-1;l++)if(!t.hasEdge(u[l],u[l+1]))throw new Error(`No edge exists between ${u[l]} and ${u[l+1]}`);let p=0;for(let l=0;l<u.length-1;l++)p+=t.getEdgeAttribute(u[l],u[l+1],"weight");if(Math.abs(p-_)>.001)throw new Error(`Path distance ${p.toFixed(3)} is not optimal. Expected distance: ${_.toFixed(3)}`);return console.log("\u2713 Correct shortest path found!"),console.log("Path:",u.join(" -> ")),console.log("Distance:",p.toFixed(3)),!0}catch(i){throw new Error(`${i.message}`)}},x=go`
    <div class="mb-3">
      <h2>Social Network Analysis: Finding Shortest Paths for TechConnect Platform</h2>
      <p>
        <strong>TechConnect</strong> is a professional networking platform that connects technology professionals,
        researchers, and entrepreneurs. The platform has grown to include thousands of users, and the company wants to
        analyze connection patterns to improve their "mutual connections" and "shortest path to contact" features.
      </p>

      <p>
        The network analysis team has provided you with a graph dataset representing user connections where each edge
        represents a professional relationship with an associated "connection strength" weight (1-10, where lower
        numbers indicate stronger connections).
      </p>

      <h3>Dataset Information</h3>
      <ul>
        <li><strong>Nodes</strong>: ${t.order} users (labeled as user_0, user_1, etc.)</li>
        <li><strong>Edges</strong>: ${t.size} professional connections</li>
        <li><strong>Graph Type</strong>: Undirected, weighted graph</li>
        <li><strong>Edge Weights</strong>: Connection strength (1 = strongest, 10 = weakest)</li>
      </ul>

      <h3>Your Task</h3>
      <p>
        A user (<strong>${g}</strong>) wants to connect with another user (<strong>${k}</strong>) and
        has asked you to find the shortest path between them through their mutual network.
      </p>

      <h3>Analysis Steps</h3>
      <ol>
        <li><strong>Download and examine</strong> the network graph data</li>
        <li><strong>Use Python with NetworkX</strong> to load the graph with weighted edges</li>
        <li><strong>Apply shortest path algorithms</strong> (Dijkstra's algorithm recommended)</li>
        <li><strong>Find the optimal path</strong> from ${g} to ${k}</li>
        <li><strong>Submit the path</strong> in the format specified below</li>
      </ol>

      <h3>Python Analysis Guidance</h3>
      <ul>
        <li><strong>Load Graph:</strong> Use NetworkX to create a weighted undirected graph</li>
        <li><strong>Data Format:</strong> JSON contains nodes, edges with weights, and metadata</li>
        <li><strong>Algorithm:</strong> Use <code>nx.shortest_path(G, source, target, weight='weight')</code></li>
        <li><strong>Key Function:</strong> <code>nx.shortest_path_length(G, source, target, weight='weight')</code></li>
      </ul>

      <h3>Answer Format</h3>
      <p>Enter the shortest path as a sequence of user IDs. Accepted formats:</p>
      <ul>
        <li><strong>Arrow format:</strong> user_1 -> user_5 -> user_8</li>
        <li><strong>Comma separated:</strong> user_1, user_5, user_8</li>
        <li><strong>Space separated:</strong> user_1 user_5 user_8</li>
        <li><strong>Python list:</strong> ['user_1', 'user_5', 'user_8']</li>
      </ul>

      <p>
        Download the network graph data:
        <button
          class="btn btn-sm btn-outline-primary"
          type="button"
          @click=${()=>C(M,"network_graph.json")}
        >
          network_graph.json
        </button>
      </p>
      <p class="text-muted">
        Download this file and load it in your Python code using:
        <code>import json; data = json.load(open('network_graph.json'))</code>
      </p>

      <label for="${e}" class="form-label"> Enter the shortest path from ${g} to ${k}: </label>
      <input
        class="form-control"
        id="${e}"
        name="${e}"
        required
        placeholder="e.g., user_1 -> user_5 -> user_8 or user_1, user_5, user_8"
      />
      <p class="text-muted">
        <strong>Tip:</strong> Use NetworkX's
        <code>nx.shortest_path(G, '${g}', '${k}', weight='weight')</code>
        to find the optimal weighted path. Enter the result in any of the accepted formats above.
      </p>
    </div>
  `;return{id:e,title:b,weight:v,question:x,answer:w}}var Fe,Qe=L(()=>{"use strict";Fe=X(P(),1);F()});import{html as B,render as Ve}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var mt=(m,v)=>`${m} ${m==1?"mark":"marks"}`+(v===void 0?"":` \xB7 Bonus: ${v} ${v==1?"mark":"marks"}`);function ft(m,v){let e=B`<ol class="mt-3">
    ${m.map(({id:y,title:d,weight:t,bonus:o})=>B`<li><a href="#h${y}">${d}</a> (${mt(t,o)})</li>`)}
  </ol>`,b=[B`<h1 class="display-6">Questions</h1>`,e,...m.map(({id:y,title:d,weight:t,bonus:o,bonusMessage:r,question:a,help:s},f)=>(s&&!Array.isArray(s)&&(s=[s]),B`
        <details class="card my-5" data-question="${y}" id="h${y}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${f+1}</span>
            <span class="flex-grow-1">${d} (${mt(t,o)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${o===void 0?"":B`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${r||(o?B`Students who attempted it will receive <strong>${o} bonus ${o==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:B`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${s?s.map(g=>B`<div class="card-body border-bottom">${g}</div>`):""}
          <div class="card-body">${a}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${y}">Check</button>
          </div>
        </details>
      `))],n={index:e,questions:b};for(let[y,d]of v)Ve(n[d],y)}import{unsafeHTML as We}from"https://cdn.jsdelivr.net/npm/lit-html@3/directives/unsafe-html.js";import{Marked as je}from"https://cdn.jsdelivr.net/npm/marked@13/+esm";var yt="https://tds.s-anand.net",bt=m=>m&&!m.match(/^(https?|mailto):/),Ge=new je({renderer:{image(m,v,e){return bt(m)&&(m=`${yt}/${m}`),`<img src="${m}" alt="${e}" ${v?`title="${v}"`:""} class="img-fluid" loading="lazy">`},link(m,v,e){return bt(m)&&(m=`${yt}/${m.endsWith(".md")?`#/${m.replace(/\.md$/,"")}`:m}`),`<a href="${m}" ${v?`title="${v}"`:""} target="_blank">${e}</a>`}}}),O=m=>We(Ge.parse(m));var wt=`## Correlation with Excel

[![Correlation with Excel](https://i.ytimg.com/vi_webp/lXHCyhO7DmY/sddefault.webp)](https://youtu.be/lXHCyhO7DmY)

You'll learn to calculate and interpret correlations using Excel, covering:

- **Enabling the Data Analysis Tool Pack**: Steps to enable the Excel data analysis tool pack.
- **Correlation Analysis**: Understanding statistical association between variables.
- **Creating a Correlation Matrix**: Steps to generate and interpret a correlation matrix.
- **Scatterplots and Trendlines**: Plotting data and adding trend lines to visualize correlations.
- **Analyzing Results**: Comparing correlation coefficients and understanding their implications.
- **Insights and Further Analysis**: Interpreting scatterplots and planning further analysis for deeper insights.

Here are the links used in the video:

- [Understand correlation](https://www.khanacademy.org/math/ap-statistics/bivariate-data-ap/correlation-coefficient-r/v/correlation-coefficient-intuition-examples)
- [COVID-19 vaccinations data explorer - Website](https://ourworldindata.org/covid-vaccinations?country=OWID_WRL)
- [COVID-19 vaccinations - Correlations Excel file](https://docs.google.com/spreadsheets/d/1_vQF2i5ubKmHQMBqoTwsu6AlevWsQtTD/view#gid=790744269)
`;var vt=`## Data Analysis with DuckDB

[![Data Analysis with DuckDB](https://i.ytimg.com/vi_webp/4U0GqYrET5s/sddefault.webp)](https://youtu.be/4U0GqYrET5s)

You'll learn how to perform data analysis using DuckDB and Pandas, covering:

- **Parquet for Data Storage**: Understand why Parquet is a faster, more compact, and better-typed storage format compared to CSV, JSON, and SQLite.
- **DuckDB Setup**: Learn how to install and set up DuckDB, along with integrating it into a Jupyter notebook environment.
- **File Format Comparisons**: Compare file formats by speed and size, observing the performance difference between saving and loading data in CSV, JSON, SQLite, and Parquet.
- **Faster Queries with DuckDB**: Learn how DuckDB uses parallel processing, columnar storage, and on-disk operations to outperform Pandas in speed and memory efficiency.
- **SQL Query Execution in DuckDB**: Run SQL queries directly on Parquet files and Pandas DataFrames to compute metrics such as the number of unique flight routes delayed by certain time intervals.
- **Memory Efficiency**: Understand how DuckDB performs analytics without loading entire datasets into memory, making it highly efficient for large-scale data analysis.
- **Mixing DuckDB and Pandas**: Learn to interleave DuckDB and Pandas operations, leveraging the strengths of both tools to perform complex queries like correlations and aggregations.
- **Ranking and Filtering Data**: Use SQL and Pandas to rank arrival delays by distance and extract key insights, such as the earliest flight arrival for each route.
- **Joining Data**: Create a cost analysis by joining datasets and calculating total costs of flight delays, demonstrating DuckDB's speed in joining and aggregating large datasets.

Here are the links used in the video:

- [Data analysis with DuckDB - Notebook](https://drive.google.com/file/d/1Y9XSs-LeSz-ZmnQj4OGP-Q4yDkPJrmsZ/view)
- [Parquet file format](https://parquet.apache.org/) - a fast columnar storage format that's becoming a de facto standard for big data
- [DuckDB](https://duckdb.org/) - a fast in-memory database that's very good with large-scale analysis
- [Plotly Datasets](https://github.com/plotly/datasets/) - a collection of sample datasets for analysis. This includes the [Kaggle Flights Dataset](https://www.kaggle.com/datasets/usdot/flight-delays) that the notebook downloads as [2015_flights.parquet](https://github.com/plotly/datasets/raw/master/2015_flights.parquet)
`;var xt=`## Data Analysis with Python

[![Data Analysis with Python](https://i.ytimg.com/vi_webp/ZPfZH14FK90/sddefault.webp)](https://youtu.be/ZPfZH14FK90)

You'll learn practical data analysis techniques in Python using Pandas, covering:

- **Reading Parquet Files**: Utilize Pandas to read Parquet file formats for efficient data handling.
- **Dataframe Inspection**: Methods to preview and understand the structure of a dataset.
- **Pivot Tables**: Creating and interpreting pivot tables to summarize data.
- **Percentage Calculations**: Normalize pivot table values to percentages for better insights.
- **Correlation Analysis**: Calculate and interpret correlation between variables, including significance testing.
- **Statistical Significance**: Use statistical tests to determine the significance of observed correlations.
- **Datetime Handling**: Extract and manipulate date and time information from datetime columns.
- **Data Visualization**: Generate and customize heat maps to visualize data patterns effectively.
- **Leveraging AI**: Use ChatGPT to generate and refine analytical code, enhancing productivity and accuracy.

Here are the links used in the video:

- [Data analysis with Python - Notebook](https://colab.research.google.com/drive/1wEUEeF_e2SSmS9uf2-3fZJQ2kEFRnxah)
- [Card transactions dataset (Parquet)](https://drive.google.com/file/u/3/d/1XGvuFjoTwlybkw0cc9u34horMF9vMhrB/view)
- [10 minutes to Pandas](https://pandas.pydata.org/pandas-docs/stable/user_guide/10min.html)
- [Python Pandas tutorials](https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS)
`;var _t=`## Data Analysis with SQL

[![Data Analysis with Databases](https://i.ytimg.com/vi_webp/Xn3QkYrThbI/sddefault.webp)](https://youtu.be/Xn3QkYrThbI)

You'll learn how to perform data analysis using SQL (via Python), covering:

- **Database Connection**: How to connect to a MySQL database using SQLAlchemy and Pandas.
- **SQL Queries**: Execute SQL queries directly from a Python environment to retrieve and analyze data.
- **Counting Rows**: Use SQL to count the number of rows in a table.
- **User Activity Analysis**: Query and identify top users by post count.
- **Post Concentration**: Determine if a small percentage of users contribute the majority of posts using SQL aggregation.
- **Correlation Calculation**: Calculate the Pearson correlation coefficient between user attributes such as age and reputation.
- **Regression Analysis**: Compute the regression slope to understand the relationship between views and reputation.
- **Handling Large Data**: Perform calculations on large datasets by fetching aggregated values from the database rather than entire datasets.
- **Statistical Analysis in SQL**: Use SQL as a tool for statistical analysis, demonstrating its power beyond simple data retrieval.
- **Leveraging AI**: Use ChatGPT to generate SQL queries and Python code, enhancing productivity and accuracy.

Here are the links used in the video:

- [Data analysis with databases - Notebook](https://colab.research.google.com/drive/1j_5AsWdf0SwVHVgfbEAcg7vYguKUN41o)
- [SQLZoo](https://www.sqlzoo.net/wiki/SQL_Tutorial) has simple interactive tutorials to learn SQL
- [Stats database](https://relational-data.org/dataset/Stats) that has an anonymized dump of [stats.stackexchange.com](https://stats.stackexchange.com/)
- [Pandas \`read_sql\`](https://pandas.pydata.org/docs/reference/api/pandas.read_sql.html)
- [SQLAlchemy docs](https://docs.sqlalchemy.org/)
`;var St=`## Forecasting with Excel

[![Forecasting with Excel](https://i.ytimg.com/vi_webp/QrTimmxwZw4/sddefault.webp)](https://youtu.be/QrTimmxwZw4)

Here are links used in the video:

- [FORECAST reference](https://support.microsoft.com/en-us/office/forecast-and-forecast-linear-functions-50ca49c9-7b40-4892-94e4-7ad38bbeda99)
- [FORECAST.ETS reference](https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41)
- [Height-weight dataset](https://docs.google.com/spreadsheets/d/1iMFVPh8q9KgnfLwBeBMmX1GaFabP02FK/view) from [Kaggle](https://www.kaggle.com/datasets/burnoutminer/heights-and-weights-dataset)
- [Traffic dataset](https://docs.google.com/spreadsheets/d/1w2R0fHdLG5ZGW-papaK7wzWq_-WDArKC/view) from [Kaggle](https://www.kaggle.com/datasets/fedesoriano/traffic-prediction-dataset)
`;var Et=`## Geospatial Analysis with Excel

[![Geospatial analysis with Excel](https://i.ytimg.com/vi_webp/49LjxNvxyVs/sddefault.webp)](https://youtu.be/49LjxNvxyVs)

You'll learn how to create a data-driven story about coffee shop coverage in Manhattan, covering:

- **Data Collection**: Collect and scrape data for coffee shop locations and census population from various sources.
- **Data Processing**: Use Python libraries like geopandas for merging population data with geographic maps.
- **Map Creation**: Generate coverage maps using tools like QGIS and Excel to visualize coffee shop distribution and population impact.
- **Visualization**: Create physical, Power BI, and video visualizations to present the data effectively.
- **Storytelling**: Craft a narrative around coffee shop competition, including strategic insights and potential market changes.

Here are links that explain how the video was made:

- [The Making of the Manhattan Coffee Kings](https://blog.gramener.com/the-making-of-manhattans-coffee-kings/)
- [Shaping and merging maps](https://blog.gramener.com/shaping-and-merging-maps/)
- [Visualizing data on 3D maps](https://blog.gramener.com/visualizing-data-on-3d-maps/)
- [Physical and digital 3D maps](https://blog.gramener.com/physical-and-digital-3d-maps/)
`;var Mt=`## Network Analysis in Python

[![Talk: Exploring the Movie Actor Network in Python](https://i.ytimg.com/vi_webp/uPL3VuRqOy4/sddefault.webp)](https://youtu.be/uPL3VuRqOy4)

You'll learn how to use network analysis to identify clusters and connections between nodes in a dataset, covering:

- **Network Construction**: Build a network from the IMDb database, where nodes represent actors and edges represent shared movie appearances.
- **Clustering**: Apply clustering techniques to detect communities within the network, using the scikit-network library.
- **Matrix Operations**: Utilize matrix operations to efficiently analyze actor relationships and interactions.
- **Community Detection**: Implement algorithms to identify and interpret clusters, examining how different actor clusters are connected.
- **Application of Findings**: Explore practical applications of network analysis, such as social network analysis and its potential uses in various domains.

Here are links used in the video:

- [Jupyter Notebook](https://colab.research.google.com/drive/1VRlAOfREGwflv7v2VmN-6O_wqRno4Xcq?usp=sharing)
- [Exploring the Movie Actor Network in Python](https://youtu.be/6hzLw80qxto)
- [Jupyter Notebook - Shortest Path](https://colab.research.google.com/drive/1-b0pA1O6rCS-ZwU_MWdCzx0CEI_WnyZ2)
- [Jupyter Notebook - Actor network](https://colab.research.google.com/drive/1Lps2fkRlyPAnR63hDOihzCaMvo_RU6Ds)
- [IMDb Datasets](https://developer.imdb.com/non-commercial-datasets/)
- Learn about the [\`sknetwork\` package](https://scikit-network.readthedocs.io/en/latest/use_cases/votes.html)
- Learn about the [scipy.sparse matrices](https://cmdlinetips.com/sparse-matrices-in-python-with-scipy/) and [video](https://youtu.be/v_S7cOL5ZWU)
- [Introduction to Kumu](https://youtu.be/fwiz7PnipgQ)
- [Network analysis with Kumu](https://docs.kumu.io/guides/disciplines/sna-network-mapping)
`;var kt=`## Outlier Detection with Excel

[![Outlier detection with Excel](https://i.ytimg.com/vi_webp/sUTJb0F9eBw/sddefault.webp)](https://youtu.be/sUTJb0F9eBw)

You'll learn how to identify and handle outliers in data using Excel, covering:

- **Understanding Outliers**: Definition of outliers and their impact on statistical analysis.
- **Calculating Quartiles**: Using Excel formulas to calculate Q1 (first quartile) and Q3 (third quartile).
- **Interquartile Range (IQR)**: Finding the IQR by subtracting Q1 from Q3.
- **Determining Bounds**: Calculating lower and upper bounds using 1.5 times the IQR.
- **Identifying Outliers**: Using Excel functions to determine if data points fall outside the calculated bounds.
- **Visualizing Data**: Creating box plots to visualize outliers and data distribution.
- **Handling Outliers**: Deciding whether to exclude or keep outliers based on their impact on analysis.

Here are the links used in the video:

- [Understand distributions and outliers](https://www.khanacademy.org/math/ap-statistics/quantitative-data-ap/xfb5d8e68:describing-distribution-quant/v/classifying-distributions)
- [COVID-19 vaccinations data - Excel](https://docs.google.com/spreadsheets/d/1_vQF2i5ubKmHQMBqoTwsu6AlevWsQtTD/view#gid=790744269)
`;var $t=`## Regression with Excel

[![Regression with Excel](https://i.ytimg.com/vi_webp/AERQBMIHwXA/sddefault.webp)](https://youtu.be/AERQBMIHwXA)

You'll learn to perform regression analysis using Excel, covering:

- **Data Preparation**: Understanding the cleaned dataset and necessary columns for analysis.
- **Enabling the Tool**: How to enable the Data Analysis Tool Pack in Excel.
- **Types of Regression**: Differences between simple and multiple linear regression.
- **Setting Up Regression**: Steps to input dependent (new deaths) and independent variables (new cases, new tests, new vaccinations, stringency index) for the analysis.
- **Interpreting Output**: Reading the regression output, focusing on adjusted R-squared, significance value (F-test), and P-values.
- **Coefficient Interpretation**: Understanding the impact of each independent variable on the dependent variable, including scaling factors (per 1000 units).
- **Model Evaluation**: Evaluating the model based on significance values and understanding the implications of unexpected results (e.g., stringency index).
- **Further Analysis**: Recognizing the need for additional analysis when encountering unexpected or inconclusive results.

Here are the links used in the video:

- [Understand regression](https://www.khanacademy.org/math/ap-statistics/bivariate-data-ap/least-squares-regression/v/calculating-the-equation-of-a-regression-line)
- [COVID-19 vaccinations - Regression Excel file](https://docs.google.com/spreadsheets/d/1YZLb9ozhmc-8KQ7EaaTgs57QT6dHju5u/view#gid=242862119)
- [COVID-19 vaccinations - Regression Model 2 Excel file](https://docs.google.com/spreadsheets/d/1KAolaOQC-P_6gXaw3jgUc7GWKAHfOrsi/view#gid=824457557)
`;async function Fn(m,v){let e=[{...await Promise.resolve().then(()=>(Ht(),Yt)).then(b=>b.default({user:m,weight:.25})),help:O(wt)},{...await Promise.resolve().then(()=>(jt(),Wt)).then(b=>b.default({user:m,weight:.25}))},{...await Promise.resolve().then(()=>(Jt(),Kt)).then(b=>b.default({user:m,weight:.25}))},{...await Promise.resolve().then(()=>(ee(),te)).then(b=>b.default({user:m,weight:.25})),help:O($t)},{...await Promise.resolve().then(()=>(ne(),oe)).then(b=>b.default({user:m,weight:.25}))},{...await Promise.resolve().then(()=>(ie(),re)).then(b=>b.default({user:m,weight:.25}))},{...await Promise.resolve().then(()=>(de(),ce)).then(b=>b.default({user:m,weight:.5})),help:O(St)},{...await Promise.resolve().then(()=>(he(),pe)).then(b=>b.default({user:m,weight:.5}))},{...await Promise.resolve().then(()=>(ye(),fe)).then(b=>b.default({user:m,weight:.5})),help:O(kt)},{...await Promise.resolve().then(()=>(ve(),we)).then(b=>b.default({user:m,weight:1})),help:O(xt)},{...await Promise.resolve().then(()=>(Se(),_e)).then(b=>b.default({user:m,weight:1})),help:O(_t)},{...await Promise.resolve().then(()=>(ke(),Me)).then(b=>b.default({user:m,weight:1}))},{...await Re().then(()=>De).then(b=>b.default({user:m,weight:1})),help:O(vt)},{...await Le().then(()=>qe).then(b=>b.default({user:m,weight:1}))},{...await Promise.resolve().then(()=>(Xe(),Ie)).then(b=>b.default({user:m,weight:1})),help:O(Et)},{...await Promise.resolve().then(()=>(Qe(),Ne)).then(b=>b.default({user:m,weight:1})),help:O(Mt)}];return ft(e,v),Object.fromEntries(e.map(({id:b,...n})=>[b,n]))}export{Fn as questions};
