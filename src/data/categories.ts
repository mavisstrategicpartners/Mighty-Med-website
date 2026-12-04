export type Product = {
  name: string
  code?: string
  description?: string
  image?: string
  tags?: string[]
}

export type Category = {
  slug: string
  name: string
  shortName: string
  color: string // tailwind color token suffix, e.g. 'mm-pink'
  summary: string
  heroImage: string
  products: Product[]
  note?: string
}

const img = (name: string) => `/images/products/${name}`

export const categories: Category[] = [
  {
    slug: 'brushware',
    name: 'Brushware',
    shortName: 'Brushware',
    color: 'mm-pink',
    summary:
      'Brooms, mops, brushes, dusters, dustpans, squeegees and window cleaning tools for every surface and industry.',
    heroImage: '/images/hero/brushware.jpg',
    products: [
      {
        name: 'Platform Broom (Hard & Soft)',
        code: 'BPLHARD460 / BPLSOFT460',
        description:
          'Complete broom for sweeping large areas. Hard bristle for rough surfaces such as paving and cement; soft bristle for halls and factory floors. Available in 450mm and 600mm.',
        image: img('platform-brooms.jpg'),
      },
      {
        name: 'Household Broom, Angle Style',
        description:
          'Soft flagged synthetic fibre broom for sweeping smooth surfaces such as kitchen and household floors. Available in assorted colours.',
        image: img('angle-broom-green.jpg'),
      },
      {
        name: 'Angle Broom, Grey Head',
        description: 'Durable synthetic-bristle angle broom with a long wooden handle, suited to everyday household and light commercial sweeping.',
        image: img('angle-broom-grey.jpg'),
      },
      {
        name: 'Deck Scrub',
        code: 'BDECKSC',
        description: 'Used as a floor and deck scrub, fitted with a wooden handle and metal wire stay for heavier scrubbing jobs.',
        image: img('deck-scrub.jpg'),
      },
      {
        name: 'S-Shape Scrub Brush',
        code: 'BSBRUCSN / BSCBRS',
        description: 'Wooden or plastic backed scrubbing brush, medium stiff bristle, available in assorted colours.',
        image: img('scrub-brush-natural.jpg'),
      },
      {
        name: 'Scrub Brush, Coloured Bristle',
        description: 'Wooden-backed scrubbing brush with coloured synthetic bristle for general household and industrial scrubbing.',
        image: img('scrub-brush-green.jpg'),
      },
      {
        name: 'Chubby Scrub Brush',
        code: 'BSCRBRCH',
        description: 'Wooden-backed scrubbing brush, medium stiff, available in assorted colours.',
        image: img('chubby-scrub-brush.jpg'),
      },
      {
        name: 'Scrubbing Brush, Teal',
        description: 'Compact wooden-backed scrub brush suited to kitchens, bathrooms and general household cleaning.',
        image: img('scrub-brush-teal.jpg'),
      },
      {
        name: 'Scrubbing Brush, Natural Bristle',
        description: 'Wooden-backed scrubbing brush with natural-tone synthetic bristle for everyday cleaning tasks.',
        image: img('scrub-brush-cream.jpg'),
      },
      {
        name: 'Hygiene Dustpan Set',
        code: 'B40013 / BDUSTPSET',
        description: 'Colour-coded dustpan and brush combo — a simple, effective way to pick up small pieces of paper, dirt and dust. Available in red, blue, green, yellow and white.',
        image: img('dustpan-set-assorted.jpg'),
      },
      {
        name: 'Dustpan Set, Red',
        code: 'BDUSTPSET',
        description: 'Plastic dustpan and brush set for everyday household and office cleaning.',
        image: img('dustpan-red.jpg'),
      },
      {
        name: 'Household Broom, Deluxe',
        code: 'BHHBRDELUX',
        description: 'Soft flagged bristle broom with a threaded metal grip and screw-in, plastic-coated metal handle. Available in assorted colours.',
        image: img('household-broom-black.jpg'),
      },
      {
        name: 'Garden Rake',
        code: 'BRDELTA / BRDELTAL',
        description: 'Complete plastic delta rake, available in standard and large sizes, for leaves and garden debris.',
        image: img('garden-rake.jpg'),
      },
      {
        name: 'Gutter Sweeper',
        code: 'BPLHARD305',
        description: 'Complete broom built for sweeping rough surfaces such as tarmac and gutters.',
        image: img('gutter-sweeper.jpg'),
      },
      {
        name: 'Car Window Squeegee',
        code: 'BCARWIND',
        description: 'All-plastic squeegee used to clean car windscreens and windows.',
        image: img('window-squeegee-blue.jpg'),
      },
      {
        name: 'Floor Squeegee, Metal Frame',
        code: 'BSQEEG450 / BSQEEG600',
        description: 'All-metal frame floor squeegee with metal handle, available in 450mm and 600mm.',
        image: img('floor-squeegee-metal-1.jpg'),
      },
      {
        name: 'Feather Duster, Long Handle',
        code: 'BFEATHLO',
        description: 'Long wooden-handled feather duster for reaching high and hard-to-reach areas.',
        image: img('feather-duster-long.jpg'),
      },
      {
        name: 'Feather Duster Set',
        code: 'BFEATHSYN',
        description: 'Synthetic and feather dusters with 1.5m metal handles for dusting near and far-to-reach areas.',
        image: img('feather-duster-set.jpg'),
      },
      {
        name: 'Toilet Brush Set',
        code: 'BTOILBRSET',
        description: 'All-plastic toilet brush and holder set, available in assorted colours.',
        image: img('toilet-brush-set.jpg'),
      },
      {
        name: 'Scrub Brush with Handle, Assorted',
        code: 'BANISOFT',
        description: 'Scrub and banister brushes with handles in assorted colours for general cleaning tasks.',
        image: img('scrub-brushes-handle-set1.jpg'),
      },
      {
        name: 'Wet Mop Head',
        code: 'BWETMOP200 / BWETMOP400',
        description: 'Round mop head with metal socket and wooden handle. Available in medium (200g) and jumbo industrial (400g) sizes.',
        image: img('wet-mop-head.jpg'),
      },
      {
        name: 'Dust Cloth, Yellow',
        code: 'CSCYELDUST',
        description: 'Yellow dust cloth for dusting, wiping and polishing.',
        image: img('dust-cloth-yellow.jpg'),
      },
    ],
  },
  {
    slug: 'chemical',
    name: 'Chemicals',
    shortName: 'Chemicals',
    color: 'mm-red',
    summary:
      'A full range of cleaning chemicals for bathrooms, kitchens, floors, laundry, automotive care, disinfection and personal hygiene.',
    heroImage: '/images/hero/chemical.jpg',
    products: [
      {
        name: 'carpetpro',
        description: 'A liquid with a unique aroma that helps fight bad odour, formulated with corrosion inhibitors. Available in 1L, 5L & 25L. Areas of application: automotive.',
        image: img('chem-carpetpro.jpg'),
      },
      {
        name: 'carpro',
        description: 'Contains powerful soil-removing agents to effectively remove road dirt and film, leaving a clean, shiny surface when rinsed. Available in 1L, 5L & 25L. Areas of application: automotive.',
        image: img('chem-carpro.jpg'),
      },
      {
        name: 'pinegel',
        description: 'A concentrated gel cleaner containing pine oil with excellent cleaning properties on light oils and restroom dirt, leaving a fresh pine fragrance. Available in 1L, 5L & 25L. Areas of application: bathroom, disinfectant, floor, general.',
        image: img('chem-pinegel.jpg'),
      },
      {
        name: 'cuddlysoft',
        description: 'Eliminates static cling from permanent press garments, nylon, polyester and acrylic, leaving clothes soft and fragrant. Available in 1L, 5L & 25L. Areas of application: laundry.',
        image: img('chem-cuddlysoft.jpg'),
      },
      {
        name: 'citrobrite',
        description: 'A super-concentrated citrus-based detergent with fully biodegradable detergents and water conditioners. Neutral pH with a pleasant orange fragrance. Available in 1L, 5L & 25L. Areas of application: kitchen, general cleaner.',
        image: img('chem-citrobrite.jpg'),
      },
      {
        name: 'Air Fresh',
        description: 'Freshens and quickly dispels unpleasant odours, leaving a long-lasting fragrance. Available in 1L, 5L & 25L in Lemon, Cherry, Rainbird, Baby Powder and Lavender.',
        image: img('chem-airfresh.jpg'),
      },
      {
        name: 'Plus Mop',
        description: 'Removes soil, black heel marks and scuff from vinyl, rubber, linoleum and terrazzo tiles, leaving surfaces shiny and neat. Available in 1L, 5L & 25L. Areas of application: floor.',
        image: img('chem-plusmop.jpg'),
      },
      {
        name: 'Deocid',
        description: 'A highly concentrated acidic tile cleaner with a pleasant fragrance. Mild on the skin and safe for ceramic tiles. Available in 1L, 5L & 25L. Areas of application: bathroom, floor.',
        image: img('chem-deocid.jpg'),
      },
      {
        name: 'progrit',
        description: 'A grit hand cleaner with antiseptic properties, emollient and effective on severe soiling from industrial grime, oil and grease. Available in 1L & 5L. Areas of application: automotive.',
        image: img('chem-progrit.jpg'),
      },
      {
        name: 'sanbax',
        description: 'A SANS1853-certified sanitiser for food storage and production areas, hard surfaces and shipping containers, eliminating bacteria that causes unpleasant odours. Available in 1L, 5L & 25L. Areas of application: disinfectant, kitchen.',
        image: img('chem-sanbax.jpg'),
      },
      {
        name: 'Caustic Soda Flakes',
        description: 'A white, crystalline substance with excellent degreasing qualities, used to break down grease and fat that cause blocked drains. Available in 1L & 5L.',
        image: img('chem-caustic-soda.jpg'),
      },
      {
        name: 'mzyme-l',
        description: 'A liquid bio-enzymatic cleaner and odour digester. Available in 1L & 5L. Areas of application: kitchen.',
        image: img('chem-mzyme-l.jpg'),
      },
      {
        name: 'Deo Blocks / Deo Tablets',
        description: 'Deodorising blocks and tablets for drains and sanitary areas. Available in 200g blocks and 1kg/5kg tablet tubs. Areas of application: air freshener.',
        image: img('chem-deo-blocks.jpg'),
      },
      {
        name: 'microbax',
        description: 'A powerful chlorine disinfectant and detergent powder, recommended for medium- and high-risk areas such as hospitals, restaurants and laundries. Available in 1L & 5L. Areas of application: bathroom, disinfectant, general cleaning, laundry.',
        image: img('chem-microbax-1.jpg'),
      },
      {
        name: 'C-Gel',
        description: 'A concentrated gel cleaner containing citrus oil with excellent cleaning properties on light oils and restroom dirt, leaving a fresh citrus fragrance. Available in 1L, 5L & 25L. Areas of application: bathroom, floor, general.',
        image: img('chem-c-gel-1.jpg'),
      },
      {
        name: 'rustpro',
        description: 'A clear liquid with an acidic odour, containing highly acidic agents that are effective rust removers while also containing corrosion inhibitors. Available in 5L. Areas of application: automotive.',
        image: img('chem-rustpro-1.jpg'),
      },
      {
        name: 'steelpro',
        description: 'An outstanding cleaner, polish and brightener that removes oil, grease, finger marks and general grime from stainless steel, leaving a satin gloss finish. Available in 1L & 5L. Areas of application: automotive.',
        image: img('chem-steelpro.jpg'),
      },
      {
        name: 'Grill o Clean',
        description: 'A caustic liquid detergent for stripping built-up carbon deposits, fat, oil and grease. Available in 1L, 5L & 25L. Areas of application: kitchen.',
        image: img('chem-grill-o-clean.jpg'),
      },
      {
        name: 'freshpro',
        description: 'Economically eliminates unwanted odours in bathrooms, toilets and change rooms, leaving a long-lasting pleasant fragrance. Available in 1L & 5L. Areas of application: air freshener.',
        image: img('chem-freshpro.jpg'),
      },
      {
        name: 'mobax',
        description: 'An eco-friendly product that kills and removes mould in showers, kitchens, ceilings, walls and roofs. Available in 1L (with trigger) & 5L. Areas of application: bathroom, kitchen.',
        image: img('chem-mobax.jpg'),
      },
      {
        name: 'glasspro',
        description: 'A superior concentrated cleaner formulated to clean, brighten and polish glass surfaces without streaking. Available in 1L, 5L & 25L. Areas of application: bathroom, window cleaner.',
        image: img('chem-glasspro.jpg'),
      },
      {
        name: 'Lime Away',
        description: 'Used to remove lime scale deposits caused by an excessive concentration of minerals in water. Available in 1L & 5L. Areas of application: bathroom.',
        image: img('chem-lime-away.jpg'),
      },
      {
        name: 'Tyre Shine / Tyre Plus',
        description: 'A polymer-based tyre blackening solution with good shining properties that dries quickly and contains no silicone. Available in 1L, 5L & 25L. Areas of application: automotive.',
        image: img('chem-tyre-shine.jpg'),
      },
      {
        name: 'gelbax',
        description: 'A ready-to-use, clear disinfectant gel containing high levels of alcohol and antimicrobial agents. Kills most bacteria, yeast, fungi and viruses. Available in 1L, 5L & 25L. Areas of application: disinfectant, personal hygiene.',
        image: img('chem-gelbax.jpg'),
      },
      {
        name: 'leatherpro',
        description: 'Contains natural oils and soaps in a biodegradable, oil-based moisturising lotion that cleans, removes dirt and preserves all leather surfaces. Available in 1L & 5L. Areas of application: polish.',
        image: img('chem-leatherpro.jpg'),
      },
      {
        name: 'Wave Plus',
        description: 'A premium washing powder containing CMC and optical brighteners, with excellent stain-removal properties. Available in 5kg or 10kg. Areas of application: laundry.',
        image: img('chem-wave-plus.jpg'),
      },
      { name: 'solarclean', image: img('chem-solarclean.jpg'), tags: ['Automotive care range'] },
      { name: 'Drainclean', image: img('chem-drainclean.jpg'), tags: [] },
    ],
    note: 'This is a selection of our chemical range. Many products carry SABS and Food Safe certification where applicable. Ask us for the full product list and SDS sheets.',
  },
  {
    slug: 'dispensers',
    name: 'Dispensers',
    shortName: 'Dispensers',
    color: 'mm-skyblue',
    summary:
      'Air freshener, soap, toilet and paper dispensers, hand dryers, and floor/wall stands & bins for washrooms of every size.',
    heroImage: '/images/hero/dispensers.jpg',
    products: [
      { name: 'Micro Burst 3000 Air Freshener Dispenser', code: 'R1818144', description: 'Full-impact odour control in one compact system with flexible, easy-to-customise programming for individual washroom requirements.', image: img('microburst-3000-dispenser.jpg') },
      { name: 'T-Cell Dispenser', code: 'RFG402092 / RFG402186 / RFG42215', description: 'Revolutionary air-care system with a patented, precision dosing delivery system. One dispenser covers 3–4 toilets and urinals. White, Charcoal or Black.' },
      { name: 'Flex Soap Dispenser', code: 'R1787150', description: 'Wall dispenser that takes either foam or liquid refills, 500ml capacity. Refills include Anti-BAC Soap, Hair & Body Wash, and Alcohol or Alcohol-Free Hand Sanitiser.', image: img('flex-soap-dispenser.jpg') },
      { name: 'Elbow-Operated Soap Dispenser', code: 'DIELBOW / DIELBCOM', description: 'Stainless steel or metal elbow-operated soap and sanitiser dispenser, ideal for hygiene-sensitive areas.' },
      { name: 'Safe Seat Toilet Seat Sanitiser Dispenser', code: 'RTF9507EURO', description: 'Improves hygiene standards by keeping toilet seats clean in seconds, quick-drying for toilet users’ comfort and convenience.' },
      { name: 'Auto Sanitiser Dispenser', code: 'R0140003', description: 'Automated, touch-free toilet and urinal cleaning that reduces and prevents scale and stains while eliminating bad odours at the source.' },
      { name: 'Stainless Steel Hand Dryer', code: 'HYAUTODRY', description: '2.3kW stainless steel automatic hand dryer for commercial washrooms.', image: img('stainless-hand-dryer.jpg') },
      { name: 'Jumbo Toilet Roll Dispenser', code: 'DIBIGR2500', description: 'Jumbo toilet paper dispenser that holds a large-format roll, lockable with a standard key.', image: img('jumbo-toilet-roll-dispenser.jpg') },
      { name: 'Twinsaver Centre Feed Dispenser', code: 'DIPAP526 / DIPAP527', description: 'Tissue paper roll dispenser for standard and mini centre-feed rolls.', image: img('twinsaver-centre-feed-dispenser.jpg') },
      { name: 'Folded Towel Dispenser', code: 'DIFOLDDISPS / DIPAP914', description: 'Stainless steel or standard folded paper towel dispenser, compatible with 1-ply and 2-ply folded towels.', image: img('folded-towel-dispenser.jpg') },
      { name: 'Floor Stand for Garage Rolls', code: 'DIFLOORST', description: 'Standard metal floor stand for jumbo garage/wipe rolls.' },
      { name: 'Stainless Steel Wall Bin', code: 'DIWALLSS / DIWALLSSL', description: 'Stainless steel wall-mounted bin, available in small (30x30x20cm) and large (46x37x20cm).' },
      { name: 'Sanitary Pedal Bin', code: 'DISANBINP', description: '19L sanitary pedal bin for washrooms.', image: img('sanitary-pedal-bin.jpg') },
    ],
    note: 'Dispenser units are compatible with our paper, soap and air-care refills — ask us to match the right consumables to your existing equipment.',
  },
  {
    slug: 'floor-care',
    name: 'Floor Care',
    shortName: 'Floor Care',
    color: 'mm-orange',
    summary:
      'Carpet extractors, dry and wet/dry vacuum cleaners, manual sweepers, mopping trolleys, polishers and scrubbing pads.',
    heroImage: '/images/hero/floorcare.jpg',
    products: [
      { name: 'Carpet Extraction Machine CT370', code: 'NUCECT370', description: 'A compact machine combining powered liquid supply and efficient wet pick-up in one unit — ideal for carpets, upholstery and localised hard-floor scrubbing. 2100W, 15L dry / 9L wet / 6L extract capacity.' },
      { name: 'Carpet Extraction Machine CTD900-22', code: 'NUCECT902', description: 'Built rugged yet light in weight with a compact design for confined spaces. 2400W, 40L dry / 32L wet / 17L extract capacity.' },
      { name: 'Dry Vacuum Cleaner, 15L–40L', code: 'NUNVQ370 / NUNVQ470 / NUNVQ900', description: 'Built to last with exceptional suction strength and a noise-reducing system, suited to noise-sensitive environments. Capacities from 15L to 40L.' },
      { name: 'ProVac Compact Dry Vacuum', code: 'NURED200', description: 'Compact, neat design with excellent suction and outstanding filtration. 620W, 9L capacity.' },
      { name: 'Manual Push Sweeper', code: 'FLSWEEPER', description: 'Manually operated push sweeper, 130 x 79 x 103.5cm, for quick, cordless sweeping of large areas.' },
      { name: 'Janitorial Trolley', code: 'FL1904000', description: 'Complete with 2 trays and a standard waste bag, 120 x 52 x 100cm.' },
      { name: 'Mopping Trolley with Bucket & Wringer System', code: 'NUVCN1414 / NUSCG1705 / JMOPTR2', description: 'Mopping trolleys equipped with waste bags, colour-coded buckets, trays and wringers for a constant supply of clean, prepared mops.' },
      { name: 'Dual Press Mop Wringer', code: 'NUMEDDUPRES', description: 'Heavy-duty mop wringer for use with mopping trolleys.' },
      { name: 'Scrubbing & Polishing Pads', code: 'CSCFBLACK / CFCFRED / CSCFWHIT', description: 'Black heavy scrub pads, red polishing pads and white high-speed polish pads, available in 350mm to 500mm sizes.' },
      { name: 'Rotary Floor Polisher', code: 'F1811001 / NURONMD1000 / NUHFM1530', description: 'Standard and high-speed rotary polishers for scrubbing, polishing, buffing, burnishing and spray cleaning.' },
      { name: 'Wet/Dry Vacuum Cleaner, 15L–30L', code: 'FI1812715 / FLVAC30 / NUWV370 / NUWV470', description: 'Stainless steel wet and dry vacuum cleaners that perform without compromise in either mode, from 15L to 30L capacity.' },
    ],
    note: 'Equipment is available with a range of accessories and consumables — ask us about vacuum bags, pads and bucket/wringer combinations for your machine.',
  },
  {
    slug: 'paper-products',
    name: 'Paper Products',
    shortName: 'Paper',
    color: 'mm-purple',
    summary: 'Hand paper towels, garage rolls, serviettes, facial tissue and toilet paper for washrooms, kitchens and workshops.',
    heroImage: '/images/hero/paper.jpg',
    products: [
      { name: '1-Ply Hand Paper Rolls (Centre-feed & Lever)', code: 'PAC391 / PAC325 / PAC324', description: 'Available in packs of 4 or 6, compatible with centre-feed, lever and autocut dispensers.' },
      { name: 'Jumbo Garage / Wipe Rolls', code: 'PAC474 / PAP474 / PSP471 / PAC482', description: 'Jumbo paper rolls in 165mm to 280mm diameters, compatible with floor stands and wall stands.' },
      { name: 'Folded Paper Towels, 1-Ply & 2-Ply', code: 'PAP319 / PSP319 / PAP337', description: 'Folded hand towels supplied in boxes of 2000, compatible with folded towel dispensers.' },
      { name: 'Kitchen Towels', code: 'PAP380 / PAP380L', description: 'Household kitchen paper towel rolls, available in packs of 4 or 24.' },
      { name: 'Spunlace & Workhorse Wipe Rolls', code: 'SSPUNROLL / PKCWHRAG', description: 'Colour-coded (HACCP) kitchen wipe rolls and workhorse rag packs in blue, green, red, white and yellow.' },
      { name: 'Facial Tissue', code: 'PAP271 / PAP276', description: 'Interleaved facial tissue boxes, available loose or in boxes of 40.' },
      { name: 'Serviettes, 1-Ply & 2-Ply', code: 'PSP414 / PAP414 / PSP425 / PAP425', description: '300x300mm and 330x330mm serviettes, supplied in boxes of 1000.' },
      { name: 'Toilet Paper, 1-Ply & 2-Ply', code: 'PAC174 / PAC124 / PAP124 / PAP189', description: 'A full range of 1-ply and 2-ply toilet paper, supplied in packs of 10 or 48 rolls, including virgin and recycled options.' },
      { name: 'Jumbo Toilet Paper Roll', code: 'PAP624 / PSP624', description: 'Jumbo toilet roll supplied in packs of 8, compatible with big-roll dispensers.' },
    ],
    note: 'Paper products are matched to compatible dispensers listed on our Dispensers page — let us know your dispenser model and we’ll quote the right fit.',
  },
  {
    slug: 'other',
    name: 'Accessories & Safety Wear',
    shortName: 'Accessories & Safety',
    color: 'mm-black',
    summary:
      'Bin liners, cloths, buckets and bins, sponges and scourers, spray bottles, gloves, masks and other protective wear.',
    heroImage: '/images/hero/other.jpg',
    products: [
      { name: 'Black Refuse Bags', description: 'Heavy-duty black refuse bags available in 25, 30, 40 and 50 micron.', image: img('refuse-bag-red.jpg') },
      { name: 'Dish Cloths', code: 'CSCDISHCL', description: 'Woven dish cloths in assorted check patterns.', image: img('dish-cloth-1.jpg') },
      { name: 'Spunlace Kitchen Wipes', code: 'SSPUNROLW', description: 'Colour-coded (HAACP) kitchen wipe rolls — blue, green, red, white and yellow.', image: img('kitchen-wipes-blue-1.jpg') },
      { name: 'Scrubbing Pad, Black', description: 'Heavy-duty black scrubbing pad for tough, baked-on grime.', image: img('scrub-pad-black.jpg') },
      { name: 'Green Scourers', code: 'CSCGREEN22', description: 'Green scourers, 140 x 210mm, packs of 10.', image: img('green-scourers-bag.jpg') },
      { name: 'Steel Wool & Pot Scourers', code: 'CSCSTEEL / CSCPOT36', description: 'Steel wool available in 200g, 500g and 4kg, and pot scourers in packs of 36.', image: img('steel-wool-pot-scourers.jpg') },
      { name: 'Hygiene Bucket, 10L', code: 'BF17696R / BF27696B / BF37696G / BF27696W', description: 'Colour-coded 10L hygiene buckets in red, blue, green and white.', image: img('hygiene-bucket-10l.jpg') },
      { name: 'Otto Bin, 130L & 240L', description: 'Wheelie bins available in charcoal, blue, black, green, red, orange, white and yellow.', image: img('otto-bin-wheelie-bins.jpg') },
      { name: 'Spray Bottles & Trigger Nozzles', description: '250ml, 500ml and 700ml spray bottles with normal and hygiene-colour-coded trigger nozzles in blue, green, red, white and yellow.', image: img('spray-bottle-trigger-nozzle.jpg') },
      { name: 'Latex / Nitrile Gloves', description: 'Protective gloves for general cleaning and chemical handling. Nitrile gloves resist oil, fuel and many chemicals without easily tearing.', image: img('glove-nitrile-blue-1.jpg') },
      { name: 'PVC Chemical Gloves', description: 'Shoulder-length and elbow-length PVC gloves for protection against acids, bases, salts and water-based solutions.', image: img('glove-black-1.jpg') },
      { name: 'Dust Masks (FFP1 & FFP2)', description: 'Protect against dust from construction and cleaning activities such as drywall, wood and silica.', image: img('dust-mask-1.jpg') },
      { name: 'Face Masks, 2-Ply & 3-Ply', description: 'Ear-loop surgical-style face masks supplied in packs of 50.' },
      { name: 'Safety Spectacles & Goggles', description: 'Prevent particulates, water and chemicals from striking the eyes.', image: img('safety-goggles.jpg') },
      { name: 'Disposable Mop Caps & Beard Protectors', description: 'Promote hygiene in food and cleaning environments by preventing hair contamination.', image: img('mop-caps-assorted.jpg') },
      { name: 'Feather & Synthetic Dusters', description: 'Short and long-handled feather dusters for everyday dusting.', image: img('feather-duster-long.jpg') },
    ],
  },
  {
    slug: 'environmentally-friendly',
    name: 'Environmentally Friendly Range',
    shortName: 'Eco-Friendly',
    // mm-green-dark, not mm-green: this value is used as a solid badge
    // background with white text (ProductDetail/Products category pill),
    // and mm-green itself only passes WCAG AA contrast with white text
    // once darkened — see mm-green-dark's comment in index.css.
    color: 'mm-green-dark',
    summary:
      'A dedicated range of biodegradable, eco-conscious cleaning products including handwasheco, laundryeco, geneco and disheco.',
    heroImage: '/images/hero/ecofriendly.jpg',
    products: [
      { name: 'disheco', description: 'A concentrated dishwashing liquid with a lemon fragrance, mild on the skin and safe to use on all surfaces. Available in 1L, 5L & 25L.' },
      { name: 'handwasheco', description: 'A blend of soaps with deep-cleaning and refreshing properties for personal hygiene. Available in 1L, 5L & 25L.' },
      { name: 'laundryeco', description: 'A laundry detergent for automatic machines containing mild alkalis and water-softening agents. Available in 5L.' },
      { name: 'geneco', description: 'A concentrated neutral detergent, mild on the skin and safe to use on all surfaces, for general maintenance cleaning. Available in 1L, 5L & 25L.' },
    ],
    note: 'A full Environmentally Friendly catalogue is available on request — contact us and we’ll send it through.',
  },
]

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
