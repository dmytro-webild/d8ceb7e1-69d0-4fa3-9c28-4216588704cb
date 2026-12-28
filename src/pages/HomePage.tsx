import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";
import AboutStatementBoxes from "@/components/sections/about/AboutStatementBoxes";
import ServicesPixelBoxes from "@/components/sections/features/ServicesPixelBoxes";
import GalleryGlyphRail from "@/components/sections/gallery/GalleryGlyphRail";
import PricingPixelPlans from "@/components/sections/pricing/PricingPixelPlans";
import TeamPixelPortraits from "@/components/sections/team/TeamPixelPortraits";
import CtaGlyphResolve from "@/components/sections/statement/CtaGlyphResolve";
import ContactFormPhoto from "@/components/sections/contact/ContactFormPhoto";
import GlyphFieldStage from "@/components/kit/GlyphFieldStage";
import LoaderGlyphColumns from "@/components/loaders/LoaderGlyphColumns";

export default function HomePage() {
  return (
    <>
      <GlyphFieldStage
        introDelay={1.4}
        variant="finance"
      />

      <LoaderGlyphColumns
        brand="FAMAE Impact"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-1" data-section="hero">
        <HeroGlyphField
          title="What will growth change?"
          description="FAMAE Impact empowers established SMEs through responsible equity to scale sustainable regional growth."
          primaryButton={{
            text: "Introduce your business",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Fund documents",
            href: "#"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBoxes" data-webild-section-id="AboutStatementBoxes-1" data-section="about">
        <AboutStatementBoxes
          number="01"
          label="ABOUT"
          title="Responsible Equity"
          tag="Ethos"
          description="FAMAE Impact supports established SMEs through responsible equity and governance, driving environmental, regional, and social growth across France."
          body="We partner with SME founders to unlock sustainable expansion through active investor governance and capital solutions, helping mid-market companies navigate succession while building measured, long-term impact."
          items={[
            {
              title: "SMEs Backed",
              value: "50+",
              description: "Established businesses supported across France."
            },
            {
              title: "Governance",
              value: "100%",
              description: "Verified selection and active board participation."
            },
            {
              title: "Headquarters",
              value: "Paris",
              description: "Based at 61 bis Rue Bichat, Paris."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesPixelBoxes" data-webild-section-id="ServicesPixelBoxes-1" data-section="services" data-scene>
        <ServicesPixelBoxes
          number="02"
          label="PILLARS"
          title="Three Pillars of Growth"
          imageSrc="https://img.b2bpic.net/free-photo/gray-backed-zosterops-zosterops-dorsalis-illustrated-by-elizabeth-gould_53876-65550.jpg"
          imageAlt="vintage paper texture background"
          items={[
            {
              title: "Water & Resource Impact",
              description: "Distinguishing water treatment from water conservation through data-sourced baseline metrics.",
              tag: "Environment",
              href: "#services"
            },
            {
              title: "Regional Succession Finance",
              description: "Preserving vital industrial skills and local jobs through long-term equity and active support.",
              tag: "Regional",
              href: "#services"
            },
            {
              title: "Community Health Access",
              description: "Measuring and enhancing access to essential healthcare services in regional communities.",
              tag: "Social",
              href: "#services"
            },
            {
              title: "Responsible Governance",
              description: "Providing structured board oversight and shareholder alignment for expanding enterprises.",
              tag: "Governance",
              href: "#about"
            },
            {
              title: "Impact Baseline Evaluation",
              description: "Measuring operational progress against verified environmental and social baseline metrics.",
              tag: "Impact",
              href: "#services"
            },
            {
              title: "SME Portfolio Growth",
              description: "Supporting executive leadership teams with verified selection expertise and strategic guidance.",
              tag: "Portfolio",
              href: "#team"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryGlyphRail" data-webild-section-id="GalleryGlyphRail-1" data-section="gallery" data-scene>
        <GalleryGlyphRail
          number="04"
          title="Portfolio Focus"
          code="SEC-04"
          items={[
            {
              title: "Industrial Water Recycling",
              description: "Capital support for regional water recycling equipment manufacturers across France.",
              tag: "Environment",
              imageSrc: "https://img.b2bpic.net/free-photo/technologist-with-grey-tablet-his-hands-make-set-up-production-line-while-standing-department-dairy-factory_645730-706.jpg",
              imageAlt: "Technologist with grey tablet in his hands make a set up of the production line while standing at the department of dairy factory"
            },
            {
              title: "Regional Succession Finance",
              description: "Equity solutions preserving manufacturing jobs and skills during business succession.",
              tag: "Regional Growth",
              imageSrc: "https://img.b2bpic.net/free-photo/woodworker-black-businesswoman-examining-blueprints-factory-coronavirus-pandemic_637285-11917.jpg",
              imageAlt: "Woodworker and black businesswoman examining blueprints in a factory during coronavirus pandemic"
            },
            {
              title: "Healthcare Access Expansion",
              description: "Funding expansion for specialized care providers improving regional medical access.",
              tag: "Social Health",
              imageSrc: "https://img.b2bpic.net/free-photo/general-practitioner-presenting-test-findings-via-scan-interpretation-tablet_482257-124764.jpg",
              imageAlt: "General practitioner presenting the test findings via scan interpretation on tablet"
            },
            {
              title: "Clean Energy Infrastructure",
              description: "Quasi-equity investments in localized renewable energy installations for SMEs.",
              tag: "Environment",
              imageSrc: "https://img.b2bpic.net/free-photo/specialist-technician-professional-engineer-with-laptop-tablet-maintenance-checking-installing-solar-roof-panel-factory-rooftop-sunlight-engineers-team-survey-check-solar-panel-roof_609648-2195.jpg",
              imageAlt: "Specialist technician professional engineer with laptop and tablet maintenance checking installing solar roof panel on the factory rooftop under sunlight Engineers team survey check solar panel roof"
            },
            {
              title: "Artisanal Supply Chains",
              description: "Strengthening supply chain networks for heritage craft and food processing SMEs.",
              tag: "Regional Growth",
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-with-face-mask-writing-notes-while-checking-inventory-workshop_637285-11723.jpg",
              imageAlt: "Carpenter with face mask writing notes while checking inventory in a workshop"
            },
            {
              title: "Medical Equipment Growth",
              description: "Responsible capital for diagnostic equipment makers expanding clinic outreach.",
              tag: "Social Health",
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-performing-medical-research-lab_23-2149335690.jpg",
              imageAlt: "Doctor performing medical research in lab"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingPixelPlans" data-webild-section-id="PricingPixelPlans-1" data-section="pricing">
        <PricingPixelPlans
          number="04"
          title="Investment Models"
          label="EQUITY"
          items={[
            {
              title: "Minority Equity",
              price: "Equity",
              period: "Growth capital",
              description: "Capital alignment to support regional expansion while preserving independence and governance.",
              features: [
                "Minority equity holding",
                "Baseline impact tracking",
                "Governance board seat"
              ],
              button: {
                text: "Introduce company",
                href: "#contact"
              }
            },
            {
              title: "Quasi-Equity",
              price: "Hybrid",
              period: "Subordinated debt",
              description: "Flexible quasi-equity structured for business transition and measured environmental gains.",
              features: [
                "Participating loans",
                "Impact milestone targets",
                "Strategic governance"
              ],
              button: {
                text: "Introduce company",
                href: "#contact"
              }
            },
            {
              title: "Succession Equity",
              price: "Majority",
              period: "Transfer finance",
              description: "Transmission equity designed to preserve local skills, employment, and regional economic stability.",
              features: [
                "Long-term commitment",
                "Local skill retention",
                "Orderly succession support"
              ],
              button: {
                text: "Introduce company",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamPixelPortraits" data-webild-section-id="TeamPixelPortraits-1" data-section="team">
        <TeamPixelPortraits
          number="06"
          title="Investor Governance"
          label="SEC-06"
          items={[
            {
              name: "Ethan Hayes",
              role: "Investment Director",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-serious-middle-aged-business-leader_1262-4838.jpg",
              imageAlt: "Closeup of Serious Middle-aged Business Leader"
            },
            {
              name: "Lauren Ramirez",
              role: "Portfolio Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-blonde-young-businesswoman-standing-against-gray-background_23-2148029507.jpg",
              imageAlt: "Confident blonde young businesswoman standing against gray background"
            },
            {
              name: "Tyler Fletcher",
              role: "Impact Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-confident-stylish-hipster-lambersexual-model-sexy-modern-man-dressed-elegant-black-suit-fashion-male-posing-studio-dark-background-spectacles_158538-21667.jpg",
              imageAlt: "Portrait of handsome confident stylish hipster lambersexual model Sexy modern man dressed in elegant black suit Fashion male posing in studio on dark background In spectacles"
            },
            {
              name: "Molly Coleman",
              role: "Governance Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-blonde-hair-elegant-employee_1262-2809.jpg",
              imageAlt: "portrait blonde hair elegant employee"
            },
            {
              name: "Jordan Okafor",
              role: "Investment Principal",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-african-man-sitting-table-office-while-his-subordinates-working-new-sale-strategy-indoor-portrait-business-people-international-company-posing-work-process_197531-3746.jpg",
              imageAlt: "diverse team working in office"
            },
            {
              name: "Jessica Murphy",
              role: "Operations Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-happy-women-student-property-business-background-beautiful-young-business-woman_1391-64.jpg",
              imageAlt: "businesswoman standing in office"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaGlyphResolve" data-webild-section-id="CtaGlyphResolve-1" data-section="cta">
        <CtaGlyphResolve
          title="Scale With Impact"
          imageSrc="https://img.b2bpic.net/free-photo/winning-happy-standing-victory-grey_1262-2898.jpg"
          imageAlt="winning happy standing victory grey"
          primaryButton={{
            text: "Pitch Your SME",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Fund Documents",
            href: "#about"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormPhoto" data-webild-section-id="ContactFormPhoto-1" data-section="contact">
        <ContactFormPhoto
          index="05"
          tag="Contact"
          title="Company Intro"
          topics={[
            "Founder Pitch",
            "Investor Query",
            "Portfolio News",
            "General Inquiry"
          ]}
          buttonText="Send Message"
          successText="Thank you. Our team will review your message shortly."
          imageSrc="https://img.b2bpic.net/free-photo/black-male-team-leader-business-meeting-office_1268-21425.jpg"
          imageAlt="Black male team leader at business meeting in an office"
          sendingText="Sending..."
          errorText="Failed to send, please try again."
          labels={{
            firstName: "First name *",
            lastName: "Last name *",
            email: "Email *",
            company: "Company *",
            message: "Project summary & thesis *",
            topic: "Inquiry type *"
          }}
          placeholders={{
            firstName: "Ethan",
            lastName: "Hayes",
            company: "SME Company Name",
            message: "Introduce your company and provide a short public summary of your project thesis..."
          }}
        />
      </div>
    </>
  );
}
