import { Button } from "@/components/ui/button";
import { certifications, stats, teamMembers } from "@/data/sampleData";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const companyTimeline = [
  {
    year: "2001",
    event: "Founded",
    description:
      "BuildCraft Pro established in San Francisco by James Harrington with a founding team of five.",
  },
  {
    year: "2008",
    event: "First Commercial Project",
    description:
      "Completed our first major commercial project — a 12,000 sq ft office renovation in SoMa.",
  },
  {
    year: "2015",
    event: "LEED Certification",
    description:
      "Achieved LEED Gold Certified Builder status; expanded our sustainable construction practice.",
  },
  {
    year: "2019",
    event: "Passive House",
    description:
      "Completed California's first mass-timber Passive House community, setting a new benchmark.",
  },
  {
    year: "2024",
    event: "25 Years of Excellence",
    description:
      "Celebrated a quarter century with 150+ completed projects and a 98% client satisfaction rate.",
  },
];

const values = [
  {
    title: "Architectural Integrity",
    description:
      "We honour design intent at every phase. A drawing is a promise — we keep it.",
  },
  {
    title: "Transparent Communication",
    description:
      "No surprises. Weekly progress reports, open-book budgeting, and honest timelines.",
  },
  {
    title: "Environmental Responsibility",
    description:
      "Sustainable practices aren't an add-on. They're embedded in how we build.",
  },
  {
    title: "Zero-Defect Handover",
    description:
      "We don't leave site until your building performs exactly as designed.",
  },
];

export default function About() {
  return (
    <div data-ocid="about.page">
      {/* Header */}
      <section className="bg-secondary/30 border-b border-border py-14 lg:py-20">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
                Our Story
              </div>
              <h1 className="font-display font-bold text-4xl lg:text-6xl text-foreground tracking-tight mb-5">
                Building Excellence
                <br />
                Since 2001
              </h1>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                BuildCraft Pro was founded on a conviction: that construction
                can be technically rigorous and artistically compelling at the
                same time. Two decades later, 150+ projects prove the point.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <div
                  key={stat.id}
                  className="bg-card border border-border rounded-xl p-6 text-center"
                  data-ocid={`about.stat.${i + 1}`}
                >
                  <div className="font-display text-4xl font-bold text-accent mb-1">
                    {stat.value}
                  </div>
                  <div className="font-body text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="bg-background py-16 lg:py-24"
        data-ocid="about.values_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              What Drives Us
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight">
              Our Values
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6"
                data-ocid={`about.value.${i + 1}`}
              >
                <div className="w-8 h-0.5 bg-accent mb-4" />
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="bg-muted/40 border-y border-border py-16 lg:py-24"
        data-ocid="about.team_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              The Experts
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight">
              Leadership Team
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl overflow-hidden group"
                data-ocid={`about.team_member.${i + 1}`}
              >
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center overflow-hidden">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                    <span className="font-display font-bold text-2xl text-muted-foreground">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-foreground mb-0.5">
                    {member.name}
                  </h3>
                  <div className="text-xs font-body text-accent font-medium mb-2">
                    {member.role}
                  </div>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                    <span className="text-xs font-body text-muted-foreground">
                      {member.specialization}
                    </span>
                    <span className="text-xs font-display font-semibold text-foreground">
                      {member.yearsExperience}yr
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section
        className="bg-background py-16 lg:py-24"
        data-ocid="about.timeline_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              Our Journey
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight">
              Company Timeline
            </h2>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {companyTimeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex gap-8 items-start"
                  data-ocid={`about.timeline_item.${i + 1}`}
                >
                  <div className="w-14 text-right flex-shrink-0">
                    <span className="font-display font-bold text-sm text-accent">
                      {item.year}
                    </span>
                  </div>
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="w-3 h-3 rounded-full bg-accent border-2 border-background shadow-sm" />
                  </div>
                  <div className="pb-2">
                    <div className="font-display font-semibold text-foreground mb-1">
                      {item.event}
                    </div>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-muted/30 border-t border-border py-12">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-2">
              Verified Excellence
            </div>
            <h2 className="font-display font-semibold text-2xl text-foreground">
              Certifications & Memberships
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <div
                key={cert.id}
                className="bg-card border border-border rounded-lg p-5 text-center"
                data-ocid={`about.certification.${i + 1}`}
              >
                <div className="font-display font-bold text-2xl text-accent/30 mb-2">
                  {cert.year}
                </div>
                <div className="font-display font-semibold text-sm text-foreground mb-1">
                  {cert.name}
                </div>
                <div className="font-body text-xs text-muted-foreground">
                  {cert.issuer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="bg-primary py-16 lg:py-20"
        data-ocid="about.cta_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-primary-foreground tracking-tight mb-4">
            Join 150+ clients who trusted BuildCraft Pro
          </h2>
          <p className="font-body text-primary-foreground/60 mb-8 max-w-lg mx-auto">
            Whether it's a bespoke residence or a landmark commercial project,
            we'd love to hear about yours.
          </p>
          <Link to="/contact" data-ocid="about.cta_button">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium px-7">
              Start a Conversation
              <ArrowRight size={15} className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
