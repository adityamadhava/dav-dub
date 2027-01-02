// One Glyde's own wording for the inner pages: written for readers and
// search in the Middle East, in plain first-person English.
// Only what is confirmed about the system is stated; no licences, offices,
// founding dates or past projects are claimed.

export const technologyPage = {
  metaTitle: "Façade Cleaning Drone Technology for High-Rise Buildings in the Middle East",
  metaDescription:
    "How One Glyde's façade cleaning drone works on a tower: a heavy-lift drone, a spray nozzle, RO water pumped from the ground and a planned cleaning path. Built for the heat and dust of the Middle East.",
  eyebrow: "Technology",
  title: "How our façade cleaning drone works",
  lede: "The idea is simple. The drone takes the nozzle up to the glass, and everything heavy stays on the ground: the water, the pump and our crew. Here is each part of the system and what it does on a tower.",
  systemsLabel: "The system",
  systemsTitle: "Five parts that do one job",
  systems: [
    {
      id: "platform",
      title: "Heavy-lift cleaning drone",
      summary: "An industrial multirotor that carries the nozzle and hose up the building.",
      body: "An industrial multirotor carries the nozzle and the hose up the building. It doesn't carry the water, so all of its lifting power goes into reaching the glass and holding steady in front of it.",
      points: ["Reaches up to 120 metres", "Carries the nozzle and hose, not the water", "Camera and sensors for positioning"],
      image: "/images/drone-cleaning-platform.jpg",
    },
    {
      id: "spray-system",
      title: "Spray and washing nozzle",
      summary: "An even, controlled wash, with the pressure set for each surface.",
      body: "The nozzle lays water on the façade in an even, controlled pattern. We choose the pressure during the site assessment, because coated glass, aluminium cladding and stone can't all be washed the same way.",
      points: ["Pressure set for each surface", "Even, controlled pattern", "Fed from the ground without a break"],
      image: "/images/hero-drone-facade.jpg",
    },
    {
      id: "water-supply",
      title: "RO water and ground unit",
      summary: "Water filtered to RO quality and pumped up from the ground.",
      body: "Desert dust and hard tap water are what leave marks on glass. Our ground unit filters the water to RO quality and pumps it up the hose, so the glass dries clean with far fewer spots.",
      points: ["RO purified water", "Pump and tanks stay on the ground", "Managed hose from unit to drone"],
      image: "/images/ground-water-system.jpg",
    },
    {
      id: "cleaning-path",
      title: "Planned cleaning path",
      summary: "Each side flown drop by drop, on the route planned at the survey.",
      body: "We split each side of the building into vertical drops and fly them in order, using the route worked out at the survey. The crew watches a live camera view the whole time, so no panel is missed and none is washed twice.",
      points: ["Route planned from the survey", "Covered zone by zone", "Live camera view for the crew"],
      image: "/images/glass-highrise.jpg",
    },
    {
      id: "safety",
      title: "Safety and control",
      summary: "Flown from the ground, inside limits agreed for your building.",
      body: "Before any flight we look at the façade, the wind and the ground underneath. The crew then flies from the ground, inside limits agreed for that building.",
      points: ["Closed-off zone under the work area", "Wind and visibility limits for each site", "Emergency steps agreed with your team"],
      image: "/images/residential-towers.jpg",
    },
  ],
  whyLabel: "Why it is built this way",
  whyTitle: "Designed for heat, dust and height",
  why: [
    { title: "Nobody on the façade", body: "A person in a cradle in August is at real risk. With a drone, our crew works from the ground, and in the shade where the site allows it." },
    { title: "Quick to set up", body: "There's no cradle to rig and no scaffold to build. That makes it realistic to wash a building again after a dusty week." },
    { title: "Careful with water", body: "Purified water through a controlled nozzle means less waste and less spotting. In this part of the world, that matters." },
  ],
};

