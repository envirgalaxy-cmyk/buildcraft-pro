import type {
  Certification,
  Project,
  Service,
  Stat,
  TeamMember,
  Testimonial,
} from "@/types";

export const projects: Project[] = [
  {
    id: "obsidian-residence",
    title: "The Obsidian Residence",
    category: "Residential",
    status: "Completed",
    location: "Marin County, CA",
    year: 2024,
    description:
      "A sculptural concrete and glass estate perched above the Bay, blending raw materiality with refined living.",
    longDescription:
      "Set on a dramatic hillside overlooking San Francisco Bay, the Obsidian Residence is a masterwork of contrasts — raw exposed concrete meets floor-to-ceiling glazing, creating a home that feels simultaneously bold and serene. The 6,200 sq ft structure integrates seamlessly with the landscape through carefully cantilevered volumes and a native-plant roofscape.",
    beforeImage: "/assets/generated/project-obsidian-before.jpg",
    afterImage: "/assets/generated/project-obsidian-after.jpg",
    coverImage: "/assets/generated/hero-construction.jpg",
    area: "6,200 sq ft",
    duration: "18 months",
    tags: ["Concrete", "Glass", "Sustainable", "Smart Home"],
    milestones: [
      {
        id: "m1",
        title: "Site Preparation & Foundation",
        date: "Mar 2022",
        description:
          "Hillside grading, deep foundation piles, and drainage infrastructure.",
        completed: true,
      },
      {
        id: "m2",
        title: "Structural Frame",
        date: "Aug 2022",
        description:
          "Reinforced concrete frame with cantilevered sections and steel beam integration.",
        completed: true,
      },
      {
        id: "m3",
        title: "Envelope & Glazing",
        date: "Feb 2023",
        description:
          "Triple-glazed curtain wall installation and roofline waterproofing.",
        completed: true,
      },
      {
        id: "m4",
        title: "Interior Systems",
        date: "Jul 2023",
        description:
          "Radiant floor heating, smart home wiring, and mechanical systems.",
        completed: true,
      },
      {
        id: "m5",
        title: "Final Finishes & Handover",
        date: "Nov 2023",
        description:
          "Polished concrete floors, bespoke joinery, and client handover.",
        completed: true,
      },
    ],
  },
  {
    id: "vista-point-commercial",
    title: "Vista Point Commercial Hub",
    category: "Commercial",
    status: "Ongoing",
    location: "Oakland, CA",
    year: 2025,
    description:
      "A mixed-use commercial campus redefining the East Bay's urban fabric with bold geometry and community-first design.",
    longDescription:
      "Vista Point is a 42,000 sq ft mixed-use development anchoring a revitalized district in Oakland. The project comprises ground-floor retail, four floors of Class-A office space, and a rooftop event terrace. Structural steel frame enables open, adaptable floor plates while the angled façade creates a distinctive civic landmark.",
    beforeImage: "/assets/generated/project-vista-before.jpg",
    afterImage: "/assets/generated/project-vista-after.jpg",
    coverImage: "/assets/generated/project-vista-after.jpg",
    area: "42,000 sq ft",
    duration: "24 months",
    tags: ["Commercial", "Mixed-Use", "Steel Frame", "LEED Gold"],
    milestones: [
      {
        id: "m1",
        title: "Demolition & Site Clearance",
        date: "Jan 2024",
        description:
          "Removal of existing structure and environmental remediation.",
        completed: true,
      },
      {
        id: "m2",
        title: "Foundation & Podium",
        date: "Apr 2024",
        description: "Concrete podium structure and below-grade parking.",
        completed: true,
      },
      {
        id: "m3",
        title: "Steel Superstructure",
        date: "Sep 2024",
        description: "Structural steel frame erected to full height.",
        completed: true,
      },
      {
        id: "m4",
        title: "Façade Installation",
        date: "Feb 2025",
        description:
          "Angled aluminum-and-glass curtain wall system currently in progress.",
        completed: false,
      },
      {
        id: "m5",
        title: "Interior Fit-Out",
        date: "Aug 2025",
        description: "Tenant improvements and common area finishes.",
        completed: false,
      },
    ],
  },
  {
    id: "oakwood-living",
    title: "Oakwood Sustainable Living",
    category: "Residential",
    status: "Completed",
    location: "Palo Alto, CA",
    year: 2023,
    description:
      "Net-zero residential development with passive solar design, mass timber structure, and community gardens.",
    longDescription:
      "Oakwood Sustainable Living is a 12-unit residential community designed to the Passive House standard. Mass timber framing, triple-glazed windows, and extensive photovoltaic arrays combine to achieve net-zero energy performance without sacrificing warmth or aesthetic appeal. Shared vegetable gardens and a rainwater harvesting system foster genuine community connection.",
    beforeImage: "/assets/generated/project-oakwood-before.jpg",
    afterImage: "/assets/generated/project-oakwood-after.jpg",
    coverImage: "/assets/generated/project-oakwood-after.jpg",
    area: "18,400 sq ft",
    duration: "14 months",
    tags: ["Passive House", "Mass Timber", "Net Zero", "Community"],
    milestones: [
      {
        id: "m1",
        title: "Site & Utilities",
        date: "Oct 2022",
        description: "Utility connections and permeable paving installation.",
        completed: true,
      },
      {
        id: "m2",
        title: "Mass Timber Frame",
        date: "Jan 2023",
        description: "CLT panel delivery and rapid frame assembly.",
        completed: true,
      },
      {
        id: "m3",
        title: "Passive Systems",
        date: "Apr 2023",
        description: "Airtight envelope, MVHR units, and solar array mounting.",
        completed: true,
      },
      {
        id: "m4",
        title: "Units & Landscaping",
        date: "Aug 2023",
        description:
          "Interior finishes, community garden installation, and final commissioning.",
        completed: true,
      },
    ],
  },
  {
    id: "harbor-industrial",
    title: "Harbor Logistics Center",
    category: "Industrial",
    status: "Completed",
    location: "Richmond, CA",
    year: 2023,
    description:
      "State-of-the-art logistics facility with automated warehouse systems and sustainable industrial design.",
    longDescription:
      "The 85,000 sq ft Harbor Logistics Center delivers next-generation warehousing for a major e-commerce operator. Tilt-up concrete construction enabled an aggressive 11-month schedule, while integrated LED lighting, EV charging infrastructure, and a 400kW solar roof minimize operational carbon footprint.",
    beforeImage: "/assets/generated/project-harbor-before.jpg",
    afterImage: "/assets/generated/project-harbor-after.jpg",
    coverImage: "/assets/generated/project-harbor-after.jpg",
    area: "85,000 sq ft",
    duration: "11 months",
    tags: ["Tilt-Up", "Industrial", "Solar", "EV Ready"],
    milestones: [
      {
        id: "m1",
        title: "Slab & Tilt-Up Panels",
        date: "Dec 2022",
        description: "Ground-level slab pour and tilt-up panel casting.",
        completed: true,
      },
      {
        id: "m2",
        title: "Panel Erection",
        date: "Feb 2023",
        description: "Crane-set tilt-up panels and structural connections.",
        completed: true,
      },
      {
        id: "m3",
        title: "Roof & MEP",
        date: "May 2023",
        description:
          "Standing-seam roof, mechanical, electrical, and plumbing.",
        completed: true,
      },
      {
        id: "m4",
        title: "Fit-Out & Handover",
        date: "Oct 2023",
        description: "Dock equipment, warehouse lighting, and client handover.",
        completed: true,
      },
    ],
  },
];

