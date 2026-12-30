import { Outlet, useLocation } from "react-router-dom";
import NavbarPixelBar from "@/components/navbars/NavbarPixelBar";
import FooterIndexColumns from "@/components/sections/footer/FooterIndexColumns";

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPixelBar
          brand="FAMAE Impact"
          brandHref={isHome ? "#" : "/"}
          navItems={[
            {
              name: "About",
              href: sectionHref("#about")
            },
            {
              name: "Investment Pillars",
              href: sectionHref("#services")
            },
            {
              name: "Portfolio",
              href: sectionHref("#gallery")
            },
            {
              name: "Governance",
              href: sectionHref("#team")
            },
            {
              name: "Contact",
              href: sectionHref("#contact")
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
                  href: isHome ? "#hero" : "/"
                },
                {
                  text: "About Us",
                  href: sectionHref("#about")
                },
                {
                  text: "Growth Pillars",
                  href: sectionHref("#services")
                },
                {
                  text: "Investor Governance",
                  href: sectionHref("#team")
                },
                {
                  text: "Introduce Your Business",
                  href: sectionHref("#contact")
                }
              ]
            },
            {
              title: "Reach Us",
              links: [
                {
                  text: "61 bis Rue Bichat, 75010 Paris, France",
                  href: sectionHref("#contact")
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
                  href: "/en/privacy-policy"
                },
                {
                  text: "Terms of Use",
                  href: "/en/terms-of-use"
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
