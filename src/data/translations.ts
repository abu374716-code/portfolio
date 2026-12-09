export type Language = 'en' | 'bn';

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  type: string;
  description: string;
  creator?: string;
  tools: string[];
  imageKey: 'project01Image' | 'project02Image' | 'project03Image';
  placeholderLabel: string;
  actionType: 'website' | 'video01' | 'video02';
  actionLabel: string;
}

export interface TranslationContent {
  meta: {
    siteTitle: string;
    role: string;
    location: string;
  };
  nav: {
    home: string;
    about: string;
    skills: string;
    services: string;
    projects: string;
    experience: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  home: {
    kicker: string;
    name: string;
    role: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    profilePlaceholderTitle: string;
    profilePlaceholderHint: string;
    overviewHeading: string;
    overviewIntro: string;
    pillars: Array<{
      title: string;
      description: string;
      linkLabel: string;
      to: string;
    }>;
    featuredHeading: string;
    featuredSubheading: string;
    viewAllProjects: string;
    ctaBannerTitle: string;
    ctaBannerText: string;
    ctaBannerButton: string;
  };
  about: {
    pageTitle: string;
    pageSubtitle: string;
    leadHeading: string;
    paragraphs: string[];
    highlightsHeading: string;
    highlights: Array<{
      title: string;
      detail: string;
    }>;
    nextLinks: {
      skills: string;
      projects: string;
      contact: string;
    };
  };
  skills: {
    pageTitle: string;
    pageSubtitle: string;
    categories: SkillCategory[];
    workflowHeading: string;
    workflowText: string;
    ctaButton: string;
  };
  services: {
    pageTitle: string;
    pageSubtitle: string;
    items: ServiceItem[];
    collaborationHeading: string;
    collaborationText: string;
    collaborationButton: string;
  };
  projects: {
    pageTitle: string;
    pageSubtitle: string;
    creatorLabel: string;
    toolsLabel: string;
    items: ProjectItem[];
    videoNoticeTitle: string;
    videoNoticeBody: string;
    videoNoticeConfigHint: string;
    videoNoticeClose: string;
    placeholderGuideTitle: string;
    placeholderGuideBody: string;
  };
  experience: {
    pageTitle: string;
    pageSubtitle: string;
    workHeading: string;
    companyName: string;
    durationLabel: string;
    durationValue: string;
    roleFocus: string;
    responsibilitiesHeading: string;
    responsibilities: string[];
    educationHeading: string;
    educationItems: Array<{
      title: string;
      institution: string;
      focus: string;
    }>;
  };
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    ctaHeading: string;
    ctaText: string;
    formHeading: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submitButton: string;
    submittingButton: string;
    successTitle: string;
    successBody: string;
    successNetlifyNote: string;
    sendAnother: string;
    copyMessage: string;
    copiedMessage: string;
    errorText: string;
    directHeading: string;
    emailLabel: string;
    emailPlaceholderText: string;
    whatsappLabel: string;
    whatsappButton: string;
    whatsappPlaceholderNote: string;
    locationLabel: string;
    socialHeading: string;
    socialPlaceholderNote: string;
    socialPlatforms: Array<{
      key: 'facebook' | 'linkedin' | 'youtube' | 'github';
      label: string;
    }>;
    placeholderConfigNote: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    connectTitle: string;
    locationLine: string;
    rights: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    meta: {
      siteTitle: 'Abu Said',
      role: 'AI Video Creator, Web Designer, Facebook Marketer & ChatGPT Marketer',
      location: 'Dhaka, Bangladesh',
    },
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    home: {
      kicker: 'Dhaka, Bangladesh · Available for Projects & Roles',
      name: 'Abu Said',
      role: 'AI Video Creator, Web Designer, Facebook Marketer & ChatGPT Marketer',
      headline: 'Turning Ideas into Creative Digital Experiences.',
      subheadline:
        'I create engaging AI-powered promotional and educational videos alongside clean, modern websites — and help brands grow with Facebook Marketing and ChatGPT Marketing.',
      primaryCta: 'View My Work',
      secondaryCta: 'Contact Me',
      profilePlaceholderTitle: '[YOUR PROFILE PHOTO]',
      profilePlaceholderHint: 'Replaceable image slot in public/images/',
      overviewHeading: 'Explore My Portfolio',
      overviewIntro:
        'Every section of this portfolio has its own dedicated page so you can quickly review my background, tools, services, and completed work.',
      pillars: [
        {
          title: 'About & Background',
          description:
            'Learn how my foundation in Islamic education, teaching, and digital creativity shapes my approach to communication.',
          linkLabel: 'Read About Me',
          to: '/about',
        },
        {
          title: 'Skills & AI Tools',
          description:
            'Explore the AI creative systems, video editing tools, web technologies, and marketing tools I work with.',
          linkLabel: 'View Skills & Tools',
          to: '/skills',
        },
        {
          title: 'Services & Solutions',
          description:
            'Discover how I support brands, educators, and businesses with AI video production, website design, Facebook Marketing and ChatGPT Marketing.',
          linkLabel: 'Explore Services',
          to: '/services',
        },
      ],
      featuredHeading: 'Selected Work',
      featuredSubheading:
        'A snapshot of my educational web design and AI video production work.',
      viewAllProjects: 'View All Projects',
      ctaBannerTitle: "Let's Work Together",
      ctaBannerText:
        'Looking for an AI video creator, web designer, Facebook Marketer, ChatGPT Marketer, or digital content collaborator in Dhaka or remotely?',
      ctaBannerButton: 'Start a Conversation',
    },
    about: {
      pageTitle: 'About Me',
      pageSubtitle:
        'Combining purposeful communication, Islamic educational roots, and modern AI creativity.',
      leadHeading: 'Thoughtful digital storytelling shaped by teaching and technology.',
      paragraphs: [
        'I am Abu Said, an AI Video Creator, Web Designer, Facebook Marketer and ChatGPT Marketer based in Dhaka, Bangladesh. My work focuses on turning complex or meaningful ideas into clear videos and structured websites that people can easily understand and connect with.',
        'I have a strong passion for AI-powered creativity. By combining scriptwriting, AI voice synthesis, visual storytelling, and video editing, I produce promotional and educational videos designed to inform audiences and support brand growth.',
        'Alongside video creation, I design and build modern websites using AI-assisted workflows, HTML, CSS, and clean deployment pipelines. I am also deeply interested in digital marketing and creative communication—ensuring every piece of content serves a clear purpose for its viewers.',
        'My background in Islamic education and teaching gives me a disciplined, structured approach to explanation, clarity, and ethical communication. Whether working on an educational initiative or a commercial promotion, I value accuracy, simplicity, and respect for the audience.',
      ],
      highlightsHeading: 'Core Focus Areas',
      highlights: [
        {
          title: 'AI-Powered Video Production',
          detail:
            'Scripting, natural AI voiceovers, visual pacing, and editing tailored for educational and promotional storytelling.',
        },
        {
          title: 'Web Design & Creative Execution',
          detail:
            'Designing responsive, readable websites built with modern AI tools, clean HTML/CSS structure, and GitHub-to-Netlify deployment.',
        },
        {
          title: 'Digital Marketing & Communication',
          detail:
            'Crafting social media content and promotional messaging aligned with real audience needs and sales goals.',
        },
        {
          title: 'Educational & Teaching Foundation',
          detail:
            'Grounded in Islamic scholarship and teaching, bringing patience, clarity, and structure to every project.',
        },
      ],
      nextLinks: {
        skills: 'Explore My Skills',
        projects: 'See My Projects',
        contact: 'Get in Touch',
      },
    },
    skills: {
      pageTitle: 'Skills & Tools',
      pageSubtitle:
        'The practical tools and disciplines I use across AI video creation, web design, productivity, and digital marketing.',
      categories: [
        {
          id: 'ai-creative',
          title: 'AI & Creative Tools',
          description:
            'Used for structured ideation, scriptwriting, creative direction, and natural-sounding voice generation.',
          items: ['ChatGPT', 'Claude', 'ElevenLabs', 'Cartesia'],
        },
        {
          id: 'video-editing',
          title: 'Video Editing',
          description:
            'Bringing scripts, voiceovers, visuals, pacing, and captions together into polished video pieces.',
          items: ['CapCut'],
        },
        {
          id: 'web-design',
          title: 'Web Design & Development',
          description:
            'Designing, structuring, version-controlling, and publishing responsive websites.',
          items: ['Google AI Studio', 'HTML', 'CSS', 'GitHub', 'Netlify'],
        },
        {
          id: 'design-productivity',
          title: 'Design & Productivity',
          description:
            'Visual graphics, presentations, documentation, and organized day-to-day operations.',
          items: [
            'Canva',
            'Microsoft Word',
            'Microsoft Excel',
            'Microsoft PowerPoint',
          ],
        },
        {
          id: 'digital-marketing',
          title: 'Digital Marketing',
          description:
            'Planning and producing persuasive creative content that supports outreach and customer engagement.',
          items: [
            'Social Media Content Creation',
            'Promotional Content',
            'Meta / Facebook Ads',
            'Facebook Marketing',
            'ChatGPT Marketing',
            'Sales & Marketing',
          ],
        },
      ],
      workflowHeading: 'Integrated Creative Workflow',
      workflowText:
        'Rather than treating tools in isolation, I connect AI writing, voice synthesis, editing, and web deployment into one cohesive pipeline—moving smoothly from concept to published digital asset.',
      ctaButton: 'See Services Offered',
    },
    services: {
      pageTitle: 'Services',
      pageSubtitle:
        'Focused creative and digital services tailored for businesses, educational initiatives, and growing brands.',
      items: [
        {
          number: '01',
          title: 'AI Video Creation',
          summary:
            'End-to-end creation of engaging AI-assisted videos from concept and script to final edited export.',
          deliverables: [
            'Concept & script structuring',
            'AI visual & voice integration',
            'Clean pacing and final editing',
          ],
        },
        {
          number: '02',
          title: 'Promotional & Marketing Video Production',
          summary:
            'Clear, persuasive promotional videos crafted to introduce products, services, or campaigns on social platforms.',
          deliverables: [
            'Audience-focused messaging',
            'Social-ready video formatting',
            'Clear call-to-action presentation',
          ],
        },
        {
          number: '03',
          title: 'Website Design',
          summary:
            'Modern, responsive websites designed with clean layouts, readable typography, and straightforward navigation.',
          deliverables: [
            'Mobile, tablet & desktop layouts',
            'Clean HTML/CSS & AI-assisted builds',
            'GitHub & Netlify deployment readiness',
          ],
        },
        {
          number: '04',
          title: 'Social Media Creative Content',
          summary:
            'Consistent visual graphics and short-form content created to keep your brand active and recognizable.',
          deliverables: [
            'Canva visual posts & banners',
            'Short-form video & reels editing',
            'Campaign-aligned creative copy',
          ],
        },
        {
          number: '05',
          title: 'AI Voice & Script-Based Video Production',
          summary:
            'Structured educational or explainer videos built around refined scripts and natural AI voice narration.',
          deliverables: [
            'Script refinement with Claude & ChatGPT',
            'Voice generation via ElevenLabs & Cartesia',
            'Synchronized editing in CapCut',
          ],
        },
        {
          number: '06',
          title: 'Digital Content Solutions',
          summary:
            'Practical digital support combining presentations, documentation, web updates, and promotional material.',
          deliverables: [
            'Multi-format content preparation',
            'Educational & business presentations',
            'Coordinated web and campaign assets',
          ],
        },
        {
          number: '07',
          title: 'Facebook Marketing',
          summary:
            'Facebook page growth, targeted posts and ad campaigns that help local and online businesses reach the right customers.',
          deliverables: [
            'Facebook page setup & content planning',
            'Targeted Facebook Ads campaigns',
            'Audience growth & engagement tracking',
          ],
        },
        {
          number: '08',
          title: 'ChatGPT Marketing',
          summary:
            'AI-assisted marketing content, customer replies and campaign ideas created with ChatGPT to reach more people faster.',
          deliverables: [
            'AI-written marketing copy & captions',
            'Customer message & reply templates',
            'Campaign ideas & content planning',
          ],
        },
      ],
      collaborationHeading: 'Need a Custom Creative Package?',
      collaborationText:
        'Whether you need a single promotional video, an educational website, or ongoing digital content support, we can plan the right scope together.',
      collaborationButton: 'Discuss Your Project',
    },
    projects: {
      pageTitle: 'Featured Projects',
      pageSubtitle:
        'A curated look at my website design and AI video production work.',
      creatorLabel: 'Creator',
      toolsLabel: 'Tools Used',
      items: [
        {
          id: 'ilmbridge-web',
          number: 'Project 01',
          title: 'IlmBridge Website',
          type: 'Educational Website',
          description:
            "An online educational initiative focused on Qur'an, Arabic and children's learning.",
          tools: ['Google AI Studio', 'HTML', 'CSS', 'GitHub', 'Netlify'],
          imageKey: 'project01Image',
          placeholderLabel: '[PROJECT IMAGE 01]',
          actionType: 'website',
          actionLabel: 'Visit Website',
        },
        {
          id: 'ilmbridge-video-01',
          number: 'Project 02',
          title: 'IlmBridge AI Video Sample 01',
          type: 'AI Promotional / Educational Video',
          description:
            'An AI-produced promotional and educational video created to communicate the mission and learning experience of IlmBridge.',
          creator: 'Abu Said',
          tools: ['Claude', 'ChatGPT', 'ElevenLabs', 'Cartesia', 'CapCut'],
          imageKey: 'project02Image',
          placeholderLabel: '[PROJECT IMAGE 02]',
          actionType: 'video01',
          actionLabel: 'Watch Video',
        },
        {
          id: 'ilmbridge-video-02',
          number: 'Project 03',
          title: 'IlmBridge AI Video Sample 02',
          type: 'AI Promotional / Educational Video',
          description:
            'A second AI promotional and educational video sample demonstrating script-to-screen storytelling and voice synthesis.',
          creator: 'Abu Said',
          tools: ['Claude', 'ChatGPT', 'ElevenLabs', 'Cartesia', 'CapCut'],
          imageKey: 'project03Image',
          placeholderLabel: '[PROJECT IMAGE 03]',
          actionType: 'video02',
          actionLabel: 'Watch Video',
        },
      ],
      videoNoticeTitle: 'Google Drive Video Link Needed',
      videoNoticeBody:
        'This video button is ready to open your original Google Drive video in a new tab. The Google Drive share URL has not been added to the configuration file yet.',
      videoNoticeConfigHint:
        'To connect your video: open src/config/portfolioConfig.ts and paste your Google Drive URL into videoSample01Url or videoSample02Url.',
      videoNoticeClose: 'Close',
      placeholderGuideTitle: 'Media & Link Configuration',
      placeholderGuideBody:
        'All project thumbnails are stored as replaceable placeholder files in public/images/. You can swap them with JPG, PNG, or WebP screenshots and add your Google Drive links inside src/config/portfolioConfig.ts.',
    },
    experience: {
      pageTitle: 'Experience & Education',
      pageSubtitle:
        'Practical business operations experience alongside formal Islamic scholarship and marketing training.',
      workHeading: 'Work Experience',
      companyName: 'JK Life Style Limited',
      durationLabel: 'Duration',
      durationValue: '5 Months',
      roleFocus: 'Retail, E-Commerce Operations & Customer Relations',
      responsibilitiesHeading: 'Key Responsibilities',
      responsibilities: [
        'Inventory Management',
        'Sales',
        'Call Center Operations',
        'Website Order Management',
        'Customer Service',
        'Outlet Operations',
      ],
      educationHeading: 'Education & Training',
      educationItems: [
        {
          title: 'Dawrah-e-Hadith',
          institution: 'Islamic Research Center Bangladesh, Bashundhara',
          focus: 'Higher Islamic Education & Classical Scholarship',
        },
        {
          title: 'The Art of Sales & Marketing',
          institution: 'As-Sunnah Skill Development Institute',
          focus: 'Professional Sales Strategy & Marketing Communication',
        },
      ],
    },
    contact: {
      pageTitle: 'Contact',
      pageSubtitle:
        'Have a project, collaboration, or job opportunity in mind? Reach out directly.',
      ctaHeading: "Let's Work Together",
      ctaText:
        'I am available for AI video creation, website design, digital content projects, and professional opportunities in Dhaka or remotely.',
      formHeading: 'Send a Message',
      fields: {
        name: 'Name',
        namePlaceholder: 'Your full name',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        subject: 'Subject',
        subjectPlaceholder: 'Project inquiry, collaboration, or role',
        message: 'Message',
        messagePlaceholder: 'Share a brief overview of your project or inquiry...',
      },
      submitButton: 'Send Message',
      submittingButton: 'Sending...',
      successTitle: 'Message Prepared & Submitted',
      successBody:
        'Thank you for reaching out. When hosted on Netlify, this form automatically records submissions in your Netlify Forms dashboard.',
      successNetlifyNote:
        'For local previews or custom hosts, you can also configure a Formspree endpoint or email address in src/config/portfolioConfig.ts, or copy your message below.',
      sendAnother: 'Send Another Message',
      copyMessage: 'Copy Message Text',
      copiedMessage: 'Copied to Clipboard',
      errorText:
        'Please complete all fields with a valid email address before submitting.',
      directHeading: 'Direct Contact Channels',
      emailLabel: 'Email',
      emailPlaceholderText: '[YOUR EMAIL — Update in portfolioConfig.ts]',
      whatsappLabel: 'WhatsApp',
      whatsappButton: 'Message on WhatsApp',
      whatsappPlaceholderNote:
        'WhatsApp number placeholder — configure whatsappNumber in src/config/portfolioConfig.ts to activate direct chat.',
      locationLabel: 'Location',
      socialHeading: 'Social & Profiles',
      socialPlaceholderNote:
        'Add your real profile URLs in src/config/portfolioConfig.ts to activate these links.',
      socialPlatforms: [
        { key: 'facebook', label: 'Facebook' },
        { key: 'linkedin', label: 'LinkedIn' },
        { key: 'youtube', label: 'YouTube' },
        { key: 'github', label: 'GitHub' },
      ],
      placeholderConfigNote:
        'Note: Email, WhatsApp number, and social URLs are intentionally left as editable placeholders so no fabricated contact details appear.',
    },
    footer: {
      tagline: 'Turning Ideas into Creative Digital Experiences.',
      navigationTitle: 'Pages',
      connectTitle: 'Connect',
      locationLine: 'Dhaka, Bangladesh',
      rights: 'All rights reserved.',
    },
  },

