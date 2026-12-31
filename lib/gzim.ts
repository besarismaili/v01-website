import type { StudioProject } from "./studio-work";
import type { Layer } from "@/components/LayerStepper";
import type { Take } from "@/components/TakeLoop";

const V = "/videos/work/gzim";
const I = "/images/work/gzim";

export const gzimProject: StudioProject = {
  id: "gzim",
  href: "/work/gzim",
  title: "Gzim, hajde pak!",
  client: "Wish By Tech",
  agency: "",
  category: "Commercial",
  year: 2026,
  runtime: "01:19",
  status: "Published",
  director: "VERSION ONE",
  summary:
    "A New Year film for Wish By Tech, the electronics store. Every family has one person who fixes everything with a plug. Ours is called Gëzim, and there are never enough of him.",
  headline: "One Gëzim is never enough.",
  overview:
    "It is 31 December, 23:41, in a flat in Kosovo. Gëzim sits down with his mandarins. Then somebody shouts “Gzim, hajde pak!”, which means “Gzim, come here a second!”. Each time they call, he splits in two. One Gëzim goes to help. The other keeps eating.",
  brief:
    "Make a New Year film for a store with thousands of products, without making a catalogue. So the products are the things the family cannot get to work: the phone, the laptop, the tablet, the router, the keyboard and the lights.",
  approach:
    "We locked the faces and the rooms first, blocked the scenes with simple 3D boxes, and drew a storyboard. Then we asked for the same things again and again, until the line, the face and the timing were right: 164 video takes with 1,295 shots inside them, and 886 stills. Played one after another, the takes run for 43 minutes. The film is 79 seconds. Most of the rest is not in it, and some is too good to hide, so it is on this page.",
  pull: "The hard part was getting two of him. Then the hard part was stopping.",
  hero_url: `${I}/hero.jpg`,
  thumbnail: `${I}/hero.jpg`,
  video_url: `${V}/film.mp4`,
  gallery: [
    { src: `${I}/still-table.jpg`, alt: "The family around the New Year table while the children run past", caption: "31 December, 23:41" },
    { src: `${I}/still-mum.jpg`, alt: "Mum with a tall red hairdo holds up her phone in the kitchen", caption: "The hair does not fit the photo" },
    { src: `${I}/still-dad.jpg`, alt: "Dad looks up from his laptop at the table", caption: "Dad and the password" },
    { src: `${I}/still-uncle.jpg`, alt: "Uncle in a purple tracksuit shouts at a tablet", caption: "Uncle and the tablet" },
    { src: `${I}/still-dreni.jpg`, alt: "A small boy wrapped in coloured New Year lights", caption: "Dreni needed the socket" },
    { src: `${I}/still-grandpa.jpg`, alt: "Grandpa in a white felt cap laughs under pink light", caption: "Grandpa finds the right remote" },
  ],
  credit_type: "V01 Work",
  role: "AI / VFX",
  deliverables: "79-second film, 16:9.",
  breakdown: [
    { label: "AI-generated", text: "The whole picture: the family, the flat, the products and the dance." },
    { label: "Photographed", text: "Nothing." },
    { label: "VFX and finishing", text: "3D blocking, shot selection, clean-up, edit, titles and sound mix." },
  ],
};

export const gzimMakingOf = {
  src: `${V}/making-of.mp4`,
  poster: `${I}/making-of-poster.jpg`,
  runtime: "2:29",
};

export const gzimLead = [
  { src: `${I}/lead-casting.jpg`, alt: "Eight portraits of a young man in a blue hoodie", caption: "First try: the boy next door" },
  { src: `${I}/lead-exaggerated.jpg`, alt: "Six versions of him with a tall block of hair, a long neck, huge ears, long legs, wide shoulders and a tiny head", caption: "Then we pushed it: hair, neck, ears, legs, shoulders, head" },
  { src: `${I}/lead-looks.jpg`, alt: "Ten very different looks, from a crooner to a market seller", caption: "Ten looks. The first one had the hair" },
];

