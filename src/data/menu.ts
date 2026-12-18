import type { ImageAsset } from './images'
import { IMG } from './images'

/**
 * Boujee Foods menu collection.
 *
 * Source of truth: the client's Google Drive "Menus" folder (BOUJEE FOODS > Menus), audited 2026-12-06.
 * Every menu below lists the file(s) it was taken from in `sources`, with the file's Drive date.
 *
 * Rules:
 *  - Nothing here is invented. Spelling is corrected (e.g. Arrancini -> Arancini, Mouse -> Mousse, compete -> compote,
 *    toro root -> taro root, beats -> beets). Long marketing sentences are kept as written, lightly punctuated.
 *  - `amount: null` means "do not publish this price". The figure seen in the source is kept in `source`.
 *  - `status: 'past'` marks an old seasonal or promotional menu. Its prices stay in the data but are not shown
 *    publicly; the page shows "Past menu" and an availability button instead.
 *  - `draft: true` menus are only shown in review mode (?review=1) until the client confirms them.
 *  - `flag` is a question for the client. Flags are only visible in review mode (?review=1).
 *
 * Files in the folder that are not menus: "Form_Publications_Order (1).pdf" (an unrelated CECE order form),
 * "Menu Photo.jpg" (a photo of a printed menu on a table), ".DS_Store".
 * Exact duplicates: "Pastaperbambini2 copy.jpg" = "Pastaperbambini2.jpg".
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
  /** Omit for a menu that has no sections on the source; the list then spans the full width. */
  title?: string
  kicker?: string
  subtitle?: string
  priceLine?: string
  /** Seasonal groups never show "Inquire" per item. */
  seasonal?: boolean
  columns?: 1 | 2
  flag?: string
  image?: ImageAsset
  imagePosition?: string
  /** Photos shown in the section's left column, with the same treatment as `image`. */
  photos?: { image: ImageAsset; position?: string }[]
  items: Item[]
}

export type Accent = 'christmas' | 'valentine' | 'floral'

export interface MenuDoc {
  id: string
  title: string
  description?: string
  /** Short serving / ordering details shown under the title. */
  details?: string[]
  priceLine?: string
  image?: ImageAsset
  imagePosition?: string
  accent?: Accent
  /** Extra client photos shown as one row partway through the menu. */
  photos?: { image: ImageAsset; position?: string }[]
  status: 'current' | 'past'
  draft?: boolean
  ctaLabel: string
  flag?: string
  sources: string[]
  groups: Group[]
}

export interface Category {
  id: string
  label: string
  menus: MenuDoc[]
}

const p = (amount: string | null, label?: string, source?: string): Price => ({ amount, label, source })

