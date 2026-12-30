import LegalDocumentPage, { type LegalSection } from "@/components/sections/legal/LegalDocumentPage";

const SECTIONS: LegalSection[] = [
  {
    id: "operator",
    number: "01",
    title: "Website Operator & Scope",
    blocks: [
      {
        type: "paragraph",
        text: "This Privacy Policy explains how personal data submitted through the FAMAE Impact website (including the Company Intro enquiry form) is collected, transmitted, and handled when you visit this site.",
      },
      {
        type: "table",
        headers: ["Detail", "Published Information"],
        rows: [
          { cells: ["Operator / Brand", "FAMAE Impact"] },
          { cells: ["Postal Address", "61 bis Rue Bichat, 75010 Paris, France"] },
          { cells: ["Telephone", "+33 142061976"] },
          { cells: ["Contact Email", "support@famae-impact.org"] },
        ],
      },
      {
        type: "paragraph",
        text: "This notice applies strictly to the public website and its enquiry form. It does not replace privacy disclosures contained in separate fund subscription, investor onboarding, or portfolio company documentation.",
      },
    ],
  },
  {
    id: "data-collected",
    number: "02",
    title: "Data Collected by the Contact Form",
    blocks: [
      {
        type: "paragraph",
        text: "The Company Intro form on the homepage collects the contact and enquiry fields listed below, together with minimal technical metadata generated at the moment of submission.",
      },
      {
        type: "table",
        headers: ["Field", "Input Name", "Requirement", "Purpose"],
        rows: [
          {
            cells: [
              "First name",
              "firstName",
              "Required",
              "Identify the person submitting the enquiry and address any reply.",
            ],
          },
          {
            cells: [
              "Last name",
              "lastName",
              "Required",
              "Identify the person submitting the enquiry and address any reply.",
            ],
          },
          {
            cells: [
              "Email",
              "email",
              "Required",
              "Respond to your enquiry and follow up on the topic selected.",
            ],
          },
          {
            cells: [
              "Company",
              "company",
              "Optional",
              "Understand the organisation associated with the enquiry.",
            ],
          },
          {
            cells: [
              "Inquiry type",
              "topic",
              "Selected from preset options (defaults to Founder Pitch)",
              "Route your message under Founder Pitch, Investor Query, Portfolio News, or General Inquiry.",
            ],
          },
          {
            cells: [
              "Project summary & thesis",
              "message",
              "Required",
              "Provide a brief public summary of your business, question, or enquiry.",
            ],
          },
          {
            cells: [
              "Anti-spam honeypot",
              "_hp",
              "Hidden, empty for human visitors",
              "Filter automated bot submissions without tracking visitors.",
            ],
          },
          {
            cells: [
              "Elapsed time & source page",
              "_t, page",
              "Generated automatically on submit",
              "Basic abuse prevention (time since page load in milliseconds) and identifying the page path from which the form was sent.",
            ],
          },
        ],
      },
      {
        type: "callout",
        label: "Non-confidential submissions",
        text: "Please share only non-confidential, public summary information in the enquiry form. Do not include sensitive personal data (such as health details, government identification numbers, or financial account credentials) or confidential transaction documents.",
      },
    ],
  },
  {
    id: "how-submitted",
    number: "03",
    title: "How an Enquiry Is Submitted",
    blocks: [
      {
        type: "paragraph",
        text: "When you click the Send Message button, the website sends the form fields and the technical submission metadata listed above as a JSON payload via an HTTP POST request to the configured form-delivery endpoint for this site.",
      },
      {
        type: "list",
        items: [
          "The form includes a hidden honeypot field (_hp) and records the time elapsed between page load and submission (_t) to help block automated spam.",
          "The form records the current page path (page) so incoming messages include context on where the enquiry originated.",
        ],
      },
    ],
  },
  {
    id: "purposes-legal-basis",
    number: "04",
    title: "Purposes & Legal Basis",
    blocks: [
      {
        type: "paragraph",
        text: "Information submitted through the website enquiry form is used solely for the purposes below under the EU General Data Protection Regulation (GDPR) and French data protection law:",
      },
      {
        type: "list",
        items: [
          "Reviewing and responding to founder introductions, investor queries, portfolio news enquiries, or general messages (pre-contractual steps requested by you under Article 6(1)(b) GDPR or legitimate interest under Article 6(1)(f) GDPR).",
          "Directing enquiries internally to the appropriate team member based on the selected inquiry type (legitimate interest under Article 6(1)(f) GDPR).",
          "Preventing automated abuse and ensuring the security and reliability of the website contact mechanism (legitimate interest under Article 6(1)(f) GDPR).",
        ],
      },
      {
        type: "paragraph",
        text: "Form submissions are not used for advertising profiles, automated decision-making, or third-party marketing lists.",
      },
    ],
  },
  {
    id: "recipients",
    number: "05",
    title: "Who Receives Your Data",
    blocks: [
      {
        type: "paragraph",
        text: "Enquiries submitted through this website are transmitted via the site's form-delivery service to the designated FAMAE Impact team responsible for reviewing incoming enquiries.",
      },
      {
        type: "list",
        items: [
          "Authorised personnel reviewing enquiries submitted under Founder Pitch, Investor Query, Portfolio News, or General Inquiry.",
          "The website hosting and form-delivery infrastructure providers acting on the operator's instructions to route and deliver form payloads securely.",
          "Public authorities or legal advisers only where required by law or necessary to establish, exercise, or defend legal claims.",
        ],
      },
    ],
  },
  {
    id: "storage-retention",
    number: "06",
    title: "Storage & Retention",
    blocks: [
      {
        type: "paragraph",
        text: "On the visitor's device, the contact form does not store your submitted name, email, company, or message in browser localStorage, sessionStorage, or cookies.",
      },
      {
        type: "paragraph",
        text: "Once submitted, enquiries are processed by the website's form-delivery service and the receiving email or enquiry inbox. Personal data is retained only for as long as necessary to handle the enquiry, maintain appropriate business records, or satisfy applicable legal, regulatory, and evidentiary obligations.",
      },
    ],
  },
  {
    id: "transfers-security",
    number: "07",
    title: "Security & International Transfers",
    blocks: [
      {
        type: "paragraph",
        text: "Form payloads are transmitted over encrypted HTTPS connections to the configured form-delivery endpoint. Access to incoming enquiries is restricted to authorised personnel and service providers supporting delivery.",
      },
      {
        type: "paragraph",
        text: "If any hosting or form-delivery provider processes personal data outside the European Economic Area (EEA), appropriate GDPR transfer safeguards (such as an adequacy decision or European Commission Standard Contractual Clauses) are required.",
      },
    ],
  },
  {
    id: "your-rights",
    number: "08",
    title: "Your Data Protection Rights",
    blocks: [
      {
        type: "paragraph",
        text: "Under the GDPR and the French Data Protection Act (Loi Informatique et Libertés), you may have the following rights regarding your personal data, subject to applicable legal conditions and exemptions:",
      },
      {
        type: "list",
        items: [
          "Right of access: request confirmation of whether your personal data is processed and obtain a copy.",
          "Right to rectification: ask to correct inaccurate or incomplete information.",
          "Right to erasure: request deletion of personal data where legally permissible.",
          "Right to restriction of processing: ask to limit how your data is used in specific circumstances.",
          "Right to object: object to processing based on legitimate interests on grounds relating to your situation.",
          "Right to data portability: where applicable, receive data you provided in a structured, commonly used format.",
          "Right to withdraw consent: where processing relies on consent, withdraw it at any time without affecting prior lawful processing.",
        ],
      },
      {
        type: "paragraph",
        text: "To exercise your rights or raise a privacy question, contact FAMAE Impact by email at support@famae-impact.org or by post at 61 bis Rue Bichat, 75010 Paris, France. Please provide enough detail to locate your enquiry (for example, the email address and approximate date submitted).",
      },
      {
        type: "paragraph",
        text: "If you believe your data protection rights are not being respected, you also have the right to lodge a complaint with the French supervisory authority: Commission Nationale de l'Informatique et des Libertés (CNIL) — 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France (www.cnil.fr).",
      },
    ],
  },
  {
    id: "updates",
    number: "09",
    title: "Policy Updates",
    blocks: [
      {
        type: "paragraph",
        text: "This Privacy Policy may be updated to reflect changes in website functionality, form-delivery infrastructure, or applicable legal requirements. Any updated version will be published at this URL.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      documentTitle="Privacy Policy | FAMAE Impact"
      metaDescription="Learn what data the FAMAE Impact contact form collects, how enquiries are submitted, how information is handled, and how to exercise your GDPR rights."
      sectionId="privacy-policy"
      index="DOC-01"
      label="LEGAL / PRIVACY"
      title="Privacy Policy"
      subtitle="How FAMAE Impact handles personal data submitted through this website and its Company Intro enquiry form."
      metaItems={[
        { label: "Document", value: "Website Privacy Policy" },
        { label: "Operator", value: "FAMAE Impact" },
        { label: "Address", value: "61 bis Rue Bichat, 75010 Paris, France" },
        { label: "Contact", value: "support@famae-impact.org" },
      ]}
      sections={SECTIONS}
      siblingLink={{
        label: "Terms of Use",
        href: "/en/terms-of-use",
        description: "Review the terms governing website access, content ownership, external links, and enquiry limits.",
      }}
    />
  );
}
