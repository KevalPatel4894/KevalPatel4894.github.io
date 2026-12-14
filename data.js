const PROFILE = {
  name: "KEVAL RATILAL KAILA",
  shortName: "Keval Kaila",
  title: "Senior Software Engineer — Flutter | Android | Kotlin",
  location: "Surendranagar, Gujarat, India",
  phone: "+91 84017 52451",
  email: "keval201561@gmail.com",
  developerStoreUrl: "https://play.google.com/store/apps/dev?id=5907210230029872850",
  experienceYears: "10+ Years",
  summary:
    "Senior Software Engineer with 10+ years of experience designing, developing, and delivering high-quality mobile applications using Flutter, Android (Kotlin, Java), and Jetpack Compose. Expertise in GetX, MVVM, Clean Architecture, Firebase, Supabase, REST APIs, AI integration, Wear OS, Google Play deployment, and performance optimization. Proven track record of building scalable, enterprise-grade mobile applications across healthcare, AI, logistics, e-commerce, and SaaS domains.",
  languagesKnown: ["English", "Hindi", "Gujarati"],
  education: [
    {
      degree: "MCA — L.J. Institute of Computer Applications, Gujarat Technological University",
      period: "March 2016 | CGPA: 6.97"
    },
    {
      degree: "B.Sc (IT) — K.B. Shah Science College, Saurashtra University",
      period: "April 2014 | CGPA: 7.00"
    }
  ],
  experience: [
    {
      role: "Senior Software Engineer (Flutter, Android)",
      company: "Sigma Solve Ltd",
      period: "Apr 2022 – Present",
      highlights: [
        "Lead Flutter and Kotlin-based mobile development for large-scale applications.",
        "Deliver multiple Play Store apps with modern UI/UX using Jetpack Compose."
      ]
    },
    {
      role: "Senior Software Engineer (Flutter, Android)",
      company: "Shiv Technolabs Pvt. Ltd.",
      period: "Apr 2021 – Apr 2022",
      highlights: [
        "Migrated legacy Android apps to Kotlin with improved modular architecture.",
        "Integrated RESTful APIs and Firebase for real-time app features."
      ]
    },
    {
      role: "Senior Android Developer",
      company: "XcelTec Interactive Pvt. Ltd.",
      period: "Sep 2018 – Apr 2021",
      highlights: [
        "Delivered multiple commercial Android apps with optimized performance.",
        "Implemented FFmpeg-based video editing and AI-assisted analytics features."
      ]
    },
    {
      role: "Junior Android Developer",
      company: "System Catalyst",
      period: "Jun 2016 – Aug 2018",
      highlights: [
        "Developed Android apps for clients across logistics, education, and retail sectors.",
        "Collaborated with design and backend teams for complete lifecycle delivery."
      ]
    }
  ],
  skills: [
    {
      group: "Languages & Frameworks",
      items: ["Flutter (Dart)", "Kotlin", "Java", "Jetpack Compose", "GetX", "MVVM", "Clean Architecture"]
    },
    {
      group: "Backend & Cloud",
      items: ["Firebase", "Supabase", "REST APIs", "Retrofit"]
    },
    {
      group: "AI & Integrations",
      items: ["AI-powered app features", "AI Assistants", "PostHog Analytics", "FFmpeg (video processing)", "Google Maps API", "Barcode/Receipt Scanning"]
    },
    {
      group: "Platforms & Tools",
      items: ["Wear OS", "Google Play Console (deployment & release management)", "Firebase Crashlytics/Analytics", "Push Notifications", "Git"]
    },
    {
      group: "Practices",
      items: ["Performance Optimization", "Modular Architecture", "Real-time Data Sync", "Cross-platform Development"]
    }
  ]
};