export const solutionsPage = {
  metaTitle: "Drone Façade Cleaning and High-Rise Window Cleaning Services in the Middle East",
  metaDescription:
    "One Glyde's building cleaning services for the Middle East: drone façade cleaning, high-rise window cleaning, inspection reports, maintenance contracts and drone sales, for glass towers, cladding, concrete and stone.",
  eyebrow: "Solutions",
  title: "Façade and high-rise cleaning services for the Middle East",
  lede: "Four cleaning services, and every one starts with a site survey. Book a single clean, or set up a programme that keeps the dust off your building all year.",
  listLabel: "What we do",
  more: "See the service",
  highlightsFallback: "What it covers",
  otherLabel: "Other services",
};

export const intlSolutions = [
  {
    slug: "facade-cleaning",
    title: "Façade cleaning",
    metaTitle: "Drone Façade Cleaning in the Middle East: Glass, Cladding and Stone",
    summary: "Glass curtain walls, aluminium cladding, concrete and stone, washed by drone with purified water.",
    intro: [
      "In this climate a clean façade lasts a few days. Dust settles, and there's almost no rain to rinse it off. We wash the outside of the building with a drone: it carries the nozzle up, and purified water is pumped to it from a unit on the ground.",
      "At the site assessment we set the pressure and spray pattern for each surface. That lets us clean a glass tower, its metal-clad podium and its stone base in the same visit.",
    ],
    highlightsTitle: "Surfaces we clean",
    highlights: [
      { title: "Glass and curtain walls", body: "Clear, tinted, reflective and coated glass, washed with RO water so it dries without spots." },
      { title: "Aluminium composite panels", body: "Cladding cleaned at a pressure chosen to suit the panel finish." },
      { title: "Concrete", body: "Bare and painted concrete, with the dust and deposits washed off the face." },
      { title: "Stone", body: "Natural and engineered stone. We agree the method for your stone before any work starts." },
    ],
    image: "/images/hero-drone-facade.jpg",
  },
  {
    slug: "high-rise-cleaning",
    title: "High-rise cleaning",
    metaTitle: "High-Rise Window Cleaning by Drone for Towers in the Middle East",
    summary: "Upper floors reached from the air, with less reliance on cradles, scaffolding and rope access.",
    intro: [
      "On a tall tower, most of the cost and nearly all of the risk comes from getting people up to the glass. We send a drone instead. It works down the building in planned drops while our crew stays on the ground.",
      "The system reaches up to 120 metres. On towers taller than that, the drone takes the lower and middle floors and the building's own access system handles the top.",
    ],
    highlightsTitle: "Why it suits tall buildings",
    highlights: [
      { title: "Less rigging", body: "Far less dependence on cradles, scaffolding and suspended platforms." },
      { title: "Crew on the ground", body: "Nobody hangs from a rope or stands in a cradle in the heat." },
      { title: "Planned drops", body: "The façade is cleaned in order, one zone after the next." },
      { title: "Around the people inside", body: "Zones and timings are agreed with your facilities team." },
    ],
    image: "/images/glass-highrise.jpg",
  },
  {
    slug: "inspection-and-reporting",
    title: "Inspection and reporting",
    metaTitle: "Drone Façade Inspection and Cleaning Reports for Middle East Buildings",
    summary: "The façade recorded before and after cleaning, delivered as a report with images.",
    intro: [
      "Before we clean, the drone records the state of the façade. It helps us plan the job, and it gives you a dated record of your building. After the wash, a second pass shows the result.",
      "We agree with the building owner how the camera will be used before any of this happens.",
    ],
    highlightsTitle: "What the report covers",
    highlights: [
      { title: "Survey before cleaning", body: "The condition of each side of the building, recorded before work starts." },
      { title: "Record after cleaning", body: "The same areas photographed again once the wash is finished." },
      { title: "Images", body: "High-resolution photographs of every area we covered." },
    ],
    image: "/images/drone-cleaning-platform.jpg",
  },
  {
    slug: "maintenance-contracts",
    title: "Maintenance contracts",
    metaTitle: "Façade Cleaning Contracts for Towers in the Middle East",
    summary: "A single clean, or a monthly or annual programme planned around your building.",
    intro: [
      "A façade is cheaper to look after when the cleaning is planned ahead, not ordered in a hurry after a dust storm. We do one-off cleans and regular programmes.",
      "Every contract starts with a site survey. We agree the schedule with your facilities team and plan it around the summer months.",
    ],
    highlightsTitle: "Contract options",
    highlights: [
      { title: "One-time", body: "A single clean before a handover or an event, or to try drone cleaning for the first time." },
      { title: "Monthly", body: "Regular washing for buildings that have to look their best every week." },
      { title: "Annual", body: "A full-year programme with every clean booked in advance." },
      { title: "Reports included", body: "A before-and-after record with each clean." },
    ],
    image: "/images/residential-towers.jpg",
  },
];

