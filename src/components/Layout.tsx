import { Outlet } from "react-router-dom";
import NavbarPixelBar from "@/components/navbars/NavbarPixelBar";
import FooterIndexColumns from "@/components/sections/footer/FooterIndexColumns";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPixelBar
          brand="FAMAE Impact"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Investment Pillars",
              href: "#services"
            },
            {
              name: "Portfolio",
              href: "#gallery"
            },
            {
              name: "Governance",
              href: "#team"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterIndexColumns
          brand="FAMAE Impact"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Growth Pillars",
                  href: "#services"
                },
                {
                  text: "Investor Governance",
                  href: "#team"
                },
                {
                  text: "Introduce Your Business",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Reach Us",
              links: [
                {
                  text: "61 bis Rue Bichat, 75010 Paris, France",
                  href: "#contact"
                },
                {
                  text: "+33 142061976",
                  href: "tel:+33142061976"
                },
                {
                  text: "support@famae-impact.org",
                  href: "mailto:support@famae-impact.org"
                }
              ]
            },
            {
              title: "Legal & Disclosures",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Cookie Policy",
                  href: "#"
                },
                {
                  text: "Legal Notice",
                  href: "#"
                },
                {
                  text: "Complaints Procedure",
                  href: "#"
                }
              ]
            }
          ]}
          infoLabel="About FAMAE Impact"
          statement="FAMAE Impact supports established SMEs through responsible equity and governance, focusing on environmental, regional, and social growth."
          copyright="© 2026 FAMAE Impact. All rights reserved."
        />
      </footer>
    </div>
  );
}
