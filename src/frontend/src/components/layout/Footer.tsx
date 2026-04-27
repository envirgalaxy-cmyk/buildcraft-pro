import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const services = [
  "Design-Build",
  "New Construction",
  "Renovation & Restoration",
  "Sustainable Building",
  "Project Management",
  "Technical Consulting",
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center flex-shrink-0">
                <span className="text-accent-foreground text-xs font-display font-bold tracking-wider">
                  BC
                </span>
              </div>
              <span className="font-display font-semibold text-lg text-primary-foreground tracking-natural">
                BuildCraft<span className="text-accent">Pro</span>
              </span>
            </div>
            <p className="text-sm text-primary-foreground/60 font-body leading-relaxed mb-6">
              Crafting architectural precision and lasting value across
              California since 2001. From bespoke residences to landmark
              commercial projects.
            </p>
            <div className="flex items-center gap-3">
              {["linkedin", "instagram", "twitter"].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  aria-label={social}
                  className="w-8 h-8 rounded-sm border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/50 hover:text-primary-foreground hover:border-primary-foreground/50 transition-subtle"
                  data-ocid={`footer.${social}_link`}
                >
                  <span className="text-xs font-display font-bold uppercase">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-primary-foreground/40 mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-body text-primary-foreground/70 hover:text-primary-foreground transition-subtle"
                    data-ocid={`footer.nav_${link.label.toLowerCase().replace(" ", "_")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-primary-foreground/40 mb-5">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm font-body text-primary-foreground/70">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-primary-foreground/40 mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <span className="text-sm font-body text-primary-foreground/70">
                  450 California Street, Suite 1200
                  <br />
                  San Francisco, CA 94104
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-accent flex-shrink-0" />
                <a
                  href="tel:+14155550187"
                  className="text-sm font-body text-primary-foreground/70 hover:text-primary-foreground transition-subtle"
                >
                  +1 (415) 555-0187
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-accent flex-shrink-0" />
                <a
                  href="mailto:hello@buildcraftpro.com"
                  className="text-sm font-body text-primary-foreground/70 hover:text-primary-foreground transition-subtle"
                >
                  hello@buildcraftpro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex items-center justify-center">
          <p className="text-xs font-body text-primary-foreground/40 text-center leading-relaxed">
            © {year} BuildCraft Pro. All rights reserved.
            <span className="block sm:inline sm:ml-1">
              Designed &amp; Developed by{" "}
              <a
                href="https://sage-meringue-21784f.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/60 hover:text-primary-foreground transition-subtle underline-offset-2 hover:underline"
              >
                Jay Patel
              </a>{" "}
              (
              <a
                href="https://envirgalaxy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/60 hover:text-primary-foreground transition-subtle underline-offset-2 hover:underline"
              >
                EnvirGalaxy Consultancy
              </a>
              )
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
