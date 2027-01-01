export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  /** Two halves joined by the highlighted "&". */
  name: [string, string];
  /** What the visitor is dealing with, in their words. */
  situation: string;
  seoTitle: string;
  description: string;
  intro: string;
  covers: { title: string; text: string }[];
  /** What to have ready for the first conversation. */
  bring: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "income-tax-gst",
    name: ["Income tax", "GST"],
    situation: "I want my returns right, and on time",
    seoTitle: "Income Tax & GST Advisory in Navsari, Bardoli & Surat",
    description:
      "Direct and indirect tax advisory from RAS & Co., Chartered Accountants in Navsari, Bardoli and Surat. Income tax, GST, TDS and advance tax.",
    intro:
      "Income tax and GST look at the same business from two sides. We look at both together, so the turnover in one return agrees with the other.",
    covers: [
      { title: "Income tax", text: "Advice and returns for individuals, families, firms and companies." },
      { title: "GST", text: "Registration, monthly and quarterly returns, input credit and the annual return." },
      { title: "TDS and advance tax", text: "What to deduct, what to deposit, and when each instalment falls due." },
      { title: "Planning before year end", text: "Decisions made while there is still time for them to count." },
    ],
    bring: ["PAN and Aadhaar", "GSTIN, if you are registered", "Last year's return", "Bank statements and sales and purchase records"],
    faqs: [
      { q: "Do I need to register for GST?", a: "It depends on your turnover, what you sell and where you sell it. In Gujarat the usual limits are ₹40 lakh a year for goods and ₹20 lakh for services, but some businesses must register from the first sale. Ask us before you assume either way." },
      { q: "Why do my GST and income tax figures need to match?", a: "Tax departments compare the turnover you report in each place. A difference may have a good reason, but it often leads to a query, so it is better explained in your records from the start." },
      { q: "I have missed a due date. What now?", a: "File as soon as you can. Late fees and interest usually grow with time, and some benefits are lost after certain dates. Call us with the period you missed and we will tell you where you stand." },
    ],
  },
  {
    slug: "tax-litigation",
    name: ["Tax notices", "litigation"],
    situation: "I have received a tax notice",
    seoTitle: "Income Tax & GST Notice Help in Navsari, Bardoli & Surat",
    description:
      "Received an income tax or GST notice? RAS & Co., Chartered Accountants, provide direct and indirect tax litigation support in Navsari, Bardoli and Surat.",
    intro:
      "Most notices ask a question. What matters is the date to reply by, and whether the reply answers what was asked. Send us the notice and we will start there.",
    covers: [
      { title: "Reading the notice", text: "What it asks for, which year it covers and how long you have." },
      { title: "Drafting the reply", text: "A clear answer, with the records that support it." },
      { title: "Assessments", text: "Support while the department examines your return or accounts." },
      { title: "Appeals", text: "Advice on whether an order is worth appealing, and preparing the case if it is." },
    ],
    bring: ["The full notice, every page", "The date and way you received it", "The return for that year", "Any reply you have already sent"],
    faqs: [
      { q: "Can I ignore a notice if I think it is wrong?", a: "No. If you do not reply, the department can decide without hearing from you. Even a mistaken notice needs an answer before its due date." },
      { q: "How do I know a notice is genuine?", a: "Income tax notices carry a document number that you can check on the official e-filing portal, and GST notices appear in your login on the GST portal. Do not click payment links in a message. If you are unsure, send it to us first." },
      { q: "How long do I have to appeal?", a: "It depends on the law and the order. A first GST appeal is generally due within three months of receiving the order, and a first income tax appeal within 30 days. Speak to us as soon as the order arrives." },
    ],
  },
  {
    slug: "audit",
    name: ["Audit", "process review"],
    situation: "I need to know what is really happening in my business",
    seoTitle: "Internal, Management & Process Audit in Surat, Navsari & Bardoli",
    description:
      "Internal audit, management audit and process audit by RAS & Co., Chartered Accountants serving Navsari, Bardoli and Surat.",
    intro:
      "As a business grows, its owner sees less of it. An audit shows where money, stock or time is slipping, and which controls would stop it.",
    covers: [
      { title: "Internal audit", text: "Regular checks that records are right and controls are being followed." },
      { title: "Management audit", text: "A look at how decisions are made, reported and carried out." },
      { title: "Process audit", text: "One process, such as purchasing or billing, followed from start to finish." },
      { title: "Findings you can use", text: "What we saw, why it matters and what to change first." },
    ],
    bring: ["Latest financial statements", "A list of locations and teams", "How purchases and payments are approved", "The problem that worries you most"],
    faqs: [
      { q: "How is an internal audit different from a statutory audit?", a: "A statutory audit gives an independent opinion on your financial statements because the law requires it. An internal audit is for you: it checks how the business runs and where it is exposed." },
      { q: "Is internal audit only for large companies?", a: "No. Some companies must have one by law, but any business can choose to. It is often most useful when an owner can no longer check everything personally." },
      { q: "Can we start with one process?", a: "Yes. Purchasing, stock and billing are common places to begin, and what you learn there shows whether to go further." },
    ],
  },
  {
    slug: "transaction-advisory",
    name: ["Transactions", "new projects"],
    situation: "I am planning a deal or a new project",
    seoTitle: "Transaction Advisory & Consulting in Surat, Navsari & Bardoli",
    description:
      "Transaction advisory and consulting for deals, structures and new projects from RAS & Co., Chartered Accountants in Navsari, Bardoli and Surat.",
    intro:
      "The structure you choose at the start decides the tax you pay and the choices you have later. It is far easier to get right before anything is signed.",
    covers: [
      { title: "Structuring", text: "Which entity, which agreement and what each one means for tax." },
      { title: "Deal review", text: "A careful look at the numbers before you buy, sell or bring in a partner." },
      { title: "New projects", text: "Costs, funding and cash flow tested before you commit." },
      { title: "Consulting", text: "A second opinion when a financial decision is too big to make alone." },
    ],
    bring: ["A short outline of the plan", "Draft agreements, if any", "Financial statements of the businesses involved", "Your timeline"],
    faqs: [
      { q: "When should I speak to you about a deal?", a: "Before you sign, and ideally before terms are agreed. Once an agreement is in place, changing the structure can be costly or impossible." },
      { q: "Can you review a business I want to buy?", a: "Yes. We can review its accounts, tax position and commitments, so you know what you would be taking on." },
      { q: "Do you help with projects that are only an idea?", a: "Yes. That is a good time to test the costs and the structure, because nothing is fixed yet." },
    ],
  },
  {
    slug: "startups",
    name: ["Startups", "financial consulting"],
    situation: "I am starting a business",
    seoTitle: "Financial Consultant for Startups in Surat, Navsari & Bardoli",
    description:
      "Financial consulting for startups from RAS & Co., Chartered Accountants in Navsari, Bardoli and Surat. Structure, registrations, books and compliance.",
    intro:
      "You should be spending your time on customers. We help you choose the right structure, set up clean books and know which filings apply to you from the first month.",
    covers: [
      { title: "Choosing a structure", text: "Proprietorship, partnership, LLP or company, explained for your plans." },
      { title: "Registrations", text: "The tax registrations you need now, and those that can wait." },
      { title: "Books from day one", text: "Records that will stand up to a lender, an investor or an audit." },
      { title: "Budgets and cash flow", text: "How long your money lasts, and what changes that." },
    ],
    bring: ["What you plan to sell, and to whom", "Who owns what share", "How you will fund the first year", "Any registrations you already have"],
    faqs: [
      { q: "Should I register a company or an LLP?", a: "If you plan to raise money by issuing shares, a private limited company usually fits better. If the partners are funding it themselves, an LLP can be simpler to run. Your tax position and plans decide it." },
      { q: "Do I have to file returns before I make a sale?", a: "Often, yes. Companies, LLPs and GST-registered businesses generally have filings due even with no income. We will list the ones that apply to you." },
      { q: "When should I bring in a chartered accountant?", a: "Before you register. Changing a structure later takes more time and paperwork than choosing well at the start." },
    ],
  },
  {
    slug: "mutual-funds",
    name: ["Mutual funds", "SIPs"],
    situation: "I want to start investing",
    seoTitle: "Mutual Funds & SIP Services in Navsari, Bardoli & Surat",
    description:
      "Mutual fund and SIP services from RAS & Co. in Navsari, Bardoli and Surat. Get help with KYC, starting a SIP and keeping track of your investments.",
    intro:
      "Investing starts with three plain questions: what is the money for, when will you need it, and how much could it fall before you lose sleep? We begin with those, then look at funds.",
    covers: [
      { title: "Getting started", text: "KYC and paperwork, explained and completed." },
      { title: "SIPs", text: "A fixed amount invested at regular intervals, which you can change or stop." },
      { title: "Lump sum investments", text: "For money you already have and will not need soon." },
      { title: "Regular reviews", text: "Checking that your investments still suit your goal and your timeline." },
    ],
    bring: ["PAN and Aadhaar", "Bank account details", "What you are saving for, and by when", "Statements of any funds you already hold"],
    faqs: [
      { q: "Are mutual fund returns guaranteed?", a: "No. The value of a mutual fund can go down as well as up, and past performance does not tell you what will happen next. Never invest money you will need soon in a fund that can fall sharply." },
      { q: "How much do I need to start a SIP?", a: "Many funds accept ₹500 a month, and some accept less. The amount matters less than choosing one you can keep up." },
      { q: "Can I stop a SIP or withdraw early?", a: "You can stop a SIP. Withdrawing depends on the fund: some have a lock-in period, such as three years for tax-saving ELSS funds, and some charge an exit load. Tax may also apply." },
    ],
  },
];

export const homeFaqs: Faq[] = [
  { q: "Which areas do you serve?", a: "RAS & Co. works with clients in Navsari, Bardoli and Surat." },
  { q: "Can I send documents on WhatsApp?", a: "You can send a notice or a question on WhatsApp to start the conversation. Never share passwords or OTPs with anyone, including us." },
  { q: "Do you handle both income tax and GST?", a: "Yes. We advise on direct and indirect tax, and support clients through notices and litigation in both." },
  { q: "Do you work with individuals as well as businesses?", a: "Yes. We work with individuals and families on tax and mutual funds, and with businesses on tax, audit and advisory." },
];
