import type { StudioProject } from "./studio-work";
import type { Layer } from "@/components/LayerStepper";

const V = "/videos/work/jaffy";
const I = "/images/work/jaffy";

const layer = (shot: string, id: string, label: string, note: string): Layer => ({
  label,
  src: `${V}/layers/${shot}-${id}.mp4`,
  poster: `${I}/layers/${shot}-${id}.jpg`,
  note,
});

export const jaffyBreakdown = {
  src: `${V}/breakdown.mp4`,
  poster: `${I}/breakdown-poster.jpg`,
  runtime: "1:43",
  note: "From the first version of Jaffy to the finished ads, with the main shots wiped from plate to final.",
};

type Shot = { id: string; title: string; craft: string; layers: Layer[] };

// Shots taken apart layer by layer. The clips in a shot run on the same action.
export const jaffyDrawing: Shot = {
  id: "drawing",
  title: "On the paper",
  craft: "Library / tracked replacement",
  layers: [
    layer("drawing", "plate", "Plate", "As filmed. Another drawing is on the paper, with a hand over it."),
    layer("drawing", "track", "Track", "The table and the paper are tracked in 3D, including the curl at the corner."),
    layer("drawing", "mattes", "Mattes", "The hand and the carton are cut out on every frame, so they stay in front of the new drawing."),
    layer("drawing", "new", "Drawing", "The new drawing sits on the paper and takes the shadow of the hand, the light and the focus of the lens."),
    layer("drawing", "jaffy", "Jaffy", "He steps off the hand and finds his own portrait. The frame goes tighter for the joke."),
    layer("drawing", "final", "Final", "Light and grade matched to the new library."),
  ],
};

export const jaffyOrigin = [
  { src: `${I}/origin-design.jpg`, alt: "Purple Jaffy from three sides, thumb up, in the client's first design", caption: "The client’s first design" },
  { src: `${I}/origin-cleanup.jpg`, alt: "Purple Jaffy from the front, the side and the back in a neutral pose", caption: "Cleaned up, neutral pose" },
  { src: `${I}/origin-material.jpg`, alt: "Orange Jaffy in translucent jelly from three sides", caption: "Material test, jelly" },
];

export const jaffyTeasers = [
  { id: "drop", title: "The drop", src: `${V}/teaser-drop.mp4`, poster: `${I}/teaser-drop.jpg`, runtime: "0:16" },
  { id: "chase", title: "The appearance and the chase", src: `${V}/teaser-chase.mp4`, poster: `${I}/teaser-chase.jpg`, runtime: "0:24" },
];

export const jaffyTeaserShot: Shot = {
  id: "teaser",
  title: "The grab",
  craft: "Teaser / tracking and mattes",
  layers: [
    layer("teaser", "plate", "Plate", "As filmed in the studio: the real pack, the real hand, the real table."),
    layer("teaser", "track", "Track", "Two points on the pack are tracked, and a 3D pack follows the real one as the hand lifts it."),
    layer("teaser", "mattes", "Mattes", "Jaffy in orange, the fingers in blue. The fingers stay in front of the pack while he holds on."),
    layer("teaser", "final", "Final", "He hangs on and goes with it."),
  ],
};

export const jaffyDrawingArt = [
  { src: `${I}/art-before.jpg`, alt: "Crayon drawing of a girl with long hair on yellow paper", caption: "The drawing that was filmed" },
  { src: `${I}/art-after.jpg`, alt: "Red crayon drawing of Jaffy waving, on the same yellow paper", caption: "The drawing in the film" },
];

export const jaffyLibraryWipes = [
  {
    before: `${V}/layers/libsip-before.mp4`,
    after: `${V}/layers/libsip-after.mp4`,
    title: "The first sip",
    craft: "Set and light replacement",
    note: "Drag across. The girl, the pack and the camera stay the same. The shelves, the books and the sunlight are new.",
  },
  {
    before: `${V}/layers/libnose-before.mp4`,
    after: `${V}/layers/libnose-after.mp4`,
    title: "Nose to nose",
    craft: "Close-up, moving camera",
    note: "The new room holds behind loose hair and through the blur of a long lens.",
  },
];