const PROJECTS = [
  {
    id: "saymymeds",
    name: "Say My Meds™ App",
    domain: "Healthcare & Medication",
    categories: ["flutter", "healthcare", "ai"],
    platformBadge: "Flutter · Play & App Store",
    icon: "assets/apps/saymymeds/icon.png",
    screenshots: [
      "assets/apps/saymymeds/screen-1.png",
      "assets/apps/saymymeds/screen-2.png",
      "assets/apps/saymymeds/screen-3.png",
      "assets/apps/saymymeds/screen-4.png",
      "assets/apps/saymymeds/screen-5.png",
      "assets/apps/saymymeds/screen-6.png"
    ],
    summary: "Medication reminder, organization, and accessibility mobile application for daily dose tracking, label scanning, refill alerts, and Care Circle sharing.",
    tech: ["Flutter", "Firebase", "REST APIs", "OCR / Label Scan", "Voice Commands"],
    bullets: [
      "Built the cross-platform medication reminder and health organization app for Android and iOS.",
      "Implemented camera label scanning, daily dose tracking, refill reminders, and printable medication cards.",
      "Added voice command navigation, read-aloud accessibility, and Care Circle caregiver sharing."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.app.saymymeds&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/say-my-meds/id6825657799"
    }
  },
  {
    id: "stretch-zone",
    name: "Stretch Zone App",
    domain: "Wellness & Healthcare",
    categories: ["flutter", "healthcare"],
    platformBadge: "Flutter · Play & App Store",
    icon: "assets/apps/stretch-zone/icon.png",
    screenshots: [
      "assets/apps/stretch-zone/screen-1.png",
      "assets/apps/stretch-zone/screen-2.png",
      "assets/apps/stretch-zone/screen-3.png",
      "assets/apps/stretch-zone/screen-4.png",
      "assets/apps/stretch-zone/screen-5.png",
      "assets/apps/stretch-zone/screen-6.png"
    ],
    summary: "Wellness and assisted-stretching mobile application for studio booking, rewards, and membership management.",
    tech: ["Flutter", "REST APIs", "Firebase"],
    bullets: [
      "Built the wellness and assisted-stretching mobile application.",
      "Implemented session booking, rescheduling, and session management.",
      "Added studio locator, membership/payment management, and Flex Points rewards.",
      "Implemented session history and guest/complimentary session functionality."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.stretchzone&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/stretch-zone/id6744023975"
    }
  },
  {
    id: "rm2-ai",
    name: "Rm2.ai App",
    domain: "AI Wellness & Wear OS",
    categories: ["kotlin", "ai", "healthcare"],
    platformBadge: "Play & App Store · Wear OS",
    icon: "assets/apps/rm2-ai/icon.png",
    screenshots: [
      "assets/apps/rm2-ai/screen-1.png",
      "assets/apps/rm2-ai/screen-2.png",
      "assets/apps/rm2-ai/screen-3.png",
      "assets/apps/rm2-ai/screen-4.png",
      "assets/apps/rm2-ai/screen-5.png",
      "assets/apps/rm2-ai/screen-6.png"
    ],
    summary: "AI-powered wellness and safety application built natively for Android smartphones and Wear OS smartwatches (listed as Remy Health / Rm2.ai).",
    tech: ["Kotlin", "Jetpack Compose", "Wear OS", "Firebase", "Sensors"],
    bullets: [
      "Built an AI-powered wellness and safety app for Android and Wear OS.",
      "Integrated real-time sensor tracking including heart rate, hydration, and activity.",
      "Implemented AI-driven wellness reminders and caregiver alerts."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.rm2.ai&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/remy-health/id6754340250"
    }
  },
  {
    id: "kitchen-cloud",
    name: "Kitchen Cloud App",
    domain: "AI Smart Kitchen",
    categories: ["flutter", "ai"],
    platformBadge: "Flutter · Google Play",
    icon: "assets/apps/kitchen-cloud/icon.png",
    screenshots: [
      "assets/apps/kitchen-cloud/screen-1.png",
      "assets/apps/kitchen-cloud/screen-2.png",
      "assets/apps/kitchen-cloud/screen-3.png",
      "assets/apps/kitchen-cloud/screen-4.png",
      "assets/apps/kitchen-cloud/screen-5.png",
      "assets/apps/kitchen-cloud/screen-6.png"
    ],
    summary: "AI-powered smart kitchen management platform with pantry tracking, scanning, voice assistant, and analytics.",
    tech: ["Flutter", "Supabase", "Firebase", "REST APIs", "AI", "PostHog"],
    bullets: [
      "Developed an AI-powered smart kitchen management application.",
      "Implemented pantry management, meal planner, shopping list, recipe management, barcode scanner, receipt scanner, and AI assistant.",
      "Integrated voice assistant, analytics, real-time sync, and modular architecture for scalable development."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=ai.kitchencloud.mobile&hl=en&gl=us"
    }
  },
  {
    id: "aifitcoaches",
    name: "AIFitCoaches App",
    domain: "AI Fitness & Coaching",
    categories: ["flutter", "ai", "healthcare"],
    platformBadge: "Flutter · Play & App Store",
    icon: "assets/apps/aifitcoaches/icon.png",
    screenshots: [
      "assets/apps/aifitcoaches/screen-1.png",
      "assets/apps/aifitcoaches/screen-2.png",
      "assets/apps/aifitcoaches/screen-3.png",
      "assets/apps/aifitcoaches/screen-4.png",
      "assets/apps/aifitcoaches/screen-5.png",
      "assets/apps/aifitcoaches/screen-6.png"
    ],
    summary: "Hybrid AI fitness application combining intelligent workout/diet analytics with live human trainer interaction.",
    tech: ["Flutter", "AI", "Firebase", "Video Streaming"],
    bullets: [
      "Built a hybrid AI fitness app with live trainer interaction.",
      "Integrated personalized workout and diet modules with AI analytics.",
      "Implemented video streaming and Firebase sync for progress tracking."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.aifitcoaches.app&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/aifitcoaches/id6738719544"
    }
  },
  {
    id: "stt-driver",
    name: "STT Driver App",
    domain: "Fleet & Logistics",
    categories: ["flutter", "logistics"],
    platformBadge: "Flutter · Google Play",
    icon: "assets/apps/stt-driver/icon.png",
    screenshots: [
      "assets/apps/stt-driver/screen-1.png",
      "assets/apps/stt-driver/screen-2.png",
      "assets/apps/stt-driver/screen-3.png",
      "assets/apps/stt-driver/screen-4.png",
      "assets/apps/stt-driver/screen-5.png",
      "assets/apps/stt-driver/screen-6.png"
    ],
    summary: "Enterprise fleet logistics mobile application for real-time radar-based load tracking and digital proof of delivery.",
    tech: ["Flutter", "Firebase", "Google Maps"],
    bullets: [
      "Built a fleet logistics app for real-time load tracking and proof of delivery.",
      "Integrated radar-based live tracking with the Google Maps API.",
      "Added digital signatures, push notifications, and live updates."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.stt.driver&hl=en&gl=us"
    }
  },
  {
    id: "sensei-says",
    name: "Sensei Says App",
    domain: "Video & Media SaaS",
    categories: ["flutter", "saas"],
    platformBadge: "Flutter · Play & App Store",
    icon: "assets/apps/sensei-says/icon.png",
    screenshots: [
      "assets/apps/sensei-says/screen-1.png",
      "assets/apps/sensei-says/screen-2.png",
      "assets/apps/sensei-says/screen-3.png",
      "assets/apps/sensei-says/screen-4.png",
      "assets/apps/sensei-says/screen-5.png",
      "assets/apps/sensei-says/screen-6.png"
    ],
    summary: "Cross-platform testimonial collection and video sharing app powered by on-device FFmpeg editing tools.",
    tech: ["Flutter", "FFmpeg", "Firebase"],
    bullets: [
      "Developed a cross-platform testimonial collection and sharing app.",
      "Implemented FFmpeg-based video overlay and editing tools.",
      "Optimized UI for smooth video creation and upload."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.app.reputation_sensei&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/sensei-says-testimonial/id6502906976"
    }
  },
  {
    id: "amerivents",
    name: "Amerivents App",
    domain: "Hospitality Staffing",
    categories: ["flutter", "saas"],
    platformBadge: "Flutter · Google Play",
    icon: "assets/apps/amerivents/icon.png",
    screenshots: [
      "assets/apps/amerivents/screen-1.png",
      "assets/apps/amerivents/screen-2.png",
      "assets/apps/amerivents/screen-3.png",
      "assets/apps/amerivents/screen-4.png",
      "assets/apps/amerivents/screen-5.png"
    ],
    summary: "Event staffing and scheduling mobile platform built for the U.S. hospitality industry.",
    tech: ["Flutter", "REST API", "Firebase"],
    bullets: [
      "Built an event staffing and scheduling platform for the U.S. hospitality industry.",
      "Implemented event and user management with Firebase.",
      "Optimized layouts for responsiveness and smooth experience."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.app.amerivents&hl=en&gl=us"
    }
  },
  {
    id: "eaglesaver",
    name: "EagleSaver.com App",
    domain: "E-Commerce & Buyback",
    categories: ["flutter", "saas"],
    platformBadge: "Flutter · Play & App Store",
    icon: "assets/apps/eaglesaver/icon.png",
    screenshots: [
      "assets/apps/eaglesaver/screen-1.png",
      "assets/apps/eaglesaver/screen-2.png",
      "assets/apps/eaglesaver/screen-3.png",
      "assets/apps/eaglesaver/screen-4.png",
      "assets/apps/eaglesaver/screen-5.png"
    ],
    summary: "Instant media buyback application featuring fast barcode/ISBN scanning and real-time cash quote pricing.",
    tech: ["Flutter", "Firebase", "Barcode Scanner"],
    bullets: [
      "Developed an instant media buyback app with barcode scanning and live pricing.",
      "Integrated REST APIs for real-time cash quotes and listing management.",
      "Implemented analytics and crash reporting via Firebase."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.eaglesaver&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/eaglesaver-com/id1446734042"
    }
  },
  {
    id: "prime-volunteer",
    name: "Prime Volunteer App",
    domain: "Community & Staffing",
    categories: ["kotlin", "saas"],
    platformBadge: "Kotlin · Play & App Store",
    icon: "assets/apps/prime-volunteer/icon.png",
    screenshots: [
      "assets/apps/prime-volunteer/screen-1.png",
      "assets/apps/prime-volunteer/screen-2.png",
      "assets/apps/prime-volunteer/screen-3.png",
      "assets/apps/prime-volunteer/screen-4.png",
      "assets/apps/prime-volunteer/screen-5.png",
      "assets/apps/prime-volunteer/screen-6.png"
    ],
    summary: "Global volunteer recruitment and event management platform built in native Kotlin with real-time chat.",
    tech: ["Kotlin", "Retrofit", "Firebase"],
    bullets: [
      "Built a global volunteer recruitment and management platform.",
      "Integrated an API-based event and volunteer management system.",
      "Developed real-time Firebase chat between volunteers and organizers."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.primevolunteers.primevolunteers&hl=en&gl=us",
      appStore: "https://apps.apple.com/us/app/primevolunteers/id6473742102"
    }
  }
];