export const services: Service[] = [
  {
    id: "design-build",
    title: "Design-Build",
    description:
      "Single-source delivery from concept to completion. Our integrated design-build approach eliminates coordination friction and delivers projects faster with greater budget certainty.",
    icon: "Drafting",
    highlight: true,
    features: [
      "Unified design and construction team",
      "Early cost certainty",
      "Accelerated schedule",
      "Single point of accountability",
    ],
  },
  {
    id: "new-construction",
    title: "New Construction",
    description:
      "Ground-up residential, commercial, and industrial construction with meticulous attention to structural integrity, material quality, and long-term performance.",
    icon: "Building",
    features: [
      "Residential estates and multi-family",
      "Commercial and office buildings",
      "Industrial and logistics facilities",
      "Custom home construction",
    ],
  },
  {
    id: "renovation",
    title: "Renovation & Restoration",
    description:
      "Breathing new life into existing structures — from whole-home renovations to historic restorations — while preserving character and enhancing performance.",
    icon: "Wrench",
    features: [
      "Full structural renovations",
      "Historic building restoration",
      "Adaptive reuse",
      "Kitchen and bath overhaul",
    ],
  },
  {
    id: "sustainability",
    title: "Sustainable Building",
    description:
      "Net-zero, Passive House, and LEED-certified construction for clients who demand environmental performance without aesthetic compromise.",
    icon: "Leaf",
    features: [
      "Passive House certification",
      "Net-zero energy design",
      "LEED Gold / Platinum",
      "Mass timber construction",
    ],
  },
  {
    id: "project-management",
    title: "Project Management",
    description:
      "Expert oversight for complex, multi-contractor projects. We bring schedule discipline, budget control, and clear communication to every engagement.",
    icon: "ClipboardList",
    features: [
      "Master scheduling",
      "Budget management",
      "Contractor coordination",
      "Progress reporting",
    ],
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    description:
      "Pre-purchase structural assessments, feasibility studies, and constructability reviews to give you clarity before you commit.",
    icon: "Search",
    features: [
      "Structural assessments",
      "Feasibility studies",
      "Constructability review",
      "Expert witness services",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Eleanor Vance",
    role: "Principal Architect",
    company: "Vance & Okafor Architecture",
    content:
      "BuildCraft Pro is our go-to construction partner. Their team understands architectural intent — they don't just build drawings, they understand them. The Obsidian Residence is the finest work I've ever put my name on.",
    rating: 5,
    avatar: "/assets/generated/avatar-eleanor.jpg",
  },
  {
    id: "t2",
    name: "Marcus Chen",
    role: "CEO",
    company: "Verdant Capital Group",
    content:
      "We've used four different contractors over the years. BuildCraft Pro operates at a different level — proactive communication, zero surprises, and a finished product that actually matched the renders. Vista Point came in on schedule.",
    rating: 5,
    avatar: "/assets/generated/avatar-marcus.jpg",
  },
  {
    id: "t3",
    name: "Sara Osei",
    role: "Homeowner",
    company: "Oakwood Community",
    content:
      "We had very specific sustainability requirements that other builders said were 'too complex.' BuildCraft Pro treated them as a baseline, not a challenge. The result is a home that exceeds everything we hoped for.",
    rating: 5,
    avatar: "/assets/generated/avatar-sara.jpg",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "tm1",
    name: "James Harrington",
    role: "Founder & CEO",
    bio: "20 years shaping the Bay Area skyline. James founded BuildCraft Pro on a conviction that construction can be both technically rigorous and artistically compelling.",
    avatar: "/assets/generated/avatar-james.jpg",
    yearsExperience: 20,
    specialization: "Structural Engineering",
  },
  {
    id: "tm2",
    name: "Yuki Tanaka",
    role: "Director of Design",
    bio: "Trained at Tadao Ando's studio in Osaka, Yuki brings an uncompromising eye for material honesty and spatial proportion to every BuildCraft Pro project.",
    avatar: "/assets/generated/avatar-yuki.jpg",
    yearsExperience: 14,
    specialization: "Architectural Design",
  },
  {
    id: "tm3",
    name: "Rosa Mendez",
    role: "Sustainability Lead",
    bio: "Certified Passive House consultant and LEED AP. Rosa ensures our commitment to environmental performance is baked into every project from day one.",
    avatar: "/assets/generated/avatar-rosa.jpg",
    yearsExperience: 11,
    specialization: "Sustainable Construction",
  },
  {
    id: "tm4",
    name: "David Okafor",
    role: "Site Operations Director",
    bio: "David's reputation for zero-defect handovers is legendary in the industry. He personally oversees quality control on every BuildCraft Pro project.",
    avatar: "/assets/generated/avatar-david.jpg",
    yearsExperience: 16,
    specialization: "Construction Operations",
  },
];

export const stats: Stat[] = [
  { id: "s1", value: "25+", label: "Years of Excellence" },
  { id: "s2", value: "150+", label: "Projects Delivered" },
  { id: "s3", value: "98%", label: "Client Satisfaction" },
  { id: "s4", value: "50+", label: "Dedicated Professionals" },
];

export const certifications: Certification[] = [
  {
    id: "c1",
    name: "LEED Gold Certified Builder",
    issuer: "U.S. Green Building Council",
    year: 2018,
  },
  {
    id: "c2",
    name: "Passive House Certified",
    issuer: "Passive House Institute",
    year: 2019,
  },
  {
    id: "c3",
    name: "AGC Member Firm",
    issuer: "Associated General Contractors",
    year: 2005,
  },
  {
    id: "c4",
    name: "OSHA 10,000 Hour Safety Record",
    issuer: "Occupational Safety Administration",
    year: 2023,
  },
];