export const applicationsPage = {
  metaTitle: "Drone Cleaning for Towers, Hotels, Malls and Airports in the Middle East",
  metaDescription:
    "The buildings One Glyde cleans by drone: office towers, residential high-rises, hotels, hospitals, malls, airports, industrial sites and heritage buildings across the Middle East.",
  eyebrow: "Applications",
  title: "The buildings we clean",
  lede: "If a building is tall, gets dusty and is hard for people to reach, we can probably help. This is how we plan the work for each type.",
  segments: [
    { id: "commercial", title: "Office towers and business districts", summary: "Glass towers cleaned outside office hours, one building or a whole district.", body: "The façade of a glass tower is the first thing a tenant or visitor sees. We clean outside office hours, and can run one programme across several towers.", points: ["Curtain walls and glazing", "Cleaning outside office hours", "One programme for a district or campus"], image: "/images/glass-highrise.jpg" },
    { id: "residential", title: "Residential towers and communities", summary: "Apartment blocks washed without a cradle passing balconies and windows.", body: "Apartment blocks get cleaned without a cradle going past people's balconies and bedroom windows. We agree the dates and zones with the owners' association or the building manager.", points: ["Planned with the building manager", "Zones agreed around residents", "Annual programmes"], image: "/images/residential-towers.jpg" },
    { id: "hospitality-healthcare", title: "Hotels and hospitals", summary: "Short, quiet working windows, away from entrances and occupied rooms.", body: "These buildings never close, and guests and patients do notice the outside. We work in short windows, away from entrances and occupied rooms.", points: ["Quiet, planned access", "Kept clear of guest and patient areas", "Regular cleaning cycles"], image: "/images/hotel-facade.jpg" },
    { id: "retail-transport", title: "Malls and airports", summary: "Large glass frontages and roofs, cleaned at night or in quiet hours.", body: "Big glass frontages and roofs sit above busy public areas. We close off the ground below and work at night or in quiet hours.", points: ["Large areas of glass", "Closed-off zones over public areas", "Night and off-peak work"], image: "/images/commercial-mall.jpg" },
    { id: "industrial", title: "Industrial plants and warehouses", summary: "Tall sheds and structures reached without building scaffolding.", body: "Large sheds and tall structures collect dust quickly. The drone reaches sides of a building that would otherwise need scaffolding.", points: ["Tall structures", "Inspection before and after", "Planned maintenance"], image: "/images/industrial-warehouse.jpg" },
    { id: "heritage", title: "Landmarks and heritage buildings", summary: "A method agreed with conservators, with nothing fixed to the wall.", body: "On a sensitive building nobody wants scaffolding, and nobody wants anything fixed to the wall. We agree the method against the conservation requirements before any water touches the stone.", points: ["Method agreed with conservators", "Nothing fixed to the structure", "Inspection before and after"], image: "/images/heritage-monument.jpg" },
  ],
};

