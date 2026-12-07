import { type MediaKey } from './media';

export interface ServiceSpec {
  label: string;
  detail: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  index: string;
  name: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroKicker: string;
  summary: string;
  editorialParagraphs: string[];
  mediaKey: MediaKey;
  specifications: ServiceSpec[];
  benefits: ServiceBenefit[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: '/kitchen-cabinets',
    index: '01.',
    name: 'Kitchen Cabinets',
    shortTitle: 'Kitchen Cabinets',
    seoTitle: 'Custom Kitchen Cabinets in Rawalpindi & Islamabad | Prime Woodworks',
    seoDescription:
      'Modular and solid-wood custom kitchen cabinets in Rawalpindi, Islamabad & Murree. Moisture-resistant boards, soft-close hardware, free measurement.',
    h1: 'Custom Kitchen Cabinets Built for Daily Culinary Craft',
    heroKicker: 'Modular & Solid Wood Kitchens · Rawalpindi, Islamabad & Murree',
    summary:
      'Ergonomic L-shaped, U-shaped, parallel, and island kitchens engineered with moisture-resistant boards, acrylic or UV shutters, and soft-close hardware.',
    editorialParagraphs: [
      'A Pakistani home kitchen endures steam, spice oils, heavy cookware, and daily cleaning. Prime Woodworks builds kitchen carcasses using high-density moisture-resistant (HDMR) or marine-grade plywood sealed against humidity around sink and stove zones.',
      'From handleless Gola-profile modern kitchens in Islamabad to warm veneer and solid-ash shaker cabinetry in Rawalpindi and Murree, every layout is measured on site with laser precision so appliances, chimneys, and stone countertops align cleanly.',
    ],
    mediaKey: 'kitchens',
    specifications: [
      { label: 'Carcass Core', detail: '16–18mm Moisture-Resistant Chipboard / Lasani / Marine Plywood' },
      { label: 'Shutter Finishes', detail: 'UV High-Gloss, Super Matte Acrylic, Tactile Laminate, Natural Veneer' },
      { label: 'Hardware System', detail: 'Soft-Close Concealed Hinges, Tandem Box Drawers, Pull-Out Pantry Racks' },
      { label: 'Countertop Prep', detail: 'Reinforced support framing for Quartz, Granite, and Corian slabs' },
      { label: 'Typical Lead Time', detail: '14 – 24 working days after final measurement & finish approval' },
    ],
    benefits: [
      {
        title: 'Heat & Steam Sealed Edges',
        description: 'Machine-pressed PVC edge banding protects cabinet edges near dishwashers, sinks, and cooktops from swelling.',
      },
      {
        title: 'Heavy-Duty Drawer Channels',
        description: 'Full-extension telescopic and tandem drawer boxes rated for cast-iron pots, atta containers, and stacked dinnerware.',
      },
      {
        title: 'Custom Appliance Integration',
        description: 'Exact cutouts and ventilation clearances for built-in ovens, microwaves, hoods, and side-by-side refrigerators.',
      },
      {
        title: 'Clear Itemized Quotations',
        description: 'Transparent breakdown by square foot, board brand, hardware tier, and installation timeline before work starts.',
      },
    ],
    faqs: [
      {
        question: 'Which board material is best for kitchens in Rawalpindi and Islamabad?',
        answer:
          'For wet sink cabinets we recommend water-resistant marine plywood or high-density moisture-resistant (HDMR) boards, paired with UV, acrylic, or PVC laminated shutters for long-term durability.',
      },
      {
        question: 'Do you handle kitchen renovation and old cabinet removal?',
        answer:
          'Yes. Our crew can dismantle old cabinetry, coordinate plumbing/electrical point adjustments, and install the new modular kitchen cleanly.',
      },
      {
        question: 'How is kitchen cabinet pricing calculated?',
        answer:
          'Pricing depends on running/square footage, chosen shutter material (lamination, UV, acrylic, veneer, or solid wood), and hardware brand. We provide an itemized estimate after site measurement.',
      },
    ],
    relatedSlugs: ['/wardrobes-almari', '/wood-polish-painting', '/home-interiors'],
  },
  {
    slug: '/wardrobes-almari',
    index: '02.',
    name: 'Wardrobes & Almari',
    shortTitle: 'Wardrobes & Almari',
    seoTitle: 'Custom Wardrobes & Almari Maker in Islamabad & Rawalpindi | Prime Woodworks',
    seoDescription:
      'Bespoke sliding wardrobes, hinged bedroom almaris, and walk-in closets in Rawalpindi, Islamabad & Murree. Floor-to-ceiling storage built to measure.',
    h1: 'Bespoke Wardrobes & Bedroom Almari Systems',
    heroKicker: 'Sliding, Hinged & Walk-In Closets · Built to Exact Room Height',
    summary:
      'Floor-to-ceiling bedroom almaris, smooth-track sliding wardrobes, and walk-in dressing rooms tailored around your clothing, luggage, and space.',
    editorialParagraphs: [
      'Standard off-the-shelf cupboards waste valuable vertical wall space and leave awkward dust gaps near the ceiling. Prime Woodworks fabricates full-height wardrobes flush with your walls and ceiling coving.',
      'We customize every internal bay—double-hang rails for kurtas and coats, pull-out trouser racks, velvet-lined watch and jewelry drawers, concealed safe compartments, and overhead quilt lofts—in textures ranging from warm walnut grain to tinted bronze glass.',
    ],
    mediaKey: 'wardrobes',
    specifications: [
      { label: 'Door Mechanisms', detail: 'Heavy-Duty Aluminum Soft-Close Sliding Tracks or Hinged Full-Overlay' },
      { label: 'Board Thickness', detail: '18mm High-Density Laminated Chipboard / MDF / Veneered Ply' },
      { label: 'Interior Add-Ons', detail: 'Sensor LED Strips, Velvet Jewelry Trays, Pull-Out Mirrors, Safe Boxes' },
      { label: 'Back Paneling', detail: 'Moisture-barrier 6–8mm groove-fitted backing to prevent wall damp transfer' },
      { label: 'Typical Lead Time', detail: '10 – 18 working days depending on bedroom count' },
    ],
    benefits: [
      {
        title: 'Zero Wasted Loft Space',
        description: 'Floor-to-ceiling framing integrates seasonal bedding lofts seamlessly with lower daily-access doors.',
      },
      {
        title: 'Silent Sliding Tracks',
        description: 'Anti-jump aluminum bottom and top rollers keep tall sliding shutters gliding smoothly without rattling.',
      },
      {
        title: 'Dampness Protection',
        description: 'Raised plinths and sealed backing boards shield clothes from wall moisture, especially valuable in Murree homes.',
      },
      {
        title: 'Integrated Dressing Units',
        description: 'Combine matching vanity mirrors, drawer chests, and study corners into one cohesive bedroom elevation.',
      },
    ],
    faqs: [
      {
        question: 'Should I choose sliding or hinged doors for my bedroom almari?',
        answer:
          'Sliding doors save floor clearance in compact bedrooms where beds sit close to the wardrobe, while hinged doors give 100% simultaneous access to all bays and allow inside-door mirrors or organizers.',
      },
      {
        question: 'Can you build wardrobes inside existing concrete wall recesses?',
        answer:
          'Yes. Most homes in Rawalpindi and Islamabad have masonry niches; we measure plumb and level carefully and frame custom shutters and internals to fit snugly.',
      },
      {
        question: 'Do you include LED wardrobe lighting?',
        answer:
          'Yes, warm recessed aluminum LED profiles with door-open sensors or touch switches can be wired during wardrobe fabrication.',
      },
    ],
    relatedSlugs: ['/kitchen-cabinets', '/wooden-doors', '/ceiling-wall-panels'],
  },
  {
    slug: '/wooden-doors',
    index: '03.',
    name: 'Wooden Doors',
    shortTitle: 'Wooden Doors',
    seoTitle: 'Solid Wooden Doors & Main Entrance Doors Rawalpindi Islamabad | Prime Woodworks',
    seoDescription:
      'Custom solid Sheesham, Ash, Diar, and Burma Teak main doors, bedroom doors, and chowkats in Rawalpindi, Islamabad & Murree.',
    h1: 'Solid Wooden Doors & Architectural Entrance Frames',
    heroKicker: 'Main Entrance, Bedroom & Flush Doors · Seasoned Timber',
    summary:
      'Handcrafted solid wood main entrance doors, modern fluted bedroom doors, and precision-seasoned door frames built to resist warping and swelling.',
    editorialParagraphs: [
      'A main entrance door sets the architectural tone of an entire residence while guarding security and weather insulation. Using kiln-dried Sheesham, American Ash, Diar (Cedar), and Teak, we build thick, resonant doors with tight mortise-and-tenon joinery.',
      'Whether your home calls for a contemporary vertical-fluted door with slim brass inlay or a classic carved double-leaf entrance for a 1-kanal house, we supply matching frames (chowkats), architraves, and precision mortise lock fitting.',
    ],
    mediaKey: 'doors',
    specifications: [
      { label: 'Timber Options', detail: 'Seasoned Sheesham, Diar (Deodar), American Ash, Oak, Burma Teak, Semi-Solid Flush' },
      { label: 'Standard Leaf Thickness', detail: '38mm – 45mm (1.5" to 1.75") for interior; 50mm+ for main entrance' },
      { label: 'Frame (Chowkat)', detail: 'Solid hardwood or heavy-gauge seasoned frame with rubber acoustic gasket' },
      { label: 'Surface Finish', detail: 'Polyurethane (PU) Matte / Semi-Gloss, Natural Lacquer, Duco Paint' },
      { label: 'Hardware Fitting', detail: 'Digital smart locks, mortise handles, heavy ball-bearing hinges, door closers' },
    ],
    benefits: [
      {
        title: 'Moisture-Controlled Seasoning',
        description: 'Properly seasoned timber reduces seasonal expansion and sticking between Islamabad summers and Murree winters.',
      },
      {
        title: 'Acoustic & Thermal Seal',
        description: 'Precision planed frames and optional drop-seals dampen hallway noise and retain room conditioning.',
      },
      {
        title: 'Smart Lock Compatibility',
        description: 'Clean router milling for biometric, keypad, and mortise security locks without splintering the stile.',
      },
      {
        title: 'Matching Architrave Moldings',
        description: 'Clean mitered door casings bridge plaster and woodwork for a crisp architectural finish.',
      },
    ],
    faqs: [
      {
        question: 'Which wood is recommended for main exterior doors in Murree or sunny elevations?',
        answer:
          'Seasoned Burma Teak, Sheesham, or Diar treated with exterior-grade UV polyurethane polish handles sun exposure and mountain moisture far better than softwoods.',
      },
      {
        question: 'Do you also manufacture semi-solid or laminated flush doors for bedrooms?',
        answer:
          'Yes. For cost-effective interior projects we craft solid-core veneer flush doors and HDF/MDF-skinned doors with solid hardwood lipping on all four edges.',
      },
      {
        question: 'Can you replace old doors without breaking existing marble floors or chowkats?',
        answer:
          'Yes, if your existing frames are structurally sound, we template and plane new door leaves to fit directly into your current chowkats.',
      },
    ],
    relatedSlugs: ['/wood-polish-painting', '/wardrobes-almari', '/custom-furniture'],
  },
  {
    slug: '/custom-furniture',
    index: '04.',
    name: 'Custom Furniture',
    shortTitle: 'Custom Furniture',
    seoTitle: 'Custom Furniture Maker in Rawalpindi, Islamabad & Murree | Prime Woodworks',
    seoDescription:
      'Made-to-order solid wood beds, dining tables, sofa frames, TV consoles, and study desks crafted by Prime Woodworks for your exact room dimensions.',
    h1: 'Handcrafted Custom Furniture Made to Measure',
    heroKicker: 'Beds, Dining Tables, Consoles & Seating · Solid Hardwood',
    summary:
      'Bespoke solid-wood beds, dining tables, coffee tables, media consoles, and home-office desks tailored to your room proportions and upholstery palette.',
    editorialParagraphs: [
      'Showroom furniture rarely fits a room’s exact proportions, circulation paths, or architectural wood tone. Prime Woodworks builds custom pieces from measured drawings—matching timber species, edge profiles, and stain shades across your whole home.',
      'From sculptural walnut-stained Sheesham dining tables and king-size platform beds with hydraulic storage to custom office bookshelves and reception counters, each piece is joined for generational strength.',
    ],
    mediaKey: 'furniture',
    specifications: [
      { label: 'Primary Woods', detail: 'Seasoned Sheesham, Walnut-Toned Ash, Oak, Kikkar Frames for Upholstery' },
      { label: 'Joinery Standards', detail: 'Mortise & tenon, dowel-reinforced corners, brass & steel bracketry' },
      { label: 'Upholstery Fabrics', detail: 'Bouclé, heavy linen, velvet, and stain-resistant performance weaves' },
      { label: 'Tabletop Protection', detail: 'Scratch-resistant PU matte or satin finish resisting heat rings and spills' },
      { label: 'Typical Lead Time', detail: '12 – 21 working days per furniture suite' },
    ],
    benefits: [
      {
        title: 'Exact Footprint & Height',
        description: 'Specify table seating for 6, 8, or 10 guests or custom bed heights suited to senior family members.',
      },
      {
        title: 'Unified Wood Tone',
        description: 'Match your dining table, TV console, and coffee table to your doors and wall paneling.',
      },
      {
        title: 'Repairable & Refinishable',
        description: 'Unlike disposable particleboard furniture, solid hardwood pieces can be re-polished decades later.',
      },
      {
        title: 'Direct Workshop Pricing',
        description: 'Crafted directly by our woodworking team without multi-layer retail showroom markups.',
      },
    ],
    faqs: [
      {
        question: 'Can I bring a reference photograph or Pinterest sketch for custom furniture?',
        answer:
          'Yes! Send your reference photos and rough room dimensions on our WhatsApp inquiry form, and we will advise on timber choice, proportions, and pricing.',
      },
      {
        question: 'Do you build storage beds and hydraulic lift beds?',
        answer:
          'Yes, we build both drawer-storage beds and heavy-duty gas-spring hydraulic lift beds with ventilated mattress bases.',
      },
      {
        question: 'Do you deliver and assemble furniture in Murree and Islamabad?',
        answer:
          'Yes, our team delivers, carries up stairs/elevators, and assembles oversized pieces directly inside your room across Rawalpindi, Islamabad, and Murree.',
      },
    ],
    relatedSlugs: ['/wood-polish-painting', '/home-interiors', '/wooden-doors'],
  },
  {
    slug: '/wallpaper-pvc',
    index: '05.',
    name: 'Wallpaper & PVC',
    shortTitle: 'Wallpaper & PVC',
    seoTitle: 'PVC Wall Panels & Wallpaper Installation Rawalpindi Islamabad | Prime Woodworks',
    seoDescription:
      'Waterproof PVC wall panels, WPC fluted louvers, 3D accent walls, and imported textured wallpaper installation in Rawalpindi, Islamabad & Murree.',
    h1: 'Wallpaper, WPC Louvers & PVC Wall Paneling',
    heroKicker: 'Moisture-Safe Wall Treatments · Rapid Clean Installation',
    summary:
      'Architectural WPC fluted panels, UV marble PVC sheets, and textured vinyl wallpapers installed seamlessly for feature walls and damp-prone rooms.',
    editorialParagraphs: [
      'Wall treatments transform a room in days without messy masonry work. Prime Woodworks supplies and installs heavy-gauge WPC fluted louvers, UV-coated PVC marble sheets, and washable Korean/European vinyl wallpapers.',
      'For older homes in Rawalpindi or damp mountain cottages in Murree experiencing hairline plaster cracks or mild seepage, ventilated PVC/WPC wall cladding offers a clean, durable shield that pairs naturally with timber trims and warm cove lighting.',
    ],
    mediaKey: 'ceilings',
    specifications: [
      { label: 'Panel Types', detail: 'WPC Fluted Louvers, UV High-Gloss PVC Marble Sheets, Charcoal & Stone Textures' },
      { label: 'Wallpaper Grades', detail: 'Washable Heavy Vinyl, Linen-Textured Non-Woven, Custom Mural Prints' },
      { label: 'Substrate Prep', detail: 'Wall leveling, moisture primer, aluminum trim profiles, concealed adhesives' },
      { label: 'Installation Speed', detail: '1 – 3 days for standard feature walls or multi-room wallpaper' },
      { label: 'Maintenance', detail: 'Wipe-clean waterproof surfaces resistant to termites and mild dampness' },
    ],
    benefits: [
      {
        title: 'Clean, Fast Turnaround',
        description: 'Most TV feature walls and bedroom accent elevations are completed within 1 to 2 days with minimal dust.',
      },
      {
        title: 'Termite & Moisture Resistant',
        description: 'WPC and PVC panels will not rot or attract termites, making them ideal for basements and hill stations.',
      },
      {
        title: 'Seamless Trim Detailing',
        description: 'Anodized gold, black, or matching wood T-profiles finish corners cleanly around sockets and switches.',
      },
      {
        title: 'Integrated TV Backdrops',
        description: 'Combine UV marble panels, fluted louvers, and floating media drawers in one aligned elevation.',
      },
    ],
    faqs: [
      {
        question: 'Can PVC or WPC panels be installed over damp walls?',
        answer:
          'WPC and PVC panels resist moisture far better than paint or paper, and we install them on treated battens if a wall has mild seepage so air circulates behind the panel.',
      },
      {
        question: 'How long do quality vinyl wallpapers last in Islamabad homes?',
        answer:
          'Properly pasted vinyl-coated wallpapers on primed walls typically last 6 to 10+ years without peeling and can be gently wiped with a damp cloth.',
      },
      {
        question: 'Can you cut neat openings for wall sockets, sconces, and TV brackets?',
        answer:
          'Yes. Our installers route exact socket cutouts, reinstall switch plates flush, and reinforce behind TV wall mounts.',
      },
    ],
    relatedSlugs: ['/ceiling-wall-panels', '/home-interiors', '/wood-polish-painting'],
  },
  {
    slug: '/ceiling-wall-panels',
    index: '06.',
    name: 'Ceiling & Wall Panels',
    shortTitle: 'Ceiling & Wall Panels',
    seoTitle: 'Wooden Ceiling Design & Wall Panels Islamabad Rawalpindi | Prime Woodworks',
    seoDescription:
      'Custom wooden ceilings, coffered timber beams, fluted acoustic wall panels, and media walls crafted in Rawalpindi, Islamabad & Murree.',
    h1: 'Architectural Ceiling Designs & Timber Wall Paneling',
    heroKicker: 'Coffered Ceilings, Slatted Timber & Acoustic Media Walls',
    summary:
      'Bespoke timber-and-gypsum ceilings, slatted wooden beams, backlit bed-back walls, and acoustic wood panel elevations engineered for warmth and depth.',
    editorialParagraphs: [
      'A well-proportioned ceiling anchors a drawing room, lounge, or master bedroom. Prime Woodworks crafts custom coffered walnut ceilings, linear timber batten ceilings, and hybrid gypsum-and-wood false ceilings with concealed LED channels.',
      'We pair ceilings with precision-spaced vertical wood slats and recessed shelf niches that conceal wiring for televisions, soundbars, and warm wall washers—giving living spaces tailored depth without visual clutter.',
    ],
    mediaKey: 'ceilings',
    specifications: [
      { label: 'Ceiling Systems', detail: 'Veneered MDF Coffered Grids, Solid Pine/Ash Slats, Gypsum + Wood Borders' },
      { label: 'Framing Structure', detail: 'Galvanized steel GI suspension channels or seasoned timber battens' },
      { label: 'Wall Panel Profiles', detail: 'Fluted slats, bevel-groove veneered panels, upholstered + wood bed-backs' },
      { label: 'Lighting Prep', detail: 'Recessed aluminum LED profiles, chandelier reinforcement, AC slot integration' },
      { label: 'Typical Lead Time', detail: '7 – 15 working days depending on room area' },
    ],
    benefits: [
      {
        title: 'Concealed Cable & Duct Routing',
        description: 'Hide AC piping, curtain pelmets, speaker wires, and LED drivers neatly behind accessible panels.',
      },
      {
        title: 'Acoustic Warmth',
        description: 'Slatted timber over acoustic felt reduces echo in double-height lounges and home cinema rooms.',
      },
      {
        title: 'Murree Chalet & Modern Aesthetics',
        description: 'Natural pine, cedar, and walnut finishes bring classic warmth to mountain homes and modern Islamabad villas.',
      },
      {
        title: 'Coordinated Lighting Geometry',
        description: 'Cove spacing and spotlight alignment are laid out from room centerlines before cutting.',
      },
    ],
    faqs: [
      {
        question: 'Will a wooden ceiling reduce my room height significantly?',
        answer:
          'Flush timber slat or recessed border designs typically require only 3 to 5 inches of drop, preserving generous ceiling height while hiding wiring.',
      },
      {
        question: 'Are wooden ceilings suitable for Murree’s cold and wet weather?',
        answer:
          'Yes, when built with seasoned timber or moisture-resistant backing boards sealed on both faces with protective polish.',
      },
      {
        question: 'Can you integrate a media console and fireplace surround with wall paneling?',
        answer:
          'Yes, our carpenters build complete feature elevations combining wall panels, floating consoles, and display niches.',
      },
    ],
    relatedSlugs: ['/wallpaper-pvc', '/home-interiors', '/wood-polish-painting'],
  },
  {
    slug: '/wood-polish-painting',
    index: '07.',
    name: 'Wood Polish & Painting',
    shortTitle: 'Wood Polish & Painting',
    seoTitle: 'Wood Polish, PU Finish & Interior Painting Rawalpindi Islamabad | Prime Woodworks',
    seoDescription:
      'Professional wood polishing, PU matte/gloss finishes, Duco paint, lacquer restoration, and interior wall painting in Rawalpindi, Islamabad & Murree.',
    h1: 'Fine Wood Polishing, PU Finishes & Interior Painting',
    heroKicker: 'PU Matte, Deco / Duco, Spirit Polish & Restoration Craft',
    summary:
      'Multi-stage wood sanding, grain staining, Polyurethane (PU) clear coats, Duco lacquer spraying, and refined interior wall painting for new and existing woodwork.',
    editorialParagraphs: [
      'Even the finest timber loses its beauty under rushed finishing. Prime Woodworks executes multi-coat wood polishing—starting with progressive grit sanding, pore filling, custom walnut/teak/ash staining, and sealed topcoats in dead-matte, satin, or mirror gloss.',
      'Beyond new installations, we restore faded main doors, scratched dining tables, and outdated kitchens across Rawalpindi and Islamabad using clean masking, dust-controlled sanding, and durable PU or Duco finishes alongside interior wall painting.',
    ],
    mediaKey: 'doors',
    specifications: [
      { label: 'Polish Systems', detail: '2K Polyurethane (PU) Matte/Gloss, Nitrocellulose Lacquer, Traditional Spirit Polish' },
      { label: 'Opaque Coatings', detail: 'Automotive-grade Duco paint on MDF doors, kitchen shutters, and moldings' },
      { label: 'Interior Wall Paints', detail: 'Matte emulsion, washable silk finish, texture limewash & damp-seal primers' },
      { label: 'Surface Prep', detail: '120 to 400-grit progressive sanding, wood filler matching, stain sample testing' },
      { label: 'Typical Lead Time', detail: '5 – 12 working days depending on coat curing times' },
    ],
    benefits: [
      {
        title: 'Sample Shade Swatches First',
        description: 'We test stain tones directly on an offcut of your wood under your room lighting before final spraying.',
      },
      {
        title: 'UV & Weather Protection',
        description: 'Exterior-grade PU coatings shield south-facing main doors from sun fading and monsoon humidity.',
      },
      {
        title: 'Kitchen & Furniture Revival',
        description: 'Refresh solid-wood doors or furniture through stripping, re-staining, and satin sealing at a fraction of replacement cost.',
      },
      {
        title: 'Clean Site Masking',
        description: 'Floors, marble countertops, hardware, and glass panes are masked carefully prior to every spray coat.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between regular lacquer polish and 2K PU polish?',
        answer:
          '2K Polyurethane (PU) cures chemically into a harder, more heat-, scratch-, and water-resistant film than standard lacquer, making it ideal for dining tables, kitchens, and main entrance doors.',
      },
      {
        question: 'Can you change the color of my existing orange/reddish doors to dark walnut or matte oak?',
        answer:
          'Yes, provided the existing doors are solid wood or thick veneer. We sand back the old tint, neutralize undertones, apply custom walnut or oak stains, and seal with matte PU.',
      },
      {
        question: 'Do you handle full house interior wall painting together with woodwork?',
        answer:
          'Yes, coordinating wall painters and wood polishers under one schedule prevents paint splatters on freshly polished doors and trims.',
      },
    ],
    relatedSlugs: ['/wooden-doors', '/custom-furniture', '/home-interiors'],
  },
  {
    slug: '/home-interiors',
    index: '08.',
    name: 'Home Interiors',
    shortTitle: 'Home Interiors',
    seoTitle: 'Complete Home Interior Design & Woodwork Rawalpindi Islamabad | Prime Woodworks',
    seoDescription:
      'Turnkey home interior design, custom woodwork, kitchens, wardrobes, ceilings, and finishing for houses and apartments in Rawalpindi, Islamabad & Murree.',
    h1: 'Complete Turnkey Home Interiors & Architectural Woodwork',
    heroKicker: 'Unified Design, Cabinetry, Ceilings & Finishing · Single Team',
    summary:
      'End-to-end residential woodwork and interior execution—aligning kitchens, wardrobes, doors, ceilings, wall panels, polish, and furniture under one studio.',
    editorialParagraphs: [
      'Coordinating separate carpenters, ceiling installers, polishers, and painters often results in mismatched wood shades, delayed handovers, and conflicting site schedules. Prime Woodworks brings every timber and interior surface under one coordinated plan.',
      'Whether you are finishing a newly constructed 5-marla, 10-marla, or 1-kanal home in Bahria Town, DHA, or Islamabad sectors, or renovating a family residence in Rawalpindi or Murree, we manage measurement, material selection, fabrication, and clean handover.',
    ],
    mediaKey: 'hero',
    specifications: [
      { label: 'Scope Included', detail: 'Kitchens, Wardrobes, Doors, Feature Walls, Ceilings, Polish, Custom Furniture' },
      { label: 'Project Types', detail: 'New Home Finishing, Apartment Fit-Outs, Villa Renovations, Commercial Offices' },
      { label: 'Design Planning', detail: '2D measured elevations, material mood boards, hardware & lighting schedules' },
      { label: 'Execution Model', detail: 'Workshop pre-fabrication + supervised on-site installation crews' },
      { label: 'Typical Lead Time', detail: '3 – 8 weeks depending on property size and scope' },
    ],
    benefits: [
      {
        title: 'Consistent Material Palette',
        description: 'Every door, panel, cabinet, and dining piece shares a harmonious timber grain and hardware finish.',
      },
      {
        title: 'Single Point of Accountability',
        description: 'One dedicated team handles measurements, workshop production, polish, and final adjustments.',
      },
      {
        title: 'Milestone-Based Schedule',
        description: 'Clear phase planning across grey-structure readiness, cabinetry installation, polishing, and final clean.',
      },
      {
        title: 'Built for Local Homes',
        description: 'Practical designs tailored to Pakistani family kitchens, guest drawing rooms, and multi-generational living.',
      },
    ],
    faqs: [
      {
        question: 'When should we contact Prime Woodworks during new house construction?',
        answer:
          'Ideally right after plastering and rough electrical/plumbing conduits are laid, before final paint or tile completion, so chowkats, ceiling drops, and kitchen points align cleanly.',
      },
      {
        question: 'Do you take partial interior packages such as ground-floor renovations?',
        answer:
          'Yes. We regularly execute single-floor renovations, lounge + kitchen upgrades, or full-house interior woodwork packages.',
      },
      {
        question: 'How do we start a turnkey interior estimate?',
        answer:
          'Share your property location, marla/kanal size or floor plan via our inquiry form or WhatsApp (+92 320 9839180) to schedule an on-site consultation.',
      },
    ],
    relatedSlugs: ['/kitchen-cabinets', '/wardrobes-almari', '/ceiling-wall-panels'],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
