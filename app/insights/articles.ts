export type InsightArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  productName: string;
  productUrl: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
};

export const insightArticles: InsightArticle[] = [
  {
    slug: "hotel-management-software-kenya",
    title: "How to choose hotel management software in Kenya",
    description: "A practical checklist for evaluating hotel operations software: room workflows, staff permissions, QR restaurant ordering, inventory, reporting and data protection.",
    category: "Hospitality technology",
    productName: "iHotel Africa",
    productUrl: "https://ihotel.melyqratech.site/",
    intro: "The right hotel management system should fit the way a property actually operates. Before comparing prices or feature lists, map the daily work your team needs to complete: room status, internal reservations, housekeeping handovers, guest records, restaurant orders, stock checks and management reporting.",
    sections: [
      { heading: "Start with the daily hotel workflow", paragraphs: ["List the steps from a guest enquiry through room assignment, arrival, housekeeping and departure. Check whether the software supports the staff records and room workflows your property uses, and whether each role sees only the information it needs.", "Ask how the system handles corrections, duplicate records, staff handovers and unreliable internet. A clean workflow with clear permissions is usually more useful than a long feature list that your team cannot maintain."], bullets: ["Room records and status updates", "Internal reservation records and guest details", "Staff roles and permission boundaries", "Housekeeping tasks and handovers"] },
      { heading: "Evaluate restaurant ordering and stock separately", paragraphs: ["If the property also operates a restaurant, review menu management, QR access, table ordering and the way orders reach staff. Test the entire journey using a sample table and a real staff workflow before relying on it during service.", "Do not assume that a restaurant order automatically deducts inventory. Confirm whether stock movements are recorded, reviewed and reconciled independently, and whether spreadsheet imports are additive or replace existing records."], bullets: ["QR menus and table orders", "Staff order visibility and correction workflow", "Stock batches, imports and adjustment history", "Clear separation between order totals and recorded payments"] },
      { heading: "Treat reporting and accounting as different jobs", paragraphs: ["An order total is not proof that a customer paid. A recorded payment is not automatically profit, and operational stock figures are not a complete accounting ledger. Ask for sample reports and check how refunds, voids, discounts and manual adjustments are represented.", "If you need statutory accounting, tax reports or payment reconciliation, confirm the integration and data-export scope before purchase. Do not rely on a product label such as 'all-in-one' as proof that these functions exist."] },
      { heading: "Check data protection, support and ownership", paragraphs: ["Ask where records are stored, how access is removed when staff leave, how backups and exports work, and who can access guest information. Agree on retention, support response expectations and the process for retrieving your data if you change providers.", "Run a small pilot with realistic but non-sensitive test data. Have reception, housekeeping and restaurant staff complete their normal tasks, then review errors and handovers together."] },
      { heading: "Where iHotel fits", paragraphs: ["iHotel Africa is Melyqra Tech's hospitality operations workspace. Its published capabilities include room records and internal reservations, staff roles, guest records, restaurant menus and QR table ordering, stock and inventory records, and operational reporting.", "The public product information does not describe a public guest-facing room-booking engine or a complete accounting package. Confirm the current release, integrations and support arrangements directly with the iHotel team before making an operational decision."] }
    ],
    faqs: [
      { question: "Does every hotel need a full property management system?", answer: "No. Choose the smallest reliable set of workflows that solves the property's real operating problems. A small property may begin with room records, staff access and clear reporting, then add other modules as its processes mature." },
      { question: "Should hotel software automatically deduct restaurant stock?", answer: "Only if that workflow is explicitly supported and correctly configured. Verify recipe units, wastage, voids, modifiers and stock adjustment history before relying on automatic deductions." },
      { question: "Can I use order totals as hotel revenue?", answer: "Not by themselves. Orders, payments, refunds, taxes and accounting revenue are different records. Confirm the product's reporting definitions and reconcile them with your finance process." }
    ]
  },
  {
    slug: "private-ai-workspace-explained",
    title: "What is a private AI workspace, and how should a business use one?",
    description: "Understand model choice, private knowledge, connected apps, voice workflows, approvals and the data controls to check in an AI workspace.",
    category: "Artificial intelligence",
    productName: "Megan AI",
    productUrl: "https://megan.melyqratech.site/",
    intro: "A private AI workspace is more than a chat box. It brings conversations, useful context, files, selected AI models and approved app connections into one controlled environment. The important question is not only what the assistant can do, but which data it can access and what it is allowed to change.",
    sections: [
      { heading: "Choose the model and understand the cost", paragraphs: ["Different tasks benefit from different models. A fast model can handle everyday questions, while deeper reasoning, coding or image understanding may need a specialist model. A well-designed workspace should make model selection visible and explain what happens when a specialist model is unavailable.", "Check whether the service includes model usage or expects you to connect your own provider account. With a bring-your-own-key arrangement, provider availability, model access and usage charges remain subject to that provider's terms."] },
      { heading: "Keep private knowledge separate from public answers", paragraphs: ["A knowledge workspace can index documents and retrieve relevant excerpts for later questions. Ask how uploaded content is scoped to each account, how it is deleted, what usage limits apply and whether the assistant cites the source material it used.", "Avoid uploading credentials, unnecessary personal information or records you do not have permission to share. Use test documents first and confirm the retention and deletion process."] },
      { heading: "Connect apps with least privilege", paragraphs: ["App connections should be authorised by the account owner and scoped to the work that is needed. Read-only access is a sensible starting point. Sending messages, changing customer records, publishing content or modifying files should require clear permissions and an appropriate confirmation step.", "A connected-app catalogue is not proof that every integration is active. Check the account connection, available actions and permissions before relying on an automation."] },
      { heading: "Keep human approval and verification in the loop", paragraphs: ["Separate research, drafting and recommendations from external actions. An assistant should not say that an email was sent, a booking was confirmed or a record was changed unless the connected service reports success and the result has been checked.", "For consequential work, review the target account, recipient, data and action before approving. Keep an audit trail so teams can understand what was proposed, approved and completed."] },
      { heading: "How Megan AI approaches the workspace", paragraphs: ["Megan AI is Melyqra Tech's private AI workspace. It supports connected model providers with task-aware profiles for fast, reasoning, coding and vision work, alongside conversation history, private memories, knowledge documents and voice interaction.", "Megan uses Composio for supported app connections. Each user authorises their own accounts; tool availability depends on those connections and permissions. Provider API keys are encrypted by the Worker and are not returned to browser code. External actions remain subject to capability checks, approvals and verification."] }
    ],
    faqs: [
      { question: "Does a private AI workspace mean the AI provider never receives my data?", answer: "No. Data sent to a model provider is processed under that provider's terms and configuration. Review provider privacy, retention and training settings before sending sensitive information." },
      { question: "Can an AI assistant safely act without approval?", answer: "Some low-risk, reversible tasks may be automated within a limited permission set. Actions that send, publish, purchase, delete or change important records should have explicit safeguards and verification." },
      { question: "Do I need an API key?", answer: "For a bring-your-own-provider setup such as Megan's, the account owner connects a supported provider and supplies its credentials. Provider usage may incur separate charges." }
    ]
  },
  {
    slug: "whatsapp-crm-for-business-teams",
    title: "How a WhatsApp CRM helps business teams manage customer follow-up",
    description: "A practical guide to shared WhatsApp inboxes, contact records, sales pipelines, approved templates, automations and safe AI-assisted replies.",
    category: "Customer operations",
    productName: "MCRM",
    productUrl: "https://mcrm.melyqratech.site/",
    intro: "WhatsApp is often where customer enquiries begin, but conversations become difficult to manage when they live on separate phones. A WhatsApp CRM gives a team a shared process for assigning conversations, keeping customer context and following up without losing responsibility.",
    sections: [
      { heading: "Create one accountable conversation workflow", paragraphs: ["A shared inbox helps a team see which enquiries are waiting, who owns the next response and what has already been discussed. Define assignment rules and handover notes so that a customer does not have to repeat the same information to several people.", "Agree on response ownership, escalation rules and working hours. A shared inbox is most useful when the team also follows a consistent process."] },
      { heading: "Connect conversations to customer and sales records", paragraphs: ["Contact records, tags and custom fields help organise customers by their needs and stage. A sales pipeline can show whether an enquiry is new, being qualified, awaiting a quotation or ready for follow-up.", "Keep records accurate and avoid collecting personal information that is not needed. Decide who can view, export or edit customer details."] },
      { heading: "Use broadcasts and automation carefully", paragraphs: ["Broadcasts should use message templates approved for the relevant WhatsApp Business Platform use case and must follow Meta's current policies. Check recipient consent, audience selection and opt-out handling before sending.", "Automations can reduce repetitive work, but they should have clear triggers, limits and failure handling. Test with an internal number before enabling a workflow for customers."] },
      { heading: "Add AI assistance without losing accountability", paragraphs: ["AI can help draft replies, summarise conversations or retrieve approved knowledge. Keep human review for sensitive complaints, pricing commitments, refunds, legal questions and other high-impact decisions.", "A useful system makes it clear when a reply is AI-assisted, which knowledge source was used and whether a person has approved the message."] },
      { heading: "How MCRM fits", paragraphs: ["MCRM is Melyqra Tech's WhatsApp-focused customer relationship workspace. Its published capabilities include a shared team inbox, contact records, tags and custom fields, sales pipelines, broadcasts using Meta-approved templates, workflow automations and optional AI-assisted replies with a knowledge base.", "MCRM connects through Meta's WhatsApp Business Platform Cloud API. Availability depends on the business's Meta setup, approved templates, permissions and configured integrations. Confirm onboarding requirements and current product capabilities with the MCRM team."] }
    ],
    faqs: [
      { question: "Can a WhatsApp CRM use a normal personal WhatsApp account?", answer: "MCRM is designed around the official WhatsApp Business Platform Cloud API. Confirm the required business account, phone-number and Meta onboarding steps before setup." },
      { question: "Can a CRM broadcast any message to any contact?", answer: "No. Business-initiated messages are subject to Meta's current policies, approved templates where required, consent and other messaging rules." },
      { question: "Should AI send every customer reply automatically?", answer: "Not by default. Use approved knowledge and clear confidence boundaries, and keep human review for sensitive or consequential replies." }
    ]
  },
  {
    slug: "ai-cctv-monitoring-and-privacy",
    title: "Planning AI CCTV monitoring: cameras, alerts and privacy",
    description: "What to assess before introducing AI-assisted CCTV analytics: camera compatibility, edge processing, alert review, data access, retention and deployment readiness.",
    category: "AI security analytics",
    productName: "Melyqra Guard",
    productUrl: "https://melyqraguard.melyqratech.site/",
    intro: "AI-assisted CCTV analytics can help security teams review events across existing camera infrastructure, but a camera feed alone does not make a reliable security system. Before deployment, define the risks to detect, the people who will review alerts and the controls that protect video and identity data.",
    sections: [
      { heading: "Start with the security use case", paragraphs: ["Write down the event that matters, where it can occur and what response should follow. Perimeter intrusion, restricted-area access and unusual after-hours activity are different use cases and need separate test scenarios.", "Define what counts as a useful alert, what should be ignored and who is responsible for checking the event. AI output should support trained staff, not replace physical response procedures."] },
      { heading: "Check cameras, network and edge capacity", paragraphs: ["Inventory the camera models, stream protocols, resolution, frame rates, lighting and network layout. Confirm that the system can access each feed with an authorised account and that the required bandwidth and compute capacity are available.", "If processing is performed on site, plan for storage, power, updates, monitoring and a safe offline queue. Test camera loss, network interruption and recovery rather than assuming the feed will always be available."] },
      { heading: "Treat alerts as decisions that need review", paragraphs: ["Measure false positives and missed detections in the actual environment. Lighting, weather, camera angle, occlusion and site layout can change performance substantially.", "Set escalation thresholds, alert ownership, acknowledgement and audit history. Keep a human reviewer in the loop for actions that affect staff, visitors or access to a site."] },
      { heading: "Protect video and identity information", paragraphs: ["Use least-privilege camera credentials, encrypted transport where supported, role-based access, short retention periods and auditable exports. Inform affected people and assess the applicable privacy and data-protection obligations before deployment.", "If face recognition or staff attendance is considered, treat it as a separate high-impact use case. Establish a lawful basis, necessity, proportionality, alternatives, retention rules and human review before collecting biometric information."] },
      { heading: "Melyqra Guard development status", paragraphs: ["Melyqra Guard is Melyqra Tech's AI security analytics project. It is being developed for camera-stream analysis, event detection, alert escalation and operational attendance workflows.", "The public product page describes the project, not a guarantee that every feature is available for immediate production use. Deployment depends on supported camera feeds, infrastructure, licensed models, site configuration and customer authorisation. Confirm readiness and scope with Melyqra Tech before connecting live cameras."] }
    ],
    faqs: [
      { question: "Can AI CCTV replace security staff?", answer: "No. Analytics can help prioritise review, but trained people and established response procedures remain essential." },
      { question: "Will AI work with every existing camera?", answer: "No. Compatibility depends on the camera, stream protocol, credentials, network access, image quality and system capacity. Test each camera before deployment." },
      { question: "Is face recognition required for AI CCTV?", answer: "No. Many event-detection use cases do not require identifying a person. Avoid biometric processing unless it is necessary, proportionate and legally justified." }
    ]
  }
];