export const gzimSuits = [
  { src: `${I}/lead-burgundy.jpg`, alt: "Gëzim with a tall quiff in a burgundy tuxedo", caption: "Right hair, wrong suit" },
  { src: `${I}/lead-blue.jpg`, alt: "The same picture with a blue tuxedo", caption: "Gëzim" },
];

export const gzimSheet = `${I}/lead-sheet.jpg`;
export const gzimFamily = `${I}/family.jpg`;

export const gzimFlats = [
  { src: `${I}/flat-new.jpg`, alt: "A white modern living room", caption: "Too new" },
  { src: `${I}/flat-rich.jpg`, alt: "A dark penthouse with city views", caption: "Too rich" },
  { src: `${I}/flat-much.jpg`, alt: "A pink room with a green landscape mural and a sofa in plastic", caption: "Too much" },
  { src: `${I}/flat-home.jpg`, alt: "The brown sofa with lace covers from the finished film", caption: "Home" },
];

const layer = (id: string, label: string, note: string): Layer => ({
  label,
  src: `${V}/layers/${id}.mp4`,
  poster: `${I}/layers/${id}.jpg`,
  note,
});

type Shot = { id: string; title: string; craft: string; layers: Layer[] };

const scene = (id: string, title: string, craft: string, notes: [string, string, string]): Shot => ({
  id,
  title,
  craft,
  layers: [
    layer(`${id}-blocking`, "Blocking", notes[0]),
    layer(`${id}-board`, "Storyboard", notes[1]),
    layer(`${id}-film`, "Film", notes[2]),
  ],
});

export const gzimScenes: Shot[] = [
  scene("mum", "Mum", "Kitchen / phone", [
    "Boxes are enough to find the camera and the timing.",
    "The storyboard decides who she is and how high the hair goes.",
    "In the film, the hair still does not fit the picture.",
  ]),
  scene("dreni", "Dreni", "Kids’ room / router", [
    "A small green box pulled out the internet.",
    "In the storyboard he is simply guilty.",
    "In the film he has a reason: he needed the socket for his lights.",
  ]),
  scene("everyone", "Everyone", "Split screen / the last call", [
    "First everybody shouted from one room.",
    "Then from four frames.",
    "In the film, six faces call at once, and he stops chewing.",
  ]),
];

export const gzimWall: Shot = {
  id: "wall",
  title: "The sofa, 135 times",
  craft: "Shots / Gëzim and the mandarin",
  layers: [
    layer("wall-01", "1", "One take of Gëzim eating a mandarin."),
    layer("wall-04", "4", "Four takes. Same man, same sofa, same mandarin."),
    layer("wall-16", "16", "Sixteen. The sofa changes, the light changes, he does not care."),
    layer("wall-135", "135", "Every shot we kept of that sofa: 135 of them, from 81 takes."),
  ],
};

export const gzimEdit: Shot = {
  id: "edit",
  title: "The real timelines",
  craft: "Edit / from first cut to final",
  layers: [
    layer("edit-first", "First cut", "55 picture clips, and 40 of them are still pictures."),
    layer("edit-long", "The long one", "32 picture clips laid out over 3 minutes and 51 seconds."),
    layer("edit-best", "Three takes", "37 shots with three takes each. The best one is on top."),
    layer("edit-final", "Final edit", "169 picture clips and 195 sound clips, for 79 seconds of film."),
  ],
};

const take = (id: string, caption: string, alt: string): Take => ({
  src: `${V}/takes/${id}.mp4`,
  poster: `${I}/takes/${id}.jpg`,
  caption,
  alt,
});

export const gzimRepeats: Take[] = [
  take("dads", "Dad, 65 times", "Sixty-five shots of Dad at his laptop, in a grid"),
  take("mums", "Mum’s phone, 104 times", "One hundred and four shots of Mum and her phone in the kitchen, in a grid"),
  take("drenis", "Dreni’s router, 98 times", "Ninety-eight shots of Dreni, the router and the plug, in a grid"),
  take("grandpas", "Grandpa’s room, 232 times", "Two hundred and thirty-two shots of Grandpa’s room, each in another light"),
];

