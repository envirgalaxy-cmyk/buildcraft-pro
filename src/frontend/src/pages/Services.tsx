import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/data/sampleData";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Leaf,
  PenTool,
  Search,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";

const iconMap: Record<string, React.ReactNode> = {
  Drafting: <PenTool size={22} />,
  Building: <Building2 size={22} />,
  Wrench: <Wrench size={22} />,
  Leaf: <Leaf size={22} />,
  ClipboardList: <ClipboardList size={22} />,
  Search: <Search size={22} />,
};

const processSteps = [
  {
    step: "01",
    title: "Discovery & Brief",
    description:
      "We start with deep listening. Understanding your goals, site, budget, and constraints before a single line is drawn.",
  },
  {
    step: "02",
    title: "Design & Planning",
    description:
      "Our design team develops concepts, obtains approvals, and coordinates engineering to create a fully resolved build package.",
  },
  {
    step: "03",
    title: "Construction",
    description:
      "On-site execution with our dedicated teams, daily progress reporting, and zero-tolerance quality control.",
  },
  {
    step: "04",
    title: "Handover & Beyond",
    description:
      "A pristine, defect-free handover. Ongoing support, warranties, and maintenance relationships for the life of your building.",
  },
];

export default function Services() {
  return (
    <div data-ocid="services.page">
      {/* Header */}
      <section className="bg-secondary/30 border-b border-border py-14 lg:py-20">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              What We Offer
            </div>
            <h1 className="font-display font-bold text-4xl lg:text-6xl text-foreground tracking-tight mb-4">
              Our Services
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-xl leading-relaxed">
              Comprehensive construction services delivered with architectural
              precision, transparent communication, and an unwavering commitment
              to quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        className="bg-background py-16 lg:py-24"
        data-ocid="services.grid_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`rounded-xl border p-7 transition-smooth group hover:shadow-card ${
                  service.highlight
                    ? "bg-primary text-primary-foreground border-primary col-span-1 md:col-span-2 lg:col-span-1"
                    : "bg-card text-card-foreground border-border"
                }`}
                data-ocid={`services.service_card.${i + 1}`}
              >
                {service.highlight && (
                  <Badge className="bg-accent text-accent-foreground text-xs font-body mb-4">
                    Recommended
                  </Badge>
                )}
                <div
                  className={`w-11 h-11 rounded-lg flex items-center justify-center mb-5 ${
                    service.highlight
                      ? "bg-primary-foreground/10 text-accent"
                      : "bg-secondary text-accent"
                  }`}
                >
                  {iconMap[service.icon] ?? <Building2 size={22} />}
                </div>
                <h2
                  className={`font-display font-bold text-xl mb-3 leading-tight ${
                    service.highlight
                      ? "text-primary-foreground"
                      : "text-foreground"
                  }`}
                >
                  {service.title}
                </h2>
                <p
                  className={`font-body text-sm leading-relaxed mb-5 ${
                    service.highlight
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  }`}
                >
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-center gap-2 text-xs font-body ${
                        service.highlight
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`w-1 h-1 rounded-full flex-shrink-0 ${
                          service.highlight ? "bg-accent" : "bg-accent"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        className="bg-muted/40 border-y border-border py-16 lg:py-24"
        data-ocid="services.process_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              How We Work
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight">
              Our Process
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative"
                data-ocid={`services.process_step.${i + 1}`}
              >
                <div className="font-display font-bold text-4xl text-accent/20 mb-3">
                  {step.step}
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="bg-primary py-16 lg:py-20"
        data-ocid="services.cta_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 items-center gap-8">
            <div>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-primary-foreground tracking-tight mb-3">
                Not sure which service fits your project?
              </h2>
              <p className="font-body text-primary-foreground/60 leading-relaxed">
                Tell us about your vision. Our team will advise on the right
                approach — no obligation, no pressure.
              </p>
            </div>
            <div className="flex gap-3 lg:justify-end">
              <Link to="/contact" data-ocid="services.cta_button">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium">
                  Talk to Our Team
                  <ArrowRight size={15} className="ml-2" />
                </Button>
              </Link>
              <Link to="/projects" data-ocid="services.view_projects_button">
                <Button
                  variant="outline"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 font-display font-medium"
                >
                  See Our Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
