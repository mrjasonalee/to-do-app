export const HUSTLES = {
  freelance_service: {
    label: 'Freelance Service (design/web/social media)',
    short: 'Freelance Service',
    whyFit: [
      { tags: ['design', 'coding'], text: 'Your technical and creative skills map directly to client services people already pay for.' },
      { tags: ['budget_$0'], text: 'You can start with a portfolio sample and outreach instead of spending on inventory or ads.' },
      { tags: ['time_low'], text: 'Service work can be done in focused blocks and sold as clear deliverables.' },
      { tags: ['default'], text: 'Freelancing lets you learn by doing, collect testimonials quickly, and improve pricing over time.' }
    ],
    days: [
      { goal: 'Pick one offer and niche', tasks: ['Choose a single offer (logo package, landing page cleanup, social content bundle).', 'Pick one niche you understand or can research fast.', 'Write a one-sentence transformation statement.'], deliverable: 'Offer statement + niche decision.' },
      { goal: 'Create a mini proof portfolio', tasks: ['Build one sample before/after asset or mock project.', 'Document your process in 4 bullets.', 'Set up a simple portfolio page in Notion or Google Drive.'], deliverable: 'One proof sample + portfolio link.' },
      { goal: 'Build outreach list', tasks: ['Find 25 prospects using Instagram, Google Maps, LinkedIn, or job boards.', 'Record business name, contact, and one personalized note.', 'Prioritize businesses with obvious improvement needs.'], deliverable: '25-lead outreach sheet.' },
      { goal: 'Send first outreach wave', tasks: ['Send 15 targeted messages using the script.', 'Mention one specific issue you noticed.', 'Invite a 10-minute call or async audit.'], deliverable: '15 messages sent + response tracker.' },
      { goal: 'Follow up and handle objections', tasks: ['Send follow-up #1 to non-responders.', 'Reply quickly to interested prospects.', 'Offer a starter package with fast turnaround.'], deliverable: 'At least 3 active conversations.' },
      { goal: 'Close first paid task', tasks: ['Share a concise scope and fixed starter price.', 'Use a simple payment link or invoice.', 'Deliver a small quick-win outcome within 24–48 hours.'], deliverable: 'First paid project or trial commitment.' },
      { goal: 'Collect proof and systemize', tasks: ['Ask for a testimonial immediately after delivery.', 'Create one reusable SOP/checklist.', 'Plan next week with a repeatable outreach schedule.'], deliverable: 'Testimonial request + repeatable weekly workflow.' }
    ],
    tools: {
      setup: ['Notion', 'Google Drive'],
      creation: ['Canva', 'Figma'],
      outreach: ['Gmail', 'LinkedIn'],
      organization: ['Google Sheets', 'Trello']
    }
  },
  affiliate_content: {
    label: 'Affiliate Marketing + Content', short: 'Affiliate + Content',
    whyFit: [
      { tags: ['writing', 'research'], text: 'Your writing and research strengths are ideal for trust-based recommendation content.' },
      { tags: ['camera_low'], text: 'You can publish faceless articles, newsletters, and voice-over screen recordings.' },
      { tags: ['default'], text: 'Affiliate content compounds over time and can become a low-maintenance monthly asset.' }
    ],
    days: [], tools: { setup: ['Beehiiv', 'WordPress'], creation: ['Canva', 'CapCut'], outreach: ['Reddit', 'Pinterest'], organization: ['Notion', 'Google Sheets'] }
  },
  digital_products: {
    label: 'Digital Products (templates, guides, planners)', short: 'Digital Products',
    whyFit: [
      { tags: ['design', 'writing', 'organization'], text: 'You can package knowledge into templates and guides people buy repeatedly.' },
      { tags: ['time_low'], text: 'Digital products can be built in short sessions and improved weekly.' },
      { tags: ['default'], text: 'No physical inventory keeps risk low while allowing repeat sales.' }
    ],
    days: [], tools: { setup: ['Gumroad', 'Payhip'], creation: ['Canva', 'Google Docs'], outreach: ['TikTok', 'Pinterest'], organization: ['Notion', 'Airtable'] }
  },
  ai_automation: {
    label: 'AI Automation for Small Businesses', short: 'AI Automation for SMB',
    whyFit: [
      { tags: ['coding', 'local_business'], text: 'You can solve local business bottlenecks with automations they can feel immediately.' },
      { tags: ['budget_$0'], text: 'You can begin with audit + setup offers that require time more than cash.' },
      { tags: ['default'], text: 'Businesses pay for saved time and faster follow-up, making this offer highly practical.' }
    ],
    days: [], tools: { setup: ['Zapier', 'Make'], creation: ['ChatGPT (optional)', 'Google Apps Script'], outreach: ['Loom', 'Email'], organization: ['ClickUp', 'Sheets'] }
  },
  ugc_short_form: {
    label: 'UGC / Short-Form Content Creation', short: 'UGC / Short-Form',
    whyFit: [
      { tags: ['video_editing', 'camera_high'], text: 'Your comfort on camera and editing ability fit brand-style content creation.' },
      { tags: ['camera_low'], text: 'You can still produce faceless UGC using voice-over, product shots, and screen captures.' },
      { tags: ['default'], text: 'Short-form content gives quick feedback and can convert to recurring retainers.' }
    ],
    days: [], tools: { setup: ['TikTok', 'Instagram'], creation: ['CapCut', 'VN'], outreach: ['Aspire', 'Email'], organization: ['Notion', 'Drive'] }
  },
  local_lead_gen: {
    label: 'Local Lead Gen (rank-and-rent / service leads)', short: 'Local Lead Gen',
    whyFit: [
      { tags: ['local_business'], text: 'You are aligned with local business needs where lead quality matters more than flashy branding.' },
      { tags: ['sales', 'customer_service'], text: 'Your communication skills help convert outreach into lead partnerships.' },
      { tags: ['default'], text: 'Local lead gen can start manually and mature into recurring monthly revenue.' }
    ],
    days: [], tools: { setup: ['Google Business Profile', 'Carrd'], creation: ['Canva', 'Google Docs'], outreach: ['Cold Email', 'Phone'], organization: ['HubSpot Free', 'Sheets'] }
  },
  appointment_setting: {
    label: 'Remote Appointment Setting / Sales', short: 'Appointment Setting / Sales',
    whyFit: [
      { tags: ['sales', 'customer_service'], text: 'Your strengths align with qualification, objection handling, and follow-up conversations.' },
      { tags: ['budget_$0'], text: 'This hustle starts with outreach and skill, not tools or ad spend.' },
      { tags: ['default'], text: 'Appointment setting builds high-value communication skills while earning commissions or retainers.' }
    ],
    days: [], tools: { setup: ['LinkedIn', 'Apollo Free'], creation: ['Google Docs', 'Loom'], outreach: ['Gmail', 'Instagram DMs'], organization: ['Pipedrive Free', 'Sheets'] }
  },
  pod_content: {
    label: 'Print-on-Demand + Content', short: 'Print-on-Demand + Content',
    whyFit: [
      { tags: ['design'], text: 'Design ability improves product quality and niche relevance quickly.' },
      { tags: ['gaming', 'fitness', 'travel'], text: 'Your interests can become niche collections and content themes.' },
      { tags: ['default'], text: 'POD keeps operations simple while content drives organic traffic over time.' }
    ],
    days: [], tools: { setup: ['Printful', 'Etsy'], creation: ['Canva', 'Kittl'], outreach: ['Pinterest', 'Instagram'], organization: ['Notion', 'Sheets'] }
  }
};

