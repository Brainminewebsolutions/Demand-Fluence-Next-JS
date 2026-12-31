export interface NavItem {
  label: string;
  href: string;
}

export interface TechNavItem {
  label: string;
  href: string;
  iconName: string;
}

export interface ServiceMenuColumn {
  heading: string;
  items: { label: string; href: string; bold?: boolean }[];
}

export const NAV_MENUS = {
  whoWeAre: {
    col1Heading: "Our Organization",
    col1: [
      { label: "Leaders", href: "/leaders" },
      { label: "Locations", href: "https://maps.app.goo.gl/xrpp6TFAG19V3LUs8" },
      { label: "How We Succeed", href: "/how-we-succeed" },
      { label: "Why We Exist", href: "/why-we-exist" },
    ] as NavItem[],
    col2Heading: "Join Us",
    col2: [
      { label: "Culture @ DemandFluence", href: "/culture-demandfluence" },
      { label: "Careers Offered", href: "/careers" },
      { label: "Perquisites & Benefits", href: "/perquisites-benefits" },
      { label: "Apply Now", href: "/apply-now" },
    ] as NavItem[],
    col3: [
      { label: "Contact Us", href: "/contact-us" },
      { label: "Blogs", href: "/blog" },
    ] as NavItem[],
  },
  whatWeDoColumns: [
    {
      heading: "Data Services",
      items: [
        { label: "Contact Discovery Services", href: "/contact-discovery-services" },
        { label: "Contact Verification Services", href: "/contact-verification-services" },
        { label: "B2B Account Profiling", href: "/account-profiling-services" },
        { label: "B2B Lead Generation in Hyderabad", href: "/lead-generation-company-in-hyderabad" },
        { label: "B2B Lead Generation in Chennai", href: "/lead-generation-company-in-chennai" },
      ],
    },
    {
      heading: "Marketing Qualified Leads",
      items: [
        { label: "B2B Lead Generation Services", href: "/b2b-lead-generation-services" },
        { label: "B2B Lead Generation in Mumbai", href: "/lead-generation-company-in-mumbai" },
        { label: "Content Marketing Services", href: "/content-marketing-services" },
        { label: "Email Marketing", href: "/email-campaigns" },
        { label: "Event Promotion", href: "/event-promotion" },
      ],
    },
    {
      heading: "Sales Qualified Leads",
      items: [
        { label: "B2B Appointment Setting Services", href: "/b2b-appointment-setting-services", bold: true },
        { label: "B2B Demand Generation Company", href: "/b2b-demand-generation" },
        { label: "B2B Account Based Marketing", href: "/b2b-account-based-marketing" },
        { label: "B2B Lead Generation in Kolkata", href: "/lead-generation-company-in-kolkata" },
        { label: "B2B Lead Generation in Bangalore", href: "/lead-generation-company-in-bangalore" },
      ],
    },
    {
      heading: "Consulting",
      items: [
        { label: "Inside Sales Health Check", href: "/inside-sales-health-check" },
        { label: "Inside Sales Strategy", href: "/inside-sales-process-and-strategy" },
        { label: "Process and Metrics Setup", href: "/process-and-metrics-setup" },
        { label: "Customized Campaign", href: "/tailor-made-solutions" },
      ],
    },
    {
      heading: "Digital Marketing",
      items: [
        { label: "Pay Per Click", href: "/pay-per-click" },
        { label: "SEO", href: "/seo" },
      ],
    },
  ] as ServiceMenuColumn[],
  technologies: [
    { label: "Cybersecurity Lead Generation", href: "#personalized-grid", iconName: "ShieldCheck" },
    { label: "QA & Testing Lead Generation", href: "#personalized-grid", iconName: "Bug" },
    { label: "Data Analytics Lead Generation", href: "#personalized-grid", iconName: "LineChart" },
    { label: "AI ML & RPA Lead Generation", href: "#personalized-grid", iconName: "Bot" },
    { label: "Supply Chain Logistics Lead Generation", href: "#personalized-grid", iconName: "Truck" },
    { label: "IT Services Lead Generation", href: "#personalized-grid", iconName: "Laptop" },
    { label: "Cloud Services Lead Generation", href: "#personalized-grid", iconName: "Cloud" },
    { label: "ITSM Platforms Lead Generation", href: "#personalized-grid", iconName: "Headphones" },
    { label: "HR Tech Lead Generation", href: "#personalized-grid", iconName: "UserCheck" },
    { label: "Martech Lead Generation", href: "#personalized-grid", iconName: "Megaphone" },
    { label: "DevOps Lead Generation", href: "#personalized-grid", iconName: "GitBranch" },
    { label: "Enterprise Software & SAAS Lead Generation", href: "#personalized-grid", iconName: "Layers" },
  ] as TechNavItem[],
  resources: {
    links: [
      { label: "Lead Calculator", href: "#faq", iconName: "Calculator" },
      { label: "Blogs", href: "#blog", iconName: "BookOpen" },
      { label: "Testimonials", href: "#testimonials", iconName: "MessageSquareQuote" },
    ],
  },
  joinUs: [
    { label: "Perquisites & Benefits", href: "/perquisites-benefits", iconName: "FileText" },
    { label: "Careers Offered", href: "/careers", iconName: "Briefcase" },
    { label: "Culture @ DemandFluence", href: "/culture-demandfluence", iconName: "Users" },
  ],
};

