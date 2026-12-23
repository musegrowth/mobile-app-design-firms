// Home page guidance, the review method and the guides.

// "Start from the problem you have": firm slugs per problem.
export const problems = [
  { problem: "You need the app designed and built by one team", agencies: ["musemind", "purrweb", "uptech"] },
  { problem: "You're launching an MVP on a startup budget", agencies: ["purrweb", "uptech"] },
  { problem: "Your app is the face of a large consumer brand", agencies: ["fueled", "fantasy", "ustwo"] },
  { problem: "Your engineers build; you need design only", agencies: ["tubik", "ramotion"] },
  { problem: "You're building a banking or payments app", agencies: ["uptech", "purrweb", "musemind"] },
  { problem: "You want the app and the brand designed together", agencies: ["ramotion", "tubik", "halo-lab"] },
];

// How each firm sells its work; matches `soldAs` in agencies.mjs.
export const soldAs = [
  { key: "capacity", name: "Bought as a dedicated team", text: "Designers and engineers work on your app full time, billed monthly or hourly. Good for MVPs and apps that keep changing." },
  { key: "build", name: "Bought as design plus build", text: "One contract covers design and engineering. Fewer handovers, but you are tied to one team's engineers." },
  { key: "project", name: "Bought as a design project", text: "A defined scope with a start and an end, design-led. Good for a redesign or a new app your own engineers will build." },
];

export const howToChoose = [
  { title: "If you have no engineers", text: "Choose a firm that builds, and ask to meet the engineers before signing. Check that the app will be published under your own developer accounts." },
  { title: "If you're testing an idea", text: "Buy an MVP with a fixed scope and a cross-platform build. Keep the first version small enough to ship in three or four months, then learn from real users." },
  { title: "If the app is your brand", text: "Weight craft over price. Download the firm's apps, use them for a day and read their store reviews before you compare proposals." },
  { title: "If you're in a regulated industry", text: "Pick a firm that has shipped in your industry, and plan compliance reviews into the schedule from week one." },
  { title: "If budget is tight", text: "Narrow the scope rather than picking the cheapest firm. One core flow done well beats a full app done thinly." },
];

export const beforeYouSign = [
  "Who exactly will design and build our app, and how much of their week is ours?",
  "Which of your apps can we download today, and what would you change in them now?",
  "Will the app, the code and the store accounts belong to us?",
  "How do you handle iOS and Android differences, and new OS releases after launch?",
  "What do you need from us each week for this to go well?",
];

export const failureModes = [
  { title: "Designed for one phone", text: "Screens look perfect on the designer's phone and break on small or large ones. Ask for designs at several sizes and test on real devices." },
  { title: "Beautiful screens nobody can build", text: "Designs that ignore platform rules or your backend turn into months of rework. Get engineers into design reviews from week one." },
  { title: "The missing states", text: "Happy paths are designed and offline, empty, error and permission states are left to engineers. List them in the scope." },
  { title: "Stuck in app review", text: "Apple or Google reject the app days before launch. Choose a firm that has shipped to both stores recently and plans for review time." },
  { title: "Launched and abandoned", text: "Nobody plans for crashes, OS updates and the first round of feedback. Agree a post-launch support period before you sign." },
];

export const homeFaqs = [
  { q: "How much does it cost to design a mobile app?", a: "Published rates on this list run from $25 to $199 an hour. Design alone for a focused app often starts around $10,000, while an MVP designed and built by one firm commonly runs $30,000 to $130,000, and complex apps cost more." },
  { q: "Should we hire a design firm or a development firm?", a: "If your own engineers will build the app, a design-led firm can give you stronger design. If you have no engineers, hire a firm that does both, so one team is accountable for the finished app." },
  { q: "How many firms should we talk to?", a: "Three is usually enough. Brief all three the same way, ask for the same deliverables, and compare their questions as much as their proposals." },
  { q: "How do we judge a firm's mobile work?", a: "Download apps they made and use them. Read recent store reviews, ask who on their team worked on each app, and call one client directly." },
  { q: "Can a firm pay to be listed here?", a: "No. Firms cannot pay for a place or a position. Each entry is checked against the firm's own site and public profiles, and the trade-off we list is written by us, not by the firm." },
];

