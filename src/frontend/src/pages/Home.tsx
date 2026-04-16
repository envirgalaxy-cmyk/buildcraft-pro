import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  certifications,
  projects,
  services,
  stats,
  testimonials,
} from "@/data/sampleData";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, CheckCircle, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl lg:text-5xl font-bold text-accent mb-1">
        {value}
      </div>
      <div className="text-sm font-body text-muted-foreground">{label}</div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: { project: (typeof projects)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-card transition-smooth"
      data-ocid={`home.project_card.${index + 1}`}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute top-3 right-3">
          <Badge
            variant={project.status === "Completed" ? "default" : "secondary"}
            className={`text-xs font-body ${project.status === "Completed" ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}
          >
            {project.status}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-1">
          {project.category}
        </div>
        <h3 className="font-display font-semibold text-lg text-foreground mb-2 leading-tight">
          {project.title}
        </h3>
        <p className="text-sm font-body text-muted-foreground line-clamp-2 mb-4">
          {project.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-body text-muted-foreground">
            {project.location}
          </span>
          <Link
            to="/projects"
            className="text-xs font-body font-medium text-accent flex items-center gap-1 hover:gap-2 transition-smooth"
          >
            View project <ChevronRight size={12} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const featuredServices = services.slice(0, 3);

  return (
    <div data-ocid="home.page">
      {/* Hero */}
      <section
        className="relative bg-background overflow-hidden"
        data-ocid="home.hero_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[88vh] py-16 lg:py-20">
            {/* Left: Copy */}
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent border border-accent/20 rounded-full px-3 py-1 text-xs font-body font-medium tracking-wide mb-6">
                  <Award size={12} />
                  25+ Years of Architectural Excellence
                </div>
                <h1 className="font-display font-bold text-5xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-6">
                  Modern
                  <br />
                  Construction
                  <br />
                  <span className="text-accent">Excellence.</span>
                </h1>
                <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                  Crafting sophisticated architectural spaces with precision,
                  premium materials, and an uncompromising commitment to lasting
                  quality.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/projects" data-ocid="home.hero_cta_projects">
                    <Button
                      size="lg"
                      className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium px-7 w-full sm:w-auto"
                    >
                      Explore Our Portfolio
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                  <Link to="/contact" data-ocid="home.hero_cta_quote">
                    <Button
                      size="lg"
                      variant="outline"
                      className="font-display font-medium px-7 w-full sm:w-auto border-border"
                    >
                      Get a Quote
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right: Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative rounded-lg overflow-hidden shadow-card">
                <img
                  src="/assets/generated/hero-construction.dim_1600x900.jpg"
                  alt="Premium contemporary architecture by BuildCraft Pro"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-card/90 backdrop-blur-sm border border-border rounded-md px-4 py-3">
                    <div className="font-display font-semibold text-sm text-foreground">
                      The Obsidian Residence
                    </div>
                    <div className="font-body text-xs text-muted-foreground">
                      Marin County, CA · Completed 2024
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="bg-secondary/40 border-y border-border py-12"
        data-ocid="home.stats_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <StatCard value={stat.value} label={stat.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        className="bg-background py-20 lg:py-28"
        data-ocid="home.projects_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
                Our Work
              </div>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden sm:flex items-center gap-1.5 text-sm font-body font-medium text-accent hover:text-accent/80 transition-subtle"
              data-ocid="home.view_all_projects"
            >
              View all projects <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <div className="mt-8 sm:hidden text-center">
            <Link to="/projects" data-ocid="home.view_all_projects_mobile">
              <Button variant="outline" className="font-display">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section
        className="bg-muted/40 py-20 lg:py-28"
        data-ocid="home.services_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
                What We Build
              </div>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight mb-5">
                End-to-End Construction Services
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                From initial feasibility to final handover, BuildCraft Pro
                provides single-source delivery with architectural precision at
                every phase.
              </p>
              <Link to="/services" data-ocid="home.explore_services">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium">
                  Explore Services
                  <ArrowRight size={15} className="ml-2" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-4">
              {featuredServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-card border border-border rounded-lg p-5 hover:shadow-soft transition-smooth"
                  data-ocid={`home.service_card.${i + 1}`}
                >
                  <h3 className="font-display font-semibold text-foreground mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground line-clamp-2">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="bg-background py-20 lg:py-28"
        data-ocid="home.testimonials_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              Client Words
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground tracking-tight">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-card border border-border rounded-lg p-6"
                data-ocid={`home.testimonial.${i + 1}`}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <span
                      key={`star-${testimonial.id}-${idx}`}
                      className="text-accent text-sm"
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="font-body text-sm text-foreground leading-relaxed mb-5 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-semibold text-sm text-foreground">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sm text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="font-body text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section
        className="bg-secondary/30 border-y border-border py-12"
        data-ocid="home.certifications_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest">
              Certified & Accredited
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <div
                key={cert.id}
                className="flex items-start gap-3 bg-card rounded-md p-4 border border-border"
                data-ocid={`home.certification.${i + 1}`}
              >
                <CheckCircle
                  size={16}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <div>
                  <div className="font-display font-semibold text-xs text-foreground leading-tight mb-0.5">
                    {cert.name}
                  </div>
                  <div className="font-body text-xs text-muted-foreground">
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-20" data-ocid="home.cta_section">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl lg:text-5xl text-primary-foreground tracking-tight mb-4">
              Ready to build something remarkable?
            </h2>
            <p className="font-body text-primary-foreground/60 text-lg mb-8 max-w-xl mx-auto">
              Tell us about your project and we'll be in touch within one
              business day.
            </p>
            <Link to="/contact" data-ocid="home.cta_contact_button">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium px-8"
              >
                Start a Conversation
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
