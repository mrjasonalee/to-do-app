(function () {
  'use strict';

  const STORAGE_KEY = 'cmc_blueprint_inputs_v1';
  const HUSTLES = {
    freelance_service: { label: 'Freelance Service (design/web/social media)', short: 'Freelance Service', whyFit: [
      { tags: ['design', 'coding'], text: 'Your technical and creative skills map directly to client services people already pay for.' },
      { tags: ['budget_$0'], text: 'You can start with a portfolio sample and outreach instead of spending on inventory or ads.' },
      { tags: ['time_low'], text: 'Service work can be done in focused blocks and sold as clear deliverables.' },
      { tags: ['default'], text: 'Freelancing lets you learn by doing, collect testimonials quickly, and improve pricing over time.' }
    ], days: [
      { goal: 'Pick one offer and niche', tasks: ['Choose a single offer (logo package, landing page cleanup, social content bundle).', 'Pick one niche you understand or can research fast.', 'Write a one-sentence transformation statement.'], deliverable: 'Offer statement + niche decision.' },
      { goal: 'Create a mini proof portfolio', tasks: ['Build one sample before/after asset or mock project.', 'Document your process in 4 bullets.', 'Set up a simple portfolio page in Notion or Google Drive.'], deliverable: 'One proof sample + portfolio link.' },
      { goal: 'Build outreach list', tasks: ['Find 25 prospects using Instagram, Google Maps, LinkedIn, or job boards.', 'Record business name, contact, and one personalized note.', 'Prioritize businesses with obvious improvement needs.'], deliverable: '25-lead outreach sheet.' },
      { goal: 'Send first outreach wave', tasks: ['Send 15 targeted messages using the script.', 'Mention one specific issue you noticed.', 'Invite a 10-minute call or async audit.'], deliverable: '15 messages sent + response tracker.' },
      { goal: 'Follow up and handle objections', tasks: ['Send follow-up #1 to non-responders.', 'Reply quickly to interested prospects.', 'Offer a starter package with fast turnaround.'], deliverable: 'At least 3 active conversations.' },
      { goal: 'Close first paid task', tasks: ['Share a concise scope and fixed starter price.', 'Use a simple payment link or invoice.', 'Deliver a small quick-win outcome within 24–48 hours.'], deliverable: 'First paid project or trial commitment.' },
      { goal: 'Collect proof and systemize', tasks: ['Ask for a testimonial immediately after delivery.', 'Create one reusable SOP/checklist.', 'Plan next week with a repeatable outreach schedule.'], deliverable: 'Testimonial request + repeatable weekly workflow.' }
    ], tools: { setup: ['Notion', 'Google Drive'], creation: ['Canva', 'Figma'], outreach: ['Gmail', 'LinkedIn'], organization: ['Google Sheets', 'Trello'] } },
    affiliate_content: { label: 'Affiliate Marketing + Content', short: 'Affiliate + Content', whyFit: [{ tags: ['writing', 'research'], text: 'Your writing and research strengths are ideal for trust-based recommendation content.' }, { tags: ['camera_low'], text: 'You can publish faceless articles, newsletters, and voice-over screen recordings.' }, { tags: ['default'], text: 'Affiliate content compounds over time and can become a low-maintenance monthly asset.' }], tools: { setup: ['Beehiiv', 'WordPress'], creation: ['Canva', 'CapCut'], outreach: ['Reddit', 'Pinterest'], organization: ['Notion', 'Google Sheets'] } },
    digital_products: { label: 'Digital Products (templates, guides, planners)', short: 'Digital Products', whyFit: [{ tags: ['design', 'writing', 'organization'], text: 'You can package knowledge into templates and guides people buy repeatedly.' }, { tags: ['time_low'], text: 'Digital products can be built in short sessions and improved weekly.' }, { tags: ['default'], text: 'No physical inventory keeps risk low while allowing repeat sales.' }], tools: { setup: ['Gumroad', 'Payhip'], creation: ['Canva', 'Google Docs'], outreach: ['TikTok', 'Pinterest'], organization: ['Notion', 'Airtable'] } },
    ai_automation: { label: 'AI Automation for Small Businesses', short: 'AI Automation for SMB', whyFit: [{ tags: ['coding', 'local_business'], text: 'You can solve local business bottlenecks with automations they can feel immediately.' }, { tags: ['budget_$0'], text: 'You can begin with audit + setup offers that require time more than cash.' }, { tags: ['default'], text: 'Businesses pay for saved time and faster follow-up, making this offer highly practical.' }], tools: { setup: ['Zapier', 'Make'], creation: ['Google Apps Script', 'Loom'], outreach: ['Email', 'LinkedIn'], organization: ['ClickUp', 'Sheets'] } },
    ugc_short_form: { label: 'UGC / Short-Form Content Creation', short: 'UGC / Short-Form', whyFit: [{ tags: ['video_editing', 'camera_high'], text: 'Your comfort on camera and editing ability fit brand-style content creation.' }, { tags: ['camera_low'], text: 'You can still produce faceless UGC using voice-over, product shots, and screen captures.' }, { tags: ['default'], text: 'Short-form content gives quick feedback and can convert to recurring retainers.' }], tools: { setup: ['TikTok', 'Instagram'], creation: ['CapCut', 'VN'], outreach: ['Aspire', 'Email'], organization: ['Notion', 'Drive'] } },
    local_lead_gen: { label: 'Local Lead Gen (rank-and-rent / service leads)', short: 'Local Lead Gen', whyFit: [{ tags: ['local_business'], text: 'You are aligned with local business needs where lead quality matters more than flashy branding.' }, { tags: ['sales', 'customer_service'], text: 'Your communication skills help convert outreach into lead partnerships.' }, { tags: ['default'], text: 'Local lead gen can start manually and mature into recurring monthly revenue.' }], tools: { setup: ['Google Business Profile', 'Carrd'], creation: ['Canva', 'Google Docs'], outreach: ['Cold Email', 'Phone'], organization: ['HubSpot Free', 'Sheets'] } },
    appointment_setting: { label: 'Remote Appointment Setting / Sales', short: 'Appointment Setting / Sales', whyFit: [{ tags: ['sales', 'customer_service'], text: 'Your strengths align with qualification, objection handling, and follow-up conversations.' }, { tags: ['budget_$0'], text: 'This hustle starts with outreach and skill, not tools or ad spend.' }, { tags: ['default'], text: 'Appointment setting builds high-value communication skills while earning commissions or retainers.' }], tools: { setup: ['LinkedIn', 'Apollo Free'], creation: ['Google Docs', 'Loom'], outreach: ['Gmail', 'Instagram DMs'], organization: ['Pipedrive Free', 'Sheets'] } },
    pod_content: { label: 'Print-on-Demand + Content', short: 'Print-on-Demand + Content', whyFit: [{ tags: ['design'], text: 'Design ability improves product quality and niche relevance quickly.' }, { tags: ['gaming', 'fitness', 'travel'], text: 'Your interests can become niche collections and content themes.' }, { tags: ['default'], text: 'POD keeps operations simple while content drives organic traffic over time.' }], tools: { setup: ['Printful', 'Etsy'], creation: ['Canva', 'Kittl'], outreach: ['Pinterest', 'Instagram'], organization: ['Notion', 'Sheets'] } }
  };

  const SHARED = { scripts: { dm: 'Hey [Name] — quick note after checking your page. I noticed [specific issue]. I help [niche] improve [result] with a simple [offer]. Want me to send a 2-minute breakdown?', email: 'Subject: Quick win for [Business Name]\n\nHi [Name],\nI recorded a short idea for improving [area]. Based on what I saw, you could likely improve [result] in 7–14 days with a focused setup. If useful, I can handle the first version for a starter rate. Open to a quick chat this week?', pitch: 'I help [target audience] get [specific outcome] through [your offer]. We start with a small first sprint so you see results before any bigger commitment.', followups: ['Just bumping this in case it got buried — want the quick audit?', 'No pressure either way. If this is not a priority, I can follow up next month.', 'I put together one actionable idea for your business. Want me to send it?', 'If timing is off, I can share a low-cost starter version.', 'Closing the loop here. Should I keep this open or pause for now?'] }, mistakes: [{ m: 'Trying to offer too many services at once.', f: 'Pick one core offer for 14 days before expanding.' }, { m: 'Skipping daily outreach because it feels uncomfortable.', f: 'Use a fixed minimum: 10 messages/day regardless of mood.' }, { m: 'Overbuilding branding before getting market feedback.', f: 'Ship a basic profile and improve only after real conversations.' }, { m: 'No tracking system for leads and follow-ups.', f: 'Use a simple sheet with status, next action, and date.' }, { m: 'Quitting after early rejection.', f: 'Treat the first 50 contacts as research, not failure.' }], scale: ['Standardize your onboarding and delivery checklist so work quality stays consistent.', 'Increase price after each 2–3 wins and add one clear upsell tied to results.', 'Build a weekly referral loop: ask happy clients for one intro and one testimonial.'] };

  const ORDER = ['freelance_service', 'affiliate_content', 'digital_products', 'ai_automation', 'ugc_short_form', 'local_lead_gen', 'appointment_setting', 'pod_content'];
  const TIME_MAP = { '1–3 hrs': { day: '20–30 min/day', band: 'low' }, '4–6 hrs': { day: '35–50 min/day', band: 'medium' }, '7–10 hrs': { day: '60–90 min/day', band: 'high' }, '10+ hrs': { day: '90–120 min/day', band: 'high' } };

  const STYLE = `
  :host{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--cmc-text,#1d2433)}
  .cmc-card{border:1px solid #dbe2ef;border-radius:14px;padding:16px;background:var(--cmc-bg,#fff)}
  .cmc-dark .cmc-card{background:#0f172a;color:#e2e8f0;border-color:#334155}
  h2,h3{margin:8px 0}.cmc-row{display:grid;gap:10px}.cmc-2{grid-template-columns:1fr 1fr}
  @media(max-width:760px){.cmc-2{grid-template-columns:1fr}}
  label{font-size:13px;font-weight:600} input,select,button,textarea{font:inherit}
  input,select{width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;background:#fff}
  .cmc-dark input,.cmc-dark select,.cmc-dark textarea{background:#0b1220;color:#e2e8f0;border-color:#475569}
  .checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
  .checks label{font-weight:500;display:flex;gap:6px;align-items:center}
  .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
  button{padding:9px 12px;border-radius:8px;border:1px solid #94a3b8;background:#f8fafc;cursor:pointer}
  .primary{background:#0f766e;color:#fff;border-color:#0f766e}.danger{background:#fff1f2;border-color:#fda4af}
  .progress{height:8px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-bottom:12px}
  .bar{height:100%;background:#0f766e}.error{color:#b91c1c;font-size:13px;margin-top:6px}
  pre{white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:10px;border:1px solid #e2e8f0;max-height:480px;overflow:auto}
  .cmc-dark pre{background:#111827;border-color:#334155}
  .muted{font-size:12px;color:#64748b}
  `;

  function sanitize(v) { return String(v || '').replace(/[<>`]/g, '').trim(); }
  function h(tag, props, text) { const el = document.createElement(tag); if (props) Object.keys(props).forEach((k) => el.setAttribute(k, props[k])); if (text != null) el.textContent = text; return el; }

  function rankHustles(inputs) {
    const scores = Object.fromEntries(ORDER.map((k) => [k, 50])); const add = (id, n) => { scores[id] += n; };
    if (inputs.camera_comfort === 'Low') add('ugc_short_form', -20); if (inputs.camera_comfort === 'High') add('ugc_short_form', 12);
    if (inputs.budget === '$0') { add('freelance_service', 12); add('appointment_setting', 12); add('affiliate_content', 8); add('pod_content', -6); }
    (inputs.skills || []).forEach((s) => { if (s === 'design' || s === 'coding') { add('freelance_service', 10); add('ai_automation', 8); } if (s === 'writing' || s === 'research') { add('affiliate_content', 10); add('digital_products', 8); } if (s === 'sales' || s === 'customer_service') { add('appointment_setting', 12); add('local_lead_gen', 6); } if (s === 'video_editing') add('ugc_short_form', 10); if (s === 'organization') add('digital_products', 6); });
    (inputs.interests || []).forEach((i) => { if (i === 'local_business') { add('local_lead_gen', 12); add('ai_automation', 10); } if (['gaming', 'fitness', 'beauty', 'travel'].includes(i)) { add('pod_content', 5); add('affiliate_content', 4); } if (i === 'tech') add('ai_automation', 7); if (i === 'finance') add('digital_products', 5); });
    if (inputs.skill_level === 'Beginner') { add('freelance_service', 4); add('appointment_setting', 4); add('ai_automation', -5); }
    if (inputs.work_style === 'Solo') { add('digital_products', 5); add('affiliate_content', 5); }
    if (inputs.work_style === 'Team') { add('appointment_setting', 4); add('ai_automation', 3); }
    return ORDER.map((id) => ({ id: id, score: scores[id], ...HUSTLES[id] })).sort((a, b) => b.score - a.score);
  }

  function generateBlueprint(inputs, options) {
    const ranked = rankHustles(inputs), primary = ranked[0], backups = ranked.slice(1, 3);
    const tagSet = new Set([...(inputs.skills || []), ...(inputs.interests || []), `budget_${inputs.budget.replace(/\s+/g, '')}`, `camera_${inputs.camera_comfort.toLowerCase()}`, TIME_MAP[inputs.time_per_week].band === 'low' ? 'time_low' : 'time_high', 'default']);
    const why = primary.whyFit.filter((x) => x.tags.some((t) => tagSet.has(t))).slice(0, 4).map((x) => x.text);
    const time = TIME_MAP[inputs.time_per_week].day;
    const plan = HUSTLES.freelance_service.days.map((d, i) => {
      const t = d.tasks.slice(0, 1);
      if (inputs.skill_level === 'Beginner') t.push('Minimum viable step: complete the simplest version before polishing quality.');
      if (['consistency', 'focus'].includes(inputs.biggest_challenge)) t.push('Habit prompt: 25-minute timer, short checklist, then mark complete.');
      t.push(`Primary hustle lens: adapt today\'s actions for ${primary.short.toLowerCase()}.`);
      if (inputs.camera_comfort === 'Low') t.push('Faceless option: use text, screen captures, or voice-over instead of on-camera delivery.');
      return { ...d, day: i + 1, tasks: t };
    });
    const tools = [['Setup', primary.tools.setup], ['Creation', primary.tools.creation], ['Outreach/Sales', primary.tools.outreach], ['Organization', primary.tools.organization]].flatMap(([g, arr]) => arr.slice(0, 1).map((item) => `${g}: ${item}`)).slice(0, 10);

    const namePart = sanitize(inputs.name) ? `${sanitize(inputs.name)}'s` : 'Your';
    let text = `${(options.brandName || 'Cash Money Culture')} — Hustle Blueprint Generator\n\nA) Title + Subtitle\n${namePart} 7-Day Hustle Blueprint\nA practical, beginner-friendly execution plan built from your inputs.\n\n`;
    text += `B) Quick Summary (3 bullets)\n- Primary path: ${primary.label}.\n- Daily commitment: ${time}.\n- Goal alignment: designed to move you toward ${inputs.income_goal} per month with realistic weekly habits.\n\n`;
    text += `C) Your Hustle Match (Primary + Why bullets + 2 Backups w/ 1–2 sentence rationale)\nPrimary: ${primary.label}\n`;
    why.forEach((line) => { text += `- ${line}\n`; });
    text += `Backup 1: ${backups[0].label} — Solid secondary path if you need flexibility.\n`;
    text += `Backup 2: ${backups[1].label} — Useful alternate path to test next.\n\n`;
    text += 'D) The 7-Day “First $100” Action Plan (Day 1–7; each day: Goal, Tasks, Time estimate, Output deliverable)\n';
    plan.forEach((d) => { text += `Day ${d.day}\nGoal: ${d.goal}\nTasks:\n`; d.tasks.forEach((t) => { text += `- ${t}\n`; }); text += `Time estimate: ${time}\nOutput deliverable: ${d.deliverable}\n\n`; });
    text += 'E) Tools & Resources (6–10 total, grouped)\n'; tools.forEach((tool) => { text += `- ${tool}\n`; });
    text += `\nF) Scripts & Templates (copy/paste)\nDM Template:\n${SHARED.scripts.dm}\n\nEmail Outreach Template:\n${SHARED.scripts.email}\n\nOffer Pitch (2–3 sentences):\n${SHARED.scripts.pitch}\n\nFollow-up Lines:\n`;
    SHARED.scripts.followups.forEach((f, idx) => { text += `${idx + 1}. ${f}\n`; });
    text += '\nG) Common Mistakes + Fixes (5)\n'; SHARED.mistakes.forEach((m, idx) => { text += `${idx + 1}. Mistake: ${m.m} Fix: ${m.f}\n`; });
    text += '\nH) Next Steps (3 to scale to $500–$1,000/month + invite to email list line without links)\n'; SHARED.scale.forEach((s, i) => { text += `${i + 1}. ${s}\n`; });
    text += 'Want weekly execution prompts and scripts? Join the Cash Money Culture email list.\n\n';
    text += 'I) Disclaimer (1–2 sentences: results vary, effort required, educational not financial advice)\nResults vary based on effort, market demand, skill development, and consistency over time. This blueprint is educational content, not financial advice, and you are responsible for your own business decisions.\n';
    return { text: LLM_POLISH(text, inputs, options), ranked };
  }

  function LLM_POLISH(text, _inputs, options) { if (!options || !options.enableLLMPolish) return text; return text; }

  function mount(target, options = {}) {
    const rootTarget = typeof target === 'string' ? document.querySelector(target) : target;
    if (!rootTarget) throw new Error('CMCBlueprint mount target not found.');
    const state = Object.assign({
      name: '', time_per_week: '', skill_level: '', skills: [], camera_comfort: '', budget: '', income_goal: '', work_style: '', interests: [], biggest_challenge: ''
    }, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    const root = rootTarget.attachShadow ? rootTarget.attachShadow({ mode: 'open' }) : rootTarget;

    const wrap = h('div'); wrap.className = options.theme === 'dark' ? 'cmc-dark' : '';
    const style = h('style'); style.textContent = STYLE; wrap.appendChild(style);
    const card = h('div'); card.className = 'cmc-card'; wrap.appendChild(card); root.appendChild(wrap);

    let step = 1; let blueprintText = '';

    const fields = {
      skills: ['design', 'writing', 'video_editing', 'sales', 'coding', 'customer_service', 'organization', 'research'],
      interests: ['tech', 'fitness', 'finance', 'travel', 'beauty', 'gaming', 'real_estate', 'local_business']
    };

    function render() {
      card.textContent = '';
      card.appendChild(h('h2', null, `${options.brandName || 'Cash Money Culture'} — Hustle Blueprint Generator`));
      const p = h('div', { class: 'progress' }); const b = h('div', { class: 'bar' }); b.style.width = `${(step / 4) * 100}%`; p.appendChild(b); card.appendChild(p);
      card.appendChild(h('p', { class: 'muted' }, `Step ${step} of 4`));
      if (step === 1) renderStep1(); else if (step === 2) renderStep2(); else if (step === 3) renderStep3(); else renderStep4();
    }

    function row2() { const r = h('div'); r.className = 'cmc-row cmc-2'; return r; }

    function selectField(label, name, optionsList, required) {
      const box = h('div'); const l = h('label', { for: name }, `${label}${required ? ' *' : ''}`); const sel = h('select', { id: name, name: name });
      sel.appendChild(h('option', { value: '' }, 'Select...'));
      optionsList.forEach((o) => { const opt = h('option', { value: o }, o); if (state[name] === o) opt.selected = true; sel.appendChild(opt); });
      sel.addEventListener('change', (e) => { state[name] = e.target.value; save(); });
      box.append(l, sel); return box;
    }

    function renderStep1() {
      const group = row2();
      const nameBox = h('div'); nameBox.append(h('label', { for: 'name' }, 'name (optional text)'), h('input', { id: 'name', value: state.name || '', placeholder: 'Your name' }));
      nameBox.querySelector('input').addEventListener('input', (e) => { state.name = sanitize(e.target.value); save(); });
      group.append(nameBox, selectField('time_per_week', 'time_per_week', ['1–3 hrs', '4–6 hrs', '7–10 hrs', '10+ hrs'], true));
      const g2 = row2(); g2.append(selectField('skill_level', 'skill_level', ['Beginner', 'Intermediate', 'Advanced'], true), selectField('camera_comfort', 'camera_comfort', ['Low', 'Medium', 'High'], true));
      card.append(group, g2, navButtons(validateStep1));
    }

    function makeChecks(key, max) {
      const box = h('div'); box.appendChild(h('label', null, `${key} (max ${max}) *`));
      const checks = h('div'); checks.className = 'checks';
      fields[key].forEach((val) => {
        const lb = h('label'); const cb = h('input', { type: 'checkbox', value: val }); cb.checked = (state[key] || []).includes(val);
        cb.addEventListener('change', () => {
          const arr = new Set(state[key] || []);
          if (cb.checked) arr.add(val); else arr.delete(val);
          if (arr.size > max) { cb.checked = false; showError(`Choose up to ${max} for ${key}.`); return; }
          state[key] = Array.from(arr); save();
        });
        lb.append(cb, document.createTextNode(val)); checks.appendChild(lb);
      });
      box.appendChild(checks); return box;
    }

    function renderStep2() {
      card.append(makeChecks('skills', 3), makeChecks('interests', 3), selectField('budget', 'budget', ['$0', '<$100', '$100–$500', '$500+'], true), navButtons(validateStep2));
    }

    function renderStep3() {
      const g = row2();
      g.append(selectField('income_goal', 'income_goal', ['$100', '$500', '$1,000', '$3,000', '$5,000+ per month'], true), selectField('work_style', 'work_style', ['Solo', 'Team', 'Doesn’t matter'], true));
      card.append(g, selectField('biggest_challenge', 'biggest_challenge', ['time', 'confidence', 'consistency', 'ideas', 'tech', 'sales', 'money', 'focus'], true), navButtons(validateStep3, true));
    }

    function renderStep4() {
      if (!blueprintText) blueprintText = generateBlueprint(state, options).text;
      card.appendChild(h('h3', null, 'Results'));
      const pre = h('pre'); pre.textContent = blueprintText; card.appendChild(pre);
      const emailWrap = h('div');
      emailWrap.append(h('label', { for: 'lead_email' }, 'Email me this blueprint (optional)'), h('input', { id: 'lead_email', placeholder: 'you@example.com', type: 'email' }));
      const msg = h('p', { class: 'muted' });
      const sendBtn = h('button', { type: 'button' }, 'Email me this blueprint');
      sendBtn.addEventListener('click', () => {
        const email = emailWrap.querySelector('input').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email.'; return; }
        if (typeof options.onLeadCaptured === 'function') options.onLeadCaptured(email, { inputs: state, blueprintText: blueprintText });
        msg.textContent = 'Check your inbox—if you don’t see it, check spam.';
      });
      emailWrap.append(sendBtn, msg); card.appendChild(emailWrap);
      const actions = h('div', { class: 'actions' });
      const copy = h('button', null, 'Copy to Clipboard'); copy.className = 'primary'; copy.addEventListener('click', async () => { await navigator.clipboard.writeText(blueprintText); copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy to Clipboard'; }, 1200); });
      const dl = h('button', null, 'Download .txt'); dl.addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([blueprintText], { type: 'text/plain' })); a.download = 'hustle-blueprint.txt'; a.click(); URL.revokeObjectURL(a.href); });
      const pr = h('button', null, 'Print'); pr.addEventListener('click', () => window.print());
      const startOver = h('button', { class: 'danger' }, 'Start Over'); startOver.addEventListener('click', () => { localStorage.removeItem(STORAGE_KEY); Object.keys(state).forEach((k) => { state[k] = Array.isArray(state[k]) ? [] : ''; }); blueprintText = ''; step = 1; render(); });
      const clear = h('button', null, 'Clear saved inputs'); clear.addEventListener('click', () => { localStorage.removeItem(STORAGE_KEY); });
      actions.append(copy, dl, pr, startOver, clear); card.appendChild(actions);
    }

    function showError(text) {
      const existing = card.querySelector('.error'); if (existing) existing.remove();
      card.appendChild(h('div', { class: 'error', role: 'alert' }, text));
    }
    function validateStep1() { return state.time_per_week && state.skill_level && state.camera_comfort; }
    function validateStep2() { return state.skills.length > 0 && state.interests.length > 0 && state.budget; }
    function validateStep3() { return state.income_goal && state.work_style && state.biggest_challenge; }

    function navButtons(validator, submit) {
      const box = h('div', { class: 'actions' });
      if (step > 1) { const back = h('button', null, 'Back'); back.addEventListener('click', () => { step -= 1; render(); }); box.appendChild(back); }
      const next = h('button', null, submit ? 'Generate Blueprint' : 'Next'); next.className = 'primary';
      next.addEventListener('click', () => {
        if (!validator()) { showError('Please complete required fields before continuing.'); return; }
        if (submit) { blueprintText = generateBlueprint(state, options).text; step = 4; } else step += 1;
        render();
      });
      box.appendChild(next);
      return box;
    }

    function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    render();
  }

  window.CMCBlueprint = { mount: mount };
})();