export const jaffyLooks = [
  { src: `${I}/look-a.jpg`, alt: "Look test with morning sun on the library shelves", caption: "Morning sun" },
  { src: `${I}/look-b.jpg`, alt: "Look test with bright, fresh daylight", caption: "Bright and fresh" },
  { src: `${I}/look-c.jpg`, alt: "Look test with darker, warmer storybook light", caption: "Storybook" },
  { src: `${I}/look-d.jpg`, alt: "Look test with beams of sun through the library", caption: "Sunbeams" },
  { src: `${I}/look-e.jpg`, alt: "Look test with new green shelves and calmer books", caption: "New shelves" },
];

export const jaffyMeeting: Shot = {
  id: "meeting",
  title: "First meeting",
  craft: "Home / body tracking",
  layers: [
    layer("meeting", "plate", "Plate", "The boy turns and reaches out his arm. Nothing is there yet."),
    layer("meeting", "track", "Track", "A 3D shape follows his head, his body and the reaching arm."),
    layer("meeting", "nuke", "Nuke", "The same boy inside Nuke, seen from another side. The pink box is Jaffy."),
    layer("meeting", "block", "Block", "The box jumps to the arm and runs to the shoulder, because both have a place in 3D."),
    layer("meeting", "jaffy", "Jaffy", "The AI performance, directed from the block and matched to the boy’s eyeline."),
  ],
};

export const jaffyModel: Shot = {
  id: "model",
  title: "Jaffy in 3D",
  craft: "Blender / work in progress",
  layers: [
    layer("model", "cage", "Cage", "The low-poly cage, next to the design it follows."),
    layer("model", "smooth", "Smooth", "The same cage, subdivided into a smooth surface. The face is still to come."),
  ],
};

export const jaffyShots: Shot[] = [
  {
    id: "lean",
    title: "The lean",
    craft: "School / contact and light",
    layers: [
      layer("lean", "plate", "Plate", "The table, the pack and the boy, photographed. The space beside the pack is empty."),
      layer("lean", "track", "Track", "The camera, the table and the pack are solved, so anything we add sits on the real table."),
      layer("lean", "block", "Block", "A box stands in for Jaffy. It fixes his height, his walk and the moment he leans."),
      layer("lean", "jaffy", "Jaffy", "The AI performance, directed from the block and the character sheet."),
      layer("lean", "final", "Final", "The room is relit with low morning sun, and the juice throws its colour across the table."),
    ],
  },
  {
    id: "landing",
    title: "The landing",
    craft: "Home / depth",
    layers: [
      layer("landing", "plate", "Plate", "Cleaned up and slowed to half speed to give him time to land."),
      layer("landing", "block", "Block", "The jump starts behind the fruit bowl, so the box passes behind it too."),
      layer("landing", "jaffy", "Jaffy", "The AI performance: jump, landing, lean."),
      layer("landing", "final", "Final", "Composited into the plate and graded."),
    ],
  },
];

export const jaffyGenerated = [
  { src: `${I}/gen-shake.jpg`, alt: "Red Jaffy shaking a child’s thumb while standing in an open palm", caption: "Library, the handshake" },
  { src: `${I}/gen-shoulder.jpg`, alt: "Amber Jaffy on a school table between two hands, lit from behind", caption: "School, over the shoulder" },
  { src: `${I}/gen-arm.jpg`, alt: "Blue Jaffy walking along a knitted sleeve", caption: "Home, on the arm" },
  { src: `${I}/gen-straw.jpg`, alt: "A drop of cherry juice swelling at the end of a yellow straw", caption: "Library, the straw" },
  { src: `${I}/gen-peach.jpg`, alt: "A drop of iced tea leaving a yellow straw", caption: "School, the straw" },
  { src: `${I}/gen-drop.jpg`, alt: "A pool of blueberry juice on a woven mat", caption: "Home, the drop lands" },
];

