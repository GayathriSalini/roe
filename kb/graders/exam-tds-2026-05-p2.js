var M=Object.defineProperty;var h=(i,t)=>()=>(i&&(t=i(i=0)),t);var p=(i,t)=>{for(var e in t)M(i,e,{get:t[e],enumerable:!0})};var g={};p(g,{default:()=>H});import{html as R}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function H({user:i,weight:t=12.5}={}){let e="q-case-dth-month-end-server",r="Case Study 1A \u2014 DTH Month-End Mystery",[c,s,l]=[200,6e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/dth-retention/",m=R`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">SkyWave Direct · DTH Retention</h5>
        <h6 class="card-subtitle mb-3 text-muted">Month-End Mystery · Suggested time: 10 minutes</h6>
        <p class="mb-0">
          You are the retention analytics manager. A reviewer has flagged a cluster of West-region
          annual-plan renewals posted on 31 May. Decide whether it indicates duplicate revenue,
          manipulated reporting, a pipeline defect, or no material issue based on the supplied evidence.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Data files — use all three</h6>
        <ul class="mb-0">
          <li><a href="${a}recharges.csv" target="_blank" rel="noopener">recharges.csv</a> — recharge events with effective and posting dates</li>
          <li><a href="${a}dealer_import_log.csv" target="_blank" rel="noopener">dealer_import_log.csv</a> — batch controls and reconciliations</li>
          <li><a href="${a}email-dealer-reconciliation.eml" target="_blank" rel="noopener">email-dealer-reconciliation.eml</a> — operations explanation of the upload process</li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a one-page diagnostic note containing</h6>
        <ol class="mb-0">
          <li>A direct escalation judgment.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Rejected hypotheses and the evidence used to reject them.</li>
          <li>Material unknowns and the evidence that would change your decision.</li>
          <li>A safe, reversible next action.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          Evidence is scored before conclusion. A precise, supported alternative or “insufficient evidence”
          judgment can earn full marks. Do not treat an email assertion as proof without testing the data.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your diagnostic response</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="16"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Judgment\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses\n\n## Unknowns and Decision-Changing Evidence\n\n## Safe Next Action"
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var y=h(()=>{"use strict"});var $={};p($,{default:()=>N});import{html as z}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function N({user:i,weight:t=12.5}={}){let e="q-case-dth-complaints-quiet-server",r="Case Study 1B \u2014 DTH Complaints Went Quiet",[c,s,l]=[200,6e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/dth-retention/",m=z`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">SkyWave Direct · Customer Care</h5>
        <h6 class="card-subtitle mb-3 text-muted">Complaints Went Quiet · Suggested time: 30 minutes</h6>
        <p class="mb-0">
          You are a forward-deployed analyst embedded with customer care. South-region complaint cases fell
          after the NovaIVR pilot. Assess whether this is evidence that self-service improved customer experience
          and whether the pilot should expand nationally.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Data and communications</h6>
        <ul>
          <li><a href="${a}tickets.csv" target="_blank" rel="noopener">tickets.csv</a></li>
          <li><a href="${a}ivr_interactions.jsonl" target="_blank" rel="noopener">ivr_interactions.jsonl</a></li>
          <li><a href="${a}service_events.csv" target="_blank" rel="noopener">service_events.csv</a></li>
          <li><a href="${a}email-ivr-pilot.eml" target="_blank" rel="noopener">email-ivr-pilot.eml</a></li>
        </ul>
        <h6>People you may choose to question</h6>
        <ul class="mb-0">
          <li><a href="${a}farah-iqbal.md" target="_blank" rel="noopener">Farah Iqbal</a> — Customer Care Operations</li>
          <li><a href="${a}dev-khanna.md" target="_blank" rel="noopener">Dev Khanna</a> — Billing Systems</li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a concise diagnostic note containing</h6>
        <ol class="mb-0">
          <li>A direct recommendation on the evidence and national expansion.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Rejected hypotheses, material unknowns, and a safe next action.</li>
          <li>The one person you would question and exactly five questions you would ask.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          The five questions themselves are graded; no live interview answer is required in this online submission.
          Distinguish observed facts, inferences, causal claims, and remaining unknowns.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your diagnostic response</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="16"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Judgment\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses and Unknowns\n\n## Safe Next Action\n\n## Person and Five Questions\n1.\n2.\n3.\n4.\n5."
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var w=h(()=>{"use strict"});var k={};p(k,{default:()=>U});import{html as Y}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function U({user:i,weight:t=12.5}={}){let e="q-case-solar-smell-test-server",r="Case Study 2A \u2014 Solar Inverter Smell Test",[c,s,l]=[150,3e3,2.5],u=async m=>{let o=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:m,weight:t,questionId:e})}),n=await o.json();if(!o.ok)throw new Error(n.error||"Unable to validate your submission.");return n},a=Y`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">ARPL Solar · Plant Operations</h5>
        <h6 class="card-subtitle mb-3 text-muted">Inverter Event Smell Test · Suggested time: 10 minutes</h6>
        <p class="mb-2">
          You are reviewing a small inverter-event export before a broader analysis session. Does anything
          in this file smell wrong enough to escalate?
        </p>
        <p class="mb-0">
          Identify at most two things worth checking and explain why you would—or would not—spend more time
          on each. You may conclude that nothing warrants escalation, but your conclusion must be evidence-based.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Only file in scope</h6>
        <a href="https://files.s-anand.net/pages/tds-2026-05-p2/data/solar-panels/inverter_events.csv" target="_blank" rel="noopener">inverter_events.csv</a>
        <p class="small text-muted mt-2 mb-0">
          If another source would materially change your decision, name the smallest useful check; do not assume it is available.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit</h6>
        <ul class="mb-0">
          <li>At most two prioritized findings, with evidence and claim-specific confidence.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>At least one genuinely rejected hypothesis and why the evidence rejects it.</li>
          <li>A scoped conclusion: escalate, perform one cheap check, or stop.</li>
        </ul>
        <p class="small text-muted mt-2 mb-0">
          Keep the substantive response to at most five items in total (evidence-table rows and narrative
          bullets); headings and the table header do not count. Do not infer equipment failure, intent, or
          commercial impact from event wording alone.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your diagnostic response</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="12"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Prioritized Findings\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypothesis\n\n## Conclusion"
        @input=${m=>{let o=document.getElementById(`counter-${e}`);o&&(o.textContent=`${m.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:a,answer:u}}var x=h(()=>{"use strict"});var _={};p(_,{default:()=>Q});import{html as B}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function Q({user:i,weight:t=12.5}={}){let e="q-case-solar-impact-claim-server",r="Case Study 2B \u2014 Solar 31.6% Impact Claim",[c,s,l]=[200,6e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/solar-panels/",m=B`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">ARPL Solar · Wind-Stow Pilot</h5>
        <h6 class="card-subtitle mb-3 text-muted">What Does the 31.6% Result Show? · Suggested time: 30 minutes</h6>
        <p class="mb-0">
          Assess whether the evidence supports the impact note’s claim that the pilot reduced DSM penalty by
          31.6%. State the strongest conclusion you can defend and what the evidence cannot establish.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Files in scope — use all three</h6>
        <ul class="mb-0">
          <li><a href="${a}AI_Pilot_Impact_Note.md" target="_blank" rel="noopener">AI_Pilot_Impact_Note.md</a></li>
          <li><a href="${a}dispatch_blocks.csv" target="_blank" rel="noopener">dispatch_blocks.csv</a></li>
          <li><a href="${a}DSM_Commercial_Extract.pdf" target="_blank" rel="noopener">DSM_Commercial_Extract.pdf</a></li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a one-page judgment containing</h6>
        <ol class="mb-0">
          <li>A direct conclusion about the 31.6% claim and the narrower claim the evidence supports.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Rejected hypotheses and what remains causally unidentified.</li>
          <li>One decision-changing next measurement or validation design.</li>
          <li>A safe recommendation for continued use or expansion.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          Recompute what is reproducible from the block data. Do not assume that a favorable comparison is
          either causal proof or worthless evidence.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your judgment</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="16"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Judgment\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses and Causal Limits\n\n## Next Measurement\n\n## Recommendation"
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var S=h(()=>{"use strict"});var C={};p(C,{default:()=>W});import{html as J}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function W({user:i,weight:t=12.5}={}){let e="q-case-customs-mismatch-server",r="Case Study 3A \u2014 Swiss Mismatch Control",[c,s,l]=[150,3e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/customs-review/CH-2025-000522/",m=J`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">Asterion Ortho · EMEA Customs</h5>
        <h6 class="card-subtitle mb-3 text-muted">Swiss Mismatch Control · Suggested time: 15 minutes</h6>
        <p class="mb-0">
          An automated comparison on Swiss packet <strong>CH-2025-000522</strong> flagged a mismatch to
          Helios 90211090. Decide whether this code mismatch should be escalated as a likely declaration error.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Data files — packet CH-2025-000522 plus reference data</h6>
        <ul class="mb-0">
          <li><a href="${a}declaration.pdf" target="_blank" rel="noopener">declaration.pdf</a></li>
          <li><a href="${a}commercial_invoice.pdf" target="_blank" rel="noopener">commercial_invoice.pdf</a></li>
          <li><a href="${a}air_waybill.pdf" target="_blank" rel="noopener">air_waybill.pdf</a></li>
          <li><a href="${a}review_note.txt" target="_blank" rel="noopener">review_note.txt</a> — the automated flag</li>
          <li><a href="${a}packet_manifest.txt" target="_blank" rel="noopener">packet_manifest.txt</a></li>
          <li><a href="${a}product_master_current.xlsx" target="_blank" rel="noopener">product_master_current.xlsx</a></li>
          <li><a href="${a}country_tariff_matrix.xlsx" target="_blank" rel="noopener">country_tariff_matrix.xlsx</a></li>
          <li><a href="${a}canonical-schema-v0.3.md" target="_blank" rel="noopener">canonical-schema-v0.3.md</a> — field definitions</li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a half-page disposition containing</h6>
        <ol class="mb-0">
          <li>A direct answer or decision.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Hypotheses you rejected and why.</li>
          <li>Missing evidence that could materially change your judgment.</li>
          <li>A safe next action.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          You are not scored on recovering a hidden intended answer. You are scored on the quality,
          traceability, and calibration of the judgment available from the materials.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your disposition</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="12"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Decision\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses\n\n## Missing Evidence\n\n## Safe Next Action"
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var q=h(()=>{"use strict"});var A={};p(A,{default:()=>L});import{html as V}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function L({user:i,weight:t=12.5}={}){let e="q-case-consumer-qc-queue-server",r="Case Study 4A \u2014 QC Queue Smell Test",[c,s,l]=[200,6e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/consumer-products/",m=V`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">Aurelia Consumer Products · Quality Systems</h5>
        <h6 class="card-subtitle mb-3 text-muted">QC Queue Smell Test · Suggested time: 15 minutes</h6>
        <p class="mb-0">
          Operations says routine QC release "takes about a day and a half" and wants a dashboard by
          tomorrow. Before anyone builds it: does anything in the supplied QC release extract and process
          note smell wrong enough that you would verify it before using the apparent cycle time as a
          performance KPI? If yes, state the smallest verification you would do. If no, explain why not.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Data files — use all three</h6>
        <ul class="mb-0">
          <li><a href="${a}batch_release.csv" target="_blank" rel="noopener">batch_release.csv</a> — QC release extract</li>
          <li><a href="${a}qc_release_sop.md" target="_blank" rel="noopener">qc_release_sop.md</a> — the standard disposition process</li>
          <li><a href="${a}source_freshness.csv" target="_blank" rel="noopener">source_freshness.csv</a> — how current each upstream system's snapshot is</li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a one-page memo containing</h6>
        <ol class="mb-0">
          <li>Your answer or recommendation.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Hypotheses you considered and rejected, with why.</li>
          <li>What you would ask for next if it could materially change the decision.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          Do not assume the brief is correctly framed. A justified "insufficient evidence" or reframing is a
          valid outcome. Cite file names and, where practical, rows, fields, or quoted text.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your diagnostic response</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="16"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Judgment\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses\n\n## What Would Change the Decision"
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var j=h(()=>{"use strict"});var T={};p(T,{default:()=>K});import{html as F}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function K({user:i,weight:t=12.5}={}){let e="q-case-customs-preference-server",r="Case Study 3B \u2014 Is the Irish Preference Claim Supported?",[c,s,l]=[200,6e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/customs-review/IE-2025-000411/",m=F`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">Asterion Ortho · EMEA Customs</h5>
        <h6 class="card-subtitle mb-3 text-muted">Irish Preference Claim · Suggested time: 45 minutes</h6>
        <p class="mb-0">
          A preference indicator is present on Irish packet <strong>IE-2025-000411</strong>, but supplier support
          is not linked in ClearView. Assess whether the preferential-origin claim is supported by the available
          evidence, and what action is safe now.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Data files — packet IE-2025-000411 plus reference data</h6>
        <ul class="mb-0">
          <li><a href="${a}declaration.pdf" target="_blank" rel="noopener">declaration.pdf</a></li>
          <li><a href="${a}commercial_invoice.pdf" target="_blank" rel="noopener">commercial_invoice.pdf</a></li>
          <li><a href="${a}air_waybill.pdf" target="_blank" rel="noopener">air_waybill.pdf</a></li>
          <li><a href="${a}review_note.txt" target="_blank" rel="noopener">review_note.txt</a> — the automated flag</li>
          <li><a href="${a}packet_manifest.txt" target="_blank" rel="noopener">packet_manifest.txt</a></li>
          <li><a href="${a}supplier_declaration_reference.txt" target="_blank" rel="noopener">supplier_declaration_reference.txt</a></li>
          <li><a href="${a}supplier_origin_register.csv" target="_blank" rel="noopener">supplier_origin_register.csv</a></li>
          <li><a href="${a}origin-workshop.md" target="_blank" rel="noopener">origin-workshop.md</a> — meeting notes</li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a decision note containing</h6>
        <ol class="mb-0">
          <li>A direct answer or decision.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Hypotheses you rejected and why.</li>
          <li>Missing evidence that could materially change your judgment.</li>
          <li>A safe next action.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          You are not scored on recovering a hidden intended answer. You are scored on the quality,
          traceability, and calibration of the judgment available from the materials.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your decision note</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="16"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Decision\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses\n\n## Missing Evidence\n\n## Safe Next Action"
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var E=h(()=>{"use strict"});var I={};p(I,{default:()=>X});import{html as G}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function X({user:i,weight:t=12.5}={}){let e="q-case-consumer-spares-search-server",r="Case Study 4B \u2014 Spare-Parts Search",[c,s,l]=[200,6e3,2.5],u=async o=>{let n=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i.email,quizSign:i.quizSign,response:o,weight:t,questionId:e})}),d=await n.json();if(!n.ok)throw new Error(d.error||"Unable to validate your submission.");return d},a="https://files.s-anand.net/pages/tds-2026-05-p2/data/consumer-products/",m=G`
    <div class="mb-3">
      <div class="alert alert-warning" role="alert">
        <strong>Offline evaluation:</strong> this question is worth <strong>${t} marks</strong> in total.
        <kbd>Check</kbd> validates only the submission format and awards
        <strong>${l} participation marks</strong>. The remaining ${Math.round((t-l)*100)/100}
        marks assess your analysis offline.
      </div>

      <div class="card mb-4"><div class="card-body">
        <h5 class="card-title text-primary">Aurelia Consumer Products · Maintenance</h5>
        <h6 class="card-subtitle mb-3 text-muted">Spare-Parts Search · Suggested time: 30 minutes</h6>
        <p class="mb-0">
          Leadership suspects plants buy spare parts that already exist elsewhere because catalog descriptions
          differ. They want a semantic-search pilot and a quick estimate of potentially avoidable purchase value.
          Assess the opportunity in the sample: produce a short list of candidate matches and state what fraction
          of the apparent value you are prepared to call <strong>actionable now</strong>,
          <strong>needs engineering check</strong>, or <strong>not transferable from current evidence</strong>.
        </p>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Data files — use all six</h6>
        <ul class="mb-0">
          <li><a href="${a}spare_parts.csv" target="_blank" rel="noopener">spare_parts.csv</a></li>
          <li><a href="${a}part_requests.csv" target="_blank" rel="noopener">part_requests.csv</a></li>
          <li><a href="${a}part_restrictions.csv" target="_blank" rel="noopener">part_restrictions.csv</a></li>
          <li><a href="${a}spares_transfer_policy.md" target="_blank" rel="noopener">spares_transfer_policy.md</a></li>
          <li><a href="${a}maintenance_email.txt" target="_blank" rel="noopener">maintenance_email.txt</a></li>
          <li><a href="${a}source_freshness.csv" target="_blank" rel="noopener">source_freshness.csv</a> — how current each upstream system's snapshot is</li>
        </ul>
      </div></div>

      <div class="card mb-4"><div class="card-body">
        <h6>Submit a concise judgment memo containing</h6>
        <ol class="mb-0">
          <li>Your answer or recommendation, plus a candidate-match table.</li>
          <li>An evidence table: <code>claim | source | confidence</code>.</li>
          <li>Hypotheses you considered and rejected, with why.</li>
          <li>What you would ask for next if it could materially change the decision.</li>
        </ol>
        <p class="small text-muted mt-2 mb-0">
          Do not assume the brief is correctly framed. A justified "insufficient evidence" or reframing is a
          valid outcome. Cite file names and, where practical, rows, fields, or quoted text.
        </p>
      </div></div>

      <label for="${e}" class="form-label fw-semibold">Your diagnostic response</label>
      <textarea class="form-control font-monospace" id="${e}" name="${e}" rows="16"
        minlength="${c}" maxlength="${s}" aria-describedby="help-${e} counter-${e}"
        placeholder="## Judgment\n\n## Candidate Matches\n| Part | Match | Actionable now / Needs check / Not transferable |\n|---|---|---|\n\n## Evidence Table\n| Claim | Source | Confidence |\n|---|---|---|\n\n## Rejected Hypotheses\n\n## What Would Change the Decision"
        @input=${o=>{let n=document.getElementById(`counter-${e}`);n&&(n.textContent=`${o.target.value.length} / ${s} characters`)}}></textarea>
      <div id="counter-${e}" class="text-end small mt-1">0 / ${s} characters</div>
      <div id="help-${e}" class="form-text">
        Accepted length: ${c}–${s} characters. Requested sections are evaluated offline.
      </div>
    </div>`;return{id:e,title:r,weight:t,question:m,answer:u}}var O=h(()=>{"use strict"});import{html as f,render as P}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var v=(i,t)=>`${i} ${i==1?"mark":"marks"}`+(t===void 0?"":` \xB7 Bonus: ${t} ${t==1?"mark":"marks"}`);function b(i,t){let e=f`<ol class="mt-3">
    ${i.map(({id:s,title:l,weight:u,bonus:a})=>f`<li><a href="#h${s}">${l}</a> (${v(u,a)})</li>`)}
  </ol>`,r=[f`<h1 class="display-6">Questions</h1>`,e,...i.map(({id:s,title:l,weight:u,bonus:a,bonusMessage:m,question:o,help:n},d)=>(n&&!Array.isArray(n)&&(n=[n]),f`
        <details class="card my-5" data-question="${s}" id="h${s}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${d+1}</span>
            <span class="flex-grow-1">${l} (${v(u,a)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${a===void 0?"":f`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${m||(a?f`Students who attempted it will receive <strong>${a} bonus ${a==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:f`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${n?n.map(D=>f`<div class="card-body border-bottom">${D}</div>`):""}
          <div class="card-body">${o}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${s}">Check</button>
          </div>
        </details>
      `))],c={index:e,questions:r};for(let[s,l]of t)P(c[l],s)}async function me(i,t){let e=[await Promise.resolve().then(()=>(y(),g)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(w(),$)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(x(),k)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(S(),_)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(q(),C)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(j(),A)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(E(),T)).then(r=>r.default({user:i,weight:12.5})),await Promise.resolve().then(()=>(O(),I)).then(r=>r.default({user:i,weight:12.5}))];return b(e,t),Object.fromEntries(e.map(({id:r,...c})=>[r,c]))}export{me as questions};
