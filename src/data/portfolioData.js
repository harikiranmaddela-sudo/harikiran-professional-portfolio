/**
 * Single source of truth for Maddela Harikiran's portfolio.
 *
 * HOW TO UPDATE:
 * 1. Replace profile photo: drop your image into `public/images/profile.jpg`
 *    and set `profile.photo` to `"/images/profile.jpg"`.
 * 2. Add social links: paste real URLs into `socials.linkedin` and `socials.instagram`.
 *    Leave as `""` to keep them safely labelled as placeholders.
 * 3. Add portfolio items: edit `portfolioItems` below, add thumbnails to
 *    `public/images/portfolio/`, set `videoUrl` / `youtubeId` / `externalUrl`,
 *    and change `isPlaceholder` to `false`.
 */

export const profile = {
  brandName: 'HARIKIRAN',
  fullName: 'Maddela Harikiran',
  greeting: "Hi, I'm Harikiran.",
  designation: 'Social Media Manager | Content Creator | Community Management Specialist',
  shortRole: 'Social Media Manager & Content Creator',
  heroHeadline: 'Turning Creative Ideas Into Engaging Digital Experiences.',
  heroDescription:
    'Creating engaging content, building digital communities and helping brands grow through creative social media strategies.',
  aboutHighlight:
    'Creating meaningful digital experiences through content, creativity and social media strategy.',
  experienceSummary: '3+ Years',
  location: 'Bengaluru, Whitefield, India',
  phone: '+91 9347486002',
  phoneHref: 'tel:+919347486002',
  email: 'harikiranmaddela2002@gmail.com',
  emailHref: 'mailto:harikiranmaddela2002@gmail.com',
  industry:
    'Social Media Management, Digital Marketing, Content Creation, Brand Management and Community Engagement',
  /**
   * Set to "/images/profile.jpg" once you place your photo in public/images/profile.jpg.
   * While empty (or if the image fails to load), a premium portrait placeholder is displayed.
   */
  photo: '/images/profile.jpg',
  aboutParagraphs: [
    'I am a Social Media Manager with 3+ years of experience in planning, creating and publishing engaging content for brand social media channels.',
    'I have experience in developing social media strategies, managing digital brand identities, creating short-form videos, planning content calendars and building online communities.',
    'I successfully grew an Instagram account from zero to 2,500 followers, with reels consistently crossing 10K+ views each.',
    'I enjoy identifying trending topics, memes, trending audio and new content formats and adapting them to create engaging content for brands.',
  ],
  expertise: [
    'Social Media Strategy and Execution',
    'Content Creation and Management',
    'Instagram Growth',
    'Digital Brand Management',
    'Short-form Video Creation',
    'Reels and YouTube Shorts',
    'Content Calendar Management',
    'Caption and Copywriting',
    'Community Engagement',
    'Social Media Analytics',
    'Trend Research',
    'Performance Tracking',
  ],
};