export const howPage = {
  metaTitle: "How Drone Façade Cleaning Works: Survey, Plan, Cleaning and Report",
  metaDescription:
    "The four steps of a One Glyde drone cleaning job in the Middle East, from the site survey and priced plan to the cleaning day and the report, and how it compares with cradles and rope access.",
  eyebrow: "How it works",
  title: "How a drone cleaning job runs",
  lede: "There are four steps between your first message and a clean building. Our crew stays on the ground for all of them.",
  stepsLabel: "The steps",
  steps: [
    { title: "Site survey", body: "We look at what the façade is made of, how tall it is, where the ground unit can stand, the wind and the area below.", tags: ["Façade material", "Height", "Wind", "Ground access"] },
    { title: "Plan and quote", body: "You get a priced plan with the scope, the schedule, the water route and the safety measures. Then we fix a date with your facilities team.", tags: ["Scope and price", "Schedule", "Water route", "Safety plan"] },
    { title: "Cleaning", body: "On the day the crew sets up the ground unit, closes off the area below and flies the planned drops one zone at a time. In summer we time the work around the heat.", tags: ["Ground unit", "Planned drops", "Closed-off zone"] },
    { title: "Report", body: "Afterwards you get a before-and-after report of what was cleaned, with photos taken by the drone.", tags: ["Before and after", "Images"] },
  ],
  compareLabel: "Compared",
  compareTitle: "Drone cleaning against cradles and rope access",
  compareHead: { criterion: "", traditional: "Cradle, rope or scaffold", drone: "Drone" },
  compare: [
    { criterion: "Safety", traditional: "People work at height, in the heat.", drone: "The crew stays on the ground. Only the drone goes up." },
    { criterion: "Time", traditional: "Access systems have to be rigged, moved and taken down.", drone: "Quick to set up, with little to install where the site allows." },
    { criterion: "Cost", traditional: "Access equipment and large crews push the price up.", drone: "Less dependence on cradles, scaffolding and large crews." },
    { criterion: "Water", traditional: "Washed by hand, so use varies from crew to crew.", drone: "Purified water through a controlled nozzle." },
    { criterion: "Consistency", traditional: "Results vary across a large façade.", drone: "The planned area is covered in order." },
    { criterion: "Disruption", traditional: "Rigging over balconies, entrances and walkways.", drone: "Nothing fixed to the building, and zones agreed in advance." },
  ],
};

export const faqPage = {
  metaTitle: "Drone Façade Cleaning FAQ: Height, Cost, Safety and Water",
  metaDescription:
    "Straight answers about drone façade cleaning in the Middle East: how high the drone reaches, working in heat and dust, water, safety, how the price is worked out and maintenance contracts.",
  eyebrow: "FAQ",
  title: "Questions about drone façade cleaning",
  lede: "These are the questions building owners and facilities managers ask us most often.",
  groups: [
    {
      title: "Buildings and surfaces",
      items: [
        { q: "How high can the drone clean?", a: "Up to 120 metres. What's possible on your building also depends on its shape, the hose route and conditions on site, and we check all of that at the survey." },
        { q: "What about towers taller than 120 metres?", a: "The drone cleans everything within its reach. The floors above that still need the building's own access system." },
        { q: "Can you clean tinted or coated glass?", a: "Yes. We wash it with purified water at a pressure set during the site assessment. If the glass has a specialist coating, we check the manufacturer's care guidance first." },
        { q: "Which surfaces can you clean besides glass?", a: "Aluminium composite panels, concrete and stone. We agree the method and pressure for each one." },
      ],
    },
    {
      title: "Heat, dust and water",
      items: [
        { q: "Can you work in summer?", a: "Yes. Our crew works from the ground and not on the façade, and we time the work around the hottest part of the day." },
        { q: "What happens in wind or a dust storm?", a: "The plan for each site sets limits for wind and visibility. If conditions go past them, we move the clean to another day." },
        { q: "Where does the water come from?", a: "From a supply point agreed with your facilities team. We filter it to RO quality on the ground and pump it to the drone through a managed hose." },
        { q: "How often should a façade be washed in the Middle East?", a: "It depends on where the building is, how much dust it gets and how you want it to look. We recommend a frequency once we've seen it." },
      ],
    },
    {
      title: "Safety, price and contracts",
      items: [
        { q: "What if the drone fails?", a: "Every job has a safety plan. The area under the drone is closed off, a trained crew is on the ground, and the emergency steps are agreed with your team beforehand." },
        { q: "Will people in the building be disturbed?", a: "We work in zones, at times agreed with your facilities team, so most people in the building won't notice much." },
        { q: "How much does drone façade cleaning cost?", a: "The price depends mainly on the façade area, the height, the surface, the access and how often you want it cleaned. We confirm it after the site survey." },
        { q: "Do you offer maintenance contracts?", a: "Yes. We do single cleans, and monthly or annual programmes where every clean is booked in advance and followed by a report." },
      ],
    },
  ],
};

