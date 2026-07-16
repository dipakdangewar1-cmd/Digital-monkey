import { CurriculumWeek, FAQItem } from "./types";

export const STATISTICS = [
  { value: "16 Weeks", label: "Immersive Learning" },
  { value: "4 Months", label: "Career Blueprint" },
  { value: "100+", label: "Practical Tasks" },
  { value: "16+", label: "Real Live Projects" },
  { value: "40+", label: "Industry AI Tools" },
  { value: "Lifetime", label: "Community Support" }
];

export const AI_TOOLS = [
  { name: "ChatGPT", description: "Advanced Copywriting & Prompting", category: "Core AI" },
  { name: "Claude", description: "Long-form Content & Coding Tasks", category: "Core AI" },
  { name: "Gemini", description: "Google Ecosystem & Data Analysis", category: "Core AI" },
  { name: "Perplexity", description: "Real-time Grounded Marketing Research", category: "Core AI" },
  { name: "Canva AI", description: "Instant Visual Assets & Creative Copy", category: "Design" },
  { name: "CapCut AI", description: "Smart Video Editing & Auto-Subtitles", category: "Video" },
  { name: "HeyGen", description: "AI Video Avatars & Voice Cloning", category: "Video" },
  { name: "ElevenLabs", description: "Natural Text-to-Speech & Voiceovers", category: "Audio" },
  { name: "InVideo AI", description: "Script-to-Video Automated Rendering", category: "Video" },
  { name: "Make", description: "Visual Workflow & API Integrations", category: "Automation" },
  { name: "Zapier", description: "Lead Sync & Inter-app Connections", category: "Automation" },
  { name: "Google Analytics", description: "GA4 Traffic, Event, & Conversion Tracking", category: "Analytics" },
  { name: "Google Ads", description: "Search, Display, & Performance Max campaigns", category: "Ads" },
  { name: "Meta Ads", description: "Instagram & Facebook Targeted Retargeting", category: "Ads" },
  { name: "Looker Studio", description: "Visual Data Reporting & Client Dashboards", category: "Analytics" },
  { name: "Google Search Console", description: "SEO Indexing, Crawls, & Keyword Analytics", category: "SEO" },
  { name: "WordPress", description: "Dynamic Content & Dynamic Site Infrastructure", category: "Web" },
  { name: "Elementor", description: "Visual Landing Page Layout Architecture", category: "Web" },
  { name: "ManyChat", description: "Instagram DM & Messenger AI Chatbot Funnels", category: "Automation" },
  { name: "Mailchimp", description: "Newsletter Automations & Lead Nurturing", category: "Email" }
];

export const CAREER_OPPORTUNITIES = [
  { role: "SEO Specialist", salary: "$55k - $90k", demand: "High", desc: "Optimize organic ranking, conduct technical site audits, and drive high-intent unpaid web traffic." },
  { role: "Performance Marketer", salary: "$70k - $120k", demand: "Critical", desc: "Manage Google and Meta advertising budgets, scale ROI, and run data-driven retargeting." },
  { role: "Social Media Manager", salary: "$50k - $80k", demand: "High", desc: "Curate high-impact Instagram, TikTok, and LinkedIn content calendars and run community growth campaigns." },
  { role: "Content Strategist", salary: "$60k - $95k", demand: "Medium-High", desc: "Orchestrate AI-supported copywriting, dynamic blogs, and multimedia campaigns that capture leads." },
  { role: "Growth Marketer", salary: "$80k - $140k", demand: "Very High", desc: "Combine product engineering, analytics, and rapid testing pipelines to unlock massive user acquisition." },
  { role: "Freelance Consultant", salary: "$40 - $120/hr", demand: "Flexible", desc: "Formulate remote strategies, build direct business relations, and scale independent revenue streams." },
  { role: "Agency Owner", salary: "$100k - Unlimited", demand: "Entrepreneur", desc: "Acquire global marketing clients, hire specialists, and build custom automation workflows." },
  { role: "YouTube Strategist", salary: "$55k - $110k", demand: "Rising", desc: "Master thumbnail CTR psychology, video SEO, channel monetization, and algorithmic recommendations." }
];