export const methodSteps = [
  { title: "Check the firm's own site", text: "Every fact is taken from the firm's own website and public profiles such as Clutch, not from directory listings. Where a firm does not state something, we say so." },
  { title: "Confirm the apps are real", text: "We look for apps you can download, named clients and case studies that show the process, not only finished screens." },
  { title: "Write the trade-off", text: "Every firm has something buyers should check. We write it in plain words so you can ask about it on the first call." },
  { title: "Re-check every review cycle", text: "Firms change: they merge, drop services or grow. The whole list is re-checked at each review date shown on the page." },
];

export const guides = [
  {
    slug: "mobile-app-design-cost",
    title: "How much does mobile app design cost in 2027?",
    summary: "Hourly rates, project minimums and what actually drives the price of an app.",
    sections: [
      { h: "The short answer", p: ["Firms on this list publish rates from $25 to $199 an hour. Design alone for a focused app often starts around $10,000. An MVP designed and built by one firm commonly runs $30,000 to $130,000, and large apps cost more.", "Firms in Eastern Europe, the Middle East and Asia usually sit at the lower end of that range, while firms in New York and San Francisco sit at the top."] },
      { h: "What moves the price", list: ["One platform or two, and native or cross-platform", "Number of unique screens and states", "Accounts, payments, maps and other integrations", "An admin panel or back office", "Research and testing with real users", "Support after launch"] },
      { h: "Three ways firms charge", p: ["Fixed price for a defined scope. You know the cost; changes cost extra.", "Time and materials, billed by the hour. Flexible, but needs a budget cap.", "A dedicated team billed monthly. Predictable, and best for apps that keep changing."] },
      { h: "How to get comparable quotes", p: ["Send every firm the same brief with the same list of screens, platforms and integrations. Ask each to price design, development and post-launch support separately, so you can see which quote is cheap because it leaves something out."] },
    ],
  },
  {
    slug: "brief-a-mobile-app-firm",
    title: "How to brief a mobile app design firm",
    summary: "A one-page brief that gets you accurate proposals in a week.",
    sections: [
      { h: "Why the brief matters", p: ["A vague brief gets padded quotes and generic proposals. A clear one lets firms price the real work and shows you who understood the problem."] },
      { h: "What to include", list: ["The problem the app solves, and how you will measure success", "Who will use it, on which phones, and in what situations", "Platforms: iOS, Android or both", "The main flows, listed", "What exists today: designs, backend, APIs, brand", "Budget range and your launch date"] },
      { h: "What to leave out", p: ["Leave out the solution. Describe the problem and let the firms propose how to solve it: their answers are how you compare them."] },
      { h: "Send it the same way to everyone", p: ["Give each firm the same document, the same deadline and the same chance to ask questions. Share every firm's questions, without names, with all of them."] },
    ],
  },
  {
    slug: "native-or-cross-platform",
    title: "Native or cross-platform: what to ask a firm",
    summary: "How the build choice changes design, budget and timeline.",
    sections: [
      { h: "The choice in one paragraph", p: ["Native apps are built separately for iOS and Android. Cross-platform apps share one codebase, usually in Flutter or React Native. Native gives the best fit and performance; cross-platform is cheaper and faster to change."] },
      { h: "When native is worth it", list: ["Heavy use of the camera, sensors, audio or animation", "An app where performance is part of the product", "Deep platform features such as widgets and watch apps", "A large budget and separate iOS and Android teams"] },
      { h: "When cross-platform is enough", list: ["MVPs and business apps built mostly from forms and lists", "One small team maintaining both platforms", "Frequent releases on both platforms at once"] },
      { h: "Questions for the firm", p: ["Ask which approach the firm recommends for your app and why, which it has shipped most often, and what it would cost to switch later. A firm that only builds one way will always recommend that way."] },
    ],
  },
];