const OWN_PRODUCTS = [
  {
    id: "near-book",
    name: "Near Book: Buy & Sell Books",
    domain: "Hyper-Local Book Marketplace",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/near-book/icon.png",
    screenshots: [
      "assets/apps/near-book/screen-1.png",
      "assets/apps/near-book/screen-2.png",
      "assets/apps/near-book/screen-3.png",
      "assets/apps/near-book/screen-4.png",
      "assets/apps/near-book/screen-5.png"
    ],
    summary: "Community-driven neighborhood book marketplace for discovering, buying, selling, and exchanging used textbooks and novels nearby.",
    tech: ["Google Play", "Location Discovery", "ISBN / Cover Scan", "In-App Chat"],
    bullets: [
      "Built end-to-end as an independent product under kpappsstudio.",
      "Features interactive neighborhood book discovery, smart cover/ISBN scanning, and local book exchange."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.app.nearbook&hl=en&gl=us"
    }
  },
  {
    id: "daily-beauty-care",
    name: "Daily Beauty Care",
    domain: "Self-Care & Grooming Guide",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/daily-beauty-care/icon.png",
    screenshots: [
      "assets/apps/daily-beauty-care/screen-1.png",
      "assets/apps/daily-beauty-care/screen-2.png",
      "assets/apps/daily-beauty-care/screen-3.png",
      "assets/apps/daily-beauty-care/screen-4.png",
      "assets/apps/daily-beauty-care/screen-5.png",
      "assets/apps/daily-beauty-care/screen-6.png"
    ],
    summary: "Natural self-care, skincare, hair care, face care, and grooming guide with home remedies and daily care routines.",
    tech: ["Google Play", "Android", "Offline Remedies", "Daily Routines"],
    bullets: [
      "Published and maintained independently under kpappsstudio.",
      "Organized natural skincare, hair care, face care, and grooming tips with clean mobile UX."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kp.beautytips&hl=en&gl=us"
    }
  },
  {
    id: "logo-maker",
    name: "Logo Maker - Design Creator",
    domain: "Graphic Design & Branding",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/logo-maker/icon.png",
    screenshots: [
      "assets/apps/logo-maker/screen-1.png",
      "assets/apps/logo-maker/screen-2.png",
      "assets/apps/logo-maker/screen-3.png",
      "assets/apps/logo-maker/screen-4.png"
    ],
    summary: "Mobile logo design and brand graphics studio with customizable templates, typography, icons, and export tools.",
    tech: ["Google Play", "Android", "Canvas Editor", "Graphics Export"],
    bullets: [
      "Built custom canvas editing layers, stickers, backgrounds, and font styling tools.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kpappslab.businesslogomaker&hl=en&gl=us"
    }
  },
  {
    id: "mehndi-designs",
    name: "Mehndi Designs 2026",
    domain: "Lifestyle & Design Gallery",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/mehndi-designs/icon.png",
    screenshots: [
      "assets/apps/mehndi-designs/screen-1.png",
      "assets/apps/mehndi-designs/screen-2.png",
      "assets/apps/mehndi-designs/screen-3.png",
      "assets/apps/mehndi-designs/screen-4.png"
    ],
    summary: "Curated bridal, Arabic, festive, and minimal mehndi design gallery with high-resolution zoom and favorites.",
    tech: ["Google Play", "Android", "Image Gallery", "Favorites"],
    bullets: [
      "Designed fast-loading categorized image collections with offline bookmarking.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kpappslab.mehndidesigns&hl=en&gl=us"
    }
  },
  {
    id: "hd-wallpapers",
    name: "HD Wallpapers 2026",
    domain: "Personalization",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/hd-wallpapers/icon.png",
    screenshots: [
      "assets/apps/hd-wallpapers/screen-1.png",
      "assets/apps/hd-wallpapers/screen-2.png",
      "assets/apps/hd-wallpapers/screen-3.png",
      "assets/apps/hd-wallpapers/screen-4.png",
      "assets/apps/hd-wallpapers/screen-5.png"
    ],
    summary: "High-definition mobile wallpaper app offering curated categories, one-tap home/lock screen apply, and downloads.",
    tech: ["Google Play", "Android", "WallpaperManager", "Image Caching"],
    bullets: [
      "Implemented smooth category browsing, instant preview, and direct wallpaper setting.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kpappslab.hdwallpapers&hl=en&gl=us"
    }
  },
  {
    id: "girl-fashion",
    name: "Daily Girl Fashion Style",
    domain: "Fashion & Outfit Inspiration",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/girl-fashion/icon.png",
    screenshots: [
      "assets/apps/girl-fashion/screen-1.png",
      "assets/apps/girl-fashion/screen-2.png",
      "assets/apps/girl-fashion/screen-3.png",
      "assets/apps/girl-fashion/screen-4.png",
      "assets/apps/girl-fashion/screen-5.png",
      "assets/apps/girl-fashion/screen-6.png"
    ],
    summary: "Daily fashion, outfit ideas, and seasonal style lookbook app with categorized collections and save/share support.",
    tech: ["Google Play", "Android", "Lookbook UI", "Sharing"],
    bullets: [
      "Created categorized outfit lookbooks with fast image browsing and sharing.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kpappslab.girlsdailystyle&hl=en&gl=us"
    }
  },
  {
    id: "sticker-pack",
    name: "Sticker Pack for WhatsApp",
    domain: "Messaging & Personalization",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/sticker-pack/icon.png",
    screenshots: [
      "assets/apps/sticker-pack/screen-1.png",
      "assets/apps/sticker-pack/screen-2.png",
      "assets/apps/sticker-pack/screen-3.png",
      "assets/apps/sticker-pack/screen-4.png",
      "assets/apps/sticker-pack/screen-5.png"
    ],
    summary: "Custom sticker pack browser and one-tap exporter for WhatsApp sticker integration.",
    tech: ["Google Play", "Android", "WhatsApp Sticker API", "WebP Assets"],
    bullets: [
      "Built WAStickerApps integration for one-tap sticker pack import into WhatsApp.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kpappslab.wsticker&hl=en&gl=us"
    }
  },
  {
    id: "spelling-master",
    name: "Word World Spelling Master",
    domain: "Education & Word Games",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/spelling-master/icon.png",
    screenshots: [
      "assets/apps/spelling-master/screen-1.png",
      "assets/apps/spelling-master/screen-2.png",
      "assets/apps/spelling-master/screen-3.png"
    ],
    summary: "Interactive English spelling practice and vocabulary learning app with level progression and hints.",
    tech: ["Google Play", "Android", "EdTech", "Interactive Quiz"],
    bullets: [
      "Designed progressive word levels, audio/hint support, and score tracking.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.app.spellingmaster&hl=en&gl=us"
    }
  },
  {
    id: "gk-quiz",
    name: "Gk Quiz - General Knowledge",
    domain: "Education & Exam Prep",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/gk-quiz/icon.png",
    screenshots: [
      "assets/apps/gk-quiz/screen-1.png",
      "assets/apps/gk-quiz/screen-2.png",
      "assets/apps/gk-quiz/screen-3.png",
      "assets/apps/gk-quiz/screen-4.png",
      "assets/apps/gk-quiz/screen-5.png",
      "assets/apps/gk-quiz/screen-6.png"
    ],
    summary: "General knowledge quiz app covering science, geography, history, and competitive exam practice.",
    tech: ["Google Play", "Android", "Quiz Engine", "Topic Categories"],
    bullets: [
      "Built multi-category quiz engine with instant answer feedback and progress stats.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.gkquizs.apps.app&hl=en&gl=us"
    }
  },
  {
    id: "status-keeper",
    name: "Status Keeper - Story & Status",
    domain: "Media Utility",
    platformBadge: "Own Product · Google Play",
    icon: "assets/apps/status-keeper/icon.png",
    screenshots: [
      "assets/apps/status-keeper/screen-1.png",
      "assets/apps/status-keeper/screen-2.png",
      "assets/apps/status-keeper/screen-3.png",
      "assets/apps/status-keeper/screen-4.png"
    ],
    summary: "Utility app to preview, organize, save, and repost status photos and short videos cleanly.",
    tech: ["Google Play", "Android", "Scoped Storage", "Media Viewer"],
    bullets: [
      "Implemented Scoped Storage media viewer for images and videos with one-tap save/share.",
      "Published on Google Play under kpappsstudio."
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.kpappslab.statuskeeper&hl=en&gl=us"
    }
  }
];
