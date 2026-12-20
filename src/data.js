// Site content. Edit text here; images live in public/assets.

export const services = [
  {
    id: "architecture",
    name: "Architecture",
    tag: "FORM & FUNCTION",
    image: "daylight-hero.webp",
    description: "Translate the project vision into a practical, thoughtfully resolved building design. Explore spatial relationships, building form, circulation and constructability early in the process.",
    deliverables: [
      "Concept and schematic layouts",
      "Floor plans, elevations and sections",
      "Code and accessibility coordination",
      "Construction and permit documentation"
    ],
    summary: "Floor plans, elevations, building design, code coordination and permit drawing packages."
  },
  {
    id: "civil",
    name: "Civil Engineering",
    tag: "SITE & INFRASTRUCTURE",
    image: "civil.webp",
    description: "Plan the relationship between land, access, utilities and the proposed development, with coordinated site documentation tailored to project conditions and local requirements.",
    deliverables: [
      "Site planning and access layouts",
      "Grading and drainage coordination",
      "Utility and stormwater concepts",
      "Civil permit documentation"
    ],
    summary: "Site planning, grading, drainage, utility layouts and land-development coordination."
  },
  {
    id: "structural",
    name: "Structural Design",
    tag: "FRAME & FOUNDATION",
    image: "structural.webp",
    description: "Develop a clear structural approach that integrates with architecture and building systems, subject to project-specific engineering review and applicable codes.",
    deliverables: [
      "Framing and foundation layouts",
      "Structural details and schedules",
      "Load path and calculation coordination",
      "Renovation and alteration support"
    ],
    summary: "Foundation and framing plans, structural details and calculation coordination."
  },
  {
    id: "mep",
    name: "MEP Engineering",
    tag: "BUILDING SYSTEMS",
    image: "mep.webp",
    description: "Coordinate mechanical, electrical and plumbing systems around building performance, access, equipment requirements and the architectural intent.",
    deliverables: [
      "Mechanical, electrical and plumbing plans",
      "Power and lighting layouts",
      "Plumbing risers and equipment schedules",
      "Interdisciplinary coordination"
    ],
    summary: "Integrated mechanical, electrical and plumbing layouts, schedules and riser diagrams."
  },
  {
    id: "hvac",
    name: "HVAC Design",
    tag: "COMFORT & PERFORMANCE",
    image: "hvac.webp",
    description: "Plan efficient heating, cooling and ventilation solutions around occupancy, envelope performance, indoor air quality and serviceability.",
    deliverables: [
      "Heating and cooling system layouts",
      "Ventilation and ductwork coordination",
      "Load calculation and equipment selection support",
      "Mechanical schedules and documentation"
    ],
    summary: "Heating, cooling, ventilation, duct routing, equipment and load calculation support."
  },
  {
    id: "interior",
    name: "Interior Design",
    tag: "SPACES & EXPERIENCE",
    image: "interior.webp",
    description: "Shape functional, distinctive interiors through thoughtful layouts, lighting, material selections and the details that make a space comfortable and memorable.",
    deliverables: [
      "Space planning and furniture layouts",
      "Finish and material concepts",
      "Lighting and reflected ceiling coordination",
      "Interior elevations and visualization"
    ],
    summary: "Space planning, materials, lighting, finishes and interior visualization."
  },
  {
    id: "exterior",
    name: "Exterior Design",
    tag: "FAÇADE & LANDSCAPE",
    image: "hero.webp",
    description: "Connect the building's identity to its surroundings through façade studies, material palettes, outdoor spaces and the relationship between architecture and landscape.",
    deliverables: [
      "Exterior elevations and façade studies",
      "Material and finish concepts",
      "Outdoor space and landscape coordination",
      "Photorealistic concept visualization"
    ],
    summary: "Façades, building elevations, outdoor spaces and exterior visualization."
  },
  {
    id: "documentation",
    name: "BIM, CAD & Permitting",
    tag: "DOCUMENTATION & DELIVERY",
    image: "drawings.webp",
    description: "Create coordinated technical documents that communicate design intent clearly across disciplines, from existing-condition records to construction and permit submittal packages.",
    deliverables: [
      "CAD drafting and BIM modeling",
      "Drawing sets, details and schedules",
      "Redlines and revisions",
      "Permit submission and plan-check support"
    ],
    summary: "CAD drafting, BIM modeling, construction details, revisions and plan-check support."
  }
];