export const CURRICULUM_WEEKS: CurriculumWeek[] = [
  {
    weekNumber: 1,
    title: "Digital Marketing Foundation",
    learningObjectives: [
      "Understand the modern full-funnel digital ecosystem (TOFU, MOFU, BOFU)",
      "Analyze consumer psychology, target personas, and market positioning",
      "Master high-level content calendars and competitor espionage tools"
    ],
    tools: ["Semrush", "Similarweb", "ChatGPT", "Google Trends"],
    assignments: [
      "Build a detailed Target Customer Persona Document for a chosen SaaS product",
      "Execute a comprehensive competitor analysis for a local business"
    ],
    projects: ["Create a 30-Day Omnichannel Marketing Strategy Blueprint"],
    weekendProject: "The competitor teardown and market position presentation",
    estimatedDuration: "12 Hours",
    iconName: "Compass"
  },
  {
    weekNumber: 2,
    title: "WordPress Website Building",
    learningObjectives: [
      "Launch professional self-hosted WordPress sites from absolute scratch",
      "Configure fast, secure business themes and visual layout systems",
      "Deploy SSL, custom subdomains, security configurations, and SMTP mail"
    ],
    tools: ["WordPress", "Elementor Pro", "Hostinger", "Cloudflare"],
    assignments: [
      "Install and structure custom themes, setting up typography hierarchies",
      "Implement dynamic contact forms linked to lead emails"
    ],
    projects: ["Build a pristine multi-page Business Website with fully functional blogs"],
    weekendProject: "Personal Portfolio or business brochure page launch",
    estimatedDuration: "15 Hours",
    iconName: "Layers"
  },
  {
    weekNumber: 3,
    title: "Landing Pages & SEO On-Page",
    learningObjectives: [
      "Master conversion-rate optimization (CRO) landing page layouts",
      "Implement structured high-intent keyword research strategies",
      "Optimize headings, metadata, URL slugs, and image Alt texts for Google"
    ],
    tools: ["Elementor", "Yoast SEO", "RankMath", "Google Keyword Planner"],
    assignments: [
      "Design a high-converting single product landing page with sticky CTA",
      "Optimize a 1,500-word blog post using RankMath checklist rules"
    ],
    projects: ["Publish an SEO-Optimized Landing Page generating 20%+ conversion rates"],
    weekendProject: "The ultimate landing page conversion battle & SEO auditing",
    estimatedDuration: "14 Hours",
    iconName: "Layout"
  },
  {
    weekNumber: 4,
    title: "Technical SEO & Schema Markup",
    learningObjectives: [
      "Master robots.txt rules, XML sitemaps, and Core Web Vitals parameters",
      "Integrate schema markup (Review, FAQ, Product, Article) for rich snippets",
      "Conduct complete, technical crawl audits identifying broken anchors and index errors"
    ],
    tools: ["Screaming Frog", "Schema Builder", "Google Rich Results Test", "PageSpeed Insights"],
    assignments: [
      "Resolve Core Web Vitals speed issues using browser optimization libraries",
      "Inject rich JSON-LD FAQ Schema markup directly into your landing pages"
    ],
    projects: ["Full-scale Screaming Frog Audit Report & optimization checklist of a live site"],
    weekendProject: "Schema injection and Google rich search result diagnostic report",
    estimatedDuration: "13 Hours",
    iconName: "Cpu"
  },
  {
    weekNumber: 5,
    title: "GEO & Local SEO Optimization",
    learningObjectives: [
      "Optimize Google Business Profiles for dominant map rankings",
      "Understand the emerging world of Generative Engine Optimization (GEO) in Perplexity & Search Generative Experience",
      "Acquire high-quality local citations and positive client review funnels"
    ],
    tools: ["Google Maps", "BrightLocal", "Claude AI", "Perplexity"],
    assignments: [
      "Perform local SEO citation checks for a brick-and-mortar storefront",
      "Structure website answers to rank directly within Perplexity AI and Gemini answers"
    ],
    projects: ["Setup and scale a live Local Business profile to Google Maps Top 3"],
    weekendProject: "Local citation building and local service page layout deployment",
    estimatedDuration: "10 Hours",
    iconName: "MapPin"
  },
  {
    weekNumber: 6,
    title: "Content Marketing & AI Copywriting",
    learningObjectives: [
      "Synthesize persuasive copywriting frameworks (AIDA, PAS) for social, web, and email",
      "Train custom Claude and GPT models to match exact corporate voice guidelines",
      "Build mass content generation and scheduling pipelines with robust human editing"
    ],
    tools: ["Claude Pro", "Jasper", "Grammarly", "BuzzSumo"],
    assignments: [
      "Write a 5-step viral email welcome campaign using PAS storytelling",
      "Generate 10 highly localized social media hooks matching visual brand briefs"
    ],
    projects: ["Deploy a 60-day Content Marketing Engine powered entirely by hybrid AI workflows"],
    weekendProject: "AI vs Human copywriting battle & brand voice blueprint development",
    estimatedDuration: "12 Hours",
    iconName: "FileText"
  },
  {
    weekNumber: 7,
    title: "YouTube & LinkedIn Marketing",
    learningObjectives: [
      "Decode the YouTube CTR and Average Percentage Viewed (APV) algorithms",
      "Design high-converting custom thumbnails and write video SEO scripts",
      "Build a high-authority personal brand framework on LinkedIn generating inbound leads"
    ],
    tools: ["Canva AI", "vidIQ", "TubeBuddy", "LinkedIn Premium Analytics"],
    assignments: [
      "Structure a 10-minute storytelling video script optimized for YouTube retention",
      "Publish a high-authority LinkedIn Carousel post outlining practical strategies"
    ],
    projects: ["Launch an optimized YouTube channel with visual assets and video index"],
    weekendProject: "LinkedIn personal branding overhaul and network connection funnel",
    estimatedDuration: "11 Hours",
    iconName: "Youtube"
  },
  {
    weekNumber: 8,
    title: "Instagram Marketing & Shorts",
    learningObjectives: [
      "Understand the Instagram Explore, Feed, and Reels recommendation pipelines",
      "Formulate rapid short-form video creation frameworks (TikTok/Reels/Shorts)",
      "Leverage trending audio, engaging hooks, dynamic text overlays, and interactive stickers"
    ],
    tools: ["CapCut AI", "InVideo AI", "ManyChat", "Instagram Business Suite"],
    assignments: [
      "Script, record, edit, and post an educational 60-second Reels video",
      "Configure an automated ManyChat direct message responder triggered by user comments"
    ],
    projects: ["Deploy a complete automated comment-to-DM lead acquisition funnel on Instagram"],
    weekendProject: "A viral short-form video challenge with visual script presentation",
    estimatedDuration: "14 Hours",
    iconName: "Instagram"
  },
  {
    weekNumber: 9,
    title: "Google Search & Display Ads",
    learningObjectives: [
      "Launch highly focused Google Ads Search campaigns with perfect keyword bidding",
      "Understand Quality Score formulas (Expected CTR, Ad Relevance, Landing Page Experience)",
      "Set up negative keyword filters and responsive search visual layouts"
    ],
    tools: ["Google Ads Manager", "Google Keyword Planner", "AdSpy"],
    assignments: [
      "Design three high-impact Google search ads targeting core buyer personas",
      "Create a targeted budget allocation map maximizing ROI under tight constraints"
    ],
    projects: ["Deploy a live Google Ads campaign, optimizing CTR values to above 8%"],
    weekendProject: "Google Ads strategy blueprint and cost-per-click audit exercise",
    estimatedDuration: "16 Hours",
    iconName: "Search"
  },
  {
    weekNumber: 10,
    title: "Meta Ads Mastery",
    learningObjectives: [
      "Configure Meta Pixel, Advanced Matching, and Conversions API securely",
      "Build laser-targeted Lookalike audiences and custom demographic retargeting groups",
      "A/B test creative hooks, video assets, and primary ad texts to lower CPL"
    ],
    tools: ["Meta Business Suite", "Meta Ads Manager", "Figma", "Conversions API"],
    assignments: [
      "Map out a complete multi-step Meta Ads funnel (Retargeting cart abandoners)",
      "Design interactive ad creatives in Canva targeting specific industry pain points"
    ],
    projects: ["Execute a complete Meta Ads Campaign Brief with real-time analytics reports"],
    weekendProject: "Meta retargeting strategy proposal and pixel setup demonstration",
    estimatedDuration: "15 Hours",
    iconName: "Share2"
  },
  {
    weekNumber: 11,
    title: "Email & WhatsApp Marketing",
    learningObjectives: [
      "Build secure email databases and craft engaging segmentations",
      "Configure automated email sequences triggered by dynamic user sign-ups",
      "Deploy high-response WhatsApp marketing broadcast campaigns using official API solutions"
    ],
    tools: ["Mailchimp", "Brevo", "WATI", "WhatsApp Business API"],
    assignments: [
      "Develop an automated 4-stage abandoned cart email recovery funnel",
      "Draft an interactive WhatsApp bulk message script with custom button response calls"
    ],
    projects: ["Launch a dynamic subscription newsletter with automated customer onboarding flows"],
    weekendProject: "Omnichannel communication plan and broadcast performance test",
    estimatedDuration: "12 Hours",
    iconName: "Mail"
  },
  {
    weekNumber: 12,
    title: "E-Commerce Digital Funnels",
    learningObjectives: [
      "Construct robust Shopify and WooCommerce digital store frameworks",
      "Optimize checkout funnels, payment routing, and shopping card layout schemes",
      "Formulate digital product delivery and dynamic affiliate program codes"
    ],
    tools: ["Shopify", "WooCommerce", "Stripe", "Oberlo"],
    assignments: [
      "Upload and write compelling SEO-optimized product titles and descriptions",
      "Formulate custom visual upsell modals on your store's checkout page"
    ],
    projects: ["Publish a fully functional, premium Shopify store equipped with active trust badges"],
    weekendProject: "The 48-hour e-commerce launch challenge and shipping cost architecture",
    estimatedDuration: "14 Hours",
    iconName: "ShoppingBag"
  },
  {
    weekNumber: 13,
    title: "Google Analytics 4 & Dashboards",
    learningObjectives: [
      "Establish standard Google Analytics 4 properties with custom GTM tagging",
      "Configure event models, purchase tracking, scroll depths, and conversion milestones",
      "Build stunning client-facing reporting dashboards using Looker Studio templates"
    ],
    tools: ["Google Tag Manager", "Google Analytics 4", "Looker Studio"],
    assignments: [
      "Configure an event tracking tag in GTM to monitor outbound button clicks",
      "Create a single-page Looker Studio visual dashboard displaying key ROI parameters"
    ],
    projects: ["Formulate a fully customized Google Analytics reporting layout for business stakeholders"],
    weekendProject: "Dynamic web event tracking setup and data validation review",
    estimatedDuration: "13 Hours",
    iconName: "BarChart3"
  },
  {
    weekNumber: 14,
    title: "Influencer & Affiliate Marketing",
    learningObjectives: [
      "Learn how to source, audit, negotiate, and collaborate with niche creators",
      "Deploy scalable affiliate marketing links and track custom coupon performance",
      "Evaluate key influencer performance metrics beyond simple vanity follower counts"
    ],
    tools: ["HypeAuditor", "Awin", "ShareASale", "Modash"],
    assignments: [
      "Draft an influencer collaboration outreach letter outlining win-win values",
      "Audit an active creator profile analyzing engagement rate and follower authenticity"
    ],
    projects: ["Formulate a detailed $10k Influencer Outreach & Performance Tracking Campaign Plan"],
    weekendProject: "Affiliate partnership agreement draft and creator outreach session",
    estimatedDuration: "10 Hours",
    iconName: "Users"
  },
  {
    weekNumber: 15,
    title: "AI Tools & Marketing Automation",
    learningObjectives: [
      "Connect multiple apps and web services using robust low-code Zapier/Make modules",
      "Deploy custom AI voice agents and deepfake avatar video outreach pipelines",
      "Create smart content curation scripts feeding automated social media queues"
    ],
    tools: ["Make.com", "Zapier", "HeyGen AI", "ElevenLabs", "ManyChat"],
    assignments: [
      "Build an active automation saving leads from Web Forms directly to Google Sheets and sending Slack alerts",
      "Generate an AI-cloned spokesperson marketing video announcing upcoming sales events"
    ],
    projects: ["Publish an advanced multi-step Marketing Automation Funnel running entirely on autopilot"],
    weekendProject: "No-code SaaS application automation pipeline build",
    estimatedDuration: "14 Hours",
    iconName: "Zap"
  },
  {
    weekNumber: 16,
    title: "Freelancing & Final Capstone Project",
    learningObjectives: [
      "Succeed on Fiverr, Upwork, and remote directories building stellar portfolios",
      "Propose, close, and onboard premium high-ticket digital clients seamlessly",
      "Synthesize all skills learned in the past 15 weeks into a massive Capstone project"
    ],
    tools: ["Upwork", "Fiverr", "LinkedIn Pro", "DocuSign", "Trello"],
    assignments: [
      "Write an irresistible Upwork project bid answering complex digital briefs",
      "Draft a professional Digital Marketing Agency client proposal document"
    ],
    projects: ["Submit the Final Capstone Case Study presenting end-to-end strategy results before live mentors"],
    weekendProject: "The live freelance bidding war and portfolio review ceremony",
    estimatedDuration: "20 Hours",
    iconName: "Award"
  }
];

