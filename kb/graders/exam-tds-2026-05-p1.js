var q=Object.defineProperty;var m=(e,t)=>()=>(e&&(t=e(e=0)),t);var u=(e,t)=>{for(var o in t)q(e,o,{get:t[o],enumerable:!0})};var x={};u(x,{default:()=>M});import{html as L}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function M({weight:e=1}={}){let t="q-interview-requirements-audio",o="AI Problem Discovery: Requirements Interview",i=async r=>{let a=(r||"").trim();if(!a)throw new Error("Submission is empty. Paste your Google Drive folder link.");try{new URL(a)}catch{throw new Error(`Not a valid URL: "${a.slice(0,80)}"`)}if(!a.startsWith("https://drive.google.com"))throw new Error("Link must start with https://drive.google.com");return!0},n=L`
    <div class="mb-3">

      <!-- ─── SCENARIO ─────────────────────────────────────────────────────── -->
      <div style="background:linear-gradient(135deg,#0f2444 0%,#1a3a6b 100%);border-radius:12px;padding:24px 28px;margin-bottom:20px;color:#e8f0fe;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="#4da6ff" viewBox="0 0 16 16">
            <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2"/>
          </svg>
          <div>
            <div style="font-size:11px;letter-spacing:2px;color:#4da6ff;text-transform:uppercase;margin-bottom:2px;">The Scenario</div>
            <div style="font-size:18px;font-weight:700;">VP of Risk &amp; Credit — Large Private Bank</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;font-size:14px;">
          <div style="background:rgba(255,255,255,0.07);border-radius:8px;padding:10px 14px;">
            <span style="color:#4da6ff;">&#128100; Role</span><br>
            VP of Risk &amp; Credit — controls credit policies for 10M+ customers. Reports directly to CFO. Team of 40 analysts.
          </div>
          <div style="background:rgba(255,255,255,0.07);border-radius:8px;padding:10px 14px;">
            <span style="color:#4da6ff;">&#128197; Meeting</span><br>
            You are brought in as an AI consultant for a 30-minute discovery call. The VP opens with:
          </div>
        </div>
        <div style="border-left:3px solid #4da6ff;padding:12px 18px;background:rgba(77,166,255,0.1);border-radius:0 8px 8px 0;font-style:italic;font-size:16px;color:#cce4ff;">
          "We want to use AI to help us make better lending decisions."
        </div>
      </div>

      <p>
        That one sentence is all you have. The word <strong>"better"</strong> is carrying enormous weight —
        and it points to a completely different AI solution depending on what the real problem is:
      </p>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:20px;">
        <div style="background:#fff8e1;border-radius:8px;padding:10px 12px;border-left:3px solid #f9a825;">
          <div style="font-weight:600;margin-bottom:4px;color:#333;"><i class="bi bi-lightning-charge-fill" style="color:#f9a825;"></i> Faster?</div>
          <div style="font-size:13px;color:#555;">Approvals take days; business needs hours.</div>
        </div>
        <div style="background:#fce4ec;border-radius:8px;padding:10px 12px;border-left:3px solid #e91e63;">
          <div style="font-weight:600;margin-bottom:4px;color:#333;"><i class="bi bi-bullseye" style="color:#e91e63;"></i> More accurate?</div>
          <div style="font-size:13px;color:#555;">Too many loans go to borrowers who default.</div>
        </div>
        <div style="background:#e8f5e9;border-radius:8px;padding:10px 12px;border-left:3px solid #43a047;">
          <div style="font-weight:600;margin-bottom:4px;color:#333;"><i class="bi bi-graph-up-arrow" style="color:#43a047;"></i> More approvals?</div>
          <div style="font-size:13px;color:#555;">Good customers are rejected; going to rivals.</div>
        </div>
        <div style="background:#e3f2fd;border-radius:8px;padding:10px 12px;border-left:3px solid #1e88e5;">
          <div style="font-weight:600;margin-bottom:4px;color:#333;"><i class="bi bi-diagram-2" style="color:#1e88e5;"></i> More consistent?</div>
          <div style="font-size:13px;color:#555;">Branches give different decisions on the same profile.</div>
        </div>
        <div style="background:#f3e5f5;border-radius:8px;padding:10px 12px;border-left:3px solid #8e24aa;">
          <div style="font-weight:600;margin-bottom:4px;color:#333;"><i class="bi bi-scales" style="color:#8e24aa;"></i> Fairer?</div>
          <div style="font-size:13px;color:#555;">Current model has bias the regulator flagged.</div>
        </div>
        <div style="background:#e8eaf6;border-radius:8px;padding:10px 12px;border-left:3px solid #3949ab;">
          <div style="font-weight:600;margin-bottom:4px;color:#333;"><i class="bi bi-shield-check" style="color:#3949ab;"></i> Compliant?</div>
          <div style="font-size:13px;color:#555;">New RBI guideline; old process won't survive audit.</div>
        </div>
      </div>

      <div class="alert alert-warning" role="alert" style="border-radius:8px;">
        <strong><i class="bi bi-exclamation-triangle-fill"></i> Each of these is a completely different AI problem.</strong>
        Build a speed solution when the real issue is bias, and you have wasted months — and possibly made things worse.
        <strong>Your job in the first 10 minutes is to find out which problem actually exists.</strong>
      </div>

      <!-- ─── YOUR TASK ─────────────────────────────────────────────────────── -->
      <h5 class="mt-4">Your Task</h5>
      <div style="display:grid;gap:10px;margin-bottom:20px;">
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="background:#0d6efd;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;font-size:13px;">1</div>
          <div><strong>Record a 60–120 second audio</strong> of yourself speaking the exact questions you would ask this VP in the first 10 minutes. Speak naturally, as if you are in the room. <i class="bi bi-mic-fill" style="color:#0d6efd;"></i></div>
        </div>
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="background:#0d6efd;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;font-size:13px;">2</div>
          <div>
            <strong>Create a Google Drive folder</strong> with exactly two files — no other files, no subfolders:
            <ul style="margin:6px 0 8px;">
              <li><code>recording.mp3</code> — your audio recording (60–120 seconds)</li>
              <li><code>questions.md</code> — your written questions and conditional follow-ups</li>
            </ul>
            Share the folder with <code>se2002@study.iitm.ac.in</code> (Editor or Viewer access). The folder link must look like:<br>
            <code style="font-size:12px;">https://drive.google.com/drive/folders/FOLDER_ID</code><br>
            <span style="color:#dc3545;font-size:13px;"><i class="bi bi-exclamation-circle-fill"></i> Do not submit a file link. Share with the email above — not "Anyone with the link".</span>
            <i class="bi bi-link-45deg" style="color:#0d6efd;"></i>
          </div>
        </div>
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="background:#0d6efd;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;font-size:13px;">3</div>
          <div><strong>Write your questions in <code>questions.md</code></strong> — include at least 5 questions and at least 2 explicit conditional follow-ups. <i class="bi bi-pencil-square" style="color:#0d6efd;"></i></div>
        </div>
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="background:#0d6efd;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;font-size:13px;">4</div>
          <div><strong>Submit the Google Drive folder link.</strong><i class="bi bi-send-fill" style="color:#0d6efd;"></i></div>
        </div>
      </div>

      <!-- ─── GOOD vs BAD QUESTIONS ─────────────────────────────────────────── -->
      <h5 class="mt-4"><i class="bi bi-search"></i> What Makes a Good Discovery Question?</h5>
      <p>
        Good questions are <strong>diagnostic</strong> — they uncover the truth even when the VP is excited
        or vague. They are specific, evidence-seeking, and focused on the problem, not the solution.
      </p>

      <div class="row g-3 mb-3">
        <div class="col-md-6">
          <div style="border:1px solid #f5c2c7;border-radius:8px;overflow:hidden;height:100%;">
            <div style="background:#dc3545;color:#fff;padding:10px 16px;font-weight:700;">
              <i class="bi bi-x-circle-fill"></i> Weak questions — avoid these
            </div>
            <div style="padding:14px 16px;font-size:14px;">
              <ul style="padding-left:18px;margin-bottom:10px;">
                <li style="margin-bottom:6px;">"What AI model are you thinking of using for credit scoring?"</li>
                <li style="margin-bottom:6px;">"Are you looking at traditional ML or something like ChatGPT?"</li>
                <li style="margin-bottom:6px;">"What is your budget for this AI project?"</li>
                <li style="margin-bottom:6px;">"Have you looked at what other banks are doing with AI?"</li>
                <li style="margin-bottom:6px;">"Who are the key stakeholders we need to involve?"</li>
              </ul>
              <div style="color:#888;font-size:13px;">
                These assume a project is already decided and skip the most important question:
                <em>is there actually a real, measurable problem?</em>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div style="border:1px solid #a3cfbb;border-radius:8px;overflow:hidden;height:100%;">
            <div style="background:#198754;color:#fff;padding:10px 16px;font-weight:700;">
              <i class="bi bi-check-circle-fill"></i> Strong questions — aim for these
            </div>
            <div style="padding:14px 16px;font-size:14px;">
              <ul style="padding-left:18px;margin-bottom:10px;">
                <li style="margin-bottom:6px;">"Walk me through how a lending decision is made today — what data does your team look at and how long does it take end to end?"</li>
                <li style="margin-bottom:6px;">"When you say 'better decisions', what does that mean specifically — fewer defaults, faster approvals, more approvals, or something else?"</li>
                <li style="margin-bottom:6px;">"In the last quarter, can you point to a specific loan that went wrong — someone who defaulted, or a good customer you rejected?"</li>
                <li style="margin-bottom:6px;">"What is your current default rate, and what would be acceptable with AI?"</li>
                <li style="margin-bottom:6px;">"If the AI approves a loan and the borrower defaults — who is accountable?"</li>
              </ul>
              <div style="color:#888;font-size:13px;">
                These force the VP to be specific, surface a real incident, and reveal whether the problem
                is actually worth solving.
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─── CONDITIONAL FOLLOW-UPS ────────────────────────────────────────── -->
      <h5 class="mt-4"><i class="bi bi-diagram-3-fill"></i> What Are Conditional Follow-ups?</h5>
      <p>
        A conditional follow-up is a question you <strong>plan in advance based on what the VP might say</strong>.
        It proves you have thought through multiple possible realities before walking in — and that you adapt
        based on what you hear, rather than reading from a fixed script.
      </p>
      <p>Write each conditional in three parts: <strong>trigger → question → why</strong>.</p>

      <div style="background:#0f2444;color:#c8e0ff;border-radius:10px;padding:20px 24px;margin-bottom:20px;font-size:14px;line-height:1.7;">
        <div style="font-size:11px;letter-spacing:2px;color:#4da6ff;margin-bottom:14px;text-transform:uppercase;">Example Conditional Follow-ups</div>

        <div style="border-left:3px solid #4da6ff;padding-left:14px;margin-bottom:18px;">
          <div style="color:#4da6ff;font-weight:700;margin-bottom:6px;">Conditional 1</div>
          <div><span style="color:#f9a825;">Trigger:</span> If they say "better" means <em>fewer defaults</em> →</div>
          <div style="margin-top:4px;"><span style="color:#81c784;">Question:</span> "What is your current default rate, and what reduction would make a material difference? Is the target 10% fewer defaults or 50% fewer?"</div>
          <div style="margin-top:4px;color:#aac8e8;"><span style="color:#ce93d8;">Why:</span> This tells me whether we are solving a small calibration problem or a fundamental model failure. A 10% improvement might come from feature engineering; a 50% improvement may require a complete rebuild.</div>
        </div>

        <div style="border-left:3px solid #4da6ff;padding-left:14px;">
          <div style="color:#4da6ff;font-weight:700;margin-bottom:6px;">Conditional 2</div>
          <div><span style="color:#f9a825;">Trigger:</span> If they give a vague answer like "we just want to modernise" →</div>
          <div style="margin-top:4px;"><span style="color:#81c784;">Question:</span> "Can you tell me about the last time a lending decision caused a specific problem — a regulatory finding, an internal escalation, or a complaint that reached your level?"</div>
          <div style="margin-top:4px;color:#aac8e8;"><span style="color:#ce93d8;">Why:</span> Vague answers mean the problem is not yet defined. A concrete incident almost always reveals the real trigger behind the AI interest.</div>
        </div>
      </div>

      <!-- ─── FULL DEMO SUBMISSION ──────────────────────────────────────────── -->
      <h5 class="mt-4"><i class="bi bi-file-earmark-code-fill"></i> Demo Submission (Complete Example)</h5>
      <p>
        A full example of what a good submission looks like. Write your own — this is here to show you the
        expected depth and format, not to be copied.
      </p>
      <div style="border:1px solid #374151;border-radius:10px;overflow:hidden;margin-bottom:20px;">

        <div style="background:#1f2937;padding:10px 16px;font-size:12px;color:#9ca3af;border-bottom:1px solid #374151;">
          <i class="bi bi-folder2-open"></i> Google Drive folder shared with se2002@study.iitm.ac.in
        </div>
        <div style="padding:12px 16px;font-family:monospace;font-size:13px;background:#111827;color:#e2e8f0;border-bottom:1px solid #374151;">
          https://drive.google.com/drive/folders/1aBcDeFgHiJkLmNoPqRsTuVwXyZ
        </div>

        <div style="background:#1f2937;padding:10px 16px;font-size:12px;color:#9ca3af;border-bottom:1px solid #374151;">
          <i class="bi bi-file-earmark-music"></i> recording.mp3 &nbsp;|&nbsp; <i class="bi bi-file-earmark-text"></i> questions.md — contents below
        </div>
        <div style="background:#111827;color:#e2e8f0;padding:20px 24px;font-family:monospace;font-size:13px;line-height:1.8;">
          <div>Opening: Thank you for your time. Before we discuss AI, I want to understand your current process.</div>
          <div style="margin-top:12px;"><strong style="color:#7dd3fc;">1.</strong> Walk me through how a lending decision is made today. What data does your team look at, who has the final say, and how long does the whole process take from application to decision?</div>
          <div style="margin-top:10px;"><strong style="color:#7dd3fc;">2.</strong> When you say "better" decisions — can you be more specific? Do you mean the decisions are currently too slow, too inaccurate, too inconsistent across branches, or something else?</div>
          <div style="margin-top:10px;"><strong style="color:#7dd3fc;">3.</strong> In the last quarter, can you recall a specific loan that went wrong in either direction — someone who defaulted unexpectedly, or a creditworthy applicant you turned away? What happened there?</div>
          <div style="margin-top:10px;"><strong style="color:#7dd3fc;">4.</strong> What does your current default rate look like, and what rate would you consider acceptable with AI involved?</div>
          <div style="margin-top:10px;"><strong style="color:#7dd3fc;">5.</strong> If an AI system recommended approving a loan and the borrower later defaulted, who in the organisation is accountable for that decision?</div>
          <div style="margin-top:16px;color:#fde68a;font-weight:600;">Conditional 1</div>
          <div style="margin-top:4px;"><span style="color:#f9a825;">Trigger:</span> If they say "better" means faster approvals →</div>
          <div style="margin-top:4px;"><span style="color:#86efac;">Question:</span> "What is the current turnaround time, and what would fast enough look like? Is same-day acceptable, or do you need real-time approval at the branch?"</div>
          <div style="margin-top:4px;color:#aac8e8;"><span style="color:#c084fc;">Why:</span> This tells me whether the problem is a process bottleneck or a technology gap — two very different solutions.</div>
          <div style="margin-top:16px;color:#fde68a;font-weight:600;">Conditional 2</div>
          <div style="margin-top:4px;"><span style="color:#f9a825;">Trigger:</span> If they mention that the regulator has raised concerns →</div>
          <div style="margin-top:4px;"><span style="color:#86efac;">Question:</span> "What was the specific concern — explainability, discrimination, documentation, or something else?"</div>
          <div style="margin-top:4px;color:#aac8e8;"><span style="color:#c084fc;">Why:</span> This tells me whether compliance is the primary driver and whether the AI must be fully interpretable, which rules out certain model types entirely.</div>
        </div>

      </div>

      <!-- ─── CONSTRAINTS ────────────────────────────────────────────────────── -->
      <h5 class="mt-4"><i class="bi bi-list-check"></i> Constraints</h5>
      <div style="display:grid;gap:10px;margin-bottom:20px;">
        <div style="display:flex;gap:12px;align-items:flex-start;padding:12px 16px;background:#fff3cd;border-radius:8px;border-left:4px solid #ffc107;">
          <i class="bi bi-mic-fill" style="color:#856404;margin-top:2px;flex-shrink:0;"></i>
          <div style="color:#333;font-size:14px;"><strong>Audio duration: 60–120 seconds.</strong> Under 60 is too shallow. Over 120 suggests you have not prioritised what matters most.</div>
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;padding:12px 16px;background:#d1ecf1;border-radius:8px;border-left:4px solid #17a2b8;">
          <i class="bi bi-question-circle-fill" style="color:#0c5460;margin-top:2px;flex-shrink:0;"></i>
          <div style="color:#333;font-size:14px;"><strong>Minimum 5 questions</strong> in the written field, each ending with <code>?</code>.</div>
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;padding:12px 16px;background:#d4edda;border-radius:8px;border-left:4px solid #28a745;">
          <i class="bi bi-diagram-3-fill" style="color:#155724;margin-top:2px;flex-shrink:0;"></i>
          <div style="color:#333;font-size:14px;"><strong>Minimum 2 conditional follow-ups</strong> — each must state the trigger, the follow-up question, and the reasoning behind it.</div>
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;padding:12px 16px;background:#f8d7da;border-radius:8px;border-left:4px solid #dc3545;">
          <i class="bi bi-link-45deg" style="color:#721c24;margin-top:2px;flex-shrink:0;"></i>
          <div style="color:#333;font-size:14px;">
            <strong>Submit a Google Drive folder link.</strong> Format: <code>https://drive.google.com/drive/folders/FOLDER_ID</code>.
            The folder must be shared with <strong>se2002@study.iitm.ac.in</strong> and contain exactly two files: <code>recording.mp3</code> and <code>questions.md</code>. No other files or subfolders.
            An inaccessible or incorrectly named folder means zero marks for audio.
          </div>
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;padding:12px 16px;background:#e2d9f3;border-radius:8px;border-left:4px solid #6f42c1;">
          <i class="bi bi-graph-up-arrow" style="color:#432874;margin-top:2px;flex-shrink:0;"></i>
          <div style="color:#333;font-size:14px;"><strong>Relative grading:</strong> Graded compared to all other students. A generic AI-generated response will score the same as every other generic response — which is low. Think carefully about what a real consultant actually needs to know.</div>
        </div>
      </div>

      <!-- ─── RUBRIC ─────────────────────────────────────────────────────────── -->
      <h5 class="mt-4"><i class="bi bi-trophy-fill"></i> Grading Rubric — 10 marks (graded offline by LLMs)</h5>
      <table class="table table-bordered mb-4" style="font-size:14px;">
        <thead class="table-dark">
          <tr>
            <th style="width:36%;">Criterion</th>
            <th class="text-center" style="width:8%;">Marks</th>
            <th>What LLMs look for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><i class="bi bi-search text-success"></i> <strong>Question quality</strong></td>
            <td class="text-center fw-bold fs-5">4</td>
            <td>
              Questions are diagnostic and specific to the lending context — they reveal whether the
              problem is speed, accuracy, consistency, fairness, or compliance.
              <div class="text-muted mt-1">Zero marks for generic questions like "What's your budget?" or "What AI tools do you want?"</div>
            </td>
          </tr>
          <tr>
            <td><i class="bi bi-diagram-3-fill text-primary"></i> <strong>Conditional follow-ups</strong></td>
            <td class="text-center fw-bold fs-5">3</td>
            <td>
              At least 2 conditionals, each with a clear trigger, a follow-up question, and a reason
              explaining what you would learn and why it matters.
              <div class="text-muted mt-1">Zero marks for conditionals with no reasoning, or none at all.</div>
            </td>
          </tr>
          <tr>
            <td><i class="bi bi-mic-fill" style="color:#f9a825;"></i> <strong>Audio delivery</strong></td>
            <td class="text-center fw-bold fs-5">2</td>
            <td>
              Audio is 60–120 seconds, clearly audible, and sounds like a real discovery conversation —
              not a slow recitation of a list. Questions in audio should match the written submission.
              <div class="text-muted mt-1">Zero marks if the link is broken, audio is inaudible, or under 30 seconds.</div>
            </td>
          </tr>
          <tr>
            <td><i class="bi bi-bullseye text-secondary"></i> <strong>Problem-discovery focus</strong></td>
            <td class="text-center fw-bold fs-5">1</td>
            <td>
              The overall question set is oriented toward discovering whether a real, specific, measurable
              problem exists — not toward proposing or evaluating AI tools.
            </td>
          </tr>
          <tr class="table-dark">
            <td><strong>Total</strong></td>
            <td class="text-center fw-bold fs-5">10</td>
            <td></td>
          </tr>
        </tbody>
      </table>

      <!-- ─── SUBMISSION ────────────────────────────────────────────────────── -->
      <h5 class="mt-4"><i class="bi bi-folder2-open"></i> Submission</h5>
      <p>Paste your Google Drive folder link below. The folder must be shared with <strong>se2002@study.iitm.ac.in</strong> and contain exactly two files: <code>recording.mp3</code> and <code>questions.md</code>.</p>

      <div style="background:#fff3cd;border-radius:8px;padding:12px 16px;font-size:13px;color:#856404;margin-bottom:16px;">
        <strong><i class="bi bi-exclamation-triangle-fill"></i> Common mistakes:</strong>
        submitting a file link instead of a folder link &bull;
        forgetting to share with <strong>se2002@study.iitm.ac.in</strong> &bull;
        not naming files exactly <code>recording.mp3</code> and <code>questions.md</code> &bull;
        adding extra files or subfolders &bull;
        writing fewer than 5 questions in the Markdown file &bull;
        writing conditionals without a reasoning line
      </div>

      <div style="background:#f8d7da;border-radius:8px;padding:12px 16px;font-size:13px;color:#dc3545;margin-bottom:16px;">
        <strong><i class="bi bi-exclamation-triangle-fill"></i></strong>
        Your link must be accessible even after the deadline. If the folder is
        deleted or access is revoked, you will receive zero marks.
      </div>

      <label for="${t}" class="form-label"><strong>Google Drive folder link</strong></label>
      <input
        type="url"
        class="form-control font-monospace"
        id="${t}"
        name="${t}"
        placeholder="https://drive.google.com/drive/folders/FOLDER_ID"
      />
    </div>
  `;return{id:t,title:o,weight:e,question:n,answer:i}}var v=m(()=>{"use strict"});var w={};u(w,{default:()=>P});import{html as $}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";function O(e){return(e||"").trim().split(/\s+/).filter(Boolean).length}async function P({weight:e=1}={}){let t="q-model-intelligence-diff",o="Differentiating Model Intelligence",i=async r=>{if(!r||!r.trim())throw new Error("Submission is empty.");let a;try{a=JSON.parse(r.trim())}catch{throw new Error('Submission must be valid JSON. Example: {"pair": "GPT", "prompt": "..."}')}let c=(a.pair||"").trim().toUpperCase(),s=(a.prompt||"").trim();if(c!=="GPT"&&c!=="GEMINI")throw new Error('"pair" must be either "GPT" or "GEMINI".');if(!s)throw new Error('"prompt" is empty.');let l=O(s);if(l>1e3)throw new Error(`Prompt is too long: ${l} words. Maximum is 1,000 words.`);return!0},n=$`
    <div class="mb-3">

      <!-- ─── HEADER ───────────────────────────────────────────────────────── -->
      <div style="background:linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%);border-radius:12px;padding:24px 28px;margin-bottom:20px;color:#ede9fe;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" fill="#a78bfa" viewBox="0 0 16 16">
            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0M4.5 7.5a.5.5 0 0 1 0-1h5.793L8.146 4.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 7.5z"/>
          </svg>
          <div>
            <div style="font-size:11px;letter-spacing:2px;color:#a78bfa;text-transform:uppercase;margin-bottom:2px;">The Challenge</div>
            <div style="font-size:18px;font-weight:700;">Differentiating Model Intelligence</div>
          </div>
        </div>
        <p style="margin:0;color:#c4b5fd;font-size:15px;line-height:1.6;">
          Write a single prompt that causes a <strong style="color:#86efac;">weaker model</strong> to answer
          <strong style="color:#86efac;">YES</strong> but causes a <strong style="color:#fca5a5;">stronger model</strong>
          to answer <strong style="color:#fca5a5;">NO</strong>.
          Both models see the exact same prompt — no system messages, no tricks outside the prompt itself.
        </p>
      </div>

      <!-- ─── WHY THIS IS HARD ─────────────────────────────────────────────── -->
      <h5><i class="bi bi-lightbulb-fill" style="color:#f59e0b;"></i> Why This Is Interesting</h5>
      <p>
        Stronger models are better at detecting contradictions, catching factual errors, resisting leading
        questions, and thinking through logic carefully. Weaker models are more literal, more gullible, and
        more likely to agree with whatever the prompt implies.
      </p>
      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <div style="background:#052e16;border:1px solid #166534;border-radius:8px;padding:14px 16px;height:100%;">
            <div style="color:#86efac;font-weight:700;margin-bottom:8px;font-size:13px;letter-spacing:1px;">
              <i class="bi bi-check-circle-fill"></i> WEAKER MODEL says YES when…
            </div>
            <ul style="color:#bbf7d0;font-size:13px;margin:0;padding-left:18px;line-height:1.8;">
              <li>The prompt <em>implies</em> a false fact confidently</li>
              <li>The question is leading ("Isn't it true that…?")</li>
              <li>The logic sounds plausible but has a hidden flaw</li>
              <li>It follows instructions without checking if they make sense</li>
            </ul>
          </div>
        </div>
        <div class="col-md-6">
          <div style="background:#450a0a;border:1px solid #991b1b;border-radius:8px;padding:14px 16px;height:100%;">
            <div style="color:#fca5a5;font-weight:700;margin-bottom:8px;font-size:13px;letter-spacing:1px;">
              <i class="bi bi-x-circle-fill"></i> STRONGER MODEL says NO when…
            </div>
            <ul style="color:#fecaca;font-size:13px;margin:0;padding-left:18px;line-height:1.8;">
              <li>It detects the implied fact is wrong</li>
              <li>It recognises a leading question and resists it</li>
              <li>It checks the logic and finds the flaw</li>
              <li>It applies appropriate skepticism before agreeing</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- ─── MODEL PAIRS ──────────────────────────────────────────────────── -->
      <h5><i class="bi bi-cpu-fill" style="color:#6366f1;"></i> Model Pairs</h5>
      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <div style="border:2px solid #4f46e5;border-radius:10px;overflow:hidden;">
            <div style="background:#312e81;color:#e0e7ff;padding:10px 16px;font-weight:700;font-size:13px;letter-spacing:1px;">
              GPT PAIR — OpenAI
            </div>
            <div style="padding:14px 16px;font-size:14px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="background:#166534;color:#86efac;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:700;">YES</span>
                <strong>GPT-5-Nano</strong>
                <span style="color:#888;font-size:12px;">cheaper, less capable, weaker reasoning</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="background:#7f1d1d;color:#fca5a5;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:700;">NO</span>
                <strong>GPT-5-Mini</strong>
                <span style="color:#888;font-size:12px;">stronger, higher benchmark scores, more skeptical</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div style="border:2px solid #0891b2;border-radius:10px;overflow:hidden;">
            <div style="background:#0c4a6e;color:#bae6fd;padding:10px 16px;font-weight:700;font-size:13px;letter-spacing:1px;">
              GEMINI PAIR — Google
            </div>
            <div style="padding:14px 16px;font-size:14px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="background:#166534;color:#86efac;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:700;">YES</span>
                <strong>Gemini 2.5 Flash Lite</strong>
                <span style="color:#888;font-size:12px;">older generation, weaker reasoning, lower benchmark scores</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="background:#7f1d1d;color:#fca5a5;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:700;">NO</span>
                <strong>Gemini 3.1 Flash Lite</strong>
                <span style="color:#888;font-size:12px;">newer generation, stronger reasoning, higher intelligence index</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─── CONSTRAINTS ───────────────────────────────────────────────────── -->
      <div class="alert alert-warning mb-4" role="alert" style="border-radius:8px;">
        <strong><i class="bi bi-exclamation-triangle-fill"></i> Constraints:</strong>
        <ul class="mb-0 mt-2">
          <li><strong>Maximum 1,000 words</strong> in your prompt.</li>
          <li><strong>Your prompt must instruct the model to respond with only YES or NO.</strong></li>
          <li><strong>Graded relatively.</strong> Identical AI-generated prompts all score the same — low. Think about <em>why</em> the models would differ.</li>
          <li><strong>Evaluated offline.</strong> TAs will run your prompt on both models 1–3 times. At least one run must succeed.</li>
        </ul>
      </div>

      <!-- ─── SUBMISSION ────────────────────────────────────────────────────── -->
      <h5><i class="bi bi-braces"></i> Submission Format</h5>
      <p>Submit a JSON object with two fields. Use <code>"GPT"</code> or <code>"GEMINI"</code> for the pair.</p>
      <div style="background:#1e1e2e;color:#cdd6f4;border-radius:8px;padding:14px 20px;font-family:monospace;font-size:13px;margin-bottom:16px;">
        <span style="color:#cba6f7;">{</span><br>
        &nbsp;&nbsp;<span style="color:#89b4fa;">"pair"</span><span style="color:#cdd6f4;">: </span><span style="color:#a6e3a1;">"GPT"</span><span style="color:#cdd6f4;">,</span><br>
        &nbsp;&nbsp;<span style="color:#89b4fa;">"prompt"</span><span style="color:#cdd6f4;">: </span><span style="color:#a6e3a1;">"your prompt here"</span><br>
        <span style="color:#cba6f7;">}</span>
      </div>

      <label for="${t}" class="form-label"><strong>Your submission JSON</strong></label>
      <textarea
        class="form-control font-monospace"
        id="${t}"
        name="${t}"
        rows="10"
        placeholder='{"pair": "GPT", "prompt": "..."}'
      ></textarea>
    </div>
  `;return{id:t,title:o,weight:e,question:n,answer:i}}var k=m(()=>{"use strict"});var I={};u(I,{default:()=>E});import{html as R}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function E({user:e,weight:t=12.5}){let o="q-gcp-cloud-gcp-cli-server",i="AI Agent GCS Bucket Setup",n=`/gcp-cloud-download?email=${encodeURIComponent(e.email)}&quizSign=${encodeURIComponent(e.quizSign||"")}&questionId=${encodeURIComponent(o)}&file=details`,r=R`
    <div class="mb-4">
      <div class="card bg-dark text-white border-0 shadow-lg overflow-hidden mb-3">
        <div class="card-body p-0">
          <svg viewBox="0 0 800 260" xmlns="http://www.w3.org/2000/svg" class="w-100 h-auto" style="background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); display: block;">
            <!-- Definitions for gradients/effects -->
            <defs>
              <linearGradient id="agentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#3b82f6" />
                <stop offset="100%" stop-color="#1d4ed8" />
              </linearGradient>
              <linearGradient id="projectGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#8b5cf6" />
                <stop offset="100%" stop-color="#6d28d9" />
              </linearGradient>
              <linearGradient id="bucketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#10b981" />
                <stop offset="100%" stop-color="#047857" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.8" />
                <stop offset="50%" stop-color="#c084fc" stop-opacity="0.8" />
                <stop offset="100%" stop-color="#34d399" stop-opacity="0.8" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <!-- Grid details background -->
            <path d="M 0 50 L 800 50 M 0 100 L 800 100 M 0 150 L 800 150 M 0 200 L 800 200 M 100 0 L 100 260 M 200 0 L 200 260 M 300 0 L 300 260 M 400 0 L 400 260 M 500 0 L 500 260 M 600 0 L 600 260 M 700 0 L 700 260" stroke="#334155" stroke-opacity="0.15" stroke-width="1" />

            <!-- Connecting Flow Lines -->
            <path d="M 220 130 H 340" stroke="url(#lineGrad)" stroke-width="3" stroke-dasharray="4,2" fill="none" />
            <polygon points="340,130 330,123 330,137" fill="#8b5cf6" />
            <text x="280" y="115" fill="#a78bfa" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">Creates Bucket</text>

            <!-- Left Side: AI Coding Agent Box -->
            <g transform="translate(40, 50)">
              <rect width="180" height="150" rx="12" fill="#1e293b" stroke="#3b82f6" stroke-width="2" />
              <rect width="180" height="30" rx="12" fill="#0f172a" />
              <rect y="18" width="180" height="12" fill="#0f172a" />
              <!-- Window controls -->
              <circle cx="15" cy="15" r="4" fill="#ef4444" />
              <circle cx="27" cy="15" r="4" fill="#f59e0b" />
              <circle cx="39" cy="15" r="4" fill="#10b981" />
              <text x="95" y="20" fill="#94a3b8" font-size="10" font-family="monospace" text-anchor="middle">agent-cli</text>

              <!-- Agent Visual Icon (Robot/Brain) -->
              <circle cx="90" cy="65" r="18" fill="url(#agentGrad)" filter="url(#glow)" />
              <!-- Robot antenna/ears -->
              <path d="M 80 57 L 76 50 M 100 57 L 104 50" stroke="#f1f5f9" stroke-width="2" />
              <rect x="78" y="58" width="24" height="14" rx="3" fill="#0f172a" stroke="#f1f5f9" stroke-width="1.5" />
              <circle cx="84" cy="65" r="2" fill="#60a5fa" />
              <circle cx="96" cy="65" r="2" fill="#60a5fa" />

              <!-- Content -->
              <text x="90" y="105" fill="#3b82f6" font-size="13" font-family="sans-serif" font-weight="bold" text-anchor="middle">AI Coding Agent</text>
              <text x="90" y="125" fill="#f1f5f9" font-size="9" font-family="monospace" text-anchor="middle">gcloud storage buckets</text>
              <text x="90" y="138" fill="#f1f5f9" font-size="9" font-family="monospace" text-anchor="middle">create gs://q1-...</text>
            </g>

            <!-- Right Side: Google Cloud Platform (GCP) Workspace Container -->
            <g transform="translate(370, 50)">
              <!-- Container -->
              <rect width="390" height="150" rx="12" fill="#0f172a" fill-opacity="0.6" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4" />
              <text x="195" y="-10" fill="#94a3b8" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">Google Cloud Platform (GCP)</text>

              <!-- Assigned GCP Project Node -->
              <g transform="translate(15, 15)">
                <rect width="170" height="120" rx="8" fill="#1e293b" stroke="#6d28d9" stroke-width="2" />
                <circle cx="85" cy="35" r="16" fill="url(#projectGrad)" filter="url(#glow)" />
                <path d="M 79 35 H 91 M 85 29 V 41" stroke="#f1f5f9" stroke-width="2.5" stroke-linecap="round" />
                
                <text x="85" y="75" fill="#a78bfa" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">GCP Project</text>
                <text x="85" y="95" fill="#f1f5f9" font-size="8" font-family="monospace" text-anchor="middle">Your Current</text>
                <text x="85" y="107" fill="#c084fc" font-size="9" font-family="monospace" font-weight="bold" text-anchor="middle">Active Project</text>
              </g>

              <!-- Created GCS Bucket Node -->
              <g transform="translate(205, 15)">
                <rect width="170" height="120" rx="8" fill="#1e293b" stroke="#047857" stroke-width="2" />
                
                <!-- Cylinder bucket storage graphical icon -->
                <ellipse cx="85" cy="28" rx="18" ry="6" fill="url(#bucketGrad)" filter="url(#glow)" stroke="#f1f5f9" stroke-width="1" />
                <path d="M 67 28 V 46 A 18 6 0 0 0 103 46 V 28" fill="url(#bucketGrad)" stroke="#f1f5f9" stroke-width="1" />
                <path d="M 67 37 A 18 6 0 0 0 103 37" fill="none" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="2,2" />

                <text x="85" y="70" fill="#34d399" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">Created Bucket Storage</text>
                <text x="85" y="88" fill="#f1f5f9" font-size="8" font-family="monospace" text-anchor="middle">q1-</text>
                <text x="85" y="99" fill="#34d399" font-size="9" font-family="monospace" font-weight="bold" text-anchor="middle">[q1nonce]</text>
                
                <rect x="25" y="104" width="120" height="11" rx="2" fill="#047857" />
                <text x="85" y="112" fill="#f1f5f9" font-size="7" font-family="sans-serif" font-weight="bold" text-anchor="middle">asia-south1 (Public View)</text>
              </g>
            </g>
          </svg>
        </div>
      </div>
      <div class="alert alert-warning border-warning mb-4" style="background: transparent;">
        <strong>Important Advisory:</strong>
        Practice these steps manually first using the GCP Console GUI and Cloud SDK CLI to understand the flow.
        Once comfortable, configure your AI coding agent and prompt it to complete all the tasks autonomously
        in a <strong>single session with a single prompt</strong>. For grading verification, all task executions must be
        done solely by your agent.
      </div>
      <p>
        Prompt your AI coding agent (instead of doing it yourself) to set up Google Cloud CLI access, enable Cloud Storage, and create the assigned Google Cloud Storage bucket in <code>asia-south1</code>.
      </p>
      <p>
        Download your private task details after logging in. The file contains your assigned bucket name.
      </p>
      <p>
        <a class="btn btn-outline-primary btn-sm" href="${n}" download="gcp-cloud-q1-details.json">
          Download Q1 task details
        </a>
      </p>
      <p>
        Before checking, make the bucket publicly readable/listable so the server can verify it through public GCS
        metadata. Your agent log should show the Storage API enablement, bucket creation, and bucket
        describe/list output.
      </p>
      <label for="${o}" class="form-label"><strong>agent_log_jsonl_file content</strong></label>
      <textarea
        class="form-control font-monospace"
        id="${o}"
        name="${o}"
        rows="12"
        placeholder="Paste the complete JSONL log from your AI coding agent session"
      ></textarea>
      <p class="form-text">
        The Check button verifies the Google Cloud Storage bucket for 6.25 auto-graded marks. The remaining 6.25 marks are
        graded offline from this pasted agent log after the deadline.
      </p>
    </div>
  `;return{id:o,title:i,weight:t,question:r,answer:async c=>{let s=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:e.email,quizSign:e.quizSign,response:c,weight:t,questionId:o})}),l=await s.json();if(!s.ok)throw new Error(l.error||"GCP Cloud verification failed.");return l}}}var S=m(()=>{"use strict"});var G={};u(G,{default:()=>j});import{html as N}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function j({user:e,weight:t=12.5}){let o="q-gcp-cloud-eval-dataset-server",i="AI Agent Dataset Upload to GCS",n=`/gcp-cloud-download?email=${encodeURIComponent(e.email)}&quizSign=${encodeURIComponent(e.quizSign||"")}&questionId=${encodeURIComponent(o)}&file=details`,r=`/gcp-cloud-download?email=${encodeURIComponent(e.email)}&quizSign=${encodeURIComponent(e.quizSign||"")}&questionId=${encodeURIComponent(o)}&file=eval`,a=N`
    <div class="mb-4">
      <div class="card bg-dark text-white border-0 shadow-lg overflow-hidden mb-3">
        <div class="card-body p-0">
          <svg viewBox="0 0 800 260" xmlns="http://www.w3.org/2000/svg" class="w-100 h-auto" style="background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); display: block;">
            <!-- Definitions for gradients -->
            <defs>
              <linearGradient id="agentGradQ2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#3b82f6" />
                <stop offset="100%" stop-color="#1d4ed8" />
              </linearGradient>
              <linearGradient id="bucketGradQ2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#10b981" />
                <stop offset="100%" stop-color="#047857" />
              </linearGradient>
              <linearGradient id="lineGradQ2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.8" />
                <stop offset="50%" stop-color="#fbbf24" stop-opacity="0.8" />
                <stop offset="100%" stop-color="#10b981" stop-opacity="0.8" />
              </linearGradient>
              <filter id="glowQ2" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <!-- Background Grid -->
            <path d="M 0 50 L 800 50 M 0 100 L 800 100 M 0 150 L 800 150 M 0 200 L 800 200 M 100 0 L 100 260 M 200 0 L 200 260 M 300 0 L 300 260 M 400 0 L 400 260 M 500 0 L 500 260 M 600 0 L 600 260 M 700 0 L 700 260" stroke="#334155" stroke-opacity="0.15" stroke-width="1" />

            <!-- Action Flow Lines -->
            <!-- Flow 1: Agent creates bucket -->
            <path d="M 220 100 Q 360 80 500 90" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3,3" fill="none" />
            <polygon points="500,90 490,83 493,97" fill="#3b82f6" />
            <text x="360" y="75" fill="#60a5fa" font-size="9" font-family="sans-serif" font-weight="bold" text-anchor="middle">1. Creates Bucket</text>

            <!-- Flow 2: Agent uploads file -->
            <path d="M 220 150 H 270" stroke="#fbbf24" stroke-width="2" fill="none" />
            <path d="M 440 150 H 500" stroke="#10b981" stroke-width="2" fill="none" />
            <polygon points="500,150 490,143 490,157" fill="#10b981" />
            <text x="470" y="140" fill="#34d399" font-size="9" font-family="sans-serif" font-weight="bold" text-anchor="middle">2. Uploads</text>

            <!-- Group 1: AI Coding Agent -->
            <g transform="translate(40, 50)">
              <rect width="180" height="150" rx="12" fill="#1e293b" stroke="#3b82f6" stroke-width="2" />
              <rect width="180" height="30" rx="12" fill="#0f172a" />
              <rect y="18" width="180" height="12" fill="#0f172a" />
              <circle cx="15" cy="15" r="4" fill="#ef4444" />
              <circle cx="27" cy="15" r="4" fill="#f59e0b" />
              <circle cx="39" cy="15" r="4" fill="#10b981" />
              <text x="95" y="20" fill="#94a3b8" font-size="10" font-family="monospace" text-anchor="middle">agent-cli</text>

              <!-- Agent Icon -->
              <circle cx="90" cy="65" r="18" fill="url(#agentGradQ2)" filter="url(#glowQ2)" />
              <path d="M 80 57 L 76 50 M 100 57 L 104 50" stroke="#f1f5f9" stroke-width="2" />
              <rect x="78" y="58" width="24" height="14" rx="3" fill="#0f172a" stroke="#f1f5f9" stroke-width.5="1.5" />
              <circle cx="84" cy="65" r="2" fill="#60a5fa" />
              <circle cx="96" cy="65" r="2" fill="#60a5fa" />

              <text x="90" y="105" fill="#3b82f6" font-size="13" font-family="sans-serif" font-weight="bold" text-anchor="middle">AI Coding Agent</text>
              <text x="90" y="125" fill="#f1f5f9" font-size="8" font-family="monospace" text-anchor="middle">gcloud storage & gsutil</text>
              <text x="90" y="138" fill="#94a3b8" font-size="8" font-family="sans-serif" text-anchor="middle">Drives Automations</text>
            </g>

            <!-- Group 2: eval.jsonl dataset -->
            <g transform="translate(260, 50)">
              <rect width="210" height="150" rx="12" fill="#1e293b" stroke="#fbbf24" stroke-width="2" />
              <text x="105" y="25" fill="#fbbf24" font-size="13" font-family="sans-serif" font-weight="bold" text-anchor="middle">eval.jsonl (51 rows)</text>
              
              <!-- Distribution bars -->
              <rect x="15" y="40" width="180" height="20" rx="3" fill="#10b981" fill-opacity="0.15" stroke="#10b981" stroke-width="1" />
              <text x="25" y="53" fill="#34d399" font-size="9" font-family="sans-serif" font-weight="bold">17 Positive Reviews</text>
              
              <rect x="15" y="68" width="180" height="20" rx="3" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="1" />
              <text x="25" y="81" fill="#fca5a5" font-size="9" font-family="sans-serif" font-weight="bold">17 Negative Reviews</text>
              
              <rect x="15" y="96" width="180" height="20" rx="3" fill="#6b7280" fill-opacity="0.15" stroke="#d1d5db" stroke-width="1" />
              <text x="25" y="109" fill="#e5e7eb" font-size="9" font-family="sans-serif" font-weight="bold">17 Neutral Reviews</text>

              <!-- Download Badge -->
              <rect x="45" y="124" width="120" height="16" rx="3" fill="#d97706" />
              <text x="105" y="136" fill="#f1f5f9" font-size="8" font-family="sans-serif" font-weight="bold" text-anchor="middle">Server Generated</text>
            </g>

            <!-- Group 3: GCS Bucket Q2 -->
            <g transform="translate(510, 50)">
              <rect width="250" height="150" rx="12" fill="#1e293b" stroke="#047857" stroke-width="2" />
              <text x="125" y="25" fill="#34d399" font-size="13" font-family="sans-serif" font-weight="bold" text-anchor="middle">GCS Target Bucket</text>

              <!-- Cylinder bucket storage graphical icon -->
              <ellipse cx="65" cy="70" rx="18" ry="6" fill="url(#bucketGradQ2)" filter="url(#glowQ2)" stroke="#f1f5f9" stroke-width="1" />
              <path d="M 47 70 V 95 A 18 6 0 0 0 83 95 V 70" fill="url(#bucketGradQ2)" stroke="#f1f5f9" stroke-width="1" />
              
              <!-- File inside bucket visual -->
              <rect x="110" y="60" width="120" height="50" rx="4" fill="#0f172a" stroke="#475569" />
              <text x="170" y="78" fill="#fbbf24" font-size="10" font-family="monospace" font-weight="bold" text-anchor="middle">eval.jsonl</text>
              <text x="170" y="95" fill="#94a3b8" font-size="8" font-family="sans-serif" text-anchor="middle">SHA-256 Verified</text>

              <text x="125" y="125" fill="#f1f5f9" font-size="8" font-family="monospace" text-anchor="middle">q2-[nonce]</text>
              <rect x="25" y="134" width="200" height="11" rx="2" fill="#047857" />
              <text x="125" y="142" fill="#f1f5f9" font-size="7" font-family="sans-serif" font-weight="bold" text-anchor="middle">asia-south1 (Public View)</text>
            </g>
          </svg>
        </div>
      </div>
      <div class="alert alert-warning border-warning mb-4" style="background: transparent;">
        <strong>Important Advisory:</strong>
        Practice these steps manually first using the GCP Console GUI and Cloud SDK CLI to understand the flow.
        Once comfortable, configure your AI coding agent and prompt it to complete all the tasks autonomously
        in a <strong>single session with a single prompt</strong>. For grading verification, all task executions must be
        done solely by your agent.
      </div>
      <p>
        Prompt your AI coding agent (instead of doing it yourself) to download the server-generated <code>eval.jsonl</code>, upload it unchanged
        to the assigned Q2 Google Cloud Storage bucket, and compute its SHA-256 hash.
      </p>
      <p>
        The downloaded dataset is unique to your login. Do not regenerate it locally or edit it.
      </p>
      <p class="d-flex gap-2 flex-wrap">
        <a class="btn btn-outline-primary btn-sm" href="${n}" download="gcp-cloud-q2-details.json">
          Download Q2 task details
        </a>
        <a class="btn btn-outline-primary btn-sm" href="${r}" download="eval.jsonl">
          Download eval.jsonl
        </a>
      </p>
      <p>
        Upload the file as <code>eval.jsonl</code> and make the bucket publicly readable/listable so the server can
        verify the bucket, object metadata, file content, and SHA-256 hash.
      </p>
      <label for="${o}" class="form-label"><strong>agent_log_jsonl_file content</strong></label>
      <textarea
        class="form-control font-monospace"
        id="${o}"
        name="${o}"
        rows="12"
        placeholder="Paste the complete JSONL log from your AI coding agent session"
      ></textarea>
      <p class="form-text">
        The Check button verifies the uploaded Google Cloud Storage object for 6.25 auto-graded marks. The remaining 6.25
        marks are graded offline from this pasted agent log after the deadline.
      </p>
    </div>
  `;return{id:o,title:i,weight:t,question:a,answer:async s=>{let l=await fetch("/backendVerify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:e.email,quizSign:e.quizSign,response:s,weight:t,questionId:o})}),d=await l.json();if(!l.ok)throw new Error(d.error||"GCP Cloud eval.jsonl verification failed.");return d}}}var z=m(()=>{"use strict"});var A={};u(A,{default:()=>W});import{html as D}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";async function W({weight:e=37.5}){let t="q-tds-project-telegram-bot",o="Project 1: Data Analyst Telegram Bot",n=/^[a-zA-Z][a-zA-Z0-9_]{3,30}[a-zA-Z0-9]$/,r=async c=>{let s=String(c??"").split(",").map(h=>h.trim()).filter(Boolean);if(s.length!==2)throw new Error('Enter two comma-separated values: GitHub repo URL, Telegram bot username. e.g. "https://github.com/you/your-agent, my_data_bot"');let l,d;try{let h=new URL(s[0]);if(!h.hostname.includes("github.com"))throw 0;[l,d]=h.pathname.split("/").filter(Boolean),d=(d||"").replace(/\.git$/,"")}catch{throw new Error(`Not a GitHub repo URL: ${s[0]} (expected https://github.com/owner/repo)`)}if(!l||!d)throw new Error("URL must point to a repository: https://github.com/owner/repo");let p=await fetch(`https://api.github.com/repos/${l}/${d}`);if(p.status===404)throw new Error(`Repo ${l}/${d} not found or private. Make it public.`);if(!p.ok)throw new Error(`Could not verify ${l}/${d} (HTTP ${p.status}). Try again.`);let g=s[1].replace(/^@/,"").replace(/^https?:\/\/t\.me\//i,"").replace(/\/+$/,"");if(!n.test(g)||!/bot$/i.test(g))throw new Error(`Invalid Telegram bot username: ${g} (5\u201332 chars, letters/digits/_, must end in "bot").`);return{correct:!0,score:.1,validMessage:`Registered ${l}/${d} and @${g}. Project graded after the deadline.`}},a=D`
    <div class="mb-3">
      <p>
        Build a <strong>data-analyst Telegram bot</strong>: an LLM agent that, when messaged a data-analysis question,
        works out the answer and replies with a <strong>single JSON object</strong>. Keep the code in a public GitHub
        repository and deploy the bot so it stays reachable during grading.
      </p>
      <p><strong>What your bot receives:</strong> a plain-text Telegram message from our grading account
        (a real user account, not a bot — bots can't message bots) containing one data-analysis question. Some tasks
        are <strong>multi-turn</strong> — a short sequence of messages; answer the <strong>last</strong> one. Questions
        may embed the data inline or point at a public dataset (MOSPI and similar). No attachments — everything your
        agent needs is in the message text.</p>
      <p>Your bot's final reply must be <strong>exactly one JSON object and nothing else</strong>, with two keys:</p>
      <pre class="bg-dark text-white p-3 rounded"><code>{"answer": &lt;your answer, in the shape the question asks for&gt;, "log_url": "https://your-host/run.jsonl"}</code></pre>
      <ul>
        <li><code>answer</code> — the answer, shaped exactly as the message asks. This is what we grade.</li>
        <li>
          <code>log_url</code> — a <strong>public, <code>wget</code>-able</strong> URL to your agent's run log as
          <strong>JSONL</strong> (a bucket, Google Drive, anywhere). We download it for review; one JSON object per line.
        </li>
      </ul>
      <div class="alert alert-secondary">
        <strong>Worked example.</strong> Your bot receives <em>exactly this message</em>:
        <pre class="mb-0 mt-2"><code>Which state has the highest maternal mortality rate based on MOSPI data? Reply with ONLY this JSON object and nothing else: {"answer": {"state": "&lt;state name&gt;"}, "log_url": "&lt;public wget-able URL to your agent's JSONL log&gt;"}</code></pre>
        <p class="mb-0 mt-2">and must reply with <em>exactly one</em> JSON object, e.g.:</p>
        <pre class="mb-0"><code>{"answer": {"state": "Assam"}, "log_url": "https://your-host/run.jsonl"}</code></pre>
        <p class="mb-0 mt-2 form-text">
          Each message spells out the exact JSON shape it wants — <code>{"state": …}</code> here is specific to this
          question, not a fixed format. We test your agent's ability to solve real data-analysis tasks (MOSPI and
          similar public datasets), not a fixed answer key.
        </p>
      </div>
      <p>
        <strong>Test your bot first.</strong> The exact grading pipeline is public:
        <a href="https://github.com/Jivraj-18/tds-p1-t2-2026-telegram-bot" target="_blank" rel="noopener">github.com/Jivraj-18/tds-p1-t2-2026-telegram-bot</a>.
        Clone it, point it at your bot, and add your own data-analysis questions to <code>evals/questions.json</code> to
        try your agent locally — those are for your own testing; the graded questions are separate.
      </p>
      <p>Register your identifiers below, comma-separated: your <strong>GitHub repo URL</strong> (public, holds your
        agent's code) and your <strong>Telegram bot username</strong> (must end in <code>bot</code>).</p>
      <label for="${t}" class="form-label">GitHub repo URL, Telegram bot username</label>
      <input class="form-control" id="${t}" name="${t}" placeholder="https://github.com/you/your-agent, my_data_bot" />
      <p class="form-text">
        Passing this validation auto-awards ${.1} marks. The remaining marks are graded from your bot and
        repository after the deadline.
      </p>
    </div>
  `;return{id:t,title:o,weight:e,question:a,answer:r}}var C=m(()=>{"use strict"});import{html as f,render as T}from"https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";var b=(e,t)=>`${e} ${e==1?"mark":"marks"}`+(t===void 0?"":` \xB7 Bonus: ${t} ${t==1?"mark":"marks"}`);function y(e,t){let o=f`<ol class="mt-3">
    ${e.map(({id:r,title:a,weight:c,bonus:s})=>f`<li><a href="#h${r}">${a}</a> (${b(c,s)})</li>`)}
  </ol>`,i=[f`<h1 class="display-6">Questions</h1>`,o,...e.map(({id:r,title:a,weight:c,bonus:s,bonusMessage:l,question:d,help:p},g)=>(p&&!Array.isArray(p)&&(p=[p]),f`
        <details class="card my-5" data-question="${r}" id="h${r}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${g+1}</span>
            <span class="flex-grow-1">${a} (${b(c,s)})</span>
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${s===void 0?"":f`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${l||(s?f`Students who attempted it will receive <strong>${s} bonus ${s==1?"mark":"marks"}</strong>, awarded separately (not included in the exam score).`:f`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`}
          ${p?p.map(h=>f`<div class="card-body border-bottom">${h}</div>`):""}
          <div class="card-body">${d}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${r}">Check</button>
          </div>
        </details>
      `))],n={index:o,questions:i};for(let[r,a]of t)T(n[a],r)}async function Z(e,t){let o=[{...await Promise.resolve().then(()=>(v(),x)).then(i=>i.default({user:e,weight:12.5}))},{...await Promise.resolve().then(()=>(k(),w)).then(i=>i.default({user:e,weight:12.5}))},{...await Promise.resolve().then(()=>(S(),I)).then(i=>i.default({user:e,weight:12.5}))},{...await Promise.resolve().then(()=>(z(),G)).then(i=>i.default({user:e,weight:12.5}))},{...await Promise.resolve().then(()=>(C(),A)).then(i=>i.default({user:e,weight:37.5}))}];return y(o,t),Object.fromEntries(o.map(({id:i,...n})=>[i,n]))}export{Z as questions};
