import { HUSTLES, SHARED } from './templates.js';

const ORDER = ['freelance_service', 'affiliate_content', 'digital_products', 'ai_automation', 'ugc_short_form', 'local_lead_gen', 'appointment_setting', 'pod_content'];

const TIME_MAP = {
  '1–3 hrs': { day: '20–30 min/day', band: 'low' },
  '4–6 hrs': { day: '35–50 min/day', band: 'medium' },
  '7–10 hrs': { day: '60–90 min/day', band: 'high' },
  '10+ hrs': { day: '90–120 min/day', band: 'high' }
};

const sanitize = (v = '') => String(v).replace(/[<>`]/g, '').trim();

export function rankHustles(inputs) {
  const scores = Object.fromEntries(ORDER.map((k) => [k, 50]));
  const add = (id, n) => { scores[id] += n; };

  if (inputs.camera_comfort === 'Low') add('ugc_short_form', -20);
  if (inputs.camera_comfort === 'High') add('ugc_short_form', 12);

  if (inputs.budget === '$0') {
    add('freelance_service', 12); add('appointment_setting', 12); add('affiliate_content', 8); add('pod_content', -6);
  }

  (inputs.skills || []).forEach((s) => {
    if (s === 'design' || s === 'coding') { add('freelance_service', 10); add('ai_automation', 8); add('pod_content', 6); }
    if (s === 'writing' || s === 'research') { add('affiliate_content', 10); add('digital_products', 8); }
    if (s === 'sales' || s === 'customer_service') { add('appointment_setting', 12); add('local_lead_gen', 6); }
    if (s === 'video_editing') { add('ugc_short_form', 10); add('affiliate_content', 4); }
    if (s === 'organization') { add('digital_products', 6); add('freelance_service', 5); }
  });

  (inputs.interests || []).forEach((i) => {
    if (i === 'local_business') { add('local_lead_gen', 12); add('ai_automation', 10); }
    if (['gaming', 'fitness', 'beauty', 'travel'].includes(i)) { add('pod_content', 5); add('affiliate_content', 4); }
    if (i === 'tech') add('ai_automation', 7);
    if (i === 'finance') add('digital_products', 5);
  });

  if (inputs.skill_level === 'Beginner') { add('freelance_service', 4); add('appointment_setting', 4); add('ai_automation', -5); }
  if (inputs.work_style === 'Solo') { add('digital_products', 5); add('affiliate_content', 5); }
  if (inputs.work_style === 'Team') { add('appointment_setting', 4); add('ai_automation', 3); }

  return ORDER.map((id) => ({ id, score: scores[id], ...HUSTLES[id] })).sort((a, b) => b.score - a.score);
}

function pickWhy(hustle, inputs) {
  const tags = new Set([...(inputs.skills || []), ...(inputs.interests || []), `budget_${inputs.budget.replace(/\s+/g, '')}`, `camera_${inputs.camera_comfort.toLowerCase()}`, TIME_MAP[inputs.time_per_week].band === 'low' ? 'time_low' : 'time_high', 'default']);
  return hustle.whyFit.filter((item) => item.tags.some((t) => tags.has(t))).slice(0, 4).map((x) => x.text);
}

function sevenDayPlan(primary, inputs) {
  const base = HUSTLES.freelance_service.days;
  const band = TIME_MAP[inputs.time_per_week].band;
  const factor = band === 'low' ? 'Keep scope intentionally small; one focused task block beats long unfocused sessions.' : band === 'medium' ? 'Use two focused blocks and ship one visible output daily.' : 'Use deeper work blocks and complete both execution and feedback loops each day.';
  return base.map((d, idx) => {
    const tasks = d.tasks.slice(0, 1);
    if (inputs.skill_level === 'Beginner') tasks.push('Minimum viable step: complete the simplest version before improving quality.');
    if (['consistency', 'focus'].includes(inputs.biggest_challenge)) tasks.push('Habit prompt: set a 25-minute timer, complete checklist, then mark done.');
    if (inputs.camera_comfort === 'Low' && /video|camera|record/i.test(tasks.join(' '))) tasks.push('Faceless option: use screen recording, text overlays, or slideshow format.');
    tasks.push(`Primary hustle lens: apply this day to ${primary.short.toLowerCase()} execution.`);
    return { day: idx + 1, goal: d.goal, tasks, deliverable: d.deliverable, time: TIME_MAP[inputs.time_per_week].day, factor };
  });
}

function toolsFor(hustle) {
  const t = hustle.tools;
  const arr = [];
  [['Setup', t.setup], ['Creation', t.creation], ['Outreach/Sales', t.outreach], ['Organization', t.organization]].forEach(([g, v]) => {
    v.slice(0, 1).forEach((tool) => arr.push(`${g}: ${tool}`));
  });
  return arr.slice(0, 10);
}

export function generateBlueprint(inputs, options = {}) {
  const cleanName = sanitize(inputs.name);
  const ranked = rankHustles(inputs);
  const primary = ranked[0];
  const backups = ranked.slice(1, 3);
  const why = pickWhy(primary, inputs);
  const plan = sevenDayPlan(primary, inputs);
  const tools = toolsFor(primary);

  const titleName = cleanName ? `${cleanName}'s` : 'Your';
  const intro = `${options.brandName || 'Cash Money Culture'} — Hustle Blueprint Generator`;

  let text = `${intro}\n\nA) Title + Subtitle\n${titleName} 7-Day Hustle Blueprint\nA practical, beginner-friendly execution plan built from your inputs.\n\n`;
  text += 'B) Quick Summary (3 bullets)\n';
  text += `- Primary path: ${primary.label}.\n`;
  text += `- Daily commitment: ${TIME_MAP[inputs.time_per_week].day}.\n`;
  text += `- Goal alignment: designed to move you toward ${inputs.income_goal} per month with realistic weekly habits.\n\n`;

  text += `C) Your Hustle Match (Primary + Why bullets + 2 Backups w/ 1–2 sentence rationale)\nPrimary: ${primary.label}\n`;
  why.forEach((w) => { text += `- ${w}\n`; });
  text += `Backup 1: ${backups[0].label} — Solid secondary path if you need flexibility.\n`;
  text += `Backup 2: ${backups[1].label} — Useful alternate path to test next.\n\n`;

  text += 'D) The 7-Day “First $100” Action Plan (Day 1–7; each day: Goal, Tasks, Time estimate, Output deliverable)\n';
  plan.forEach((d) => {
    text += `Day ${d.day}\nGoal: ${d.goal}\nTasks:\n`;
    d.tasks.forEach((t) => { text += `- ${t}\n`; });
    text += `Time estimate: ${d.time}. ${d.factor}\nOutput deliverable: ${d.deliverable}\n\n`;
  });

  text += 'E) Tools & Resources (6–10 total, grouped)\n';
  tools.forEach((t) => { text += `- ${t}\n`; });
  text += '\nF) Scripts & Templates (copy/paste)\n';
  text += `DM Template:\n${SHARED.scripts.dm}\n\nEmail Outreach Template:\n${SHARED.scripts.email}\n\nOffer Pitch (2–3 sentences):\n${SHARED.scripts.pitch}\n\nFollow-up Lines:\n`;
  SHARED.scripts.followups.forEach((f, i) => { text += `${i + 1}. ${f}\n`; });

  text += '\nG) Common Mistakes + Fixes (5)\n';
  SHARED.mistakes.forEach((m, i) => { text += `${i + 1}. Mistake: ${m.m} Fix: ${m.f}\n`; });

  text += '\nH) Next Steps (3 to scale to $500–$1,000/month + invite to email list line without links)\n';
  SHARED.scale.forEach((s, i) => { text += `${i + 1}. ${s}\n`; });
  text += 'Want weekly execution prompts and scripts? Join the Cash Money Culture email list.\n\n';

  text += 'I) Disclaimer (1–2 sentences: results vary, effort required, educational not financial advice)\n';
  text += 'Results vary based on effort, market demand, skill development, and consistency over time. This blueprint is educational content, not financial advice, and you are responsible for your own business decisions.\n';

  return { text, ranked: ranked.slice(0, 3).map((x) => ({ id: x.id, label: x.label, score: x.score })) };
}

export function LLM_POLISH(text, _inputs, options = {}) {
  if (!options || !options.enableLLMPolish) return text;
  return text;
}