export const aboutPage = {
  metaTitle: "About One Glyde: Drone Façade Cleaning Company for the Middle East and Asia",
  metaDescription:
    "One Glyde is a drone façade cleaning company for the Middle East and Asia. We clean tall buildings with a heavy-lift drone while the crew stays on the ground. Our company, mission and vision.",
  eyebrow: "About",
  title: "Clean towers, with nobody at height",
  lede: "One Glyde is a façade cleaning company. We wash the outside of tall buildings with a drone, and our crew never leaves the ground.",
  companyLabel: "The company",
  companyTitle: "A cleaning company built around the drone",
  company: [
    "One Glyde cleans building façades in the Middle East and Asia, and we do it with drones.",
    "The work itself is old: glass, cladding and stone have to be washed, and in this climate they have to be washed often. What we changed is how the water gets up there. A heavy-lift drone carries the nozzle, and the pump, the purified water and the crew stay at street level.",
    "We work with building owners, facility management companies and developers. For teams who would sooner run the cleaning themselves, we also supply the drone and service it.",
  ],
  storyLabel: "What we do",
  storyTitle: "A different way to reach the glass",
  story: [
    "Cities here build tall and in glass, in a climate that covers a façade in dust within days. For decades the only answer was people in cradles and on ropes, working in the sun.",
    "We send a drone up instead. It carries a cleaning nozzle to the façade, and purified water is pumped to it from a unit on the ground. The same system washes glass, metal cladding, concrete and stone.",
    "No two jobs are planned the same way. We look at the building's height, its surfaces, what's around it and the people who use it, and plan from there.",
  ],
  purposeLabel: "Mission and vision",
  mission: {
    label: "Our mission",
    statement: "To keep tall buildings clean without sending anyone up the side of them.",
    body: "Façade cleaning is one of the more dangerous jobs on a building, and one of the hardest in summer. Our job is to take the person off the façade, and to leave the glass at least as clean as a cradle crew would.",
  },
  vision: {
    label: "Our vision",
    statement: "A Middle East and Asia where cleaning a tower is routine, and every worker has both feet on the ground.",
    body: "We want drone cleaning to be the normal way a high-rise is looked after: booked ahead, done in a day or two, and so undramatic that the people inside hardly notice.",
  },
  valuesLabel: "How we work",
  valuesTitle: "Four things we hold to",
  values: [
    { title: "Safety first", body: "Nobody works at height. Every job has a closed-off zone, operating limits and an emergency plan." },
    { title: "Planned in writing", body: "The scope, schedule and safety measures are written into a plan before we fix a date." },
    { title: "Straight answers", body: "If a drone isn't the right tool for your building, or only suits part of it, we'll tell you." },
    { title: "A record every time", body: "Each clean ends with a before-and-after report." },
  ],
};