export const CLIENT_LOGOS = [
  { name: "Partner Brand 1", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/1.png" },
  { name: "ElasticRun", src: "https://www.demandfluence.com/wp-content/uploads/2026/04/elasticrun-logo.png" },
  { name: "Zomato", src: "https://www.demandfluence.com/wp-content/uploads/2026/04/zomato-app-logo-icon-hd-png-701751694968330repz0n4tud-e1776324555648.png" },
  { name: "Partner Brand 3", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/3.png" },
  { name: "Partner Brand 4", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/4.png" },
  { name: "Partner Brand 7", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/7.png" },
  { name: "Partner Brand 9", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/9.png" },
  { name: "Partner Brand 10", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/10.png" },
  { name: "Partner Brand 11", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/11.png" },
  { name: "Partner Brand 12", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/12.png" },
  { name: "Partner Brand 13", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/13.png" },
  { name: "Partner Brand 15", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/15.png" },
  { name: "Partner Brand 16", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/16.png" },
  { name: "Partner Brand 17", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/17.png" },
  { name: "Partner Brand 18", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/18.png" },
  { name: "Partner Brand 19", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/19.png" },
  { name: "Partner Brand 20", src: "https://www.demandfluence.com/wp-content/uploads/2024/07/20.png" },
];

export const APPROACH_CARDS = [
  {
    title: "Relationship Building",
    description:
      "Creating authentic, trust-first connections with key B2B decision makers across your target accounts.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2025/12/B2B-Appointment-Setting-Services-1-300x273.jpg",
    iconName: "Handshake",
  },
  {
    title: "Analyze & Optimization",
    description:
      "Data-backed campaign tracking, continuous A/B testing, and funnel refinement for higher conversion.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2025/12/B2B-Demand-Generation-1-300x273.jpg",
    iconName: "BarChart3",
  },
  {
    title: "Personalized Nurturing",
    description:
      "Multi-touch, tailored outreach cadences across email, phone, and LinkedIn to move prospects to sales-ready.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2024/07/B2B-Lead-Generation-Services-370x254.png",
    iconName: "Sparkles",
  },
];

export const STRATEGY_GRID_ITEMS = [
  {
    title: "B2B Appointment Setting Services",
    iconName: "CalendarCheck",
  },
  {
    title: "B2B Lead Generation Services",
    iconName: "Target",
  },
  {
    title: "B2B Demand Generation Company",
    iconName: "TrendingUp",
  },
  {
    title: "B2B Account Based Marketing",
    iconName: "Building2",
  },
  {
    title: "Customized Campaign",
    iconName: "SlidersHorizontal",
  },
  {
    title: "Event Promotion",
    iconName: "Megaphone",
  },
];

export const DEEP_DIVE_SERVICES = [
  {
    title: "B2B Appointment Setting Services",
    description:
      "Our sales appointment setting services cater specifically to clients whose primary goal is selling complex B2B services and products. B2B Appointment setting services streamline the sales process by identifying qualified leads, scheduling meetings, and managing communications. These services enhance productivity, allowing businesses to focus on closing deals and building relationships with potential clients, ultimately boosting revenue and growth.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2024/07/B2B-Appointment-Setting-Services-1-300x209.png",
  },
  {
    title: "B2B Demand Generation Services",
    description:
      "Our lead generation and best demand generation company are especially tailored for new businesses and startups. We offer both inbound and outbound marketing strategies to create awareness about your service, product, company, and industry. By employing targeted marketing actions, we help attract potential customers and generate interest in your offerings. Our B2B demand generation agency is designed to build a strong brand presence and drive engagement from your target audience.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2024/07/B2B-Demand-Generation-Services-370x254.png",
  },
  {
    title: "B2B Lead Generation Services",
    description:
      "A B2B lead generation company in India specializes in identifying and nurturing potential business clients. We leverage various strategies like content marketing, email campaigns, and social media to generate high-quality leads, driving measurable growth and predictable sales pipelines for enterprise and mid-market businesses.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2024/07/B2B-Lead-Generation-Services-370x254.png",
  },
  {
    title: "Sales Lead Generation Services",
    description:
      "We facilitate your sales team to save time by ensuring that you have the right contacts, and the data pertaining to them are relevant, complete, updated and validated. Our contact discovery services also filter your existing lists, update and add on new contacts using factors like role, function, designation, level and keywords.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2024/07/Sales-Lead-Generation-Services-370x254.png",
  },
  {
    title: "Inside Sales Training",
    description:
      "We offer expert training to develop essential skills and competencies within your inside sales team, enhancing their ability to boost sales. Our training program is designed to equip your team with the techniques and knowledge needed for success. By focusing on practical, hands-on learning, we ensure your sales team is prepared to engage effectively with prospects and close deals.",
    image:
      "https://www.demandfluence.com/wp-content/uploads/2024/07/Inside-Sales-Training-370x254.png",
  },
];

export const GOOGLE_REVIEWS = [
  {
    author: "Rohan Deshmukh",
    date: "Posted on Google",
    rating: 5,
    text: "Very professional B2B lead generation team. Their structured outreach and transparent weekly reporting helped us book qualified enterprise meetings within the first two weeks.",
  },
  {
    author: "Ananya Kulkarni",
    date: "Posted on Google",
    rating: 5,
    text: "Great experience working with DemandFluence on our inside sales strategy and appointment setting. Responsive account managers and high-quality decision-maker contacts.",
  },
  {
    author: "Vikram Mehta",
    date: "Posted on Google",
    rating: 5,
    text: "Consistent pipeline delivery and deep understanding of IT & SaaS buyer personas. Highly recommend them for B2B demand generation.",
  },
];

export const TESTIMONIALS = [
  {
    role: "– Senior Vice President",
    company:
      "At one of the largest independent provider of software testing and Quality Managed services",
    quote:
      "“I found this team to be extremely focused on work. They were able to open gates in some of the most critical accounts for us. What I liked best was the collaborative approach of work with the client which helped us in understanding their process, allowing us to give feedback and thereby achieving the goal.”",
  },
  {
    role: "– Senior Marketing Manager",
    company:
      "At Indian MNC that provides business consulting, information technology, software engineering and outsourcing services.",
    quote:
      "“We were one of the exhibitors at SIBOS event where Gunjan’s team helped us fixed appointments with the right audience which resulted in a couple of big business opportunities. Splendid job right from pre-to-post event support.”",
  },
];

export const BLOG_POSTS = [
  {
    title: "What Your Sales Team Should Do with Sales Qualified Lead",
    excerpt:
      "Getting a sales qualified lead is not the finish line. It is the point where structured follow-up, context handoff, and rapid outreach turn interest into revenue.",
    image: "https://www.demandfluence.com/wp-content/uploads/2026/12/74-370x254.png",
  },
  {
    title: "Marketing Qualified Leads A Practical Guide to Drive Sales",
    excerpt:
      "An HR software company wraps up a webinar with 750 registrations. The spreadsheet looks full—here is how to separate real buying intent from passive signups.",
    image: "https://www.demandfluence.com/wp-content/uploads/2026/11/73-370x254.png",
  },
  {
    title: "Top B2B Appointment Setting Tips & Tricks – Backed By Industry Experts",
    excerpt:
      "Most sales teams do not have a closing problem. They have a calendar problem. Strong discovery scripts and multi-channel cadences keep calendars full.",
    image: "https://www.demandfluence.com/wp-content/uploads/2026/11/75-370x254.png",
  },
];

export const FAQS = [
  {
    question: "1. What is B2B Lead Generation?",
    answer:
      "B2B lead generation in India refers to the process of identifying and cultivating potential business customers for your products or services. It involves strategies and techniques aimed at attracting and converting prospects into qualified leads.",
  },
  {
    question: "2. How do B2B Lead Generation Services Work?",
    answer:
      "B2B lead gen companies employ various strategies such as targeted outreach, content creation, and digital marketing tactics to attract potential clients. They often utilize data-driven approaches to identify and engage with decision-makers in businesses.",
  },
  {
    question: "3. What are Demand Generation Services?",
    answer:
      "Demand Generation Services refer to marketing strategies and tactics aimed at creating interest and awareness in a company's products or services to drive future sales.",
  },
  {
    question: "4. What Results Can I Expect From Hiring a Lead Generation Company in Pune?",
    answer:
      "Expect measurable results such as increased lead conversions, improved ROI on marketing spend, enhanced brand visibility, and a steady flow of qualified leads for your sales team.",
  },
  {
    question: "5. How Do I Choose the Right Lead Generation Agency in India?",
    answer:
      "When choosing a lead generation agency in India, consider factors such as their track record, expertise in your industry, services offered, client testimonials, pricing, communication approach, and the ability to customize strategies according to your business goals.",
  },
  {
    question: "6. How can I start generating SQLs with DemandFluence?",
    answer:
      "Visit DemandFluence's website to learn more and get in touch with our expert team to start enhancing your lead generation strategy.",
  },
  {
    question: "7. What is a lead generation company in Pune?",
    answer:
      "A lead generation company in Pune specializes in helping businesses identify and connect with potential customers through targeted strategies such as email campaigns, social media marketing, and content marketing.",
  },
  {
    question: "8. How do lead generation companies in Pune help businesses?",
    answer:
      "They use local market insights, advanced tools, and proven strategies to generate high-quality leads that match your target audience, ensuring better conversion rates.",
  },
  {
    question: "9. What do lead generation companies in India do?",
    answer:
      "They identify, attract, and nurture potential customers using digital marketing, telemarketing, and lead scoring techniques, helping businesses increase sales.",
  },
  {
    question: "10. Can a lead generation agency help with B2B and B2C leads?",
    answer:
      "Yes, most agencies have expertise in generating leads for both B2B and B2C markets with tailored strategies for each.",
  },
  {
    question: "11. How do lead generation services improve sales?",
    answer:
      "By delivering highly targeted and qualified leads, they help businesses focus their sales efforts on prospects who are more likely to convert.",
  },
  {
    question: "12. Are lead generation services in India cost-effective?",
    answer:
      "Yes, Indian lead generation services are known for providing high-quality leads at competitive rates.",
  },
];

export const FOOTER_LINKS = {
  ourStory: [
    { label: "Meet the Team", href: "/leaders" },
    { label: "Sitemap", href: "/post-sitemap.xml" },
    { label: "Latest Blogs", href: "/blog" },
    { label: "How we succeed", href: "/how-we-succeed" },
    { label: "Contact", href: "/contact-us" },
  ],
  servicesCol1: [
    { label: "Data Services", href: "/data-services" },
    { label: "Marketing Qualified Leads", href: "/marketing-qualified-leads" },
    { label: "Sales Qualified Leads", href: "/b2b-appointment-setting-services" },
    { label: "Consulting", href: "/consulting-2" },
    { label: "Training & Coaching", href: "/inside-sales-process-and-strategy" },
  ],
  servicesCol2: [
    { label: "B2B Appointment Setting", href: "/b2b-appointment-setting-services" },
    { label: "B2B Lead Generation in Mumbai", href: "/lead-generation-company-in-mumbai" },
    { label: "B2B Lead Generation Services", href: "/b2b-lead-generation-services" },
    { label: "B2B Demand Generation Company", href: "/b2b-demand-generation" },
    { label: "Customized Campaign", href: "/tailor-made-solutions" },
  ],
  servicesCol3: [
    { label: "Inside Sales Health Check", href: "/inside-sales-health-check" },
    { label: "Inside Sales Strategy", href: "/inside-sales-process-and-strategy" },
    { label: "Process and Metrics Setup", href: "/process-and-metrics-setup" },
    { label: "Pay Per Click", href: "/pay-per-click" },
    { label: "SEO", href: "/seo" },
  ],
  servicesCol4: [
    { label: "Install Based Lead Generation", href: "#personalized-grid" },
    { label: "Intent Based Lead Generation", href: "#personalized-grid" },
    { label: "Perquisites & Benefits", href: "/perquisites-benefits" },
    { label: "Culture @ DemandFluence", href: "/culture-demandfluence" },
  ],
};