export const jaffyFilms = [
  { id: "home", title: "Home", flavour: "Blueberry", src: `${V}/film-home.mp4`, poster: `${I}/film-home.jpg` },
  { id: "library", title: "Library", flavour: "Sour Cherry", src: `${V}/film-library.mp4`, poster: `${I}/film-library.jpg` },
  { id: "school", title: "School", flavour: "IceTea Peach", src: `${V}/film-school.mp4`, poster: `${I}/film-school.jpg` },
];

export const jaffySheet = `${I}/jaffy-sheet.jpg`;
export const jaffyFlavours = `${I}/jaffy-flavours.jpg`;

// The director and other credits are still to come.
export const jaffyProject: StudioProject = {
  id: "jaffy",
  href: "/work/jaffy",
  title: "Jaffy",
  client: "Jaffa Plus",
  agency: "Trekuartista",
  category: "Commercial",
  year: 2026,
  runtime: "3 films",
  status: "Published",
  director: "",
  summary:
    "A juice drop comes to life and makes friends with three children. Three commercials for Jaffa Plus, with real plates, VFX and an AI-performed character in the same frame.",
  headline: "A character made of juice, on a real table.",
  overview:
    "Jaffy is the new face of Jaffa Plus. He starts as a drop at the end of a straw, stands up, and gets into everything. VERSION ONE took him from the client’s first design to a finished character, then put him into three commercials and three teasers.",
  brief:
    "He had to feel like juice and like a friend. He also had to share the frame with real children, real hands and a real pack, and hold up in close-up.",
  approach:
    "We ran it as a VFX show. Every plate was tracked, and Jaffy was blocked in 3D as a plain box until his size, position and timing worked. Only then did AI perform him, directed from that block. The takes went back into the comp for contact, depth and light.",
  pull: "We decide where he stands, when he turns and who he looks at. Then he performs.",
  hero_url: `${I}/hero.jpg`,
  thumbnail: `${I}/hero.jpg`,
  video_url: `${V}/film-school.mp4`,
  gallery: [
    { src: `${I}/still-hand.jpg`, alt: "A laughing girl holds red Jaffy on her open palm in an old library", caption: "Library, he lands" },
    { src: `${I}/still-table.jpg`, alt: "A boy leans on a table and looks at blue Jaffy beside a blueberry pack", caption: "Home, first meeting" },
    { src: `${I}/still-drawing.jpg`, alt: "Red Jaffy stands on a crayon drawing of himself", caption: "Library, the portrait" },
    { src: `${I}/still-peek.jpg`, alt: "Amber Jaffy looks out from behind a peach iced tea pack", caption: "School, behind the pack" },
    { src: `${I}/still-walk.jpg`, alt: "Amber Jaffy walks across a sunlit school table", caption: "School, the walk" },
    { src: `${I}/still-lean.jpg`, alt: "Blue Jaffy leans on a blueberry pack", caption: "Home, the lean" },
  ],
  credit_type: "V01 Work",
  role: "Character development, AI and VFX",
  deliverables: "Three commercials, three teasers, packshot animation, and the character in seven flavours.",
  breakdown: [
    { label: "Photographed", text: "The three children, their hands, the packs, the tables and the rooms they were shot in. For the teasers: the pack, the hand, the table and the drop of juice." },
    {
      label: "AI",
      text: "Jaffy’s performance, the new library, the morning light in the school, and six short close-ups that were never filmed.",
    },
    {
      label: "VFX",
      text: "The replaced drawing, camera, table, paper and body tracking, 3D blocking, mattes, the drop on the pack, compositing, grade and packshot animation.",
    },
  ],
};