export const projects = [
  {
    id: "urban",
    name: "Urban workplace",
    category: "Architecture",
    categories: [
      "Architecture",
      "Exterior"
    ],
    image: "hero.webp",
    alt: "Contemporary glazed commercial building at dusk, conceptual rendering",
    description: "A contemporary commercial concept that uses layered volumes, generous glazing and a welcoming ground-level arrival.",
    scope: [
      "Building massing and envelope studies",
      "Entry sequence and outdoor space",
      "Architecture–MEP coordination considerations"
    ]
  },
  {
    id: "wellness",
    name: "Human-centered interiors",
    category: "Interior",
    categories: [
      "Interior",
      "Architecture"
    ],
    image: "interior.webp",
    alt: "Warm oak and glass contemporary office interior, conceptual rendering",
    description: "A workplace concept that brings natural materials, clear wayfinding and comfortable shared areas into the daily experience of an office.",
    scope: [
      "Space planning and circulation",
      "Material palettes and lighting concepts",
      "Furniture and finish coordination"
    ]
  },
  {
    id: "systems",
    name: "Integrated building systems",
    category: "MEP / HVAC",
    categories: [
      "MEP / HVAC",
      "Structural"
    ],
    image: "mep.webp",
    alt: "Conceptual building cutaway showing coordinated mechanical systems and structure",
    description: "An illustrative coordination study of a commercial building's structural framing, mechanical distribution and electrical routing.",
    scope: [
      "Mechanical equipment and duct layouts",
      "Clearances and multidisciplinary coordination",
      "BIM-based technical documentation"
    ]
  },
  {
    id: "site",
    name: "Connected site infrastructure",
    category: "Civil",
    categories: [
      "Civil",
      "Exterior"
    ],
    image: "civil.webp",
    alt: "Conceptual aerial site development with landscaping and stormwater pond",
    description: "A site-design exploration integrating access, circulation, planted areas and stormwater management into a mixed-use development concept.",
    scope: [
      "Site access and grading concepts",
      "Stormwater management and landscape integration",
      "Utility and development coordination"
    ]
  }
];

export const precedents = [
  {
    name: "Brock Environmental Center",
    location: "Virginia Beach, VA",
    credit: "SmithGroup",
    description: "A waterfront environmental education and office project that integrates architecture, building systems and ecology-conscious site planning.",
    url: "https://prod.smithgroup.com/projects/brock-environmental-center"
  },
  {
    name: "Fenton mixed-use district",
    location: "Cary, NC",
    credit: "McAdams",
    description: "A mixed-use district illustrating the role of grading, infrastructure, pedestrian connectivity and coordinated development planning.",
    url: "https://mcadamsco.com/projects/fenton"
  },
  {
    name: "Lincoln Center renovation",
    location: "New York, NY",
    credit: "Arup",
    description: "A major cultural complex where structural and building-services engineering supported the renovation and expansion of existing facilities.",
    url: "https://www.arup.com/en-us/projects/lincoln-center/"
  },
  {
    name: "Bloomberg Center at Cornell Tech",
    location: "New York, NY",
    credit: "Arup",
    description: "An educational research building integrating efficient, all-electric building systems with multidisciplinary low-carbon design.",
    url: "https://www.arup.com/en-us/projects/the-emma-and-georgina-bloomberg-center-at-cornell-tech/"
  }
];

// Placeholder feedback. A review with an `author` shows that name; without one, the card is labeled as a sample.
export const reviews = [
  {
    topic: "Service navigation",
    text: "The services are organized in a way that makes it easy to understand which disciplines a project might need."
  },
  {
    topic: "Homepage clarity",
    text: "The homepage explains the company’s range of services clearly without overwhelming the visitor with technical terms."
  },
  {
    topic: "Service details",
    text: "The individual service details help me understand what drawings and documentation might be included."
  },
  {
    topic: "Visual presentation",
    text: "The layout feels professional and the architecture and engineering imagery supports the content."
  },
  {
    topic: "Integrated services",
    text: "I like being able to explore civil, MEP, HVAC and design services from one place."
  },
  {
    topic: "Project inquiry",
    text: "The inquiry form guides you through the basic information needed to explain a project."
  },
  {
    topic: "Project browsing",
    text: "The project filtering makes different types of design and engineering work easier to browse."
  },
  {
    topic: "Process explanation",
    text: "The design process section makes the steps from initial planning to documentation understandable."
  },
  {
    topic: "Content structure",
    text: "The pages feel focused, with clear headings and concise descriptions of each discipline."
  },
  {
    topic: "Visual examples",
    text: "The concept studies make the types of building design and technical coordination easier to visualize."
  },
  {
    topic: "Ease of use",
    text: "The clear calls to action make it straightforward to move from exploring services to defining a project brief."
  }
];
