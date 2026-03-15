export type ProjectImageKind = "before" | "render" | "real";

export type ProjectImage = {
  src: string;
  kind: ProjectImageKind;
  room: string;
  caption: string;
  order: number;
};

export type Project = {
  slug: string;
  title: string;
  location?: string;
  categories: string[];
  summary: string;
  coverImage: string;
  coverAlt: string;
  heroImage: string;
  heroAlt: string;
  services: string[];
  gallery: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "vacation-rental",
    title: "Coastal Vacation Rental Retreat",
    location: "Monterey Peninsula, CA",
    categories: ["Interior", "Renovation", "Hospitality"],
    summary:
      "A sun-washed sanctuary crafted for discerning travelers—layered textures, curated art, and bespoke millwork elevate the everyday stay.",
    coverImage: "/projects/vacation_rental/hero.jpg",
    coverAlt: "Warm neutral living space with bespoke seating and sculptural lighting.",
    heroImage: "/projects/vacation_rental/hero.jpg",
    heroAlt: "Living room with custom sectional, boucle chairs, and coastal light.",
    services: [
      "Full-service interior design",
      "Material and furnishing specification",
      "Render-to-reality visualization",
    ],
    gallery: [
      {
        src: "/projects/vacation_rental/render_living_1.jpg",
        kind: "render",
        room: "Great Room",
        caption: "Concept render – living room seating vignette.",
        order: 1,
      },
      {
        src: "/projects/vacation_rental/render_living_2.jpg",
        kind: "render",
        room: "Great Room",
        caption: "Concept render – fireplace elevation with sculptural decor.",
        order: 2,
      },
      {
        src: "/projects/vacation_rental/render_dining_living.jpg",
        kind: "render",
        room: "Dining & Living",
        caption: "Concept render – seamless flow between dining and lounge.",
        order: 3,
      },
      {
        src: "/projects/vacation_rental/render_breakfast_1.jpg",
        kind: "render",
        room: "Breakfast Nook",
        caption: "Concept render – breakfast nook bathed in coastal light.",
        order: 4,
      },
      {
        src: "/projects/vacation_rental/render_closeup_living_1.jpg",
        kind: "render",
        room: "Great Room",
        caption: "Concept render – collected styling for the console moment.",
        order: 5,
      },
      {
        src: "/projects/vacation_rental/real_living_1.jpg",
        kind: "real",
        room: "Great Room",
        caption: "Installed living room mirroring the render vision.",
        order: 6,
      },
      {
        src: "/projects/vacation_rental/real_dining_living_1.jpg",
        kind: "real",
        room: "Dining & Living",
        caption: "Dining area with custom table and layered lighting.",
        order: 7,
      },
      {
        src: "/projects/vacation_rental/real_dining_1.jpg",
        kind: "real",
        room: "Dining Room",
        caption: "Dining room reveal with brass accents and tonal upholstery.",
        order: 8,
      },
      {
        src: "/projects/vacation_rental/real_kitchen_living_1.jpg",
        kind: "real",
        room: "Kitchen & Living",
        caption: "Open-concept kitchen flowing into the lounge.",
        order: 9,
      },
      {
        src: "/projects/vacation_rental/render_bedroom_1.jpg",
        kind: "render",
        room: "Primary Suite",
        caption: "Concept render – bespoke headboard and serene palette.",
        order: 10,
      },
      {
        src: "/projects/vacation_rental/render_bedroom_2.jpg",
        kind: "render",
        room: "Primary Suite",
        caption: "Concept render – curated lounge corner within the bedroom.",
        order: 11,
      },
      {
        src: "/projects/vacation_rental/real_bedroom_1.jpg",
        kind: "real",
        room: "Primary Suite",
        caption: "Finished primary bedroom with layered textiles and art.",
        order: 12,
      },
      {
        src: "/projects/vacation_rental/real_bedroom_2.jpg",
        kind: "real",
        room: "Primary Suite",
        caption: "Secondary angle showcasing custom nightstands and lighting.",
        order: 13,
      },
    ],
  },
];

export const heroProjects = projects.slice(0, 3);

export const projectMap = new Map(projects.map((project) => [project.slug, project]));

export function getProjectBySlug(slug: string): Project | undefined {
  return projectMap.get(slug);
}
