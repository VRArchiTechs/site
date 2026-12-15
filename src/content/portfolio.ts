import { gallery, imageSize, render } from "./renders";

export const logoMark = render("logo-mark.webp");
export const heroImage = render("landing/landing-image.webp");
export const portraitImage = render("profile/vishnu.webp");
export const heroAlt = "A sunlit living room with a curved sofa, oak panelling and red sculpture";

export const filters = ["All", "Exterior", "Interior", "Visualisation"] as const;
export type Filter = (typeof filters)[number];
export type MediaKind = "Renders" | "Drawings" | "Site photos";
export type Frame = { src: string; kind: MediaKind; caption: string };

export const services = [
  {
    name: "Architectural Design",
    filter: "Exterior",
    description:
      "House plans, elevations and working drawings shaped by the site and how you live.",
  },
  {
    name: "Interior Design",
    filter: "Interior",
    description:
      "Room layouts, custom furniture, lighting and finishes, down to the joinery details.",
  },
  {
    name: "Structural Design",
    filter: "Structure",
    description:
      "Structural planning and detailing coordinated with the layout, spans and openings.",
  },
  {
    name: "Architectural Visualisation",
    filter: "Visualisation",
    description:
      "Interior and exterior renders and walkthroughs for homeowners and design studios.",
  },
] as const;

type Entry = {
  title: string;
  folder: string;
  location: string;
  year: string;
  type: string;
  category: Exclude<Filter, "All">;
  scope: string;
  summary: string;
  frames: [MediaKind, string][];
};
function project({ folder, frames, ...details }: Entry) {
  const sources = gallery(folder);
  if (!sources.length || sources.length !== frames.length)
    throw new Error("Check gallery captions for " + folder);
  const images: Frame[] = frames.map(([kind, caption], i) => ({ src: sources[i]!, kind, caption }));
  const image = sources[0]!;
  const slug = folder.split("/")[1]!;
  return { ...details, images, image, slug, ...imageSize(image) };
}
export type Project = ReturnType<typeof project>;

export const villa = project({
  folder: "work/harekrushna-villa",
  title: "Harekrushna Villa",
  location: "Radhanpur",
  year: "2026",
  type: "Completed · G+1 villa",
  category: "Exterior",
  scope: "Architecture · Structure · Interiors",
  summary:
    "A deep verandah frames the entrance to this family home in Radhanpur. The line of the columns carries through to the balcony above. We developed the plans, structure, interior details and construction drawings together.",
  frames: [
    ["Renders", "Front elevation with the proposed ivory finish"],
    ["Drawings", "Ground floor plan and entrance verandah"],
    ["Drawings", "First floor plan and balcony"],
    ["Site photos", "Foundation layout on site"],
    ["Site photos", "Column reinforcement at the foundations"],
    ["Site photos", "Construction of the front pediment"],
    ["Site photos", "Concrete frame and verandah"],
    ["Site photos", "Completed façade in Radhanpur"],
    ["Renders", "Dining area and curved partition"],
    ["Renders", "Media wall and recessed lighting"],
    ["Renders", "Bedroom with fitted storage"],
    ["Renders", "Wardrobe and integrated dressing area"],
    ["Renders", "Bedroom lighting and artwork"],
  ],
});
export const builtFacade = villa.images.find((frame) => frame.src.endsWith("/gallery-01/07.webp"))!;
export const projects = [
  villa,
  project({
    folder: "work/tri-pod-residence",
    title: "Tri-Pod Residence",
    location: "Ahmedabad",
    year: "2026",
    type: "G+3 residence",
    category: "Exterior",
    scope: "Façade design · Planning · Visualisation",
    summary:
      "On a compact corner plot in Ahmedabad, a screen of vertical louvres gives the balconies privacy from the street. Curved concrete edges wrap around the corner, framing the terracotta cladding on each floor.",
    frames: [
      ["Renders", "Corner view of the balconies and terracotta façade"],
      ["Renders", "Street elevation and louvred screen"],
      ["Drawings", "Front elevation and material references"],
      ["Drawings", "Side elevation and balcony returns"],
      ["Drawings", "Balcony edge and railing detail"],
    ],
  }),
  project({
    folder: "work/residence-03b",
    title: "Residence 03B",
    location: "Bengaluru",
    year: "2025",
    type: "Design proposal · 3BHK",
    category: "Interior",
    scope: "Space planning · Interiors · Documentation",
    summary:
      "For this Bengaluru apartment, we used a continuous stone ledge to bring the shelves, artwork and timber panels together. The elevations and sections show how these elements meet, from the depth of each shelf to the position of the concealed lighting.",
    frames: [
      ["Renders", "Living room with timber joinery and a stone ledge"],
      ["Renders", "Window seating and the open shelves"],
      ["Renders", "Stone coffee table and lounge chair"],
      ["Renders", "Living room facing the windows"],
      ["Drawings", "Living room wall, plan and section"],
      ["Drawings", "Living room elevations and furniture layout"],
      ["Renders", "Bedroom in timber and linen"],
      ["Drawings", "Bedroom headboard elevation and details"],
      ["Renders", "Botanical bedroom and window blinds"],
      ["Renders", "Dressing mirror and built-in storage"],
      ["Renders", "Bedroom media wall"],
    ],
  }),
];
function study(folder: string, title: string, summary: string, captions: string[]) {
  return project({
    folder: "visualisation/" + folder,
    title,
    summary,
    location: "Studio study",
    year: "2026",
    type: "Material & light study",
    category: "Visualisation",
    scope: "3D visualisation",
    frames: captions.map((c) => ["Renders", c]),
  });
}
export const studies = [
  study(
    "living-room",
    "Living Room",
    "Soft daylight falls across oak panelling and a curved sofa. Small accents of red recur in the seating, artwork and sculpture.",
    [
      "Living room in daylight",
      "Lounge chair by the window",
      "Sofa and timber panelling",
      "Upholstery and sculpture",
    ],
  ),
  study(
    "dining-room",
    "Dining Room",
    "The same dining table seen under different lighting, with variations in artwork and wall finish.",
    [
      "Dining room and pendant lights",
      "View from the end of the table",
      "Dining wall with abstract artwork",
      "Dining wall with warmer lighting",
    ],
  ),
  study(
    "bath-room",
    "Bathroom",
    "A compact vanity studies the contrast between dark stone, fluted joinery and light reflected in a wide mirror.",
    [
      "Stone vanity and shower enclosure",
      "Fluted vanity and backlit mirror",
      "Shower screen and stone finishes",
    ],
  ),
];
export const allWork = [...projects, ...studies];
export const findProject = (slug: unknown) => allWork.find((p) => p.slug === slug);
export const contactEmail = "ahirvishnu111@gmail.com";
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/vrarchitechs/" },
  { label: "Pinterest", href: "https://in.pinterest.com/vr_architechs/" },
];