export const SHARED = {
  scripts: {
    dm: 'Hey [Name] — quick note after checking your page. I noticed [specific issue]. I help [niche] improve [result] with a simple [offer]. Want me to send a 2-minute breakdown?',
    email: 'Subject: Quick win for [Business Name]\n\nHi [Name],\nI recorded a short idea for improving [area]. Based on what I saw, you could likely improve [result] in 7–14 days with a focused setup. If useful, I can handle the first version for a starter rate. Open to a quick chat this week?',
    pitch: 'I help [target audience] get [specific outcome] through [your offer]. We start with a small first sprint so you see results before any bigger commitment.',
    followups: [
      'Just bumping this in case it got buried — want the quick audit?',
      'No pressure either way. If this is not a priority, I can follow up next month.',
      'I put together one actionable idea for your business. Want me to send it?',
      'If timing is off, I can share a low-cost starter version.',
      'Closing the loop here. Should I keep this open or pause for now?'
    ]
  },
  mistakes: [
    { m: 'Trying to offer too many services at once.', f: 'Pick one core offer for 14 days before expanding.' },
    { m: 'Skipping daily outreach because it feels uncomfortable.', f: 'Use a fixed minimum: 10 messages/day regardless of mood.' },
    { m: 'Overbuilding branding before getting market feedback.', f: 'Ship a basic profile and improve only after real conversations.' },
    { m: 'No tracking system for leads and follow-ups.', f: 'Use a simple sheet with status, next action, and date.' },
    { m: 'Quitting after early rejection.', f: 'Treat the first 50 contacts as research, not failure.' }
  ],
  scale: [
    'Standardize your onboarding and delivery checklist so work quality stays consistent.',
    'Increase price after each 2–3 wins and add one clear upsell tied to results.',
    'Build a weekly referral loop: ask happy clients for one intro and one testimonial.'
  ]
};