export const FAQ_LIST: FAQItem[] = [
  {
    question: "Do I need any coding or prior marketing experience to join?",
    answer: "Absolutely not. Our 4-month curriculum is built from scratch. We start with the absolute fundamentals of the marketing funnel and web structures before diving into advanced SEO, paid ads, and complex AI automations.",
    category: "General"
  },
  {
    question: "What makes Digital Marketing Gravity different from other training institutes?",
    answer: "We focus on 'Learning by Doing' combined with modern AI tools. Rather than just watching videos, you work on 16 live projects, execute 100+ practical assignments, and master 40+ cutting-edge AI tools (like ChatGPT, Claude, Zapier, CapCut AI) to do marketing 10x faster than traditional marketers.",
    category: "General"
  },
  {
    question: "Can I take this course online, or is it offline-only?",
    answer: "The course is available in a flexible hybrid format. You can join live online interactive classes with direct recording access, or attend in-person sessions at our campus, complete with hand-on coaching labs.",
    category: "General"
  },
  {
    question: "What is the total duration of the program?",
    answer: "The masterclass runs for exactly 16 weeks (4 months). We expect an average commitment of 8-12 hours per week for lectures, assignments, and weekend projects.",
    category: "Curriculum"
  },
  {
    question: "Which major advertising channels are covered in detail?",
    answer: "We cover Google Search & Display Ads, Meta Ads (Facebook & Instagram), LinkedIn Advertising, YouTube SEO, WhatsApp broadcasts, and email automations. You will manage actual advertising simulations to learn bidding and conversion-tracking strategies.",
    category: "Curriculum"
  },
  {
    question: "Will I learn how to build websites, or do I need hosting?",
    answer: "Yes, in Month 1, we teach WordPress and Elementor Pro website building. We provide sandboxed staging environments so you can practice launching, securing, and designing web pages without extra cost.",
    category: "Curriculum"
  },
  {
    question: "What exactly is AI-Powered Digital Marketing?",
    answer: "Traditional marketing is slow and manual. AI-powered marketing uses advanced generative models (like Claude, Gemini, ChatGPT) for copywriting, CapCut/HeyGen for programmatic video creation, and Zapier/Make for system automation. This allows a single digital marketer to manage campaigns that once required a full 5-person agency.",
    category: "AI & Tools"
  },
  {
    question: "Will we receive access to premium marketing tools?",
    answer: "Yes, students receive shared sandbox licenses or free trials to top tools like Elementor Pro, RankMath Premium, Screaming Frog (licensed), and credits for several generative AI tools during their course projects.",
    category: "AI & Tools"
  },
  {
    question: "Do you teach Prompt Engineering for marketers?",
    answer: "Definitely. You will learn how to write complex system instructions, execute few-shot training for content writing, and configure automated custom GPT agents that behave like SEO consultants or social media experts.",
    category: "AI & Tools"
  },
  {
    question: "What is GEO, and why is it included in Month 2?",
    answer: "GEO stands for Generative Engine Optimization. With users shifting from Google to AI engines like Perplexity, Gemini, and ChatGPT to search for local services, GEO teaches you how to optimize your brand's data so that AI models recommend your business in their answers.",
    category: "AI & Tools"
  },
  {
    question: "Is there a placement guarantee after finishing the course?",
    answer: "While we do not offer legal 'guarantees', we provide robust Placement Assistance. This includes weekly mock interviews, resume critiques, LinkedIn personal branding, portfolio creation, and direct placement drives with our partner marketing agencies.",
    category: "Career & Placement"
  },
  {
    question: "What kind of jobs can I apply for after this 4-month program?",
    answer: "You can apply for roles like SEO Analyst, Performance Marketer, Paid Media Specialist, Social Media Manager, Growth Hacker, Digital Campaign Manager, or become an independent Freelance Consultant.",
    category: "Career & Placement"
  },
  {
    question: "How do you help students start freelancing?",
    answer: "In Month 4, we have dedicated modules on how to build profiles on Upwork and Fiverr, write competitive proposals, calculate hourly vs fixed-project rates, issue professional service contracts, and attract local premium clients.",
    category: "Career & Placement"
  },
  {
    question: "Do I receive a certificate of completion?",
    answer: "Yes, you will receive an industry-recognized Certificate of Mastery from Digital Marketing Gravity after completing at least 12 of the 16 weekly assignments and successfully presenting your Capstone project.",
    category: "Career & Placement"
  },
  {
    question: "What is the fee structure and installment schedule?",
    answer: "Our fees are highly competitive and offer multiple easy payment options, including monthly installment plans. Book a Free Demo Class, and our academic advisors will provide a customized scholarship and fee guide matching your needs.",
    category: "General"
  },
  {
    question: "Can I join if I am a full-time student or working professional?",
    answer: "Yes, we offer specialized Weekend batches (Saturday & Sunday) and Evening batches (8 PM - 10 PM on weekdays) to accommodate busy schedules without affecting your current work or university commitments.",
    category: "General"
  },
  {
    question: "Who are the instructors of this program?",
    answer: "Our mentors are active industry practitioners — digital agency founders, senior performance marketers managing $100k+ budgets, and certified AI automation engineers who work in the field daily.",
    category: "General"
  },
  {
    question: "Is there lifetime support after I graduate?",
    answer: "Yes, all alumni get lifetime access to our exclusive Gravity Community Slack/WhatsApp channel, monthly alumni-only workshops on new marketing changes, and ongoing career guidance.",
    category: "General"
  },
  {
    question: "Do you assist in launching my own digital marketing agency?",
    answer: "Yes, our Week 16 curriculum covers agency structure: white-labeling tools, building service packages, setting up operations on Slack/ClickUp, cold-emailing prospects, and scaling team hires.",
    category: "Career & Placement"
  },
  {
    question: "How do I secure my seat for the upcoming batch?",
    answer: "Simply submit your inquiry on our 'Apply Now' form, or book a Free Demo Class. Seats are strictly capped at 25 students per batch to ensure personalized attention and practical assistance.",
    category: "General"
  }
];