  bn: {
    meta: {
      siteTitle: 'আবু সাঈদ',
      role: 'এআই ভিডিও ক্রিয়েটর, ওয়েব ডিজাইনার, ফেসবুক মার্কেটার ও চ্যাটজিপিটি মার্কেটার',
      location: 'ঢাকা, বাংলাদেশ',
    },
    nav: {
      home: 'হোম',
      about: 'পরিচিতি',
      skills: 'দক্ষতা',
      services: 'সেবাসমূহ',
      projects: 'প্রজেক্ট',
      experience: 'অভিজ্ঞতা',
      contact: 'যোগাযোগ',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
    },
    home: {
      kicker: 'ঢাকা, বাংলাদেশ · নতুন প্রজেক্ট ও কাজের জন্য উন্মুক্ত',
      name: 'আবু সাঈদ',
      role: 'এআই ভিডিও ক্রিয়েটর, ওয়েব ডিজাইনার, ফেসবুক মার্কেটার ও চ্যাটজিপিটি মার্কেটার',
      headline: 'ধারণাকে রূপ দিই সৃজনশীল ডিজিটাল অভিজ্ঞতায়।',
      subheadline:
        'আমি এআই-ভিত্তিক প্রমোশনাল ও শিক্ষামূলক ভিডিও তৈরির পাশাপাশি আধুনিক ওয়েবসাইট ডিজাইন করি, আর ফেসবুক মার্কেটিং ও চ্যাটজিপিটি মার্কেটিং দিয়ে ব্র্যান্ডকে এগিয়ে নিতে সাহায্য করি।',
      primaryCta: 'আমার কাজ দেখুন',
      secondaryCta: 'যোগাযোগ করুন',
      profilePlaceholderTitle: '[আপনার প্রোফাইল ছবি]',
      profilePlaceholderHint: 'public/images/ থেকে সহজেই পরিবর্তনযোগ্য',
      overviewHeading: 'পোর্টফোলিও ঘুরে দেখুন',
      overviewIntro:
        'সহজ ও পরিচ্ছন্ন অভিজ্ঞতার জন্য প্রতিটি বিষয় আলাদা পেজে সাজানো হয়েছে, যাতে আপনি দ্রুত আমার পরিচয়, দক্ষতা, সেবা ও প্রজেক্টগুলো দেখতে পারেন।',
      pillars: [
        {
          title: 'পরিচিতি ও পটভূমি',
          description:
            'ইসলামি শিক্ষা, শিক্ষকতা ও ডিজিটাল সৃজনশীলতার সমন্বয়ে কীভাবে আমার কাজের ধরন গড়ে উঠেছে তা জানুন।',
          linkLabel: 'বিস্তারিত জানুন',
          to: '/about',
        },
        {
          title: 'দক্ষতা ও এআই টুলস',
          description:
            'ভিডিও এডিটিং, এআই ভয়েস, ওয়েব ডিজাইন ও ডিজিটাল মার্কেটিংয়ে আমি যে টুলসগুলো ব্যবহার করি তা দেখুন।',
          linkLabel: 'দক্ষতা ও টুলস দেখুন',
          to: '/skills',
        },
        {
          title: 'সেবাসমূহ',
          description:
            'ব্যবসা, শিক্ষামূলক উদ্যোগ ও ব্র্যান্ডের জন্য আমার এআই ভিডিও, ওয়েবসাইট ডিজাইন, ফেসবুক মার্কেটিং ও চ্যাটজিপিটি মার্কেটিং সেবাগুলো জানুন।',
          linkLabel: 'সব সেবা দেখুন',
          to: '/services',
        },
      ],
      featuredHeading: 'নির্বাচিত প্রজেক্ট',
      featuredSubheading:
        'আমার তৈরি শিক্ষামূলক ওয়েবসাইট ও এআই ভিডিও প্রোডাকশনের কিছু নমুনা।',
      viewAllProjects: 'সব প্রজেক্ট দেখুন',
      ctaBannerTitle: 'একসাথে কাজ করি',
      ctaBannerText:
        'এআই ভিডিও তৈরি, ওয়েবসাইট ডিজাইন, ফেসবুক মার্কেটিং বা চ্যাটজিপিটি মার্কেটিং নিয়ে কাজ করতে চাইলে যোগাযোগ করুন।',
      ctaBannerButton: 'কথা বলুন',
    },
    about: {
      pageTitle: 'আমার সম্পর্কে',
      pageSubtitle:
        'উদ্দেশ্যমূলক যোগাযোগ, ইসলামি শিক্ষার ভিত্তি এবং আধুনিক এআই সৃজনশীলতার সমন্বয়।',
      leadHeading: 'শিক্ষা ও প্রযুক্তির সমন্বয়ে সহজ ও অর্থবহ ডিজিটাল উপস্থাপনা।',
      paragraphs: [
        'আমি আবু সাঈদ—ঢাকা, বাংলাদেশে অবস্থানরত একজন এআই ভিডিও ক্রিয়েটর, ওয়েব ডিজাইনার, ফেসবুক মার্কেটার ও চ্যাটজিপিটি মার্কেটার। জটিল বা গুরুত্বপূর্ণ বিষয়গুলোকে সহজ ভিডিও এবং গোছানো ওয়েবসাইটের মাধ্যমে মানুষের সামনে তুলে ধরাই আমার কাজের মূল লক্ষ্য।',
        'এআই-ভিত্তিক সৃজনশীল কাজের প্রতি আমার গভীর আগ্রহ রয়েছে। স্ক্রিপ্ট লেখা, এআই ভয়েস জেনারেশন, ভিজ্যুয়াল সাজানো এবং ভিডিও এডিটিংয়ের মাধ্যমে আমি এমন প্রমোশনাল ও শিক্ষামূলক ভিডিও তৈরি করি যা দর্শকের মনোযোগ ধরে রাখে।',
        'ভিডিও তৈরির পাশাপাশি আধুনিক এআই টুলস, HTML ও CSS ব্যবহার করে আমি পরিচ্ছন্ন ওয়েবসাইট ডিজাইন করি। ডিজিটাল মার্কেটিং ও সৃজনশীল যোগাযোগের প্রতিও আমার আগ্রহ রয়েছে, যাতে প্রতিটি কনটেন্ট তার সঠিক লক্ষ্য পূরণ করতে পারে।',
        'ইসলামি শিক্ষা ও শিক্ষকতার পটভূমি আমাকে শৃঙ্খলা, স্পষ্টতা এবং দায়িত্বশীলভাবে তথ্য উপস্থাপনের অভ্যাস গড়ে দিয়েছে। শিক্ষামূলক উদ্যোগ কিংবা ব্যবসায়িক প্রচারণা—প্রতিটি কাজেই আমি সততা ও সহজবোধ্যতাকে গুরুত্ব দিই।',
      ],
      highlightsHeading: 'কাজের মূল ক্ষেত্রসমূহ',
      highlights: [
        {
          title: 'এআই ভিডিও প্রোডাকশন',
          detail:
            'শিক্ষামূলক ও প্রমোশনাল গল্প বলার জন্য স্ক্রিপ্ট, স্বাভাবিক এআই ভয়েস এবং গোছানো ভিডিও এডিটিং।',
        },
        {
          title: 'ওয়েব ডিজাইন ও উপস্থাপনা',
          detail:
            'আধুনিক এআই টুলস, HTML/CSS এবং GitHub-Netlify ওয়ার্কফ্লো ব্যবহার করে রেসপন্সিভ ওয়েবসাইট তৈরি।',
        },
        {
          title: 'ডিজিটাল মার্কেটিং ও কনটেন্ট',
          detail:
            'দর্শকের চাহিদা ও ব্যবসায়িক লক্ষ্য অনুযায়ী সোশ্যাল মিডিয়া এবং প্রমোশনাল কনটেন্ট পরিকল্পনা।',
        },
        {
          title: 'শিক্ষা ও শিক্ষকতার অভিজ্ঞতা',
          detail:
            'ইসলামি শিক্ষায় অধ্যয়ন ও পাঠদানের অভিজ্ঞতা থেকে অর্জিত স্পষ্ট ও প্রাঞ্জল উপস্থাপনা দক্ষতা।',
        },
      ],
      nextLinks: {
        skills: 'দক্ষতা দেখুন',
        projects: 'প্রজেক্ট দেখুন',
        contact: 'যোগাযোগ করুন',
      },
    },
    skills: {
      pageTitle: 'দক্ষতা ও টুলস',
      pageSubtitle:
        'এআই ভিডিও নির্মাণ, ওয়েব ডিজাইন, প্রোডাক্টিভিটি এবং ডিজিটাল মার্কেটিংয়ে ব্যবহৃত টুলসসমূহ।',
      categories: [
        {
          id: 'ai-creative',
          title: 'এআই ও ক্রিয়েটিভ টুলস',
          description:
            'আইডিয়া তৈরি, স্ক্রিপ্ট লেখা, কনটেন্ট পরিকল্পনা এবং স্বাভাবিক ভয়েস জেনারেশনের জন্য ব্যবহৃত।',
          items: ['ChatGPT', 'Claude', 'ElevenLabs', 'Cartesia'],
        },
        {
          id: 'video-editing',
          title: 'ভিডিও এডিটিং',
          description:
            'স্ক্রিপ্ট, ভয়েসওভার, ভিজ্যুয়াল, পেসিং ও সাবটাইটেল সমন্বয় করে পরিপূর্ণ ভিডিও তৈরি।',
          items: ['CapCut'],
        },
        {
          id: 'web-design',
          title: 'ওয়েব ডিজাইন ও ডেভেলপমেন্ট',
          description:
            'আধুনিক ও রেসপন্সিভ ওয়েবসাইট ডিজাইন, কোড ব্যবস্থাপনা এবং লাইভ পাবলিশিং।',
          items: ['Google AI Studio', 'HTML', 'CSS', 'GitHub', 'Netlify'],
        },
        {
          id: 'design-productivity',
          title: 'ডিজাইন ও প্রোডাক্টিভিটি',
          description:
            'ভিজ্যুয়াল ডিজাইন, প্রেজেন্টেশন, ডকুমেন্টেশন এবং দৈনন্দিন দাপ্তরিক কাজের জন্য।',
          items: [
            'Canva',
            'Microsoft Word',
            'Microsoft Excel',
            'Microsoft PowerPoint',
          ],
        },
        {
          id: 'digital-marketing',
          title: 'ডিজিটাল মার্কেটিং',
          description:
            'ব্র্যান্ড পরিচিতি, দর্শক সংযোগ এবং বিক্রয় বৃদ্ধির লক্ষ্যে প্রমোশনাল কনটেন্ট তৈরি।',
          items: [
            'সোশ্যাল মিডিয়া কনটেন্ট ক্রিয়েশন',
            'প্রমোশনাল কনটেন্ট',
            'মেটা / ফেসবুক অ্যাডস',
            'ফেসবুক মার্কেটিং',
            'চ্যাটজিপিটি মার্কেটিং',
            'সেলস ও মার্কেটিং',
          ],
        },
      ],
      workflowHeading: 'সমন্বিত কাজের প্রক্রিয়া',
      workflowText:
        'আমি প্রতিটি টুলকে আলাদাভাবে নয়, বরং একটি সমন্বিত প্রক্রিয়ায় ব্যবহার করি—যাতে ধারণা থেকে শুরু করে স্ক্রিপ্ট, ভয়েস, ভিডিও বা ওয়েবসাইট প্রকাশ পর্যন্ত প্রতিটি ধাপ নিখুঁত হয়।',
      ctaButton: 'সেবাসমূহ দেখুন',
    },
    services: {
      pageTitle: 'সেবাসমূহ',
      pageSubtitle:
        'ব্যবসা, শিক্ষামূলক প্রতিষ্ঠান ও ব্র্যান্ডের প্রয়োজন অনুযায়ী সাজানো সৃজনশীল ডিজিটাল সেবা।',
      items: [
        {
          number: '০১',
          title: 'এআই ভিডিও ক্রিয়েশন',
          summary:
            'আইডিয়া ও স্ক্রিপ্ট থেকে শুরু করে ভয়েস এবং এডিটিংসহ সম্পূর্ণ এআই ভিডিও তৈরি।',
          deliverables: [
            'ধারণা ও স্ক্রিপ্ট সাজানো',
            'এআই ভিজ্যুয়াল ও ভয়েস সমন্বয়',
            'পরিচ্ছন্ন এডিটিং ও ফাইনাল আউটপুট',
          ],
        },
        {
          number: '০২',
          title: 'প্রমোশনাল ও মার্কেটিং ভিডিও প্রোডাকশন',
          summary:
            'পণ্য, সেবা বা ক্যাম্পেইনকে স্পষ্টভাবে তুলে ধরার জন্য আকর্ষণীয় প্রমোশনাল ভিডিও।',
          deliverables: [
            'লক্ষ্যভিত্তিক বার্তা উপস্থাপন',
            'সোশ্যাল মিডিয়ার উপযোগী ফরম্যাট',
            'স্পষ্ট কল-টু-অ্যাকশন',
          ],
        },
        {
          number: '০৩',
          title: 'ওয়েবসাইট ডিজাইন',
          summary:
            'মোবাইল, ট্যাবলেট ও ডেস্কটপ উপযোগী আধুনিক, সহজবোধ্য এবং প্রফেশনাল ওয়েবসাইট ডিজাইন।',
          deliverables: [
            'সব ডিভাইসের জন্য রেসপন্সিভ লেআউট',
            'পরিচ্ছন্ন HTML/CSS কাঠামো',
            'GitHub ও Netlify ডিপ্লয়মেন্ট উপযোগী',
          ],
        },
        {
          number: '০৪',
          title: 'সোশ্যাল মিডিয়া ক্রিয়েটিভ কনটেন্ট',
          summary:
            'আপনার ব্র্যান্ড বা পেজকে সক্রিয় রাখতে নিয়মিত ভিজ্যুয়াল পোস্ট ও শর্ট ভিডিও কনটেন্ট।',
          deliverables: [
            'Canva দিয়ে ভিজ্যুয়াল পোস্ট ও ব্যানার',
            'শর্ট ভিডিও ও রিলস এডিটিং',
            'ক্যাম্পেইন উপযোগী কপি ও ডিজাইন',
          ],
        },
        {
          number: '০৫',
          title: 'এআই ভয়েস ও স্ক্রিপ্ট-ভিত্তিক ভিডিও প্রোডাকশন',
          summary:
            'সুনির্দিষ্ট স্ক্রিপ্ট ও স্বাভাবিক এআই ভয়েস ব্যবহার করে শিক্ষামূলক ও তথ্যনির্ভর ভিডিও।',
          deliverables: [
            'Claude ও ChatGPT দিয়ে স্ক্রিপ্ট পরিমার্জন',
            'ElevenLabs ও Cartesia ভয়েস জেনারেশন',
            'CapCut-এ নিখুঁত অডিও-ভিডিও সিঙ্ক',
          ],
        },
        {
          number: '০৬',
          title: 'ডিজিটাল কনটেন্ট সলিউশন',
          summary:
            'প্রেজেন্টেশন, ডকুমেন্টেশন, ওয়েব কনটেন্ট এবং প্রচারণামূলক সামগ্রীর সমন্বিত সমাধান।',
          deliverables: [
            'বহুমুখী ডিজিটাল কনটেন্ট প্রস্তুতি',
            'শিক্ষামূলক ও কর্পোরেট প্রেজেন্টেশন',
            'ওয়েব ও মার্কেটিং অ্যাসেট সমন্বয়',
          ],
        },
        {
          number: '০৭',
          title: 'ফেসবুক মার্কেটিং',
          summary:
            'ফেসবুক পেজ পরিচালনা, টার্গেটেড পোস্ট ও অ্যাড ক্যাম্পেইনের মাধ্যমে সঠিক কাস্টমারের কাছে ব্যবসা পৌঁছে দেওয়া।',
          deliverables: [
            'ফেসবুক পেজ সেটআপ ও কনটেন্ট পরিকল্পনা',
            'টার্গেটেড ফেসবুক অ্যাডস ক্যাম্পেইন',
            'অডিয়েন্স বৃদ্ধি ও এনগেজমেন্ট পর্যবেক্ষণ',
          ],
        },
        {
          number: '০৮',
          title: 'চ্যাটজিপিটি মার্কেটিং',
          summary:
            'চ্যাটজিপিটি দিয়ে তৈরি মার্কেটিং কনটেন্ট, কাস্টমার বার্তা ও ক্যাম্পেইন আইডিয়ার মাধ্যমে দ্রুত বেশি মানুষের কাছে পৌঁছানো।',
          deliverables: [
            'এআই দিয়ে মার্কেটিং কপি ও ক্যাপশন',
            'কাস্টমার মেসেজ ও উত্তর টেমপ্লেট',
            'ক্যাম্পেইন আইডিয়া ও কনটেন্ট পরিকল্পনা',
          ],
        },
      ],
      collaborationHeading: 'আপনার প্রজেক্টের জন্য বিশেষ পরিকল্পনা প্রয়োজন?',
      collaborationText:
        'একটি প্রমোশনাল ভিডিও, শিক্ষামূলক ওয়েবসাইট কিংবা নিয়মিত ডিজিটাল কনটেন্ট—আপনার প্রয়োজন অনুযায়ী আমরা কাজের পরিধি ঠিক করতে পারি।',
      collaborationButton: 'প্রজেক্ট নিয়ে কথা বলুন',
    },
    projects: {
      pageTitle: 'নির্বাচিত প্রজেক্টসমূহ',
      pageSubtitle:
        'আমার ওয়েব ডিজাইন এবং এআই ভিডিও প্রোডাকশন কাজের বাস্তব নমুনা।',
      creatorLabel: 'নির্মাতা',
      toolsLabel: 'ব্যবহৃত টুলস',
      items: [
        {
          id: 'ilmbridge-web',
          number: 'প্রজেক্ট ০১',
          title: 'IlmBridge ওয়েবসাইট',
          type: 'শিক্ষামূলক ওয়েবসাইট',
          description:
            'কুরআন, আরবি ভাষা এবং শিশুদের শিক্ষার ওপর কেন্দ্রিত একটি অনলাইন শিক্ষামূলক উদ্যোগ।',
          tools: ['Google AI Studio', 'HTML', 'CSS', 'GitHub', 'Netlify'],
          imageKey: 'project01Image',
          placeholderLabel: '[PROJECT IMAGE 01]',
          actionType: 'website',
          actionLabel: 'ওয়েবসাইট দেখুন',
        },
        {
          id: 'ilmbridge-video-01',
          number: 'প্রজেক্ট ০২',
          title: 'IlmBridge এআই ভিডিও নমুনা ০১',
          type: 'এআই প্রমোশনাল / শিক্ষামূলক ভিডিও',
          description:
            'IlmBridge-এর উদ্দেশ্য ও শিক্ষামূলক কার্যক্রম দর্শকদের সামনে তুলে ধরার জন্য তৈরি একটি এআই প্রমোশনাল ভিডিও।',
          creator: 'আবু সাঈদ',
          tools: ['Claude', 'ChatGPT', 'ElevenLabs', 'Cartesia', 'CapCut'],
          imageKey: 'project02Image',
          placeholderLabel: '[PROJECT IMAGE 02]',
          actionType: 'video01',
          actionLabel: 'ভিডিও দেখুন',
        },
        {
          id: 'ilmbridge-video-02',
          number: 'প্রজেক্ট ০৩',
          title: 'IlmBridge এআই ভিডিও নমুনা ০২',
          type: 'এআই প্রমোশনাল / শিক্ষামূলক ভিডিও',
          description:
            'স্ক্রিপ্ট থেকে শুরু করে ভয়েস সিন্থেসিস ও এডিটিংয়ের সমন্বয়ে তৈরি দ্বিতীয় এআই প্রমোশনাল ও শিক্ষামূলক ভিডিও।',
          creator: 'আবু সাঈদ',
          tools: ['Claude', 'ChatGPT', 'ElevenLabs', 'Cartesia', 'CapCut'],
          imageKey: 'project03Image',
          placeholderLabel: '[PROJECT IMAGE 03]',
          actionType: 'video02',
          actionLabel: 'ভিডিও দেখুন',
        },
      ],
      videoNoticeTitle: 'গুগল ড্রাইভ ভিডিও লিংক যুক্ত করা প্রয়োজন',
      videoNoticeBody:
        'এই বাটনটি আপনার মূল গুগল ড্রাইভ ভিডিও নতুন ট্যাবে খোলার জন্য প্রস্তুত রয়েছে। তবে কনফিগারেশন ফাইলে এখনো ভিডিও লিংকটি যুক্ত করা হয়নি।',
      videoNoticeConfigHint:
        'লিংক যুক্ত করতে: src/config/portfolioConfig.ts ফাইলে গিয়ে videoSample01Url বা videoSample02Url-এ আপনার গুগল ড্রাইভ লিংকটি পেস্ট করুন।',
      videoNoticeClose: 'বন্ধ করুন',
      placeholderGuideTitle: 'ছবি ও ভিডিও লিংক পরিবর্তন নির্দেশিকা',
      placeholderGuideBody:
        'প্রজেক্টের ছবিগুলো public/images/ ফোল্ডারে প্লেসহোল্ডার হিসেবে রাখা আছে। পরবর্তীতে আপনার আসল JPG, PNG বা WebP ছবি এবং গুগল ড্রাইভ লিংক src/config/portfolioConfig.ts থেকে সহজেই যুক্ত করতে পারবেন।',
    },
    experience: {
      pageTitle: 'অভিজ্ঞতা ও শিক্ষা',
      pageSubtitle:
        'ব্যবসায়িক অপারেশন ও গ্রাহক সেবার বাস্তব অভিজ্ঞতা এবং আনুষ্ঠানিক শিক্ষা ও প্রশিক্ষণ।',
      workHeading: 'কর্মঅভিজ্ঞতা',
      companyName: 'জে কে লাইফ স্টাইল লিমিটেড (JK Life Style Limited)',
      durationLabel: 'সময়কাল',
      durationValue: '৫ মাস',
      roleFocus: 'রিটেইল, ই-কমার্স অপারেশন ও কাস্টমার সার্ভিস',
      responsibilitiesHeading: 'মূল দায়িত্বসমূহ',
      responsibilities: [
        'ইনভেন্টরি ম্যানেজমেন্ট',
        'বিক্রয় (Sales)',
        'কল সেন্টার অপারেশন',
        'ওয়েবসাইট অর্ডার ম্যানেজমেন্ট',
        'কাস্টমার সার্ভিস',
        'আউটলেট অপারেশন',
      ],
      educationHeading: 'শিক্ষা ও প্রশিক্ষণ',
      educationItems: [
        {
          title: 'দাওরায়ে হাদিস (Dawrah-e-Hadith)',
          institution: 'ইসলামিক রিসার্চ সেন্টার বাংলাদেশ, বসুন্ধরা',
          focus: 'উচ্চতর ইসলামি শিক্ষা ও হাদিস শাস্ত্র',
        },
        {
          title: 'দ্য আর্ট অব সেলস অ্যান্ড মার্কেটিং',
          institution: 'আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট',
          focus: 'পেশাদার বিক্রয় কৌশল ও মার্কেটিং যোগাযোগ',
        },
      ],
    },
    contact: {
      pageTitle: 'যোগাযোগ',
      pageSubtitle:
        'কোনো প্রজেক্ট, সহযোগিতা বা কাজের সুযোগ নিয়ে কথা বলতে চাইলে সরাসরি বার্তা পাঠান।',
      ctaHeading: 'একসাথে কাজ করি',
      ctaText:
        'ঢাকায় অথবা রিমোটলি এআই ভিডিও ক্রিয়েশন, ওয়েবসাইট ডিজাইন ও ডিজিটাল কনটেন্ট প্রজেক্টের জন্য আমি উন্মুক্ত।',
      formHeading: 'বার্তা পাঠান',
      fields: {
        name: 'নাম',
        namePlaceholder: 'আপনার পূর্ণ নাম',
        email: 'ইমেইল',
        emailPlaceholder: 'you@example.com',
        subject: 'বিষয়',
        subjectPlaceholder: 'প্রজেক্ট, কাজ বা সহযোগিতার বিষয়',
        message: 'বার্তা',
        messagePlaceholder: 'আপনার প্রজেক্ট বা প্রয়োজন সম্পর্কে সংক্ষেপে লিখুন...',
      },
      submitButton: 'বার্তা পাঠান',
      submittingButton: 'পাঠানো হচ্ছে...',
      successTitle: 'বার্তা প্রস্তুত ও জমা হয়েছে',
      successBody:
        'যোগাযোগ করার জন্য ধন্যবাদ। ওয়েবসাইটটি Netlify-তে হোস্ট করা থাকলে এই ফর্মের তথ্য স্বয়ংক্রিয়ভাবে Netlify Forms ড্যাশবোর্ডে সংরক্ষিত হবে।',
      successNetlifyNote:
        'লোকাল প্রিভিউ বা অন্য হোস্টিংয়ের ক্ষেত্রে src/config/portfolioConfig.ts ফাইলে Formspree বা ইমেইল যুক্ত করতে পারেন, অথবা নিচ থেকে বার্তাটি কপি করে রাখতে পারেন।',
      sendAnother: 'আরেকটি বার্তা পাঠান',
      copyMessage: 'বার্তাটি কপি করুন',
      copiedMessage: 'কপি হয়েছে',
      errorText: 'অনুগ্রহ করে সঠিক ইমেইলসহ সবগুলো ঘর পূরণ করুন।',
      directHeading: 'সরাসরি যোগাযোগ',
      emailLabel: 'ইমেইল',
      emailPlaceholderText: '[আপনার ইমেইল — portfolioConfig.ts থেকে যুক্ত করুন]',
      whatsappLabel: 'হোয়াটসঅ্যাপ',
      whatsappButton: 'হোয়াটসঅ্যাপে বার্তা দিন',
      whatsappPlaceholderNote:
        'হোয়াটসঅ্যাপ নম্বর প্লেসহোল্ডার — সরাসরি চ্যাট সক্রিয় করতে src/config/portfolioConfig.ts ফাইলে whatsappNumber যুক্ত করুন।',
      locationLabel: 'অবস্থান',
      socialHeading: 'সোশ্যাল ও প্রোফাইল লিংক',
      socialPlaceholderNote:
        'লিংকগুলো সক্রিয় করতে src/config/portfolioConfig.ts ফাইলে আপনার আসল প্রোফাইল URL যুক্ত করুন।',
      socialPlatforms: [
        { key: 'facebook', label: 'ফেসবুক' },
        { key: 'linkedin', label: 'লিংকডইন' },
        { key: 'youtube', label: 'ইউটিউব' },
        { key: 'github', label: 'গিটহাব' },
      ],
      placeholderConfigNote:
        'বিঃদ্রঃ কোনো কাল্পনিক তথ্য এড়াতে ইমেইল, হোয়াটসঅ্যাপ নম্বর এবং সোশ্যাল লিংকগুলো পরিবর্তনযোগ্য প্লেসহোল্ডার হিসেবে রাখা হয়েছে।',
    },
    footer: {
      tagline: 'ধারণাকে রূপ দিই সৃজনশীল ডিজিটাল অভিজ্ঞতায়।',
      navigationTitle: 'পেজসমূহ',
      connectTitle: 'যোগাযোগ',
      locationLine: 'ঢাকা, বাংলাদেশ',
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
    },
  },
};
