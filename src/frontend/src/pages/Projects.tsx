import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/sampleData";
import type { Project } from "@/types";
import { CheckCircle, Circle, Clock, MapPin, Maximize2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type StatusFilter = "All" | "Completed" | "Ongoing" | "Upcoming";
type CategoryFilter =
  | "All"
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Renovation";

function BeforeAfterSlider({
  before,
  after,
  title,
}: { before: string; after: string; title: string }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <div
      className="relative overflow-hidden rounded-lg aspect-[16/10] cursor-col-resize select-none bg-secondary"
      onMouseDown={() => setDragging(true)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onMouseMove={(e) =>
        dragging &&
        handleMove(e.clientX, e.currentTarget.getBoundingClientRect())
      }
      onTouchMove={(e) => {
        const touch = e.touches[0];
        handleMove(touch.clientX, e.currentTarget.getBoundingClientRect());
      }}
      aria-label={`Before and after comparison for ${title}`}
      data-ocid="projects.before_after_slider"
    >
      {/* After (base) */}
      <img
        src={after}
        alt={`${title} after`}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img
          src={before}
          alt={`${title} before`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${10000 / sliderPos}%`, maxWidth: "none" }}
        />
      </div>
      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-card shadow-sm"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card border-2 border-accent flex items-center justify-center shadow-soft">
          <Maximize2 size={12} className="text-accent" />
        </div>
      </div>
      {/* Labels */}
      <div className="absolute top-3 left-3 bg-card/80 backdrop-blur-sm text-xs font-body font-medium text-foreground px-2 py-1 rounded">
        Before
      </div>
      <div className="absolute top-3 right-3 bg-accent/90 backdrop-blur-sm text-xs font-body font-medium text-accent-foreground px-2 py-1 rounded">
        After
      </div>
    </div>
  );
}

function MilestoneTimeline({
  milestones,
}: { milestones: Project["milestones"] }) {
  return (
    <div className="space-y-4">
      {milestones.map((milestone, i) => (
        <div
          key={milestone.id}
          className="flex gap-4"
          data-ocid={`projects.milestone.${i + 1}`}
        >
          <div className="flex flex-col items-center">
            {milestone.completed ? (
              <CheckCircle
                size={18}
                className="text-accent flex-shrink-0 mt-0.5"
              />
            ) : (
              <Circle size={18} className="text-border flex-shrink-0 mt-0.5" />
            )}
            {i < milestones.length - 1 && (
              <div
                className={`w-px flex-1 mt-2 ${milestone.completed ? "bg-accent/30" : "bg-border"}`}
              />
            )}
          </div>
          <div className="pb-4">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-display font-semibold text-sm text-foreground">
                {milestone.title}
              </span>
              <span className="text-xs font-body text-muted-foreground">
                {milestone.date}
              </span>
            </div>
            <p className="text-xs font-body text-muted-foreground leading-relaxed">
              {milestone.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectDetailModal({
  project,
  onClose,
}: { project: Project; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="projects.project_dialog"
    >
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={-1}
        aria-label="Close dialog"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className="relative bg-card border border-border rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-card z-10"
      >
        <div className="p-6 lg:p-8">
          <div className="flex items-start justify-between mb-5">
            <div>
              <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-1">
                {project.category}
              </div>
              <h2 className="font-display font-bold text-2xl text-foreground">
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-md hover:bg-secondary transition-subtle text-muted-foreground"
              aria-label="Close dialog"
              data-ocid="projects.close_button"
            >
              ✕
            </button>
          </div>

          <BeforeAfterSlider
            before={project.beforeImage}
            after={project.afterImage}
            title={project.title}
          />

          <div className="mt-6 grid grid-cols-3 gap-4 pb-5 border-b border-border">
            <div>
              <div className="text-xs font-body text-muted-foreground mb-1">
                Location
              </div>
              <div className="text-sm font-body font-medium text-foreground flex items-center gap-1.5">
                <MapPin size={12} className="text-accent" />
                {project.location}
              </div>
            </div>
            <div>
              <div className="text-xs font-body text-muted-foreground mb-1">
                Area
              </div>
              <div className="text-sm font-body font-medium text-foreground">
                {project.area}
              </div>
            </div>
            <div>
              <div className="text-xs font-body text-muted-foreground mb-1">
                Duration
              </div>
              <div className="text-sm font-body font-medium text-foreground flex items-center gap-1.5">
                <Clock size={12} className="text-accent" />
                {project.duration}
              </div>
            </div>
          </div>

          <div className="mt-5 mb-6">
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-body"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div>
            <h3 className="font-display font-semibold text-sm text-foreground mb-4">
              Project Timeline
            </h3>
            <MilestoneTimeline milestones={project.milestones} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = projects.filter((p) => {
    const statusMatch = statusFilter === "All" || p.status === statusFilter;
    const categoryMatch =
      categoryFilter === "All" || p.category === categoryFilter;
    return statusMatch && categoryMatch;
  });

  const statusOptions: StatusFilter[] = [
    "All",
    "Completed",
    "Ongoing",
    "Upcoming",
  ];
  const categoryOptions: CategoryFilter[] = [
    "All",
    "Residential",
    "Commercial",
    "Industrial",
    "Renovation",
  ];

  return (
    <div data-ocid="projects.page">
      {/* Header */}
      <section className="bg-secondary/30 border-b border-border py-14 lg:py-20">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-xs font-body text-muted-foreground uppercase tracking-widest mb-3">
              Portfolio
            </div>
            <h1 className="font-display font-bold text-4xl lg:text-6xl text-foreground tracking-tight mb-4">
              Our Projects
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-xl leading-relaxed">
              From private residences to landmark commercial developments — each
              project is a testament to architectural precision and enduring
              craft.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section
        className="bg-card border-b border-border sticky top-[64px] lg:top-[80px] z-30 py-4"
        data-ocid="projects.filters_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                Status
              </span>
              <div className="flex gap-1">
                {statusOptions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 text-xs font-body font-medium rounded-md transition-subtle ${
                      statusFilter === s
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                    data-ocid={`projects.status_filter_${s.toLowerCase()}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                Type
              </span>
              <div className="flex gap-1 flex-wrap">
                {categoryOptions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategoryFilter(c)}
                    className={`px-3 py-1.5 text-xs font-body font-medium rounded-md transition-subtle ${
                      categoryFilter === c
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                    data-ocid={`projects.category_filter_${c.toLowerCase()}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section
        className="bg-background py-12 lg:py-16"
        data-ocid="projects.grid_section"
      >
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="projects.empty_state">
              <p className="font-body text-muted-foreground">
                No projects match the selected filters.
              </p>
              <Button
                variant="outline"
                className="mt-4 font-body"
                onClick={() => {
                  setStatusFilter("All");
                  setCategoryFilter("All");
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filtered.map((project, i) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-card transition-smooth cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                  data-ocid={`projects.project_card.${i + 1}`}
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge
                        variant="secondary"
                        className="text-xs font-body bg-card/90"
                      >
                        {project.category}
                      </Badge>
                      <Badge
                        className={`text-xs font-body ${project.status === "Completed" ? "bg-accent/90 text-accent-foreground" : "bg-secondary/90 text-secondary-foreground"}`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="font-display font-bold text-xl text-foreground mb-2">
                      {project.title}
                    </h2>
                    <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs font-body text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin size={11} />
                          {project.location}
                        </span>
                        <span>{project.area}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-accent hover:text-accent/80 font-body text-xs"
                        data-ocid={`projects.view_button.${i + 1}`}
                      >
                        View Details →
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
