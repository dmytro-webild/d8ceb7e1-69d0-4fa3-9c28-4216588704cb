import LegalDocumentPage, { type LegalSection } from "@/components/sections/legal/LegalDocumentPage";

const SECTIONS: LegalSection[] = [
  {
    id: "draft-notice",
    number: "01",
    title: "Draft Status & Scope",
    blocks: [
      {
        type: "callout",
        label: "Draft — Pending Legal Review",
        text: "These Terms of Use are a draft prepared for review and approval by FAMAE Impact and its legal counsel before final publication. Corporate registration details, regulatory notices, publication director details, and governing jurisdiction clauses should be verified prior to formal adoption.",
      },
      {
        type: "paragraph",
        text: "These Terms of Use govern your access to and browsing of the public FAMAE Impact website. By accessing this website, you agree to use it in accordance with these terms and applicable law.",
      },
      {
        type: "table",
        headers: ["Detail", "Published Information"],
        rows: [
          { cells: ["Website / Brand", "FAMAE Impact"] },
          { cells: ["Address", "61 bis Rue Bichat, 75010 Paris, France"] },
          { cells: ["Telephone", "+33 142061976"] },
          { cells: ["Contact Email", "support@famae-impact.org"] },
        ],
      },
    ],
  },
  {
    id: "acceptable-use",
    number: "02",
    title: "Use of the Website",
    blocks: [
      {
        type: "paragraph",
        text: "You may access and browse the website for lawful, informational purposes related to learning about FAMAE Impact and submitting genuine enquiries through the contact form.",
      },
      {
        type: "list",
        items: [
          "Do not interfere with the website's operation, security, availability, or underlying infrastructure.",
          "Do not attempt unauthorised access to servers, endpoints, source systems, or form-delivery services.",
          "Do not submit automated spam, malicious code, misleading impersonations, or unlawful content through the contact form.",
          "Do not scrape, systematically reproduce, or repurpose site content for commercial distribution without prior written permission.",
        ],
      },
    ],
  },
  {
    id: "content-ownership",
    number: "03",
    title: "Content Ownership & Intellectual Property",
    blocks: [
      {
        type: "paragraph",
        text: "Unless otherwise indicated, the website design, layout, visual components, text, graphics, trademarks, brand elements, and editorial materials displayed on this site are owned by or licensed to FAMAE Impact and are protected by applicable intellectual property laws.",
      },
      {
        type: "paragraph",
        text: "No licence or right to copy, adapt, modify, republish, transmit, or commercially exploit any part of the website is granted by accessing it, except for temporary viewing in a standard web browser and brief quotation permitted by law with clear attribution.",
      },
      {
        type: "paragraph",
        text: "Third-party names, logos, images, or referenced marks appearing on the site remain the property of their respective owners.",
      },
    ],
  },
  {
    id: "scope-of-information",
    number: "04",
    title: "Scope of Website Information",
    blocks: [
      {
        type: "paragraph",
        text: "All materials published on this website are provided solely for general informational purposes and may be updated, amended, or removed without notice.",
      },
      {
        type: "list",
        items: [
          "Website content does not constitute investment, financial, legal, tax, accounting, or regulatory advice.",
          "Nothing on this site constitutes an offer to sell, a solicitation of an offer to buy, or a recommendation regarding any security, financial instrument, fund, or investment strategy.",
          "Descriptions of equity, quasi-equity, succession finance, impact focus areas, and illustrative portfolio themes are general overviews. Equity and quasi-equity investments involve risks, including dilution, uncertain outcomes, illiquidity, and partial or total loss of capital.",
          "Any figures, examples, or illustrative entries should not be relied upon as guarantees of future results, performance, or availability.",
        ],
      },
    ],
  },
  {
    id: "separate-documents",
    number: "05",
    title: "Separation from Investment Documents",
    blocks: [
      {
        type: "paragraph",
        text: "These Website Terms of Use govern only your use of this public website. They are strictly separate from, and do not modify, replace, or form part of, any formal fund, financing, or investment documentation.",
      },
      {
        type: "paragraph",
        text: "Any potential investment, fund subscription, co-investment, or SME financing transaction is governed exclusively by its own definitive legal agreements and regulatory disclosures (such as fund regulations, offering memoranda, key information documents where applicable, term sheets, shareholder agreements, or subscription forms) executed directly between the relevant parties.",
      },
    ],
  },
  {
    id: "limits-of-enquiry",
    number: "06",
    title: "Limits of an Enquiry",
    blocks: [
      {
        type: "paragraph",
        text: "Submitting an enquiry through the Company Intro form or sending an email to support@famae-impact.org initiates general communication only and does not create any binding obligation or relationship.",
      },
      {
        type: "list",
        items: [
          "No advisory, fiduciary, client, investor, or financing relationship is formed by submitting an enquiry.",
          "No investment commitment, exclusivity, or obligation to review, respond to, or proceed with any proposal is created.",
          "Submitting information through the public website form does not establish a confidentiality agreement or non-disclosure obligation. Please submit only non-confidential, public summary information.",
          "Personal data submitted through the enquiry form is addressed in the separate Privacy Policy at /en/privacy-policy.",
        ],
      },
    ],
  },
  {
    id: "external-links",
    number: "07",
    title: "External Links & Third-Party Services",
    blocks: [
      {
        type: "paragraph",
        text: "This website may include links to external websites or rely on third-party services (such as font delivery, hosting, or form transmission). External websites are operated independently and are not controlled by FAMAE Impact.",
      },
      {
        type: "paragraph",
        text: "FAMAE Impact does not endorse and is not responsible for the content, accuracy, availability, security, or privacy practices of any third-party website. Reviewing the terms and privacy notice of any external site you visit is your responsibility.",
      },
    ],
  },
  {
    id: "availability-liability",
    number: "08",
    title: "Availability & Limitation of Liability",
    blocks: [
      {
        type: "paragraph",
        text: "The website is made available on an 'as is' and 'as available' basis. While reasonable efforts are made to keep the site accessible and accurate, FAMAE Impact does not guarantee uninterrupted access, error-free operation, or that all content will always be complete or current.",
      },
      {
        type: "paragraph",
        text: "To the fullest extent permitted by applicable law, FAMAE Impact shall not be liable for any direct or indirect loss or damage arising from access to, inability to access, or reliance on information published on this website, or from any third-party links or technical interruptions.",
      },
    ],
  },
  {
    id: "governing-law",
    number: "09",
    title: "Governing Law, Updates & Contact",
    blocks: [
      {
        type: "paragraph",
        text: "Subject to final legal review and any mandatory consumer or regulatory protections applicable to a visitor, these draft Terms of Use are intended to be governed by French law, with competent courts in Paris having jurisdiction over disputes arising from website use.",
      },
      {
        type: "paragraph",
        text: "These Terms of Use may be revised from time to time. Continued use of the website after changes are published constitutes acceptance of the revised terms.",
      },
      {
        type: "paragraph",
        text: "Questions regarding these Terms of Use may be sent to support@famae-impact.org or by post to 61 bis Rue Bichat, 75010 Paris, France.",
      },
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalDocumentPage
      documentTitle="Terms of Use | FAMAE Impact"
      metaDescription="Draft Terms of Use for the FAMAE Impact website covering permitted use, content ownership, external links, informational scope, and enquiry limits."
      sectionId="terms-of-use"
      index="DOC-02"
      label="LEGAL / TERMS"
      title="Terms of Use"
      subtitle="Draft terms governing access to the FAMAE Impact website, separate from any formal fund or investment documentation."
      statusLabel="Draft for Review"
      metaItems={[
        { label: "Document", value: "Website Terms of Use (Draft)" },
        { label: "Operator", value: "FAMAE Impact" },
        { label: "Address", value: "61 bis Rue Bichat, 75010 Paris, France" },
        { label: "Contact", value: "support@famae-impact.org" },
      ]}
      sections={SECTIONS}
      siblingLink={{
        label: "Privacy Policy",
        href: "/en/privacy-policy",
        description: "See what data the contact form collects, how enquiries are submitted, and how to exercise your GDPR rights.",
      }}
    />
  );
}