export const socials = {
  // Replace empty strings with your real profile URLs when ready.
  linkedin: '',
  instagram: 'https://www.instagram.com/maddela.harikiran/',
  youtube: '',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const experiences = [
  {
    id: 'specialist-2026',
    company: 'Trigovex Technologies Pvt Ltd',
    role: 'Social Media and Content Creation Specialist',
    employmentType: 'Full-time',
    duration: 'April 2026 – Present',
    location: 'Hyderabad, Telangana, India',
    highlights: ['0 → 2,500 IG Followers', '10K+ Reel Views', 'IG • YT • FB Strategy'],
    responsibilities: [
      'Lead social media strategy and execution across Instagram, YouTube, Facebook and other platforms.',
      "Built the brand's Instagram account from zero to 2,500 followers.",
      'Created reels that consistently reached 10K+ views each.',
      'Manage digital brand identity and maintain consistent brand voice and visuals across social media channels.',
      'Plan content calendars and publish reels, Shorts, stories, carousels and posts.',
      'Monitor social media performance, including reach, engagement, followers and shares.',
      'Prepare and share weekly social media performance insights.',
    ],
    featuredIndices: [1, 2],
  },
  {
    id: 'executive-2023',
    company: 'Trigovex Technologies Pvt Ltd',
    role: 'Social Media Executive',
    employmentType: '',
    duration: 'June 2023 – May 2025',
    location: 'Hyderabad, Telangana, India (Remote)',
    highlights: ['Content Calendars', 'English & Hindi Copy', 'Community Management'],
    responsibilities: [
      'Planned and managed content calendars across Instagram, YouTube, Facebook and other social media platforms.',
      'Scripted, created and published reels, Shorts, stories, carousels and posts.',
      'Identified trending topics, memes and trending audio and adapted them for the brand.',
      'Created captions and copywriting content in English and Hindi.',
      'Collaborated with designers and video editors to brief and review creative content.',
      'Managed community engagement through comments, direct messages and conversations.',
      'Monitored reach, engagement, followers and shares.',
      'Shared weekly performance insights.',
      'Conducted competitor research and explored new content ideas and formats.',
    ],
    featuredIndices: [1, 3, 5],
  },
];

export const achievements = [
  {
    id: 'exp-years',
    type: 'counter',
    prefix: '',
    value: 3,
    suffix: '+',
    label: 'Years of Experience',
    description: 'Hands-on experience across social media management, content creation and brand engagement.',
    accent: 'from-violet-500 to-indigo-500',
    glow: 'rgba(139, 92, 246, 0.25)',
    icon: 'award',
  },
  {
    id: 'ig-growth',
    type: 'counter',
    prefix: '0 → ',
    value: 2500,
    suffix: '',
    formatComma: true,
    label: 'Instagram Followers',
    description: 'Grew an Instagram account organically from zero to 2,500 followers.',
    accent: 'from-fuchsia-500 to-purple-500',
    glow: 'rgba(217, 70, 239, 0.25)',
    icon: 'trending',
  },
  {
    id: 'reel-views',
    type: 'counter',
    prefix: '',
    value: 10,
    suffix: 'K+',
    label: 'Consistent Reel Views',
    description: 'Created short-form reels consistently achieving 10K+ views each.',
    accent: 'from-cyan-400 to-blue-500',
    glow: 'rgba(34, 211, 238, 0.25)',
    icon: 'play',
  },
  {
    id: 'multi-platform',
    type: 'text',
    displayValue: 'IG · YT · FB',
    label: 'Multi-Platform Management',
    description: 'Experience managing multiple social media platforms, including Instagram, YouTube and Facebook.',
    accent: 'from-blue-500 to-cyan-400',
    glow: 'rgba(59, 130, 246, 0.25)',
    icon: 'layers',
  },
];

export const skillCategories = [
  {
    id: 'creation',
    code: 'A',
    title: 'Content Creation & Video Editing',
    subtitle: 'Short-form storytelling, visual design and crisp edits.',
    accent: 'purple',
    items: [
      { name: 'Canva', icon: 'canva', color: '#00C4CC' },
      { name: 'CapCut', icon: 'capcut', color: '#FFFFFF' },
      { name: 'InShot', icon: 'inshot', color: '#FF4B7D' },
      { name: 'Short-form Video Editing', icon: 'scissors', color: '#C084FC' },
      { name: 'Reels Creation', icon: 'clapperboard', color: '#E1306C' },
      { name: 'YouTube Shorts', icon: 'youtubeShorts', color: '#FF0033' },
      { name: 'Creative Content Development', icon: 'sparkles', color: '#38BDF8' },
    ],
  },
  {
    id: 'platforms',
    code: 'B',
    title: 'Social Media Platforms',
    subtitle: 'Platform-native content formats and audience growth.',
    accent: 'blue',
    items: [
      { name: 'Instagram', icon: 'instagram', color: '#E4405F' },
      { name: 'YouTube', icon: 'youtube', color: '#FF0000' },
      { name: 'YouTube Shorts', icon: 'youtubeShorts', color: '#FF0033' },
      { name: 'Facebook', icon: 'facebook', color: '#1877F2' },
    ],
  },
  {
    id: 'analytics',
    code: 'C',
    title: 'Analytics & Management Tools',
    subtitle: 'Tracking reach, engagement, followers and weekly insights.',
    accent: 'cyan',
    items: [
      { name: 'Instagram Insights', icon: 'insights', color: '#E1306C' },
      { name: 'YouTube Studio', icon: 'youtubeStudio', color: '#FF0033' },
      { name: 'Meta Business Suite', icon: 'meta', color: '#0866FF' },
    ],
  },
  {
    id: 'writing',
    code: 'D',
    title: 'Writing & Communication',
    subtitle: 'Bilingual brand copy tailored for audience connection.',
    accent: 'purple',
    items: [
      { name: 'Caption Writing', icon: 'messageSquare', color: '#A855F7' },
      { name: 'Copywriting', icon: 'penTool', color: '#818CF8' },
      { name: 'English Content Writing', icon: 'fileText', color: '#38BDF8' },
      { name: 'Hindi Content Writing', icon: 'languages', color: '#22D3EE' },
    ],
  },
  {
    id: 'strategy',
    code: 'E',
    title: 'Strategy & Management',
    subtitle: 'Structured calendars, trend agility and active communities.',
    accent: 'blue',
    items: [
      { name: 'Social Media Strategy and Execution', icon: 'compass', color: '#A855F7' },
      { name: 'Digital Brand Management', icon: 'badgeCheck', color: '#60A5FA' },
      { name: 'Content Calendar Planning', icon: 'calendar', color: '#22D3EE' },
      { name: 'Trend Research', icon: 'flame', color: '#FB7185' },
      { name: 'Influencer and Creator Coordination', icon: 'users', color: '#818CF8' },
      { name: 'Community Management', icon: 'heartHandshake', color: '#34D399' },
      { name: 'Social Media Performance Tracking', icon: 'lineChart', color: '#38BDF8' },
    ],
  },
  {
    id: 'ai',
    code: 'F',
    title: 'AI Tools',
    subtitle: 'Modern workflows supporting ideation, scripting and research.',
    accent: 'cyan',
    items: [
      { name: 'ChatGPT', icon: 'chatgpt', color: '#10A37F' },
      { name: 'AI-assisted Content Creation', icon: 'cpu', color: '#22D3EE' },
    ],
  },
];

export const portfolioCategories = [
  'All',
  'Instagram Reels',
  'Instagram Posts',
  'Carousel Designs',
  'YouTube Shorts',
  'Social Media Campaigns',
  'Creative Content Concepts',
];

/**
 * PORTFOLIO ITEMS
 *
 * Includes Maddela Harikiran's real published Instagram Reels plus clearly
 * labelled upload placeholder slots for remaining categories.
 *
 * Supported media fields per item:
 * - thumbnail: "/images/portfolio/your-cover.jpg" (local cover image)
 * - videoUrl: "/videos/your-reel.mp4" or hosted MP4 link (renders HTML5 video player)
 * - youtubeId: "dQw4w9WgXcQ" (11-char YouTube video/Short ID — renders nocookie embed)
 * - instagramEmbedUrl: "https://www.instagram.com/reel/<CODE>/embed/captioned/"
 * - externalUrl: "https://www.instagram.com/reel/..." (opens live post externally)
 * - isPlaceholder: set to `false` once populated with real work
 */
export const portfolioItems = [
  {
    id: 'reel-DetxCTETBBy',
    title: 'Exploring Ulavapadu & Nearby Villages',
    category: 'Instagram Reels',
    handle: '@maddela.harikiran',
    aspect: '9:16',
    shortDescription:
      'Creator intro reel inviting viewers to explore Ulavapadu and surrounding villages — events, food and hidden spots.',
    fullDescription:
      'Published on @maddela.harikiran: "Follow me to explore Ulavapadu and the villages around it. Events, food, hidden spots, all coming in my next videos."',
    deliverables: ['9:16 Instagram Reel', 'Personal Creator Series', 'Live Instagram Link'],
    accent: 'from-amber-500/25 via-purple-500/15 to-cyan-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DetxCTETBBy.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DetxCTETBBy/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DetxCTETBBy/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DOOKOKCEgcO',
    title: 'Discover Trigovex Technologies Pvt Ltd',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Brand overview reel introducing web development, app development, AI solutions and software services at Trigovex.',
    fullDescription:
      'Published on @trigovex: "Discover Trigovex Technologies Pvt Ltd – your trusted partner for web development, app development, AI solutions, software & more."',
    deliverables: ['Brand Introduction Reel', '9:16 Vertical Format', 'Live Instagram Link'],
    accent: 'from-violet-500/25 via-indigo-500/15 to-cyan-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DOOKOKCEgcO.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DOOKOKCEgcO/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DOOKOKCEgcO/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DO2xLYwEQgH',
    title: 'Website Offer — Just ₹6,500',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Promotional short-form reel showcasing affordable, ready-to-launch business website packages.',
    fullDescription:
      'Published on @trigovex: "Get Your Own Website for Just ₹6,500! Book now via WhatsApp — Professional, affordable & ready to launch."',
    deliverables: ['Promotional Reel', 'Hook & Offer CTA', 'Live Instagram Link'],
    accent: 'from-fuchsia-500/25 via-purple-500/15 to-blue-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DO2xLYwEQgH.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DO2xLYwEQgH/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DO2xLYwEQgH/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DcsTFWURGpa',
    title: 'Every Business Needs This!',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Hook-driven short-form reel crafted for Hyderabad business audiences around website development.',
    fullDescription:
      'Published on @trigovex: "EVERY BUSINESS NEEDS THIS! #websitedevelopment #hyderabad #viral #instagram #trend."',
    deliverables: ['Hook-Led Reel', 'Trend Hashtag Strategy', 'Live Instagram Link'],
    accent: 'from-blue-500/25 via-purple-500/15 to-fuchsia-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DcsTFWURGpa.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DcsTFWURGpa/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DcsTFWURGpa/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DcyYIG2Sabc',
    title: 'Comment “HI” — Website Inquiry Reel',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Engagement-driven CTA reel inviting viewers to comment “HI” or reach out directly for website services.',
    fullDescription:
      'Published on @trigovex: "Comment ‘HI’ or call us — visit www.trigovex.com #instagram #trend #viral #websitedevelopment."',
    deliverables: ['Comment-CTA Reel', 'Lead Generation Copy', 'Live Instagram Link'],
    accent: 'from-cyan-500/25 via-indigo-500/15 to-purple-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DcyYIG2Sabc.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DcyYIG2Sabc/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DcyYIG2Sabc/',
    isPlaceholder: false,
  },
  {
    id: 'reel-Dc7q7rSxRGZ',
    title: 'Professional E-Commerce Website Promo',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Professional E-Commerce Website at an Affordable Price 🔥💰 #EcommerceWebsite #SmallBusiness #OnlineStore #WebDevelopment #hyderabad',
    fullDescription:
      'Published on @trigovex: "Professional E-Commerce Website at an Affordable Price 🔥💰 #EcommerceWebsite #SmallBusiness #OnlineStore #WebDevelopment #hyderabad."',
    deliverables: ['E-Commerce Promo Reel', 'Hashtag & Audience Targeting', 'Live Instagram Link'],
    accent: 'from-purple-500/25 via-fuchsia-500/15 to-blue-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/Dc7q7rSxRGZ.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/Dc7q7rSxRGZ/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/Dc7q7rSxRGZ/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DdAy00_SLwf',
    title: '3 Businesses కి FREE Website!',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Regional Telugu-English giveaway reel designed to spark conversation and community participation.',
    fullDescription:
      'Published on @trigovex: "3 Businesses కి FREE Website! #viral #instagram #free #webdevelopment #hyderabad."',
    deliverables: ['Regional Giveaway Reel', 'Telugu-English Hook', 'Live Instagram Link'],
    accent: 'from-rose-500/25 via-purple-500/15 to-indigo-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DdAy00_SLwf.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DdAy00_SLwf/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DdAy00_SLwf/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DdeFBXbJiXF',
    title: 'Comment “Website” — Giveaway Follow-Up',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Interactive follow-up reel prompting viewers to comment “Website” to connect with the offer.',
    fullDescription:
      'Published on @trigovex: "Comment \\"Website\\". Winners Websites. #instagram #trend #reels #ithub."',
    deliverables: ['Series Follow-Up Reel', 'Comment Prompt CTA', 'Live Instagram Link'],
    accent: 'from-indigo-500/25 via-violet-500/15 to-cyan-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DdeFBXbJiXF.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DdeFBXbJiXF/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DdeFBXbJiXF/',
    isPlaceholder: false,
  },
  {
    id: 'reel-Dd3v68kzJ2M',
    title: 'Comment “Business” — Small Business Reel',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'Lead-generation reel speaking directly to small business owners seeking online presence in Hyderabad.',
    fullDescription:
      'Published on @trigovex: "Comment \\"Business\\". For More Details #instagram #hyderabad #viral #website #smallbusiness."',
    deliverables: ['Small Business Reel', 'Engagement CTA', 'Live Instagram Link'],
    accent: 'from-violet-500/25 via-blue-500/15 to-cyan-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/Dd3v68kzJ2M.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/Dd3v68kzJ2M/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/Dd3v68kzJ2M/',
    isPlaceholder: false,
  },
  {
    id: 'reel-Dd1U1CITL3u',
    title: 'DM Us “WEBSITE” — Low-Budget Offer',
    category: 'Instagram Reels',
    handle: '@trigovex',
    aspect: '9:16',
    shortDescription:
      'DM-conversion reel guiding local founders and startups to message for affordable website options.',
    fullDescription:
      'Published on @trigovex: "DM us “WEBSITE” to get started! #instagram #hyderabad #thub #businesswebsite #lowbudgetwebsite."',
    deliverables: ['DM Funnel Reel', 'Startup Audience Focus', 'Live Instagram Link'],
    accent: 'from-blue-500/25 via-cyan-500/15 to-violet-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/Dd1U1CITL3u.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/Dd1U1CITL3u/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/Dd1U1CITL3u/',
    isPlaceholder: false,
  },
  {
    id: 'reel-DY4yUvvxTG_',
    title: 'Ulavapadu Sweet Mangoes — Product Reel',
    category: 'Instagram Reels',
    handle: '@ulavapadu_sweet_mangoes',
    aspect: '9:16',
    shortDescription:
      'Regional product showcase reel — “Just Bite Your Tanginess 🥭” celebrating Ulavapadu mangoes.',
    fullDescription:
      'Published on @ulavapadu_sweet_mangoes: "Just Bite Your Tanginess 🥭 #ulavapadumangoes #andhrapradesh #hyderabad #karnataka #trending."',
    deliverables: ['Product Showcase Reel', 'Regional Food Content', 'Live Instagram Link'],
    accent: 'from-amber-500/25 via-orange-500/15 to-fuchsia-500/10',
    tagColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10',
    thumbnail: '/images/portfolio/DY4yUvvxTG_.jpg',
    videoUrl: '',
    youtubeId: '',
    instagramEmbedUrl: 'https://www.instagram.com/reel/DY4yUvvxTG_/embed/captioned/',
    externalUrl: 'https://www.instagram.com/reel/DY4yUvvxTG_/',
    isPlaceholder: false,
  },
  {
    id: 'slot-posts',
    title: 'Static Post Design Slot',
    category: 'Instagram Posts',
    aspect: '4:5',
    shortDescription:
      'Placeholder slot prepared for a branded Instagram graphic, announcement post or visual storytelling frame.',
    fullDescription:
      'Replace this slot with high-resolution static post creative exported from Canva or your design workflow along with copywriting context.',
    slotHint: 'Add 4:5 post image preview and optional caption breakdown',
    deliverables: ['4:5 Graphic Preview', 'Brand Voice Copy', 'Post Link'],
    accent: 'from-violet-500/25 via-indigo-500/15 to-cyan-500/10',
    tagColor: 'text-violet-300 border-violet-400/30 bg-violet-500/10',
    thumbnail: '',
    videoUrl: '',
    youtubeId: '',
    externalUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'slot-carousels',
    title: 'Educational Carousel Slot',
    category: 'Carousel Designs',
    aspect: '4:5',
    shortDescription:
      'Placeholder slot ready to feature multi-slide educational, informative or narrative carousel decks.',
    fullDescription:
      'Showcase your cover slide, visual hierarchy, narrative flow and save-worthy content structure once your actual carousel graphics are ready.',
    slotHint: 'Add carousel cover image or linked Instagram/LinkedIn post',
    deliverables: ['Cover Slide Preview', 'Slide Flow Summary', 'External Link'],
    accent: 'from-blue-500/25 via-indigo-500/15 to-purple-500/10',
    tagColor: 'text-blue-300 border-blue-400/30 bg-blue-500/10',
    thumbnail: '',
    videoUrl: '',
    youtubeId: '',
    externalUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'slot-shorts',
    title: 'YouTube Shorts Embed Slot',
    category: 'YouTube Shorts',
    aspect: '9:16',
    shortDescription:
      'Placeholder slot built to embed a real YouTube Short directly inside the portfolio modal preview.',
    fullDescription:
      'Paste the 11-character YouTube video ID into the `youtubeId` field of this item in src/data/portfolioData.js to enable a privacy-enhanced embedded player.',
    slotHint: 'Supports native YouTube video/Shorts embed via youtubeId',
    deliverables: ['YouTube Embed Player', 'Title & Scripting Notes', 'Channel Link'],
    accent: 'from-rose-500/25 via-purple-500/15 to-indigo-500/10',
    tagColor: 'text-rose-300 border-rose-400/30 bg-rose-500/10',
    thumbnail: '',
    videoUrl: '',
    youtubeId: '',
    externalUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'slot-campaigns',
    title: 'Social Media Campaign Slot',
    category: 'Social Media Campaigns',
    aspect: '16:9',
    shortDescription:
      'Placeholder slot reserved for documenting a real campaign objective, content rollout and verified observations.',
    fullDescription:
      'When you are ready to publish a case study, add real approved visuals, platform breakdown and verified outcomes here without altering the layout.',
    slotHint: 'Add approved campaign banner, overview and live social links',
    deliverables: ['Campaign Objective', 'Content Mix', 'Verified Insights'],
    accent: 'from-cyan-500/25 via-blue-500/15 to-violet-500/10',
    tagColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
    thumbnail: '',
    videoUrl: '',
    youtubeId: '',
    externalUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'slot-concepts',
    title: 'Creative Content Concept Slot',
    category: 'Creative Content Concepts',
    aspect: '16:9',
    shortDescription:
      'Placeholder slot ready for moodboards, trend-led meme concepts, scripts or bilingual campaign ideas.',
    fullDescription:
      'Highlight original creative thinking—from trend discovery and hook scripting in English/Hindi to visual reference boards—once uploaded.',
    slotHint: 'Add concept preview image, script deck or reference link',
    deliverables: ['Trend Insight', 'Script / Hook Concept', 'Visual Direction'],
    accent: 'from-indigo-500/25 via-cyan-500/15 to-purple-500/10',
    tagColor: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/10',
    thumbnail: '',
    videoUrl: '',
    youtubeId: '',
    externalUrl: '',
    isPlaceholder: true,
  },
];

export const workflowSteps = [
  {
    step: '01',
    title: 'Research and Trend Identification',
    description:
      'Tracking trending topics, memes, trending audio, competitor content and evolving short-form formats.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Content Strategy and Planning',
    description:
      'Aligning content pillars, brand voice and structured calendars across Instagram, YouTube and Facebook.',
    icon: 'compass',
  },
  {
    step: '03',
    title: 'Content Creation and Editing',
    description:
      'Scripting, designing, editing reels and Shorts, writing bilingual captions and collaborating with creatives.',
    icon: 'video',
  },
  {
    step: '04',
    title: 'Publishing and Scheduling',
    description:
      'Maintaining consistency across reels, Shorts, stories, carousels and static posts via managed schedules.',
    icon: 'calendar',
  },
  {
    step: '05',
    title: 'Community Engagement',
    description:
      'Building conversations through timely comments, direct messages and genuine audience interaction.',
    icon: 'messages',
  },
  {
    step: '06',
    title: 'Performance Analysis and Improvement',
    description:
      'Reviewing reach, engagement, followers and shares to prepare weekly insights and refine future content.',
    icon: 'analytics',
  },
];

export const education = {
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Electronics and Communication Engineering',
  college: 'Swarnandhra College of Engineering and Technology',
  university: 'JNTUK',
  location: 'Narsapur',
  graduationYear: '2023',
};

export const strengths = [
  {
    title: 'Creative, curious and fast-moving',
    description: 'Always exploring fresh formats, hooks and digital ideas before they peak.',
    icon: 'sparkles',
  },
  {
    title: 'Organised for multiple content calendars',
    description: 'Structured enough to plan, coordinate and publish across several content schedules simultaneously.',
    icon: 'calendarCheck',
  },
  {
    title: 'Strong understanding of Indian internet culture',
    description: 'Naturally tunes into regional humour, memes, audio trends and audience sensibilities.',
    icon: 'globe',
  },
  {
    title: 'Clear communication and teamwork',
    description: 'Collaborates smoothly with designers, video editors and stakeholders through sharp briefs and feedback.',
    icon: 'users',
  },
  {
    title: 'Strong ownership and initiative',
    description: 'Takes end-to-end responsibility from ideation and execution to weekly insights.',
    icon: 'shieldCheck',
  },
];

export const languages = [
  {
    name: 'English',
    native: 'English',
    note: 'Professional content & brand communication',
  },
  {
    name: 'Hindi',
    native: 'हिन्दी',
    note: 'Captions, scripts & audience engagement',
  },
  {
    name: 'Telugu',
    native: 'తెలుగు',
    note: 'Regional cultural nuance & communication',
  },
];
