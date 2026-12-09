import type { ImageAsset } from './images'
import { IMG } from './images'

/**
 * Menu content, extracted from the client's menu files.
 *
 * Rules:
 *  - Nothing here is invented. Spelling is corrected (e.g. Arrancini -> Arancini, Mouse -> Mousse, compete -> compote).
 *  - `amount: null` means "do not publish a price yet". The price seen in the source, if any, is kept in `source`
 *    so the client can confirm it. It is only visible when the page is opened with ?review=1.
 *  - `flag` is a question for the client. Flags are only visible in review mode.
 */

export interface Price {
  label?: string
  amount: string | null
  source?: string
}

export interface Item {
  name: string
  description?: string
  tag?: string
  prices?: Price[]
  flag?: string
}

export interface Group {
  title: string
  kicker?: string
  subtitle?: string
  priceLine?: string
  /** Seasonal groups never show "Inquire" per item; they show one note instead. */
  seasonal?: boolean
  columns?: 1 | 2
  flag?: string
  /** Optional photo shown under the group heading (client revision). */
  image?: ImageAsset
  imagePosition?: string
  items: Item[]
}

export interface Category {
  id: string
  label: string
  eyebrow: string
  title: string
  intro: string
  image: ImageAsset
  imagePosition?: string
  accents: { image: ImageAsset; position?: string }[]
  groups: Group[]
  ctaLabel: string
}

const p = (amount: string | null, label?: string, source?: string): Price => ({ amount, label, source })

