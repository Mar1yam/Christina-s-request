export interface ImageAsset {
  name: string
  widths: number[]
  width: number
  height: number
  alt: string
}

export const IMG = {
  heroPoster: {
    name: 'hero-poster', widths: [960, 1920], width: 2576, height: 1717,
    alt: 'Striped handmade ravioli with shrimp, clams and berry pearls on a black plate',
  },
  cta: {
    name: 'cta-bg', widths: [960, 1920], width: 2576, height: 1717,
    alt: 'A plated seafood and handmade ravioli dish on a dark table',
  },
  chef: {
    name: 'chef-marco', widths: [640, 1280], width: 1825, height: 2200,
    alt: 'Chef Marco in a Boujee Foods cap, smiling and holding a rainbow farfalle bow tie',
  },
  burrata: {
    name: 'burrata', widths: [640, 1280], width: 1783, height: 2576,
    alt: 'Burrata on a stack of roasted vine tomatoes, plated for a private dinner',
  },
  buffet: {
    name: 'buffet', widths: [640, 1280, 1920], width: 2576, height: 1717,
    alt: 'A catered buffet of salad, grilled vegetables and herbed focaccia',
  },
  ravioli: {
    name: 'ravioli-striped', widths: [640, 1280, 1920], width: 2576, height: 1717,
    alt: 'Handmade red and white striped ravioli on a black plate',
  },
  gnocchi: {
    name: 'gnocchi', widths: [640, 1280], width: 1717, height: 2576,
    alt: 'Handmade gnocchi with crisp sage and cherry tomatoes on a black plate',
  },
  chowder: {
    name: 'seafood-chowder', widths: [640, 1280], width: 3511, height: 4441,
    alt: 'Seafood chowder with a crisp chip, roe pearls and green pasta in a white bowl',
  },
  tenderloin: {
    name: 'tenderloin', widths: [640, 1024], width: 1024, height: 1280,
    alt: 'Seared tenderloin on a potato round, topped with grilled shrimp and asparagus',
  },
  champagne: {
    name: 'champagne', widths: [640, 1280, 1920], width: 2576, height: 1717,
    alt: 'Champagne flutes on gold trays beside white flowers and moss',
  },
  thanksgiving: {
    name: 'thanksgiving', widths: [640, 1280], width: 1717, height: 2576,
    alt: 'A holiday table with squash soup, gnocchi and a rice ball among autumn flowers and pumpkins',
  },
  potatoes: {
    name: 'potatoes', widths: [640, 1280], width: 1717, height: 2576,
    alt: 'Roasted baby potatoes and sweet potato with cherry tomatoes and herbs',
  },
  platedRavioli: {
    name: 'plated-ravioli', widths: [640, 1280], width: 1717, height: 2576,
    alt: 'Striped handmade ravioli with shrimp, clams and berry pearls on a black plate',
  },
  ravioliTrio: {
    name: 'ravioli-trio', widths: [640, 1280], width: 3768, height: 2492,
    alt: 'Three black plates of handmade ravioli in an orange sauce with fried basil and green pearls',
  },
  board: {
    name: 'board', widths: [640, 1280], width: 3449, height: 4860,
    alt: 'A charcuterie board with cured meats, cheeses, berries, physalis and crackers',
  },
  boardBites: {
    name: 'board-bites', widths: [640, 1280], width: 1816, height: 2576,
    alt: 'A wooden board of bites and cheeses beside jars of homemade preserves',
  },
  preserves: {
    name: 'preserves', widths: [640, 1280], width: 4542, height: 3648,
    alt: 'Jars of homemade sauce, olives and preserves with Boujee Foods labels',
  },
  pastaRaw: {
    name: 'pasta-raw', widths: [640, 1280], width: 2576, height: 1717,
    alt: 'Striped fresh pasta dough, cut fettuccine and a fluted pasta wheel on a white surface',
  },
  poutineBall: {
    name: 'poutine-ball', widths: [640, 1280], width: 3506, height: 4804,
    alt: 'A rice ball topped with a cheese curd and scallion in gravy',
  },
  easterRavioli: {
    name: 'easter-ravioli', widths: [640, 1280], width: 2576, height: 1762,
    alt: 'Striped ravioli on a pink plate with a bunny motif',
  },
  heartBox: {
    name: 'heart-box', widths: [640, 1280], width: 3648, height: 5369,
    alt: 'A heart-shaped charcuterie box with cured meats, cheeses, figs and grapes',
  },
  boardsTable: {
    name: 'boards-table', widths: [640, 1280], width: 2576, height: 1718,
    alt: 'Live-edge wooden boards piled with cured meats, cheeses, fruit and crackers on a buffet table',
  },
  shrimpMartini: {
    name: 'shrimp-martini', widths: [640, 1280], width: 1718, height: 2576,
    alt: 'A martini glass of cocktail sauce ringed with chilled shrimp, with a platter of shrimp beside it',
  },
  boardsLine: {
    name: 'boards-line', widths: [640, 1280], width: 1718, height: 2576,
    alt: 'A row of charcuterie boards stretching down a long buffet table',
  },
  reelPoster: {
    name: 'about-reel-poster', widths: [1280], width: 1280, height: 720,
    alt: 'Chef Marco smiling in a home kitchen, from the Boujee Foods film',
  },
  seafoodRavioli: {
    name: 'seafood-ravioli', widths: [640, 1280], width: 1717, height: 2576,
    alt: 'A black plate of striped ravioli with clams, shrimp, berry pearls and a lace tuile',
  },
  pestoPasta: {
    name: 'pesto-pasta', widths: [640, 1280], width: 1789, height: 2576,
    alt: 'Handmade tagliatelle in a creamy pesto sauce with roe, on a dark plate',
  },
  rainbowPasta: {
    name: 'rainbow-pasta', widths: [640, 1280], width: 1858, height: 2576,
    alt: 'Rainbow-coloured handmade pastas arranged on a black plate',
  },
  christmasBoard: {
    name: 'christmas-board', widths: [640, 1280], width: 1446, height: 2012,
    alt: 'A festive charcuterie board styled as a holiday sleigh',
  },
  treeBox: {
    name: 'tree-box', widths: [640, 1280], width: 1536, height: 2048,
    alt: 'A Christmas-tree-shaped charcuterie box with meats, cheeses, berries and treats',
  },
  dirtyMartini: {
    name: 'dirty-martini', widths: [640, 1280], width: 3275, height: 4736,
    alt: 'A martini glass of whipped dip topped with olives and microgreens beside a bottle and candle',
  },
  riceBall: {
    name: 'rice-ball', widths: [640, 1280], width: 1280, height: 1920,
    alt: 'A golden rice ball on a white plate with herbs and a sauce drizzle',
  },
  thanksgivingTable: {
    name: 'thanksgiving-table', widths: [640, 1280], width: 1717, height: 2576,
    alt: 'A Thanksgiving table seen from above with butternut squash soup, arancini and fall decor',
  },
  // Client photos supplied 2026-12-18 (original names IMG_4143, IMG_4145, IMG_4226, IMG_4227, IMG_4231).
  seafoodSaladTray: {
    name: 'img-4143', widths: [640, 1086], width: 1086, height: 1448,
    alt: 'A catering tray of seafood salad with shrimp, scallops, calamari, peppers and lemon slices',
  },
  seafoodTrays: {
    name: 'img-4145', widths: [640, 1150], width: 1150, height: 1467,
    alt: 'Catering trays of seasoned shrimp, lobster tails, mussels, corn and lemon',
  },
  christmasBuffetBowls: {
    name: 'img-4226', widths: [640, 1106], width: 1106, height: 1528,
    alt: 'Individual bowls in a tomato cream sauce on a Christmas buffet table, with a decorated tree behind',
  },
  christmasBuffetTable: {
    name: 'img-4227', widths: [640, 1179], width: 1179, height: 1525,
    alt: 'A Christmas buffet of focaccia sandwiches, sliders and individual dishes on tiered brown velvet',
  },
  christmasBuffetCups: {
    name: 'img-4231', widths: [640, 1179], width: 1179, height: 1508,
    alt: 'Cups of mashed potato topped with braised beef on a Christmas buffet, with a decorated tree behind',
  },
} satisfies Record<string, ImageAsset>

/** Prefix for files in public/ so they resolve under the deployment base path (e.g. /Christina-s-request/). */
const BASE = import.meta.env.BASE_URL

export const wordmark = { src: `${BASE}images/wordmark-cream.png`, width: 488, height: 251 }
export const logoCircle = { src: `${BASE}images/logo-circle.png`, width: 628, height: 615 }

export const imgSrc = (a: ImageAsset, w?: number) =>
  `${BASE}images/${a.name}-${w ?? a.widths[a.widths.length - 1]}.webp`

export const imgSrcSet = (a: ImageAsset) =>
  a.widths.map((w) => `${BASE}images/${a.name}-${w}.webp ${w}w`).join(', ')
