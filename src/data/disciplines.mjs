// One page per category, at /<slug>/. A firm appears on a category page
// when its `disciplines` list in agencies.mjs includes the slug.

export const disciplines = [
  {
    slug: "design-and-development",
    name: "Design and development",
    title: "Best mobile app design and development firms for 2027",
    short: "Firms that design the app and build it too, so one team owns it from first sketch to the App Store.",
    intro:
      "Hiring one firm to design and build your app means fewer handovers and fewer surprises about what is feasible. Every firm below builds apps with its own engineers, in native iOS and Android, cross-platform frameworks, or both.",
    askToSee: [
      "An app you can download today that they designed and built",
      "Who on the team designs and who builds, and how they work together",
      "How they test on real devices before release",
      "Their App Store and Google Play submission process",
      "What happens after launch: updates, crashes and OS releases",
    ],
    faqs: [
      { q: "Native, Flutter or React Native?", a: "Native iOS and Android give the best performance and the closest fit to each platform, at the cost of two codebases. Flutter and React Native share one codebase across both, which is cheaper and faster for most business apps. A good firm will recommend one for your app and explain the trade-off." },
      { q: "How long does it take to design and build an app?", a: "A focused MVP usually takes three to four months. A full app with accounts, payments and an admin panel commonly takes six to nine months, followed by ongoing updates." },
      { q: "Who owns the code and designs?", a: "You should. Put ownership of the source code, design files and app store accounts in the contract, and make sure the apps are published under your own developer accounts." },
    ],
  },
  {
    slug: "fintech-app-design",
    name: "Fintech apps",
    title: "Best fintech app design firms for 2027",
    short: "Banking, payments, wallets and investing apps, where trust and clarity decide whether people stay.",
    intro:
      "Money apps have to feel safe while asking people to do risky things: link accounts, verify identity, move funds. These firms list fintech or banking among the industries they work in and show financial products in their work.",
    askToSee: [
      "An onboarding and identity verification flow they designed",
      "How they show balances, pending transactions and errors",
      "Their experience with regulated reviews and compliance teams",
      "Accessibility work, since banking apps serve everyone",
    ],
    faqs: [
      { q: "Does a fintech app need a specialist firm?", a: "It helps. Firms that have shipped financial apps already know the patterns for verification, security prompts and transaction states, and they expect compliance reviews in the schedule." },
      { q: "What slows fintech app projects down?", a: "Usually compliance and banking-partner reviews, not design. Ask the firm to plan review rounds with your legal team from the start." },
    ],
  },
  {
    slug: "healthcare-app-design",
    name: "Healthcare apps",
    title: "Best healthcare app design firms for 2027",
    short: "Health, wellness and medical apps that have to be clear for every patient and careful with their data.",
    intro:
      "Healthcare apps serve people who may be unwell, stressed or older, and they handle sensitive data. These firms list healthcare among the industries they work in.",
    askToSee: [
      "A healthcare app they worked on, and who used it",
      "How they design for low vision, large text and screen readers",
      "How they handle consent and sensitive data on screen",
      "Their experience with HIPAA or GDPR requirements",
    ],
    faqs: [
      { q: "What makes healthcare app design different?", a: "Accessibility and trust matter more than polish. Text must scale, flows must be forgiving, and every request for personal data needs a clear reason." },
      { q: "Does the design firm handle compliance?", a: "Not on its own. The firm should design for your compliance rules, but your legal and security teams own them. Ask how the firm has worked with those teams before." },
    ],
  },
  {
    slug: "consumer-app-design",
    name: "Consumer apps",
    title: "Best consumer app design firms for 2027",
    short: "Shopping, travel, delivery and lifestyle apps that compete for a place on someone's home screen.",
    intro:
      "Consumer apps live or die on the first session and the reasons to come back. These firms have designed apps for retail, travel, delivery and lifestyle brands that real customers use every day.",
    askToSee: [
      "An app with ratings you can read in the App Store",
      "Their onboarding and first-session design",
      "How they designed notifications people don't turn off",
      "Retention or conversion numbers from one app they worked on",
    ],
    faqs: [
      { q: "Should we design iOS and Android separately?", a: "Usually one design system with platform-specific details: navigation, controls and system dialogs follow each platform. Fully separate designs double the work and are rarely worth it." },
      { q: "How do we judge a consumer app firm's work?", a: "Download their apps and use them for a day. Read the recent reviews in each store. Then ask what they would change now, and why." },
    ],
  },
];

export const disciplineBySlug = Object.fromEntries(disciplines.map((d) => [d.slug, d]));
