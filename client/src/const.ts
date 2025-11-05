export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "Bookkeeping Solutions of Delaware";

export const APP_LOGO =
  import.meta.env.VITE_APP_LOGO ||
  "/images/bookkeeping_solutions_logo.png";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};

export const BUSINESS_INFO = {
  name: "Bookkeeping Solutions",
  legalName: "Bookkeeping Solutions of Delaware",
  phone: "(667) 283-0692",
  phoneRaw: "6672830692",
  email: "cp@BookkeepingSolutions-DE.com",
  address: {
    street: "121 Deaver Road",
    city: "Elkton",
    state: "MD",
    zip: "21921",
    full: "121 Deaver Road, Elkton, MD 21921"
  },
  hours: {
    weekday: "Monday - Friday: 9:00 AM - 5:00 PM EST",
    weekend: "Saturday - Sunday: Closed"
  },
  serviceArea: [
    "Newark, Delaware",
    "Wilmington, Delaware",
    "Delaware Valley",
    "Nationwide (Virtual Services)"
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/cheryl-pullella"
  }
};

export const CERTIFICATIONS = [
  {
    name: "Advanced Certified QuickBooks Desktop ProAdvisor",
    image: "/images/quickbooks_advanced_desktop_certification.webp"
  },
  {
    name: "Certified QuickBooks Online ProAdvisor",
    image: "/images/quickbooks_online_certification.webp"
  },
  {
    name: "Certified QuickBooks Desktop ProAdvisor",
    image: "/images/quickbooks_desktop_certification.webp"
  },
  {
    name: "Certified QuickBooks Enterprise ProAdvisor",
    image: "/images/quickbooks_enterprise_certification.webp"
  },
  {
    name: "TSheets Certified",
    image: "/images/tsheets_certification.webp"
  },
  {
    name: "AIPB Member",
    image: "/images/aipb_member.webp"
  }
];

export const SERVICES = [
  {
    title: "Virtual Bookkeeping",
    description: "Full-service remote bookkeeping for businesses across Delaware and beyond",
    icon: "📊"
  },
  {
    title: "QuickBooks Setup & Training",
    description: "Expert QuickBooks ProAdvisor support and customized training",
    icon: "💻"
  },
  {
    title: "Payroll Processing",
    description: "Multi-state payroll setup, processing, and tax filing",
    icon: "💰"
  },
  {
    title: "Tax Preparation Support",
    description: "Year-round support to keep your books tax-ready",
    icon: "📋"
  },
  {
    title: "Financial Reporting",
    description: "Monthly financial statements and insights for better decision-making",
    icon: "📈"
  }
];

export const FAQS = [
  {
    question: "What bookkeeping services do you offer in Newark, Delaware?",
    answer: "We provide comprehensive bookkeeping services including accounts payable/receivable, payroll processing, bank reconciliation, financial statements, QuickBooks setup and training, and tax preparation support for businesses throughout Newark and the Delaware Valley."
  },
  {
    question: "Do you work with businesses outside of Delaware?",
    answer: "Yes! While we're based in Elkton, MD and serve the Delaware Valley, we offer virtual bookkeeping services to businesses nationwide. All services are performed remotely for your convenience."
  },
  {
    question: "What is your experience with QuickBooks?",
    answer: "We are Advanced Certified QuickBooks Desktop ProAdvisors, as well as certified in QuickBooks Online and Enterprise. We provide setup, training, troubleshooting, inventory management, and ongoing support."
  },
  {
    question: "How much do your bookkeeping services cost?",
    answer: "Every business has unique needs. We offer a free one-hour consultation to understand your requirements and provide customized pricing. Contact us at (667) 283-0692 to get started."
  },
  {
    question: "What are your hours of operation?",
    answer: "We're available Monday through Friday, 9 AM to 5 PM EST. Virtual consultations can be scheduled at your convenience."
  },
  {
    question: "Do you work with my CPA or accountant?",
    answer: "Absolutely! We work collaboratively with your CPA or accountant to deliver clean files and all necessary documents for tax preparation and filing."
  }
];

export const TESTIMONIALS = [
  {
    text: "Excellent problem-solving abilities. Would recommend to all other business associates.",
    author: "Business Owner",
    date: "November 23, 2012"
  },
  {
    text: "Cheryl provided everything and then some quickly, efficiently and affordably. She even made sure I got the best pricing and helped me integrate QuickBooks with other programs needed to run my new business. I would HIGHLY recommend her services.",
    author: "Business Owner",
    date: "May 20, 2016"
  },
  {
    text: "She was able to set up QuickBooks for our company very easily, keeping it formatted for our own business. She has made QuickBooks easy to use and is right there to help us out if we don't understand. I highly recommend her—she runs this program with confidence and ease.",
    author: "Business Owner",
    date: "September 9, 2013"
  }
];