export const categories: Category[] = [
  /* ------------------------------------------------------------------ CATERING */
  {
    id: 'catering',
    label: 'Catering',
    eyebrow: 'Catering',
    title: 'Trays, platters & buffets',
    intro: 'Food made by hand and delivered to feed a crowd, from a lasagna tray to a full buffet.',
    image: IMG.potatoes,
    imagePosition: 'object-center',
    accents: [
      { image: IMG.buffet, position: 'object-[30%_50%]' },
      { image: IMG.boardsLine, position: 'object-[50%_45%]' },
    ],
    ctaLabel: 'Request a catering quote',
    groups: [
      {
        title: 'Boujee Buffet',
        items: [
          {
            name: 'Boujee Buffet',
            description: "Hors d'oeuvres, platters and desserts.",
            prices: [p('$190', '3 to 6 people')],
            flag: 'Buffet menu names and per-dish details have not been supplied. Only the package line is published.',
          },
        ],
      },
      {
        title: "Marco's Homemade Lasagna",
        items: [
          {
            name: 'Homemade Lasagna',
            description: 'Made with ground beef, mozzarella, parmesan cheese, tomato sauce and béchamel.',
            prices: [p('$12', 'One serving'), p('$45', 'Half tray, feeds 4 to 6'), p('$90', 'Full tray, feeds 12 to 15')],
          },
        ],
      },
      {
        title: 'Trays & Platters',
        flag: 'Taken from the "Riverside Cottage" menu. Confirm these are offered to all clients, that the venue name should stay off the site, and how many people each tray serves.',
        items: [
          { name: 'Cannelloni Tray', description: 'Cannelloni stuffed with ricotta cheese and spinach.', prices: [p('$48')] },
          { name: 'Stuffed Chicken', description: 'Chicken stuffed with ricotta and spinach.', prices: [p('$64')] },
          { name: 'Garden Salad', description: 'Cucumbers, tomato, onion and bocconcini.', prices: [p('$30')] },
          { name: 'Grilled Vegetable Platter', description: 'Grilled zucchini, eggplant and roasted red peppers.', prices: [p('$30')] },
        ],
      },
      {
        title: 'Charcuterie Board & Bites',
        items: [
          {
            name: 'Charcuterie Board & Bites',
            description:
              'A classic charcuterie-style board with small appetizers such as mini mac and cheese, rice balls, cod cakes, smoked salmon, caprese and carpaccio.',
            prices: [p(null, 'Board', '$75 (Riverside Cottage menu)'), p(null, 'Letter M Box', '$95 (Riverside Cottage menu)')],
            flag: 'Board $75 / Letter M Box $95 conflicts with Boujee Boards & Boxes (Letter Box 3 to 5 people $75; Boujee Bites board $85). Which prices are current?',
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------ PRIVATE DINING */
  {
    id: 'private-dining',
    label: 'Private Dining',
    eyebrow: 'Private Dining',
    title: 'Dinner at your table',
    intro: 'Multi-course dinners, plated and served in your home. Choose a Fine Dining menu or a three-course chef’s dinner.',
    image: IMG.burrata,
    imagePosition: 'object-[50%_70%]',
    accents: [
      { image: IMG.platedRavioli, position: 'object-center' },
      { image: IMG.ravioliTrio, position: 'object-[50%_55%]' },
    ],
    ctaLabel: 'Inquire about private dining',
    groups: [
      {
        kicker: 'Fine Dining · Course I',
        title: "Hors d'oeuvres",
        priceLine: '$85 plus staffing',
        flag: 'The Fine Dining menu states "$85 plus staffing". Confirm whether $85 is per person and how staffing is charged.',
        items: [
          { name: 'Deviled Egg', description: 'Crab, celery, pear.' },
          { name: 'Garbanzo', description: 'Peppers, artichokes, spinach, lemon.' },
          { name: 'Duck Confit Bellini', description: 'Berry gastrique, crispy onions.' },
          { name: 'Shrimp Nacho Tartlet', description: 'Cream cheese, cheddar cheese, avocado.' },
          { name: 'Soft Pinwheel of Brie', description: 'Roasted mushrooms, crispy spinach.' },
        ],
      },
      {
        kicker: 'Fine Dining · Course II',
        title: 'Table',
        items: [
          { name: 'Charcuterie', description: 'Local and imported cured meats.' },
          { name: 'Cheese', description: 'Four types of imported cheese, crackers, dried fruit, nuts, honey.' },
          { name: 'Focaccia', description: 'Tomato mozzarella, mushroom goat cheese, rosemary and oregano.' },
        ],
      },
      {
        kicker: 'Fine Dining · Course III',
        title: 'Soups & Salads',
        subtitle: 'Choose one',
        items: [
          { name: 'Apple & Celeriac Soup', description: 'Macintosh apple, celery root, crispy taro root, bacon.' },
          { name: 'Butternut Squash Soup', description: 'Pumpkin, mascarpone, cinnamon.' },
          { name: 'Beer & Cheddar Soup', description: 'Back bacon, potato, beer, cheddar.' },
          { name: 'Roasted Beet Salad', description: 'Goat cheese, cucumber dressing.' },
          { name: 'Spring Mix', description: 'Heritage greens, mixed candy nuts, red onion, goat cheese.' },
          { name: 'Tomato & Bocconcini', description: 'Tomato, bocconcini, basil pesto, balsamic.' },
          { name: 'Wedge Salad', description: 'Iceberg, radish, apple, sunflower seed, goddess dressing.' },
        ],
      },
      {
        kicker: 'Fine Dining · Course IV',
        title: 'Pasta',
        subtitle: 'Choose one',
        items: [
          { name: 'Gnocchi', description: 'Duck confit, winter succotash, duck jus.' },
          { name: 'Handmade Agnolotti', description: 'Lobster, crab, velouté.' },
          { name: 'Risotto', description: 'Wild mushroom, mascarpone, truffle oil.' },
        ],
      },
      {
        kicker: 'Fine Dining · Course V',
        title: 'Mains',
        subtitle: 'Choose one',
        items: [
          { name: 'Braised Beef Short Ribs', description: 'Polenta, zucchini fritters.' },
          { name: 'Cannon of Lamb', description: 'Roasted squash purée, crispy spinach, mint demi.' },
          { name: 'Roasted Beef Tenderloin', description: 'Potato, roasted and glazed carrots, peppercorn.' },
          { name: 'Lavender & Honey Glazed Chicken', description: 'Sultana raisins, turnips, braised beets.' },
          { name: 'Herb Crusted Salmon', description: 'Couscous, grilled corn, peppers, bisque.' },
        ],
      },
      {
        kicker: 'Fine Dining · Course VI',
        title: 'Dessert',
        subtitle: 'Choose one',
        items: [
          { name: 'Mini Tiramisu', description: 'Mascarpone, savoyard cookies, espresso.' },
          { name: 'Mini Cheesecakes', description: 'Nutella or pecan.' },
          { name: 'Warm Apple Crisp', description: 'Crumble, oats, cinnamon.' },
          { name: 'Chocolate Mousse', description: 'Rich dark chocolate.' },
        ],
      },
      {
        kicker: "Chef's Dinner · Starters",
        title: 'Starters',
        image: IMG.chowder,
        imagePosition: 'object-[50%_45%]',
        flag: 'There are three versions of this dinner menu (one has an empty dessert section, one lists Gnocchi Bolognese instead of Boujee Ravioli) and none shows a price. Which version is current, and what is the price?',
        items: [
          { name: 'Seafood Chowder', description: 'Shrimp, scallops, white fish, smoked bacon, baby corn and potatoes in a velouté.' },
          { name: 'Burrata Salad', description: 'Vine-bursted cherry tomatoes, balsamic-glazed arugula and sea-salted burrata.' },
        ],
      },
      {
        kicker: "Chef's Dinner · Main course",
        title: 'Main Course',
        image: IMG.tenderloin,
        imagePosition: 'object-[50%_45%]',
        items: [
          {
            name: 'Boujee Ravioli or Mushroom Tagliatelle',
            description:
              'Handcrafted ravioli stuffed with ricotta and spinach in a rose sauce with parmesan shavings, or hand-rolled fresh egg pasta sautéed with oyster mushrooms and a truffle cream sauce.',
          },
          {
            name: 'Tenderloin & Shrimp',
            description: 'A 6 oz pan-seared beef tenderloin with garlic-sautéed shrimp, potato pavé and roasted vegetables.',
          },
        ],
      },
      {
        kicker: "Chef's Dinner · Dessert",
        title: 'Dessert',
        items: [
          { name: 'Vanilla Tart', description: 'Vanilla tart shell filled with raspberry coulis and topped with dark chocolate ganache.' },
          { name: 'Milk Chocolate Mousse', description: 'Milk chocolate mousse bomb with a fig gelée center.' },
          { name: 'Panna Cotta', description: 'Lemon panna cotta with pistachio crumble and frutti di bosco.' },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------- GRAZING & BITES */
  {
    id: 'grazing-bites',
    label: 'Grazing & Bites',
    eyebrow: 'Grazing & Bites',
    title: 'Boards, boxes & small plates',
    intro: 'Boards and bites for gatherings of every size, plus grazing tables built dish by dish.',
    image: IMG.board,
    imagePosition: 'object-[50%_35%]',
    accents: [
      { image: IMG.boardBites, position: 'object-[50%_40%]' },
      { image: IMG.heartBox, position: 'object-[50%_50%]' },
    ],
    ctaLabel: 'Request a quote',
    groups: [
      {
        title: 'Boujee Bites',
        priceLine: '$25 per person',
        subtitle: 'Minimum 4 people · 2 bites per person',
        items: [
          { name: 'Mac & Cheese', description: 'Deep-fried breaded ravioli stuffed with meat and cheese, alfredo sauce, cheddar chip.' },
          { name: 'Tuna Tartare', description: 'Marinated yellowfin tuna topped with an orange segment, taro root.' },
          { name: 'Carpaccio', description: 'Fried cipollini onion, lemon-marinated beef, parmesan, capers, balsamic pearls.' },
          { name: 'Caprese', description: 'Stuffed cherry tomatoes with bocconcini, basil, balsamic.' },
          { name: 'Smoked Salmon', description: 'Crostini, Atlantic smoked salmon, green goddess dressing, fried onion, roe.' },
        ],
      },
      {
        title: 'Boujee Boards & Boxes',
        image: IMG.boardsTable,
        imagePosition: 'object-center',
        items: [
          { name: 'Classic Charcuterie', prices: [p('$30', 'Small, 1 to 2 people'), p('$50', 'Medium, 3 to 5 people')] },
          { name: 'Boujee Bites Board', prices: [p('$85', 'Medium, 3 to 5 people'), p('+$40', 'With board')] },
          {
            name: 'Boujee Letter Box',
            prices: [p('$75', '3 to 5 people')],
            flag: 'The Riverside Cottage menu lists a "Letter M Box" at $95. Confirm which price applies.',
          },
          {
            name: 'Charcuterie Board, per person',
            description: 'Cured meats and artisanal cheeses with Mediterranean olives and pickled delights, rustic breads, crackers, nuts and dried fruits.',
            prices: [p('$12', 'Per person')],
            flag: 'From "The Menu". Reconcile with the sized boards above and the $55 charcuterie platter on the Grazing Table menu.',
          },
        ],
      },
      {
        kicker: 'Grazing Table · feeds six',
        title: "Hors d'oeuvres",
        columns: 2,
        items: [
          { name: 'Chicken & Duck Liver Mousse', description: 'Strawberry-rhubarb compote, crostini.', prices: [p('$30')] },
          { name: 'Salmon Rillettes', description: 'Sour cream, dill, flatbread.', prices: [p('$30')] },
          { name: 'Tuna Poke', description: 'Nori cornet, spicy mayo, quinoa.', prices: [p('$35')] },
          { name: 'Deviled Egg', description: 'Crab, celery, pear.', prices: [p('$25')] },
          { name: 'Cod Cake', description: 'Potato, mayo, corn, scallion, roe.', prices: [p('$30')] },
          { name: 'Smoked Salmon', description: 'Crème fraîche, chive.', prices: [p('$30')] },
          { name: 'Garbanzo', description: 'Peppers, artichokes, spinach, lemon.', prices: [p('$25')] },
          { name: 'Goat Cheese Tart', description: 'Figs, balsamic.', prices: [p('$25')] },
        ],
      },
      {
        kicker: 'Grazing Table · feeds six',
        title: 'Platters',
        columns: 2,
        items: [
          { name: 'Charcuterie', description: 'Local and imported cured meats.', prices: [p('$55')] },
          { name: 'Cheese', description: 'Four types of imported cheese, crackers, dried fruit, nuts, honey.', prices: [p('$65')] },
          { name: 'Focaccia', description: 'Tomato, mozzarella, mushroom, goat cheese, rosemary.', prices: [p('$25')] },
          { name: 'Pumpernickel', description: 'Spinach, artichoke, lemon.', prices: [p('$25')] },
          { name: 'Mini Panino', description: 'Turkey, ham, mortadella, grilled vegetables.', prices: [p('$25')] },
        ],
      },
      {
        kicker: 'Grazing Table · feeds six',
        title: 'Salads',
        columns: 2,
        items: [
          { name: 'Beets & Potato', description: 'Beets, sweet potato, goat cheese, pomegranate, arugula.', prices: [p('$30')] },
          { name: 'Spring Mix', description: 'Heritage greens, mixed candy nuts, red onion, goat cheese.', prices: [p('$30')] },
          { name: 'Tomato & Bocconcini', description: 'Tomato, bocconcini, basil pesto, balsamic.', prices: [p('$35')] },
          { name: 'Wedge Salad', description: 'Iceberg, radish, apple, sunflower seed, goddess dressing.', prices: [p('$35')] },
        ],
      },
      {
        kicker: 'Grazing Table · feeds six',
        title: 'Desserts',
        flag: 'This menu credits @docesweetsbynat. Are these desserts made by a partner, and should they be credited or removed?',
        items: [
          { name: 'Almond Tart', description: 'Vanilla base, caramelized almond.', prices: [p('$55')] },
          { name: 'Assortment of Cupcakes', description: 'Chocolate and vanilla.', prices: [p('$3', 'Per cupcake')] },
          { name: 'Assortment of Cookies', description: 'Biscotti, shortbread, dulce.', prices: [p('$1.50', 'Per piece')] },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------------- À LA CARTE */
  {
    id: 'a-la-carte',
    label: 'À La Carte',
    eyebrow: 'À La Carte',
    title: 'Pasta, sauces & rice balls',
    intro: 'Handmade pasta, jars of sauce and soup, and the signature Boujee Ball, all made by hand.',
    image: IMG.ravioliTrio,
    imagePosition: 'object-center',
    accents: [
      { image: IMG.poutineBall, position: 'object-[50%_45%]' },
      { image: IMG.preserves, position: 'object-center' },
    ],
    ctaLabel: 'Inquire about an order',
    groups: [
      {
        title: 'Fresh Pasta',
        image: IMG.ravioli,
        imagePosition: 'object-center',
        flag: 'These $6 prices (from the "Marco Runco" Fresh Pasta & Sauce flyer) look low next to "The Menu" ($12 per person). Confirm they are current, and whether the chef’s full name may be published.',
        items: [
          { name: 'Traditional Spaghetti', description: 'Two servings, 350 g.', prices: [p('$6')] },
          { name: 'Traditional Fettuccine', description: 'Two servings, 350 g.', prices: [p('$6')] },
          { name: 'Gnocchi with Ricotta', description: 'One serving, 150 g.', prices: [p('$6')] },
          { name: 'Ravioli with Ricotta & Spinach', description: 'One serving, 6 large or 10 small.', prices: [p('$6')] },
          { name: 'Pasta per Bambini', description: 'Beets, squash, sweet potato, broccoli, spinach. Six pieces, cheese or beef filling.', prices: [p('$6')] },
        ],
      },
      {
        kicker: 'Per person',
        title: 'Handmade Pasta, Plated',
        image: IMG.pestoPasta,
        imagePosition: 'object-[50%_45%]',
        items: [
          {
            name: 'Boujee Handmade Ravioli',
            description:
              'Handcrafted ravioli stuffed with ricotta and spinach in a rose sauce with parmesan shavings, or hand-rolled fresh egg pasta sautéed with oyster mushrooms and a truffle cream sauce.',
            prices: [p('$12', 'Per person')],
          },
          {
            name: 'The Hand-Crafted Fettuccine',
            description: 'Choose from unique natural flavours and intricate designs, matched with the sauce you desire.',
            prices: [p('$12', 'Per person')],
          },
        ],
      },
      {
        title: 'Sauces',
        subtitle: 'Small jar · large jar',
        flag: '"The Menu" lists Home Made Sauce at $16 (tomato, alla vodka, alfredo, bolognese), and the Fresh Pasta flyer lists tomato sauce at $6 small / $12 large. Which prices are current?',
        items: [
          { name: 'Classic Tomato Sauce', prices: [p(null, 'Small', '$10 (Soups & Sauces) or $6 (Fresh Pasta)'), p('$12', 'Large')] },
          { name: 'Alfredo Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')] },
          { name: 'Bolognese Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')] },
          { name: 'Alla Vodka Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')], flag: 'Price taken from the Mother’s Day flyer.' },
        ],
      },
      {
        title: 'Soups',
        subtitle: 'Small jar · large jar',
        items: [
          { name: 'Butternut Squash Soup', prices: [p('$10', 'Small'), p('$15', 'Large')] },
          { name: 'Chicken Tortellini Soup', prices: [p('$10', 'Small'), p('$15', 'Large')] },
          { name: 'Seafood Chowder', prices: [p('$10', 'Small'), p('$15', 'Large')] },
        ],
      },
      {
        title: 'Meatballs',
        subtitle: 'Made with ground beef, parmesan, bread crumbs, garlic and parsley',
        items: [
          { name: 'Mini Meatballs', prices: [p('$15', '35 pieces')] },
          { name: 'Regular Meatballs', prices: [p('$20', '20 pieces')] },
          { name: 'Stuffed Meatballs', description: 'Stuffed with mozzarella.', prices: [p('$2.50', 'Each')] },
        ],
      },
      {
        kicker: 'The Boujee Ball',
        title: 'Rice Balls',
        image: IMG.riceBall,
        imagePosition: 'object-[50%_45%]',
        priceLine: '$3.50 each',
        flag: 'Older flyers show rice balls at $1 to $2.50 and $2 each. $3.50 appears on the two newest menus; confirm.',
        items: [
          { tag: 'Americano', name: 'The Boujee Big Mac', description: 'A cheeseburger rice ball with mac sauce: minced meat, cheddar, diced onions and a hint of pickle juice.' },
          { tag: 'Americano', name: 'Mac & Cheese', description: 'Shredded mozzarella, cheddar and parmesan with béchamel.' },
          { tag: 'Italiano', name: 'The Classic', description: 'San Marzano tomatoes, parmigiano and grated mozzarella.' },
          { tag: 'Italiano', name: 'Arancini alla Vodka', description: 'Crispy pancetta, San Marzano tomatoes, alfredo sauce, parmigiano and grated mozzarella.' },
          { tag: 'Italiano', name: 'Traditional Stuffed Arancini', description: 'San Marzano tomatoes, parmigiano and grated mozzarella, stuffed with peas and ground beef.' },
          { tag: 'Canadese', name: 'Poutine Rice Balls', description: 'Chicken gravy, Canadian cheese curds and mozzarella.' },
        ],
      },
      {
        title: 'Preserves',
        items: [
          { name: 'Homemade Olives', description: 'Hand-cracked Calabrese green olives marinated in fennel, garlic and oregano.', prices: [p('$10')] },
          { name: 'Caponata', description: 'Fried eggplant, peppers, mushrooms, onions, tomatoes.', prices: [p('$12')] },
        ],
      },
    ],
  },

  /* ------------------------------------------------- SEASONAL & SPECIAL OCCASIONS */
  {
    id: 'seasonal',
    label: 'Seasonal & Special Occasions',
    eyebrow: 'Seasonal & Special Occasions',
    title: 'Made for the occasion',
    intro: 'Chef Marco has made menus for Valentine’s Day, Mother’s Day and more. Ask what is available for your date.',
    image: IMG.heartBox,
    imagePosition: 'object-[50%_45%]',
    accents: [
      { image: IMG.thanksgiving, position: 'object-center' },
      { image: IMG.easterRavioli, position: 'object-center' },
    ],
    ctaLabel: 'Ask about seasonal menus',
    groups: [
      {
        kicker: 'A Christmas Feast · Holiday drop-off & delivery',
        title: 'Antipasto & Appetizers',
        image: IMG.christmasBoard,
        imagePosition: 'object-[50%_40%]',
        subtitle: 'Small serves 7 to 9 · Large serves 12 to 15',
        flag: 'New Christmas menu (holiday drop-off & delivery catering). Prices are exactly as printed. Confirm the order deadline, delivery area and fees, and which year this applies to. Several prices differ from the year-round menus (for example lasagna, arancini and soups); confirm these holiday prices are correct.',
        items: [
          { name: 'Italian Antipasto Platter', description: 'Italian cured meats, artisan cheeses, marinated olives and grilled vegetables.', prices: [p('$117', 'Small'), p('$195', 'Large')] },
          { name: 'Premium Charcuterie & Cheese', description: 'Imported cured meats, specialty cheeses, dried fruits, nuts, preserves and crackers.', prices: [p('$145', 'Small'), p('$260', 'Large')] },
          { name: 'Artisan Focaccia (12-inch, 8 slices)', description: 'Freshly baked Italian focaccia; plain or with cheese.', prices: [p('$18', 'Small'), p('$25', 'Large')] },
          { name: 'Traditional Arancini', description: 'Crispy risotto balls served with San Marzano tomato sauce.', prices: [p('$67', 'Small'), p('$122', 'Large')] },
          { name: 'Mediterranean Seafood Salad', description: 'Marinated seafood, fresh herbs, lemon and extra virgin olive oil.', prices: [p('$110', 'Small'), p('$200', 'Large')] },
          { name: 'Jumbo Shrimp Cocktail', description: 'Chilled jumbo shrimp served with classic cocktail sauce.', prices: [p('$75', '12 pcs'), p('$150', '24 pcs')] },
        ],
      },
      {
        kicker: 'A Christmas Feast · Holiday drop-off & delivery',
        title: 'Soups & Salads',
        subtitle: 'Small serves 7 to 9 · Large serves 12 to 15',
        items: [
          { name: 'Winter Harvest Salad', description: 'Roasted Brussels sprouts, apple, pomegranate, frisée and kale.', prices: [p('$65', 'Small'), p('$115', 'Large')] },
          { name: 'Roasted Beet Salad', description: 'Golden beets, sweet potato, goat cheese, pomegranate and arugula.', prices: [p('$80', 'Small'), p('$132', 'Large')] },
          { name: 'Italian Chopped Salad', description: 'Romaine, salami, provolone, chickpeas, red onion and cherry tomatoes.', prices: [p('$65', 'Small'), p('$115', 'Large')] },
          { name: 'Classic Caesar Salad', description: 'Crisp romaine, garlic croutons, Parmigiano and creamy Caesar dressing.', prices: [p('$67', 'Small'), p('$122', 'Large')] },
          { name: 'Butternut Squash Soup', description: 'Roasted squash, pumpkin, mascarpone and cinnamon.', prices: [p('$55', 'Small'), p('$100', 'Large')] },
          { name: 'Apple & Celeriac Soup', description: 'McIntosh apples, celery root and crispy smoked bacon.', prices: [p('$55', 'Small'), p('$100', 'Large')] },
          { name: 'Chicken & Tortellini Soup', description: 'Slow-cooked chicken, cheese tortellini, spinach and homemade broth.', prices: [p('$65', 'Small'), p('$115', 'Large')] },
        ],
      },
      {
        kicker: 'A Christmas Feast · Holiday drop-off & delivery',
        title: 'Pasta & Italian Specialties',
        subtitle: 'Small serves 7 to 9 · Large serves 12 to 15',
        items: [
          { name: 'Penne Pomodoro', description: 'San Marzano tomato sauce, fresh basil and Parmigiano.', prices: [p('$60', 'Small'), p('$110', 'Large')] },
          { name: 'Rigatoni alla Vodka', description: 'Smoked bacon, San Marzano tomatoes and vodka cream sauce.', prices: [p('$97', 'Small'), p('$177', 'Large')] },
          { name: 'Traditional Beef Lasagna', description: 'Layers of pasta, slow-cooked beef ragù, mozzarella and tomato sauce.', prices: [p('$72', 'Small'), p('$132', 'Large')] },
          { name: 'Casarecce ai Funghi', description: 'Mixed wild mushrooms, porcini broth and cream.', prices: [p('$85', 'Small'), p('$155', 'Large')] },
          { name: 'Ricotta Gnocchi', description: 'Handmade ricotta gnocchi with traditional Sunday sauce, pork ribs and Italian sausage.', prices: [p('$107', 'Small'), p('$187', 'Large')] },
          { name: 'Eggplant Parmigiana', description: 'Layers of breaded eggplant, San Marzano tomatoes, mozzarella and Parmigiano.', prices: [p('$85', 'Small'), p('$155', 'Large')] },
          { name: 'Lobster & Shrimp Mac and Cheese', description: 'Lobster, shrimp, Gruyère and cheddar cheese sauce.', prices: [p('$135', 'Small'), p('$245', 'Large')] },
        ],
      },
      {
        kicker: 'A Christmas Feast · Holiday drop-off & delivery',
        title: 'Christmas Roasts & Entrées',
        subtitle: '6 or 12 large portions',
        items: [
          { name: 'Herb-Roasted Turkey', description: 'Slow-roasted and carved turkey served with traditional pan gravy.', prices: [p('$145', '6 portions'), p('$290', '12 portions')] },
          { name: 'Honey-Glazed Holiday Ham', description: 'Oven-roasted ham finished with a honey and pineapple glaze.', prices: [p('$125', '6 portions'), p('$250', '12 portions')] },
          { name: 'Arrosto di Maiale', description: 'Traditional Italian roasted pork with garlic, rosemary and fennel.', prices: [p('$130', '6 portions'), p('$260', '12 portions')] },
          { name: 'Chicken Marsala', description: 'Tender chicken breast with mushrooms and Marsala wine sauce.', prices: [p('$125', '6 portions'), p('$250', '12 portions')] },
          { name: 'Red Wine Braised Beef', description: 'Slow-braised beef finished with a rich bordelaise sauce.', prices: [p('$155', '6 portions'), p('$310', '12 portions')] },
          { name: 'Herb-Roasted Atlantic Salmon', description: 'Oven-roasted salmon with white wine, orange and fresh herbs.', prices: [p('$120', '6 portions'), p('$240', '12 portions')] },
          { name: 'Slow-Roasted AAA Striploin', description: 'Herb-crusted beef striploin, carved and served with natural beef jus.', prices: [p('$195', '6 portions'), p('$390', '12 portions')] },
          { name: 'Red Wine Braised Short Rib', description: 'Slow-cooked beef short rib finished with a rich red wine reduction.', prices: [p('$210', '6 portions'), p('$420', '12 portions')] },
        ],
      },
      {
        kicker: 'A Christmas Feast · Holiday drop-off & delivery',
        title: 'Holiday Contorni',
        subtitle: '6 or 12 large portions',
        items: [
          { name: 'Rosemary Roasted Potatoes', description: 'Baby red potatoes, garlic, rosemary and olive oil.', prices: [p('$60', '6 portions'), p('$120', '12 portions')] },
          { name: 'Roasted Garlic Mashed Potatoes', description: 'Creamy Yukon Gold potatoes with roasted garlic and butter.', prices: [p('$60', '6 portions'), p('$120', '12 portions')] },
          { name: 'Traditional Herb Stuffing', description: 'Rustic bread, celery, onions and fresh herbs.', prices: [p('$55', '6 portions'), p('$110', '12 portions')] },
          { name: 'Cranberry & Pecan Stuffing', description: 'Artisan bread, cranberries, raisins, pecans and seasonal herbs.', prices: [p('$65', '6 portions'), p('$130', '12 portions')] },
          { name: 'Maple-Glazed Root Vegetables', description: 'Roasted carrots, turnips, sweet potatoes and winter squash.', prices: [p('$60', '6 portions'), p('$120', '12 portions')] },
          { name: 'Roasted Brussels Sprouts', description: 'Smoked bacon, roasted squash, raisins and pecans.', prices: [p('$75', '6 portions'), p('$150', '12 portions')] },
          { name: 'Rapini', description: 'Sautéed with garlic, chili and extra virgin olive oil.', prices: [p('$70', '6 portions'), p('$140', '12 portions')] },
          { name: 'Seasonal Grilled Vegetables', description: 'Marinated zucchini, eggplant, peppers and balsamic glaze.', prices: [p('$70', '6 portions'), p('$140', '12 portions')] },
        ],
      },
      {
        kicker: 'A Christmas Feast · Holiday drop-off & delivery',
        title: 'Christmas Dolci',
        subtitle: 'Small serves 7 to 9 · Large serves 12 to 15',
        items: [
          { name: 'Assorted Christmas Desserts', description: 'A festive selection of mini cannoli, tiramisu, cheesecakes, chocolate mousse and traditional Italian pastries.', prices: [p('$85', 'Small'), p('$155', 'Large')] },
        ],
      },
      {
        title: 'Valentine’s Day',
        flag: 'Past promotion (orders closed before February 12). Prices are now shown on the site. Confirm this menu is still offered and the prices are current.',
        items: [
          { name: 'Heart Charcuterie Box', description: 'Feeds 2 to 3.', prices: [p('$45')] },
          {
            name: 'Heart-Shaped Ravioli or Pink Gnocchi',
            description: 'Pink ricotta gnocchi or spinach and cheese ravioli for two, with a jar of alfredo, tomato or rose sauce.',
            prices: [p('$30')],
          },
          { name: 'Heart-Shaped Ravioli', description: '8 pieces per serving.', prices: [p('$8')] },
          { name: 'Rice Balls', prices: [p('$2', 'Each')] },
          { name: 'Butternut Squash Soup', description: 'Large jar.', prices: [p('$12')] },
          { name: 'Seafood Chowder', description: 'Large jar.', prices: [p('$15')] },
        ],
      },
      {
        title: 'Mother’s Day',
        flag: 'Past promotion. Prices are now shown on the site. Confirm this menu is still offered and the prices are current.',
        items: [
          { name: 'Pink Farfalle Pasta', description: '125 g.', prices: [p('$8')] },
          { name: 'Pink Gnocchi', description: '150 g.', prices: [p('$8')] },
          { name: 'Vodka Sauce & Alfredo Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')] },
          { name: 'Dinner for Two', description: 'Two orders of pasta, sauce and flowers.', prices: [p('$35')] },
        ],
      },
      {
        title: 'Marco’s Specials',
        flag: 'Both are past specials. The soup flyer showed a one-week price of $13 / $9, which has expired, so the regular $10 / $15 is shown. Confirm whether either is still offered.',
        items: [
          { name: 'March Special', description: 'Rigatoni (300 g), 6 regular meatballs and tomato sauce (500 ml).', prices: [p('$20')] },
          { name: 'Bacon, Potato & Taro Root Soup', prices: [p('$10', 'Small'), p('$15', 'Large')] },
        ],
      },
    ],
  },
]