export const safetyPage = {
  metaTitle: "Safety in Drone Façade Cleaning for Middle East High-Rises",
  metaDescription:
    "How One Glyde keeps a drone cleaning job safe: site assessment, a closed-off zone below, weather limits, a trained crew on the ground and emergency procedures, for buildings in the Middle East.",
  eyebrow: "Safety",
  title: "How we keep a job safe",
  lede: "The biggest safety measure is the method: nobody leaves the ground. Everything else is planning, and we write it down before the first flight.",
  stepsLabel: "On every job",
  steps: [
    { title: "Site assessment", body: "We check the façade, the height, the wind, any obstacles and the ground below before a plan is written." },
    { title: "Closed-off zone", body: "The area under the drone is closed to people and cars. We agree the zones and timings with your facilities team." },
    { title: "Operating limits", body: "We set limits for wind, visibility and heat for each site. Outside them, the work moves to another day." },
    { title: "Trained crew on the ground", body: "The pilot and crew work from the ground, clear of the work area, watching a live camera view." },
    { title: "Emergency procedures", body: "We agree with your team in advance what happens if something goes wrong." },
  ],
  note: "You'll see the safety plan for your site before any job starts.",
};

// Drone sales and service: the aircraft itself, for operators who want to run
// their own cleaning, and the servicing of drones One Glyde has supplied.
export const salesPage = {
  metaTitle: "Façade Cleaning Drones for Sale and Service in the Middle East",
  metaDescription:
    "Buy a façade cleaning drone from One Glyde as a complete, tested system, and have it serviced by the same team. For facility management and cleaning companies in the Middle East.",
  eyebrow: "Sales and service",
  menuLabel: "Drone sales and service",
  menuSummary: "Buy the cleaning drone as a complete system, or have one we supplied serviced.",
  title: "Your own cleaning drone, ready to work",
  lede: "We also supply the aircraft. If your company wants to run drone cleaning with its own crew, you get the full system from us, set up and tested, and we look after it afterwards.",
  offersLabel: "What we offer",
  offersTitle: "Sales, and the service behind it",
  offers: [
    {
      id: "sales",
      title: "Sales",
      body: "The complete cleaning drone, for facility management firms, cleaning contractors and building owners who want to operate one themselves.",
      action: "Ask about buying",
    },
    {
      id: "service",
      title: "Service",
      body: "Maintenance, repairs and parts for the drones we have supplied, so the aircraft stays safe to fly and keeps working.",
      action: "Request service",
    },
  ],
  systemLabel: "How it is supplied",
  systemTitle: "Delivered as one working system",
  system: [
    "The airframe, spray system, pump and controls arrive together, set up and tested as one machine. You receive a drone that is ready to fly, not a box of parts to put together.",
    "A cleaning drone is tuned as a whole. The weight it carries, the spray and the way it holds position are balanced against each other, and that balance is what keeps it steady next to a glass wall in a crosswind.",
    "After handover, whatever the drone needs, replacement parts included, comes through our service team. That way it stays the machine we tested.",
  ],
  stepsLabel: "Buying one",
  stepsTitle: "How a purchase runs",
  steps: [
    { title: "Tell us the work", body: "What you plan to clean, how tall it is and how often. A drone for low-rise retail is not the one for a 40-storey tower." },
    { title: "We check the fit", body: "We go through what the drone will do on that work, where it performs best, and what running one will ask of your team." },
    { title: "Quote and lead time", body: "A written quote for the complete system with the delivery time. Nothing is ordered until you have both." },
    { title: "Handover", body: "The drone is handed over working, and the service arrangement starts the same day." },
  ],
  altLabel: "Or let us do it",
  altTitle: "Prefer not to own one?",
  altBody: "Owning a drone means employing pilots, keeping them certified and maintaining the aircraft. Many building owners would sooner hand over the whole job, which is what our cleaning services are for:",
  enquiryMetaTitle: "Enquire About Buying or Servicing a Cleaning Drone",
  enquiryMetaDescription: "Ask One Glyde about buying a façade cleaning drone, or request service for one we supplied. We reply by email or phone.",
  back: "Sales and service",
  formLabel: "Enquiry",
  formTitle: "Tell us what you need",
  formLede: "Choose buying or service and leave your details. We reply by email or phone.",
  form: {
    buy: "Buy a drone",
    service: "Service a drone",
    fullName: "Full name",
    company: "Company",
    email: "Email",
    phone: "Phone",
    phoneHint: "With country code",
    country: "Country",
    work: "What will the drone clean?",
    workPlaceholder: "For example: glass towers up to 30 floors, twice a year",
    fault: "What does the drone need?",
    faultPlaceholder: "For example: routine service, or a pump that loses pressure",
    message: "Anything else",
    optional: "Optional",
    submit: "Send enquiry",
    sending: "Sending…",
    note: "We use these details only to reply to your enquiry.",
    required: "This field is required.",
    badEmail: "Enter a valid email address.",
    badPhone: "Enter a valid phone number with country code.",
    failed: "We could not send your enquiry. Please try again, or email us.",
    sentTitle: "Enquiry sent",
    sentBody: "Thank you. We will reply by email or phone.",
    again: "Send another",
  },
};

