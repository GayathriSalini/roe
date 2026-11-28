var O=Object.defineProperty;var v=(e,t)=>()=>(e&&(t=e(e=0)),t);var A=(e,t)=>{for(var s in t)O(e,s,{get:t[s],enumerable:!0})};import{html as g}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function T({user:e,weight:t,quiz:s,id:o,title:f,practice:i}){let l=new URLSearchParams({email:e.email,quizSign:e.quizSign||"",questionId:o}),[m,n]=await Promise.allSettled([fetch(`./questionData?${l}`,{cache:"no-store"}).then(async a=>{let r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||"We could not get your maze link.");return r}),fetch(`${S}/maze/api/worlds?question=${o}`,{cache:"no-store"}).then(a=>a.ok?a.json():Promise.reject(new Error("We could not load the maze times.")))]),h=m.status==="fulfilled"?m.value:null,y=n.status==="fulfilled"?n.value.worlds:[],c=g`
    <div class="mb-3">
      ${i?g`<p><strong>This is practice. It does not count towards your marks.</strong></p>
          <p>The ROE on Sunday 29 November has a maze. Use this practice maze to learn how it works before Sunday. The tasks here are simple examples.</p>`:g`<p>The maze is an office building on a map. You walk through it and find tasks. Each correct answer gives you marks.</p>
          <p><strong>There are more tasks than you can finish.</strong> Choose which tasks to do.</p>`}
      <h3 class="h6">When you can play (India time)</h3>
      <ul>${y.map(a=>g`<li>${a.title}: <strong>${q(a.opens)}</strong> to ${q(a.closes)} <span class="badge text-bg-${a.state==="open"?"success":"secondary"}">${a.state==="open"?"open now":a.state==="upcoming"?"not open yet":"closed"}</span></li>`)}</ul>
      <h3 class="h6">What to do</h3>
      <ol>
        <li>Select <strong>Open the maze</strong> below. The maze opens in a new tab. Use a laptop if you can. A phone works for walking, talking and trading.</li>
        <li>You have about <strong>45 minutes</strong> from when you enter. The clock does not stop if you close the tab.</li>
        <li>In the maze, select <strong>?</strong> at the top to read how it works.</li>
        <li>Sometimes the maze asks you to <strong>sign in with Google again</strong>. This checks that a person, not a program, is acting.</li>
        <li>Come back here and select <strong>Get my result from the maze</strong>. It fills in the box below. Then select <strong>Check</strong> and <strong>Save</strong>. (You can also select Get my result in the maze, copy it and paste it here.)</li>
        <li>At the end of your time, do it again: Get my result from the maze, Check, Save. We use the last result you save.</li>
      </ol>
      ${h?g`<p><a class="btn btn-primary" href="${h.launch_url}" target="_blank" rel="noopener">Open the maze</a></p><p class="form-text">This link is only for you. It works for 20 minutes. If it stops working, reload this page to get a new link. Do not share it.</p>`:g`<p class="alert alert-info">${m.reason?.message??"Your maze link is not ready."} Reload this page to try again.</p>`}
      <p><button type="button" class="btn btn-outline-primary" @click=${a=>k(a.target)}>Get my result from the maze</button> <span class="form-text maze-recover-status" aria-live="polite"></span></p>
      <label for="${o}" class="form-label"><strong>Your maze result</strong></label>
      <textarea id="${o}" name="${o}" class="form-control font-monospace" rows="4" spellcheck="false" autocomplete="off" placeholder="Paste your result from the maze here"></textarea>
      <p class="form-text">Check makes sure the result is real and adds up your marks. The most you can get here is ${t} marks.</p>
    </div>`;async function k(a){let r=a.parentElement.querySelector(".maze-recover-status");r.textContent="Asking the maze\u2026";try{let d=await fetch(`./questionData?${l}`,{cache:"no-store"}).then(j=>j.json()),$=await fetch(`${S}/maze/api/recover`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({launch_token:d.launch_token??h?.launch_token})}),p=await $.json().catch(()=>({}));if(!$.ok)throw new Error(p.message||"The maze did not answer. Try again.");if(!p.best){r.textContent="You have not entered a maze yet. Select Open the maze first.";return}let b=document.getElementById(o);b.value=p.best.receipt,b.dispatchEvent(new Event("input",{bubbles:!0})),b.dispatchEvent(new Event("change",{bubbles:!0})),r.textContent=`Found your result: ${p.best.total} marks in ${p.best.title}${p.best.final?" (final)":" (your time is still running)"}. Now select Check, then Save.`}catch(d){r.textContent=d.message}}return{id:o,title:f,weight:t,question:c,answer:async a=>{let r=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:e.email,quizSign:e.quizSign,questionId:o,quiz:s,response:a,weight:t})}),d=await r.json();if(!r.ok)throw new Error(d.error||"We could not check your result. Try again.");return d}}}var S,q,E=v(()=>{"use strict";S="https://tds-network-games.sanand.workers.dev",q=e=>new Date(e).toLocaleString("en-GB",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:!0})});var C={};A(C,{default:()=>P});async function P({user:e,weight:t=150,quiz:s="tds-2026-09-roe-practice"}){return T({user:e,weight:t,quiz:s,id:"q-maze-practice",title:"Maze practice (does not count)",practice:!0})}var I=v(()=>{"use strict";E()});import{html as u,render as G}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var z=(e,t)=>`${e} ${e==1?"mark":"marks"}`+(t===void 0?"":` \xB7 Bonus: ${t} ${t==1?"mark":"marks"}`);function x(e,t){let s=u`<ol class="mt-3">
    ${e.map(({id:i,title:l,weight:m,bonus:n})=>u`<li><a href="#h${i}">${l}</a> (${z(m,n)})</li>`)}
  </ol>`,o=[u`<h1 class="display-6">Questions</h1>`,s,...e.map(({id:i,title:l,weight:m,bonus:n,bonusMessage:h,question:y,help:c},k)=>(c&&!Array.isArray(c)&&(c=[c]),u`
        <details class="card my-5" data-question="${i}" id="h${i}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${k+1}</span>
            <span class="flex-grow-1">${l} (${z(m,n)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${n===void 0?"":u`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${h||(n?u`Students who attempted it will receive <strong>${n} bonus ${n==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:u`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${c?c.map(w=>u`<div class="card-body border-bottom">${w}</div>`):""}
          <div class="card-body">${y}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${i}">Check</button>
          </div>
        </details>
      `))],f={index:s,questions:o};for(let[i,l]of t)G(f[l],i)}async function N(e,t){let s=[await Promise.resolve().then(()=>(I(),C)).then(o=>o.default({user:e,weight:150,quiz:"tds-2026-09-roe-practice"}))];return x(s,t),Object.fromEntries(s.map(({id:o,...f})=>[o,f]))}export{N as questions};