// Counted by eye in every take that was kept, so the numbers match the grids.
export const gzimScale = [
  { n: "43 min", text: "of video, for 79 seconds of film" },
  { n: "164", text: "video takes" },
  { n: "1,295", text: "shots inside them" },
  { n: "886", text: "stills" },
];

export const gzimKinds =
  "We asked for the whole ad in one go 11 times, for half of it 14 times, scene by scene 121 times, and shot by shot 18 times. This is only what we kept.";

export const gzimStrip = {
  src: `${I}/scale.jpg`,
  alt: "All 164 takes as a long strip of small pictures, 44 rows high, with the finished film as one short row under them",
  caption: "Every take, end to end. One row is one minute. The green row is the film",
};

export const gzimShots = take("shots", "All 1,295 shots, moving", "A wall of 1,295 small moving shots from all the takes");
export const gzimStills = {
  src: `${I}/stills-wall.jpg`,
  alt: "A wall of 886 small still pictures made for the film",
  caption: "All 886 stills",
};

export const gzimFails: Take[] = [
  take("mandarin", "The mandarin would not go down", "Gëzim looks at us with a mandarin stuck in his mouth"),
  take("flower", "Mum’s video call", "A phone shows a yellow flower where Mum should be"),
  take("number", "Wrong number", "The phone shows Gëzim where Mum should be"),
  take("jacket", "Grandpa in Uncle’s jacket", "Grandpa’s head on Uncle’s body, holding a tablet"),
  take("london", "Grandpa, but from London", "Grandpa wears a bowler hat instead of a felt cap"),
  take("close", "Too close, Grandpa", "Grandpa’s face fills a fisheye lens"),
  take("sofa", "Wrong man on the sofa", "Uncle eats the mandarins while Gëzim walks away"),
  take("tablet", "That is not a tablet", "Uncle shouts at a paper bag with eye holes"),
  take("dance", "That is not Grandpa", "Uncle waves a television around in Grandpa’s room"),
  take("tree", "Dreni against the tree", "Dreni, with a bag on his head, wrestles the New Year tree"),
  take("portrait", "The same boy, twice", "A family portrait with the same boy standing next to himself"),
  take("router", "Dad took the boy’s scene", "Dad points at the router where the boy should be"),
  take("wheel", "Headphones, not a steering wheel", "Seen from inside a bag, Gëzim holds headphones like a steering wheel"),
  take("vanish", "Mum and Dad sat down and vanished", "Mum and Dad sit down next to Gëzim and fade away"),
  take("arms", "He left without his arms", "Gëzim walks off and his two sleeves stay on the sofa"),
  take("split", "Splitting in two, badly", "A second Gëzim grows out of the first one’s side"),
  take("plate", "Three heads, one plate", "Three Gëzims from above, merged at the shoulders"),
  take("hands", "Too many hands", "A row of hands reaches for one plate of mandarins"),
  take("four", "Four Gëzims", "Four Gëzims share a sofa"),
  take("seven", "Seven Gëzims", "Seven Gëzims sit in a row"),
  take("headphones", "Seven more, with headphones", "Seven Gëzims put on headphones at the same time"),
];

export const gzimHallway = take("hallway", "We stopped counting", "A hallway full of Gëzims, all looking at us");

export const gzimOdd = [
  { src: `${I}/odd-dreni.jpg`, alt: "Dreni stands on the dinner table and holds the router above his head", caption: "Dreni, get down" },
  { src: `${I}/odd-hallway.jpg`, alt: "A neon hallway full of men with very large heads", caption: "The first hallway" },
  { src: `${I}/odd-dad.jpg`, alt: "Dad with his hair blown out sideways", caption: "Dad on a windy day" },
  { src: `${I}/odd-grandpa.jpg`, alt: "Grandpa with two white horns on his cap and black eyes", caption: "Grandpa, with horns" },
];