export const categories: Category[] = [
  /* ------------------------------------------------------------ CATERING & BUFFETS */
  {
    id: 'catering',
    label: 'Catering & Buffets',
    menus: [
      {
        id: 'catering-trays',
        title: 'Catering Trays & Platters',
        image: IMG.buffet,
        imagePosition: 'object-[30%_50%]',
        status: 'current',
        ctaLabel: 'Request a catering quote',
        flag: 'The source is titled "Riverside Cottage Menu" (made for a venue). It is shown as "Catering Trays & Platters". Confirm the venue name should stay off the site, that these trays are offered to all clients, and how many people each tray serves.',
        sources: [
          'Marcos Cottage Menu.jpg (Apr 15, 2021): "Riverside Cottage Menu", with prices. Shown.',
          'Marcos Menus Cottage.jpg (Apr 12, 2021): earlier "Marco\'s Menu, Riverside Cottages", no prices. Lists "Lasagna & Cannelloni Trays" together and has no Garden Salad or Stuffed Chicken. Not shown.',
        ],
        groups: [
          {
            photos: [{ image: IMG.seafoodSaladTray }, { image: IMG.seafoodTrays }],
            items: [
              {
                name: 'Charcuterie Board & Bites',
                description:
                  'A classic charcuterie-styled board along with small appetizers such as mini mac and cheese, rice balls, cod cakes, smoked salmon, caprese and carpaccio.',
                prices: [p(null, 'Board', '$75'), p(null, 'Letter M Box', '$95')],
                flag: 'Board $75 / Letter M Box $95 conflicts with Boujee Boards & Boxes (Letter Box, 3 to 5 people, $75) and the Mother\'s Day promo (12-inch box $75, 20-inch box $85). Which prices are current?',
              },
              { name: 'Lasagna Tray', description: 'A classic meat and cheese layered lasagna.', prices: [p('$90')] },
              { name: 'Cannelloni Tray', description: 'Cannelloni stuffed with ricotta cheese and spinach.', prices: [p('$48')] },
              { name: 'Garden Salad', description: 'Cucumbers, tomato, onion and bocconcini.', prices: [p('$30')] },
              { name: 'Stuffed Chicken', description: 'Chicken stuffed with ricotta and spinach.', prices: [p('$64')] },
              { name: 'Grilled Vegetable Platter', description: 'Grilled zucchini, eggplant and roasted red peppers.', prices: [p('$30')] },
            ],
          },
        ],
      },
      {
        id: 'lasagna',
        title: "Marco's Homemade Lasagna",
        description: 'Made with ground beef, mozzarella, parmesan cheese, tomato sauce and béchamel.',
        status: 'current',
        ctaLabel: 'Order lasagna',
        sources: ['Lasagna Menu.jpg (Feb 16, 2021).'],
        groups: [
          {
            items: [
              { name: 'One Serving', prices: [p('$12')] },
              { name: 'Half Tray', description: 'Feeds four to six.', prices: [p('$45')] },
              { name: 'Full Tray', description: 'Feeds twelve to fifteen.', prices: [p('$90')] },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------ PRIVATE DINING */
  {
    id: 'private-dining',
    label: 'Private Dining',
    menus: [
      {
        id: 'fine-dining',
        title: 'Fine Dining',
        priceLine: '$85 plus staffing',
        image: IMG.platedRavioli,
        imagePosition: 'object-center',
        status: 'current',
        ctaLabel: 'Inquire about fine dining',
        flag: 'The menu states "$85 plus staffing". Confirm whether $85 is per person and how staffing is charged.',
        sources: ['Fine Dining Menu.jpg, Fine Dining Menu 2.jpg, Fine Dining Menu 3.jpg (Nov 29, 2020): pages 1 to 3 of one menu.'],
        groups: [
          {
            title: "Hors d'Oeuvres",
            items: [
              { name: 'Deviled Egg', description: 'Crab, celery, pear.' },
              { name: 'Garbanzo', description: 'Peppers, artichokes, spinach, lemon.' },
              { name: 'Duck Confit Bellini', description: 'Berry gastrique, crispy onions.' },
              { name: 'Shrimp Nacho Tartlet', description: 'Cream cheese, cheddar cheese, avocado.' },
              { name: 'Soft Pinwheel of Brie', description: 'Brie cheese, roasted mushrooms, crispy spinach.' },
            ],
          },
          {
            title: 'Table',
            items: [
              { name: 'Charcuterie', description: 'Local and imported cured meats.' },
              { name: 'Cheese', description: 'Four types of imported cheese, crackers, dried fruit, nuts, honey.' },
              { name: 'Focaccia', description: 'Tomato mozzarella, mushroom goat cheese, rosemary and oregano.' },
            ],
          },
          {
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
            title: 'Pasta',
            subtitle: 'Choose one',
            items: [
              { name: 'Gnocchi', description: 'Duck confit, winter succotash, duck jus.' },
              { name: 'Handmade Agnolotti', description: 'Lobster, crab, velouté.' },
              { name: 'Risotto', description: 'Wild mushroom, mascarpone, truffle oil.' },
            ],
          },
          {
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
            title: 'Dessert',
            subtitle: 'Choose one',
            items: [
              { name: 'Mini Tiramisu', description: 'Mascarpone, savoyard cookies, espresso.' },
              { name: 'Mini Cheesecakes', description: 'Nutella or pecan.' },
              { name: 'Warm Apple Crisp', description: 'Crumble, oats, cinnamon.' },
              { name: 'Chocolate Mousse', description: 'Rich dark chocolate.' },
            ],
          },
        ],
      },
      {
        id: 'dinner',
        title: 'Boujee Dinner Menu',
        image: IMG.burrata,
        imagePosition: 'object-[50%_70%]',
        status: 'current',
        ctaLabel: 'Inquire about this dinner',
        flag: 'No price appears on any version of this menu. Confirm the price, and that this version (Boujee Ravioli, with desserts) is the current one.',
        sources: [
          'Boujee Dinner Menu 2 copy.jpg (Feb 22, 2024): Boujee Ravioli or Mushroom Tagliatelle, with three desserts. Shown.',
          'Boujee Dinner Menu 2.jpg (Feb 21, 2024): earlier version. Main course is "Gnocchi Bolognese or Mushroom Tagliatelle" (ricotta gnocchi in a red wine meat sauce, or egg pasta baked with panko and parmesan-crusted oyster mushrooms); the dessert section is empty. Not shown.',
        ],
        groups: [
          {
            title: 'Starters',
            items: [
              {
                name: 'Seafood Chowder',
                description: 'A luscious medley of shrimps, scallops, white fish, smoked bacon, baby corn and potatoes bathed in a velvety velouté.',
              },
              {
                name: 'Burrata Salad',
                description:
                  'Savour the freshness of vine-bursted cherry tomatoes, balsamic-glazed arugula and sea-salted burrata, a symphony of flavours that will delight your palate.',
              },
            ],
          },
          {
            title: 'Main Course',
            items: [
              {
                name: 'Boujee Ravioli or Mushroom Tagliatelle',
                description:
                  'Choose between unique, artistically handcrafted ravioli stuffed with ricotta and spinach in a rose sauce adorned with parmesan shavings, or indulge in hand-rolled fresh egg pasta sautéed with oyster mushrooms and drizzled with a truffle cream sauce.',
              },
              {
                name: 'Tenderloin & Shrimps',
                description:
                  'A 6 oz pan-seared beef tenderloin accompanied by garlic-sautéed shrimps, served alongside a decadent potato pavé and perfectly roasted vegetables.',
              },
            ],
          },
          {
            title: 'Dessert',
            items: [
              { name: 'Vanilla Tart', description: 'Vanilla tart shell filled with raspberry coulis and topped with a dark chocolate ganache.' },
              { name: 'Milk Chocolate Mousse', description: 'Milk chocolate mousse bomb with a fig gelée centre.' },
              { name: 'Panna Cotta', description: 'Pistachio crumble, with frutti di bosco and lemon panna cotta.' },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------- PASTA & ITALIAN SPECIALTIES */
  {
    id: 'pasta',
    label: 'Pasta & Italian Specialties',
    menus: [
      {
        id: 'a-la-carte',
        title: 'À La Carte',
        image: IMG.ravioliTrio,
        imagePosition: 'object-center',
        status: 'current',
        ctaLabel: 'Inquire about an order',
        flag: 'Charcuterie Boards at $12 per person: reconcile with Boujee Boards & Boxes ($30 / $50) and the Grazing Table charcuterie platter ($55).',
        sources: ['Boujee Dinner Menu 2 copy 2.jpg (Nov 19, 2024): titled "the Menu".'],
        groups: [
          {
            title: 'Boujee Bites',
            items: [
              {
                name: 'Charcuterie Boards',
                description:
                  'Cured meats and artisanal cheeses, along with an assortment of Mediterranean olives and pickled delights. Rustic breads and crackers with crunchy nuts and dried fruits.',
                prices: [p('$12', 'Per person')],
              },
              {
                name: 'Arancini',
                description: 'Choose between Classic, Traditional Stuffed, Alla Vodka, Big Mac, Poutine or Mac & Cheese.',
                prices: [p('$3.50', 'Each')],
              },
            ],
          },
          {
            title: 'Main Course',
            items: [
              {
                name: 'Boujee Handmade Ravioli',
                description:
                  'Choose between unique, artistically handcrafted ravioli stuffed with ricotta and spinach in a rose sauce adorned with parmesan shavings, or indulge in hand-rolled fresh egg pasta sautéed with oyster mushrooms and drizzled with a truffle cream sauce.',
                prices: [p('$12', 'Per person')],
              },
              {
                name: 'The Hand-Crafted Fettuccine',
                description: 'Choose between unique natural flavours and intricate designs, matched with a sauce that you desire.',
                prices: [p('$12', 'Per person')],
              },
            ],
          },
          {
            title: 'Preserves',
            items: [
              { name: 'Homemade Olives', description: 'Hand-cracked Calabrese green olives, marinated in fennel, garlic and oregano.', prices: [p('$10')] },
              { name: 'Caponata', description: 'Fried eggplant, peppers, mushrooms, onions, tomatoes.', prices: [p('$12')] },
              {
                name: 'Homemade Sauce',
                description: 'Choose between tomato sauce, alla vodka, alfredo and bolognese.',
                prices: [p(null, undefined, '$16')],
                flag: 'This menu lists Homemade Sauce at $16. Soups & Sauces lists jars at $10 small / $12 to $15 large, and Fresh Pasta & Sauce lists tomato sauce at $6 / $12. Which prices are current?',
              },
            ],
          },
        ],
      },
      {
        id: 'fresh-pasta',
        title: 'Fresh Pasta & Sauce',
        image: IMG.ravioli,
        imagePosition: 'object-center',
        status: 'current',
        ctaLabel: 'Order fresh pasta',
        flag: 'These $6 prices look low next to the $12 per person on the À La Carte menu. Confirm they are current. The source is headed "Marco Runco"; confirm whether the chef\'s full name may be published.',
        sources: ['Marocs Fresh Pasta - ONE SAUCE.jpg (Jan 27, 2021): titled "Marco Runco, Fresh Pasta & Sauce".'],
        groups: [
          {
            title: 'Pasta',
            items: [
              { name: 'Traditional Spaghetti', description: 'Two servings, 350 g.', prices: [p('$6')] },
              { name: 'Traditional Fettuccine', description: 'Two servings, 350 g.', prices: [p('$6')] },
              { name: 'Gnocchi with Ricotta', description: 'One serving, 150 g.', prices: [p('$6')] },
              { name: 'Ravioli with Ricotta & Spinach', description: 'One serving, 6 large or 10 small.', prices: [p('$6')] },
            ],
          },
          {
            title: 'Sauce',
            items: [
              {
                name: 'Homemade Tomato Sauce',
                prices: [p(null, 'Small jar', '$6'), p('$12', 'Large jar')],
                flag: 'Small jar is $6 here but $10 on Soups & Sauces. Which is current?',
              },
            ],
          },
        ],
      },
      {
        id: 'pasta-per-bambini',
        title: 'Pasta per Bambini',
        description: 'Beets, squash, sweet potato, broccoli, spinach.',
        status: 'current',
        ctaLabel: 'Order pasta per bambini',
        sources: ['Pastaperbambini2.jpg (Feb 15, 2021). "Pastaperbambini2 copy.jpg" is an identical copy.'],
        groups: [
          {
            items: [{ name: 'Six Pieces', description: 'Cheese or beef filling.', prices: [p('$6')] }],
          },
        ],
      },
      {
        id: 'soups-sauces',
        title: 'Soups & Sauces',
        image: IMG.chowder,
        imagePosition: 'object-[50%_45%]',
        status: 'current',
        ctaLabel: 'Order soups & sauces',
        sources: ["Soup & Sauce.jpg (Feb 16, 2021): titled \"Marco's Soups & Sauces\"."],
        groups: [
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
            title: 'Sauces',
            subtitle: 'Small jar · large jar',
            items: [
              {
                name: 'Classic Tomato Sauce',
                prices: [p(null, 'Small', '$10'), p('$12', 'Large')],
                flag: 'Small jar is $10 here but $6 on Fresh Pasta & Sauce. Which is current?',
              },
              { name: 'Alfredo Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')] },
              { name: 'Bolognese Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')] },
            ],
          },
        ],
      },
      {
        id: 'boujee-ball',
        title: 'The Boujee Ball',
        priceLine: '$3.50 each',
        image: IMG.poutineBall,
        imagePosition: 'object-[50%_45%]',
        status: 'current',
        ctaLabel: 'Order rice balls',
        sources: [
          'The Boujee ball Menu .jpg (Nov 19, 2024): "Rice Balls are $3.50 each". Shown.',
          "Riceball menu.jpg (Apr 22, 2021): older \"Marco's Italian Rice Balls\" flyer. Large $2.50, small $1.00; handmade with homemade tomato sauce, rice, cheese and peas. Not shown.",
        ],
        groups: [
          {
            title: 'Americano',
            items: [
              {
                name: 'The Boujee Big Mac',
                description:
                  'A classic American cheeseburger rice ball served with mac sauce. This rice ball is full of minced meat, cheddar cheese, diced onions and a hint of pickle juice.',
              },
              {
                name: 'Mac & Cheese',
                description: 'A cheese explosion with shredded mozzarella, grated cheddar cheese, a sprinkle of parmesan, and béchamel.',
              },
            ],
          },
          {
            title: 'Italiano',
            items: [
              { name: 'The Classic', description: 'San Marzano tomatoes, parmigiano and grated mozzarella.' },
              { name: 'Arancini alla Vodka', description: 'Crispy pancetta, San Marzano tomatoes, alfredo sauce, parmigiano and grated mozzarella.' },
              {
                name: 'Traditional Stuffed Arancini',
                description: 'San Marzano tomatoes, parmigiano and grated mozzarella, stuffed with peas and ground beef.',
              },
            ],
          },
          {
            title: 'Canadese',
            items: [
              {
                name: 'Poutine Rice Balls',
                description: 'A classic Canadian delicacy! This rice ball is made with chicken gravy, Canadian cheese curds and mozzarella.',
              },
            ],
          },
        ],
      },
      {
        id: 'meatballs',
        title: "Marco's Meatballs",
        description: 'Made with ground beef, parmesan, bread crumbs, garlic and parsley.',
        status: 'current',
        ctaLabel: 'Order meatballs',
        sources: ['Meatball Menu.jpg (Mar 3, 2021).'],
        groups: [
          {
            items: [
              { name: 'Mini Meatballs', prices: [p('$15', '35 pieces')] },
              { name: 'Regular Meatballs', prices: [p('$20', '20 pieces')] },
              { name: 'Stuffed Meatballs', description: 'With mozzarella.', prices: [p('$2.50', 'Each')] },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------- GRAZING, BOARDS & BITES */
  {
    id: 'grazing-bites',
    label: 'Grazing, Boards & Bites',
    menus: [
      {
        id: 'grazing-table',
        title: 'Grazing Table Menu',
        details: ['Feeds six people'],
        image: IMG.boardsTable,
        imagePosition: 'object-center',
        photos: [{ image: IMG.christmasBuffetBowls }, { image: IMG.christmasBuffetTable }, { image: IMG.christmasBuffetCups }],
        status: 'current',
        ctaLabel: 'Request a grazing table quote',
        sources: ['Grazing Menu 1.jpg and Grazing Menu 2.jpg (Nov 24, 2020): pages 1 and 2 of one menu.'],
        groups: [
          {
            title: "Hors d'Oeuvres",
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
      {
        id: 'boujee-bites',
        title: "Marco's Boujee Bites",
        priceLine: '$25 per person',
        details: ['Minimum 4 people', '2 bites per person'],
        image: IMG.boardBites,
        imagePosition: 'object-[50%_40%]',
        status: 'current',
        ctaLabel: 'Order Boujee Bites',
        sources: ['Boujee Bites Menu.jpg (Feb 27, 2021).'],
        groups: [
          {
            items: [
              { name: 'Mac & Cheese', description: 'Deep-fried breaded ravioli stuffed with meat and cheese, alfredo sauce, cheddar chip.' },
              { name: 'Tuna Tartare', description: 'Marinated yellowfin tuna topped with an orange segment, taro root.' },
              { name: 'Carpaccio', description: 'Fried cipollini onion, lemon-marinated beef, parmesan, capers, balsamic pearls.' },
              { name: 'Caprese', description: 'Stuffed cherry tomatoes with bocconcini, basil, balsamic.' },
              { name: 'Smoked Salmon', description: 'Crostini, Atlantic smoked salmon, green goddess dressing, fried onion, roe.' },
            ],
          },
        ],
      },
      {
        id: 'boards-boxes',
        title: 'Boujee Boards & Boxes',
        image: IMG.board,
        imagePosition: 'object-[50%_35%]',
        status: 'current',
        ctaLabel: 'Order a board or box',
        sources: ['Boujee Boxes & Boards.jpg (Apr 1, 2021).'],
        groups: [
          {
            items: [
              { name: 'Classic Charcuterie Board', prices: [p('$30', 'Small, 1 to 2 people'), p('$50', 'Medium, 3 to 5 people')] },
              { name: 'Boujee Bites Board', description: 'With board, add $40.', prices: [p('$85', 'Medium, 3 to 5 people')] },
              {
                name: 'Boujee Letter Box',
                prices: [p('$75', '3 to 5 people')],
                flag: 'The Riverside Cottage menu lists a "Letter M Box" at $95, and the Mother\'s Day promo lists a 20-inch box at $85. Confirm which prices apply.',
              },
              { name: 'Boujee Buffet', description: "Hors d'oeuvres, platters and desserts.", prices: [p('$190', '3 to 6 people')] },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------- SEASONAL & SPECIAL OCCASIONS */
  {
    id: 'seasonal',
    label: 'Seasonal & Special Occasions',
    menus: [
      {
        id: 'christmas',
        title: 'A Christmas Feast',
        description: 'Holiday drop-off and delivery catering.',
        details: ['Small serves 7 to 9 · Large serves 12 to 15', 'Entrées & sides: 6 or 12 large portions'],
        image: IMG.christmasBuffetTable,
        imagePosition: 'object-[50%_55%]',
        accent: 'christmas',
        status: 'current',
        ctaLabel: 'Order the Christmas menu',
        flag: 'Prices are exactly as printed. Confirm the order deadline, delivery area and fees. Several prices differ from the year-round menus (for example lasagna, arancini and soups); confirm these holiday prices are correct.',
        sources: [
          'Screenshot 2026-12-06 at 3.06.47 PM.png, 3.06.52 PM.png, 3.06.57 PM.png (added Dec 6, 2026): three pages of "Boujee Foods, A Christmas Feast".',
        ],
        groups: [
          {
            title: 'Antipasto & Appetizers',
            subtitle: 'Small · Large',
            items: [
              { name: 'Italian Antipasto Platter', description: 'Italian cured meats, artisan cheeses, marinated olives and grilled vegetables.', prices: [p('$117', 'Small'), p('$195', 'Large')] },
              { name: 'Premium Charcuterie & Cheese', description: 'Imported cured meats, specialty cheeses, dried fruits, nuts, preserves and crackers.', prices: [p('$145', 'Small'), p('$260', 'Large')] },
              { name: 'Artisan Focaccia', description: '12-inch, 8 slices. Freshly baked Italian focaccia; plain or with cheese.', prices: [p('$18', 'Small'), p('$25', 'Large')] },
              { name: 'Traditional Arancini', description: 'Crispy risotto balls served with San Marzano tomato sauce.', prices: [p('$67', 'Small'), p('$122', 'Large')] },
              { name: 'Mediterranean Seafood Salad', description: 'Marinated seafood, fresh herbs, lemon and extra virgin olive oil.', prices: [p('$110', 'Small'), p('$200', 'Large')] },
              { name: 'Jumbo Shrimp Cocktail', description: 'Chilled jumbo shrimp served with classic cocktail sauce.', prices: [p('$75', '12 pcs'), p('$150', '24 pcs')] },
            ],
          },
          {
            title: 'Soups & Salads',
            subtitle: 'Small · Large',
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
            title: 'Pasta & Italian Specialties',
            subtitle: 'Small · Large',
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
            title: 'Christmas Roasts & Entrées',
            subtitle: '6 or 12 portions',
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
            title: 'Holiday Contorni',
            subtitle: '6 or 12 portions',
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
            title: 'Christmas Dolci',
            subtitle: 'Small · Large',
            items: [
              {
                name: 'Assorted Christmas Desserts',
                description: 'A festive selection of mini cannoli, tiramisu, cheesecakes, chocolate mousse and traditional Italian pastries.',
                prices: [p('$85', 'Small'), p('$155', 'Large')],
              },
            ],
          },
        ],
      },
      {
        id: 'christmas-seafood',
        title: 'Christmas Seafood Platters',
        accent: 'christmas',
        status: 'current',
        draft: true,
        ctaLabel: 'Ask about seafood platters',
        flag: 'Hidden from the public site until confirmed. This sheet was added on Dec 6, 2026 with the Christmas Feast pages but has no title and a different design. Confirm it is a Boujee Foods offering, its title, and that the prices are current.',
        sources: ['Screenshot 2026-12-06 at 3.07.03 PM.png (added Dec 6, 2026): untitled seafood platter sheet with Christmas decoration.'],
        groups: [
          {
            items: [
              {
                name: 'Deluxe Seafood Platter',
                description:
                  'An assortment of seafood including large tiger shrimp, sea scallops, calamari/squid, fresh PEI mussels, lobster tails, Atlantic king crab and stuffed clams, prepared in a white wine garlic tomato sauce. All deluxe seafood platters are 70% cooked and come with finishing instructions.',
                prices: [p('$162.50', 'Small tray'), p('$325', 'Large tray')],
              },
              { name: 'Fried Calamari Platter', prices: [p('$90', 'Small tray'), p('$180', 'Large tray')] },
              { name: 'Fried Calamari & Shrimp Platter', prices: [p('$110', 'Small tray'), p('$230', 'Large tray')] },
              { name: 'Fried Shrimp Platter', description: 'Only available in a small tray.', prices: [p('$75', 'Small tray')] },
              {
                name: 'Antipasto di Mare',
                description:
                  'Cold seafood platter including shrimp, calamari, scallops and crab, marinated with lemon, butter, parsley, carrots, celery, onion and extra virgin olive oil. Only available in small trays.',
                prices: [p('$125', 'Small tray')],
              },
              {
                name: 'Mussels',
                description: 'Prepared in your choice of white wine tomato sauce or white wine garlic sauce. Only available in small trays.',
                prices: [p('$108', 'Small tray')],
              },
            ],
          },
        ],
      },
      {
        id: 'valentines',
        title: "Valentine's Day",
        image: IMG.heartBox,
        imagePosition: 'object-[50%_45%]',
        accent: 'valentine',
        status: 'past',
        ctaLabel: 'Ask about Valentine’s Day',
        flag: 'Past promotion (the flyer says to order before February 12). Prices are kept but not shown. Confirm whether this menu will be offered again and at what prices. Two flyers describe the $30 pasta for two differently (alfredo or rose sauce, vs. alfredo, tomato or rose); both are listed.',
        sources: [
          "Heart Shaped Pasta V-Day Menu 3.jpg (Jan 9, 2022): \"Valentine's Day Specials\" (box, pasta for two, rice balls, soups).",
          "Heart Shaped Pasta V-Day Menu 2.jpg (Jan 9, 2022): \"Valentine's Day Pasta Specials\", Dinner for Two $30.",
          "Marco's Valentines Day .jpg (Jan 25, 2021): \"Valentine's Day Special\", Heart Shaped Ravioli $8.",
        ],
        groups: [
          {
            items: [
              { name: 'Heart Charcuterie Box', description: 'Feeds 2 to 3.', prices: [p('$45')] },
              { name: 'Heart-Shaped Ravioli or Pink Gnocchi', description: 'With a jar of alfredo or rose sauce, for two.', prices: [p('$30')] },
              {
                name: 'Dinner for Two',
                description: 'Pink ricotta gnocchi or spinach and cheese ravioli served for two, with alfredo, tomato or rose sauce.',
                prices: [p('$30')],
              },
              { name: 'Heart-Shaped Ravioli', description: '8 pieces per serving.', prices: [p('$8')] },
              { name: 'Rice Balls', prices: [p('$2', 'Each')] },
              { name: 'Butternut Squash Soup', description: 'Large jar.', prices: [p('$12')] },
              { name: 'Seafood Chowder', description: 'Large jar.', prices: [p('$15')] },
            ],
          },
        ],
      },
      {
        id: 'mothers-day',
        title: "Mother's Day",
        accent: 'floral',
        status: 'past',
        ctaLabel: 'Ask about Mother’s Day',
        flag: 'Past promotion. Prices are kept but not shown. Confirm whether this menu will be offered again and at what prices.',
        sources: [
          "Mothers Day Pasta Menu.jpg (Apr 21, 2021): \"Marco's Mother's Day Specials\".",
          '0E9A5769 copy.jpg (Apr 5, 2021): "Mother\'s Day Promo", letter M boxes.',
        ],
        groups: [
          {
            title: 'Pasta Specials',
            items: [
              { name: 'Pink Farfalle Pasta', description: '125 g.', prices: [p('$8')] },
              { name: 'Pink Gnocchi', description: '150 g.', prices: [p('$8')] },
              { name: 'Vodka Sauce & Alfredo Sauce', prices: [p('$10', 'Small'), p('$15', 'Large')] },
              { name: 'Dinner for Two', description: 'Two orders of pasta, sauce and flowers.', prices: [p('$35')] },
            ],
          },
          {
            title: 'Letter M Boxes',
            items: [
              { name: '20-Inch Box', description: 'Feeds 6 to 8.', prices: [p('$85')] },
              { name: '12-Inch Box', description: 'Feeds 3 to 5.', prices: [p('$75')] },
            ],
          },
        ],
      },
      {
        id: 'specials',
        title: "Marco's Specials",
        status: 'past',
        ctaLabel: 'Ask about specials',
        flag: 'Both are past specials. Prices are kept but not shown. The soup flyer showed a one-week price of $13 / $9 (regular $15 / $10). Confirm whether either is still offered.',
        sources: [
          "Rigg Meatball and Sauce Special .jpg (Mar 4, 2021): \"Marco's March Special\".",
          "Bacon & Potato Soup Special.jpg (Mar 9, 2021): \"Marco's Special, Bacon, Potato & Toro Root Soup\".",
        ],
        groups: [
          {
            items: [
              { name: 'March Special', description: 'Rigatoni (300 g), 6 regular meatballs and tomato sauce (500 ml).', prices: [p('$20')] },
              { name: 'Bacon, Potato & Taro Root Soup', prices: [p('$10', 'Small'), p('$15', 'Large')] },
            ],
          },
        ],
      },
    ],
  },
]