// The ads landing page: one offer, one form, no menus. Not in the sitemap and
// not indexed, so it does not compete with the site's own pages in search.
export const landingPage = {
  metaTitle: "Drone Façade Cleaning for High-Rise Buildings | Get a Quote",
  metaDescription: "High-rise façade and window cleaning by drone in the Middle East. No cradles, no rope access, nobody at height. Ask One Glyde for a site survey and a quote.",
  cta: "Get a quote",
  badge: "Drone façade cleaning",
  title: "High-rise façade cleaning, done by drone",
  lede: "Start with one enquiry. We'll call you, arrange a site survey and send a written plan with a price.",
  stats: [
    { value: "Up to 120 m", label: "Height reached" },
    { value: "RO water", label: "Spot-free glass" },
    { value: "Zero", label: "People at height" },
    { value: "Glass to stone", label: "Surfaces cleaned" },
  ],
  assurances: [
    { icon: "route", title: "A clear process", body: "Enquiry, survey, written plan, cleaning, report." },
    { icon: "clock", title: "Quick to start", body: "No cradle to rig and no scaffold to build." },
    { icon: "shield", title: "Private by default", body: "Only our team sees your enquiry." },
  ],
  talk: "Prefer to talk? Call",
  formTitle: "Get a quote",
  formLede: "Fields marked * are required.",
  form: {
    fullName: "Full name",
    phone: "Phone",
    phonePlaceholder: "+971 50 123 4567",
    email: "Email",
    company: "Company or building",
    location: "City and country",
    height: "Height or floors",
    message: "Your question",
    messagePlaceholder: "Anything you'd like us to know before we call?",
    submit: "Send enquiry",
    sending: "Sending…",
    note: "We use these details only to reply to your enquiry.",
    required: "Please fill this in.",
    badEmail: "That email does not look right.",
    badPhone: "Please enter the full number with country code.",
    failed: "We could not send your request. Please try again, or call us.",
    sentTitle: "Enquiry received",
    sentBody: "Thank you. We will reply by email or phone.",
  },
  whyLabel: "Why One Glyde",
  whyTitle: "Why building owners choose drone cleaning",
  whyLede: "The same clean façade, without anyone hanging off the building.",
  why: [
    { icon: "shield", title: "Nobody at height", body: "The crew works from the ground, with the area below closed off." },
    { icon: "clock", title: "Faster to start", body: "Nothing to rig or build, so a clean can be planned in days." },
    { icon: "people", title: "Less disruption", body: "Nothing fixed to the building, and no cradle passing anyone's window." },
    { icon: "spray", title: "Cleaner glass", body: "RO purified water through a controlled nozzle, so glass dries without spots." },
    { icon: "layers", title: "Every surface, one visit", body: "Glass, aluminium cladding, concrete and stone, each at its own pressure." },
    { icon: "report", title: "A record of the result", body: "A before-and-after report with photos after every clean." },
  ],
  band1: { title: "Sounds like what your building needs?", body: "Send one enquiry and we'll call you back to arrange a site survey." },
  buildingsLabel: "Where we work",
  buildingsTitle: "Buildings we clean",
  buildingsLede: "Tall, dusty and hard to reach is what the drone is for.",
  buildings: [
    { title: "Office towers", body: "Curtain walls and glazing, cleaned outside office hours.", image: "/images/glass-highrise.jpg" },
    { title: "Residential towers", body: "No cradle passing balconies and bedroom windows.", image: "/images/residential-towers.jpg" },
    { title: "Hotels and hospitals", body: "Short windows, away from entrances and occupied rooms.", image: "/images/hotel-facade.jpg" },
    { title: "Malls and airports", body: "Large glass frontages, cleaned at night or off-peak.", image: "/images/commercial-mall.jpg" },
    { title: "Industrial sites", body: "Tall structures that would otherwise need scaffolding.", image: "/images/industrial-warehouse.jpg" },
    { title: "Heritage buildings", body: "Nothing fixed to the structure, method agreed first.", image: "/images/heritage-monument.jpg" },
  ],
  stepsLabel: "How it works",
  stepsTitle: "From enquiry to a clean façade",
  stepsLede: "Five steps, and we tell you where you are at each one.",
  step: "Step",
  steps: [
    { icon: "quote", title: "Send an enquiry", body: "Fill in the form on this page. We call or email you back with the next steps." },
    { icon: "survey", title: "Site survey", body: "We look at the façade, the height, the access around the building and the wind." },
    { icon: "contract", title: "Plan and price", body: "You get a written plan with the scope, the schedule, the safety measures and the price." },
    { icon: "drone", title: "Cleaning", body: "The crew sets up on the ground, closes off the area below and cleans the façade in planned drops." },
    { icon: "report", title: "Report", body: "You receive a before-and-after report of what was cleaned, with photos from the drone." },
  ],
  band2: { title: "See what a drone can do for your building", body: "Tell us the height and the city. We'll take it from there." },
  faqLabel: "Questions",
  faqTitle: "Frequently asked questions",
  faq: [
    { q: "How high can the drone clean?", a: "Up to 120 metres. On taller towers it covers the lower and middle floors, and the building's own access system handles the rest." },
    { q: "Which surfaces can you clean?", a: "Glass and curtain walls, aluminium composite panels, concrete and stone." },
    { q: "How is the price worked out?", a: "From the façade area, height, surface, access and how often you want it cleaned. We confirm it after the site survey." },
    { q: "Can you do a regular contract?", a: "Yes. We do single cleans, and monthly or annual programmes." },
    { q: "Will people in the building be disturbed?", a: "We work in zones at times agreed with your facilities team, so most people won't notice much." },
  ],
  closeTitle: "Ready to get your building cleaned?",
  closeBody: "Send the form, call us or message us on WhatsApp.",
  call: "Call",
  whatsapp: "WhatsApp",
} as const;

/** The page every form ends on, on the site and the landing page alike. */
export const thanksPage = {
  metaTitle: "Thank You | One Glyde",
  label: "Enquiry received",
  title: "Thank you. We have your enquiry",
  body: "Someone from our team will call or email you shortly, on the details you gave us.",
  next: [
    { title: "We call you", body: "A short call to understand the building and what you need." },
    { title: "Site survey", body: "We look at the façade, the height and the access around it." },
    { title: "Written plan", body: "You get the scope, the schedule and the price in writing." },
  ],
  home: "Back to the website",
  call: "Call us",
  whatsapp: "WhatsApp",
  mail: "Anything to add? Write to",
} as const;
