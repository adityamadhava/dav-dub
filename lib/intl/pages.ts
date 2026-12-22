// One Glyde's own wording for the pages this edition has in common with the
// main site: written for readers and search in the Middle East, not copied.
// Only what is confirmed about the system is stated; no licences, offices or
// past projects are claimed.

export const technologyPage = {
  metaTitle: "Façade Cleaning Drone Technology for Middle East High-Rises",
  metaDescription:
    "How One Glyde's façade cleaning drone works: a heavy-lift drone, a controlled spray nozzle, RO water pumped from the ground, planned cleaning paths and site safety, for towers across the Middle East.",
  eyebrow: "Technology",
  title: "The drone system behind a clean tower",
  lede: "Five parts work together: the aircraft, the spray nozzle, the water unit on the ground, the cleaning path and the safety plan. The heavy equipment never leaves the ground, which suits tall glass buildings in hot, dusty cities.",
  systemsLabel: "The system",
  systemsTitle: "Five parts, one job",
  systems: [
    {
      id: "platform",
      title: "Heavy-lift cleaning drone",
      body: "An industrial multirotor carries the nozzle and hose to the façade. It does not carry the water, so its lifting power goes into reaching the glass and holding position there.",
      points: ["Reaches up to 120 metres", "Carries the nozzle and hose, not the water", "Camera and sensors for positioning"],
      image: "/images/drone-cleaning-platform.jpg",
    },
    {
      id: "spray-system",
      title: "Spray and washing nozzle",
      body: "A specialised nozzle lays water on the surface in a controlled pattern. Pressure is chosen during the site assessment, because coated glass, metal cladding and stone each need a different touch.",
      points: ["Pressure set per surface", "Controlled, even pattern", "Fed without a break from the ground"],
      image: "/images/hero-drone-facade.jpg",
    },
    {
      id: "water-supply",
      title: "RO water and ground unit",
      body: "Desert dust and hard water leave marks on glass. The ground unit filters water to RO quality and pumps it up a managed hose, so the glass dries with fewer spots.",
      points: ["RO / purified water", "Pump and tanks stay on the ground", "Managed hose from unit to drone"],
      image: "/images/ground-water-system.jpg",
    },
    {
      id: "cleaning-path",
      title: "Planned cleaning path",
      body: "Each elevation is divided into drops and flown in order, worked out from the site survey. The crew follows the work on a live camera view, so no bay is missed or washed twice.",
      points: ["Route planned from the survey", "Zone by zone coverage", "Live camera view for the crew"],
      image: "/images/glass-highrise.jpg",
    },
    {
      id: "safety",
      title: "Safety and control",
      body: "Before any flight we assess the façade, the wind and the ground below. The crew flies from the ground inside limits agreed for that building.",
      points: ["Exclusion zone under the work area", "Wind and visibility limits per site", "Emergency steps agreed with your team"],
      image: "/images/residential-towers.jpg",
    },
  ],
  whyLabel: "Why it is built this way",
  whyTitle: "Designed around heat, dust and height",
  why: [
    { title: "Nobody on the façade", body: "In summer heat, a person on a cradle is at risk. With a drone, the crew works from the ground, in shade where the site allows." },
    { title: "Quick to set up", body: "There is no cradle to rig or scaffold to build, so washing more often after dusty weather becomes practical." },
    { title: "Water where it is needed", body: "A controlled nozzle and purified water limit waste and spotting, which matters where water is scarce." },
  ],
};

export const solutionsPage = {
  metaTitle: "Drone Façade and High-Rise Cleaning Services in the Middle East",
  metaDescription:
    "One Glyde's drone cleaning services for the Middle East: façade cleaning, high-rise cleaning, inspection reports and maintenance contracts for glass towers, cladding, concrete and stone.",
  eyebrow: "Solutions",
  title: "Drone cleaning services for buildings in the Middle East",
  lede: "Four services, each starting with a site survey. Choose a single clean, or a programme that keeps a façade clear of dust through the year.",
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
      "Dust settles on a façade within days in this climate, and there is little rain to rinse it. One Glyde washes the exterior with a drone: the aircraft carries the nozzle, and purified water is pumped from a unit on the ground.",
      "During the site assessment we set the pressure and pattern for each surface, so one visit can cover a glass tower, its metal-clad podium and its stone base.",
    ],
    highlightsTitle: "Surfaces we clean",
    highlights: [
      { title: "Glass and curtain walls", body: "Clear, tinted, reflective and coated glass, washed with RO water to limit spotting." },
      { title: "Aluminium composite panels", body: "Cladding cleaned at a pressure chosen for the panel finish." },
      { title: "Concrete", body: "Exposed and painted concrete, with dust and deposits washed from the face." },
      { title: "Stone", body: "Natural and engineered stone, with the method agreed for the stone before work starts." },
    ],
    image: "/images/hero-drone-facade.jpg",
  },
  {
    slug: "high-rise-cleaning",
    title: "High-rise cleaning",
    metaTitle: "High-Rise and Tower Cleaning by Drone in the Middle East",
    summary: "Upper floors reached from the air, with less reliance on cradles, scaffolding and rope access.",
    intro: [
      "On a tall tower, most of the cost and risk of cleaning lies in getting people to the glass. One Glyde sends a drone up instead, and it works the elevation in planned drops while the crew stays on the ground.",
      "The system reaches up to 120 metres. On taller towers it covers the lower and middle floors, and the building's own access system serves the floors above.",
    ],
    highlightsTitle: "Why it suits tall buildings",
    highlights: [
      { title: "Less rigging", body: "Less dependence on cradles, scaffolding and suspended platforms." },
      { title: "Crew on the ground", body: "Nobody hangs from a rope or stands in a cradle in the heat." },
      { title: "Planned drops", body: "The façade is covered in order, zone by zone." },
      { title: "Around occupants", body: "Zones and timings are agreed with your facilities team." },
    ],
    image: "/images/glass-highrise.jpg",
  },
  {
    slug: "inspection-and-reporting",
    title: "Inspection and reporting",
    metaTitle: "Drone Façade Inspection and Reports for Middle East Buildings",
    summary: "The façade recorded before and after cleaning, delivered as a report with images.",
    intro: [
      "Before cleaning, the drone records the condition of the façade, which helps us plan the work and gives you a dated record. After cleaning, a second pass shows the result.",
      "How the camera is used is agreed with the building owner first.",
    ],
    highlightsTitle: "What the report covers",
    highlights: [
      { title: "Survey before cleaning", body: "The condition of each elevation, recorded before work starts." },
      { title: "Record after cleaning", body: "The same areas captured again once the wash is done." },
      { title: "Images", body: "High-resolution photographs of the elevations covered." },
    ],
    image: "/images/drone-cleaning-platform.jpg",
  },
  {
    slug: "maintenance-contracts",
    title: "Maintenance contracts",
    metaTitle: "Façade Cleaning Contracts for Towers in the Middle East",
    summary: "A single clean, or a monthly or annual programme planned around your building.",
    intro: [
      "A façade costs less to look after when cleaning is planned ahead instead of ordered after a dust storm. One Glyde offers single cleans and recurring programmes.",
      "Every contract starts with a site survey. The schedule is agreed with your facilities team and planned around the summer months.",
    ],
    highlightsTitle: "Contract options",
    highlights: [
      { title: "One-time", body: "A single clean for a handover, an event or a first trial of drone cleaning." },
      { title: "Monthly", body: "Regular washing for buildings where appearance matters every week." },
      { title: "Annual", body: "A year-round programme with every clean scheduled in advance." },
      { title: "Reports included", body: "A before-and-after record with each clean." },
    ],
    image: "/images/residential-towers.jpg",
  },
];

export const applicationsPage = {
  metaTitle: "Drone Cleaning for Towers, Hotels, Malls and Airports in the Middle East",
  metaDescription:
    "Where One Glyde's façade cleaning drone is used: office towers, residential high-rises, hotels, hospitals, malls, airports, industrial sites and heritage buildings across the Middle East.",
  eyebrow: "Applications",
  title: "The buildings we clean",
  lede: "Any building with a tall exterior that dust reaches and people struggle to. Here is how the work is planned for each kind.",
  segments: [
    { id: "commercial", title: "Office towers and business districts", body: "On a glass tower the façade is the first thing a tenant or visitor sees. We clean around office hours and can plan one programme for several towers.", points: ["Curtain walls and glazing", "Cleaning outside office hours", "Programmes across a district or campus"], image: "/images/glass-highrise.jpg" },
    { id: "residential", title: "Residential towers and communities", body: "Apartment towers are cleaned without a cradle passing residents' balconies and windows. Dates and zones are agreed with the owners' association or building manager.", points: ["Planned with the building manager", "Zones agreed around residents", "Annual programmes"], image: "/images/residential-towers.jpg" },
    { id: "hospitality-healthcare", title: "Hotels and hospitals", body: "These buildings never close, and guests and patients notice the exterior. Work is planned in short windows, away from entrances and occupied rooms.", points: ["Quiet, planned access", "Work kept clear of guest and patient areas", "Regular cycles"], image: "/images/hotel-facade.jpg" },
    { id: "retail-transport", title: "Malls and airports", body: "Large glazed frontages and roofs stand over busy public areas. We set exclusion zones on the ground and work at night or off-peak.", points: ["Large areas of glass", "Exclusion zones over public areas", "Night and off-peak work"], image: "/images/commercial-mall.jpg" },
    { id: "industrial", title: "Industrial plants and warehouses", body: "Large sheds and tall structures collect dust fast. The drone reaches elevations that would otherwise need scaffolding.", points: ["Tall structures and elevations", "Inspection before and after", "Planned maintenance"], image: "/images/industrial-warehouse.jpg" },
    { id: "heritage", title: "Landmarks and heritage buildings", body: "On sensitive surfaces scaffolding is intrusive and fixings are unwelcome. The method is agreed with the conservation requirements before any water touches the stone.", points: ["Methods agreed with conservators", "Nothing fixed to the structure", "Inspection before and after"], image: "/images/heritage-monument.jpg" },
  ],
};

export const howPage = {
  metaTitle: "How Drone Façade Cleaning Works: Survey, Plan, Cleaning, Report",
  metaDescription:
    "The four steps of a One Glyde drone cleaning job in the Middle East, from site survey and plan to the cleaning day and the report, and how it compares with cradles and rope access.",
  eyebrow: "How it works",
  title: "From first survey to final report",
  lede: "A drone cleaning job has four steps, and the crew stays on the ground for all of them.",
  stepsLabel: "The steps",
  steps: [
    { title: "Site survey", body: "We assess the façade materials, height, access for the ground unit, wind and the area below.", tags: ["Façade material", "Height", "Wind", "Ground access"] },
    { title: "Plan and quote", body: "You receive a priced plan with scope, schedule, water routing and safety measures, and a date is agreed with your facilities team.", tags: ["Scope and price", "Schedule", "Water routing", "Safety plan"] },
    { title: "Cleaning", body: "The crew sets up the ground unit and flies the planned drops, zone by zone, with an exclusion zone below. In summer the work is timed around the heat.", tags: ["Ground unit", "Planned drops", "Exclusion zone"] },
    { title: "Report", body: "You receive a before-and-after report of the areas cleaned, with images from the drone.", tags: ["Before and after", "Images"] },
  ],
  compareLabel: "Compared",
  compareTitle: "Drone cleaning and traditional access",
  compareHead: { criterion: "", traditional: "Cradle, rope or scaffold", drone: "Drone" },
  compare: [
    { criterion: "Safety", traditional: "People work at height, in the heat.", drone: "The crew stays on the ground; the drone goes to the façade." },
    { criterion: "Time", traditional: "Access systems are rigged, moved and taken down.", drone: "Quick to deploy, with less setup where the site allows." },
    { criterion: "Cost", traditional: "Access equipment and large crews drive the price.", drone: "Less dependence on cradles, scaffolding and large crews." },
    { criterion: "Water", traditional: "Manual washing; use varies from crew to crew.", drone: "Purified water applied through a controlled nozzle." },
    { criterion: "Consistency", traditional: "Results vary across a large façade.", drone: "The planned area is covered in order." },
    { criterion: "Disruption", traditional: "Rigging over balconies, entrances and walkways.", drone: "Nothing fixed to the building; zones agreed in advance." },
  ],
};

export const faqPage = {
  metaTitle: "Drone Façade Cleaning FAQ for the Middle East",
  metaDescription:
    "Answers about drone façade cleaning in the Middle East: height, dust and heat, water, safety, pricing and maintenance contracts.",
  eyebrow: "FAQ",
  title: "Questions about drone cleaning",
  lede: "What building owners and facilities managers in the region ask us most.",
  groups: [
    {
      title: "Buildings and surfaces",
      items: [
        { q: "How high can the drone clean?", a: "Up to 120 metres. What is possible on your building also depends on its shape, the hose route and conditions on site, which we check in the survey." },
        { q: "What about towers taller than 120 metres?", a: "The drone covers the height within its reach. The floors above still need the building's own access system." },
        { q: "Can you clean tinted or coated glass?", a: "Yes. It is washed with purified water at a pressure set during the site assessment. For specialist coatings we check the manufacturer's care guidance first." },
        { q: "Which surfaces besides glass?", a: "Aluminium composite panels, concrete and stone, with the method and pressure agreed for each." },
      ],
    },
    {
      title: "Heat, dust and water",
      items: [
        { q: "Can you work in summer?", a: "The crew works from the ground, not on the façade, and the work is timed around the heat." },
        { q: "What happens in wind or a dust storm?", a: "Each site's flight plan sets limits for wind and visibility. Cleaning is rescheduled when conditions fall outside them." },
        { q: "Where does the water come from?", a: "From a source agreed with your facilities team. It is filtered to RO quality on the ground and pumped to the drone through a managed hose." },
        { q: "How often should a façade be washed here?", a: "It depends on the location, the dust and how the building should look. We recommend a frequency after the survey." },
      ],
    },
    {
      title: "Safety, price and contracts",
      items: [
        { q: "What if the drone fails?", a: "Every job has a safety plan: an exclusion zone below the work area, a trained crew on the ground and emergency steps agreed with your team." },
        { q: "Will occupants be disturbed?", a: "Work is planned in zones, with timings agreed with your facilities team to keep disruption low." },
        { q: "How is the price worked out?", a: "Mainly from façade area, height, surface, access and how often you want cleaning. The site survey sets the final price." },
        { q: "Do you offer maintenance contracts?", a: "Yes: single cleans, and monthly or annual programmes with each clean scheduled in advance and a report afterwards." },
      ],
    },
  ],
};

export const aboutPage = {
  metaTitle: "About One Glyde: Drone Façade Cleaning for the Middle East",
  metaDescription:
    "One Glyde cleans the façades of tall buildings in the Middle East and Asia with a heavy-lift drone, while the crew stays on the ground. What we do and how we work.",
  eyebrow: "About",
  title: "Clean towers, with nobody at height",
  lede: "One Glyde cleans the outside of tall buildings with a drone. The crew stays on the ground, the water stays on the ground, and the façade gets washed in planned drops.",
  storyLabel: "What we do",
  storyTitle: "A different way to reach the glass",
  story: [
    "Cities in the Middle East build tall and in glass, in a climate that covers a façade in dust within days. For decades the answer has been people in cradles and on ropes, working in the sun.",
    "We use a heavy-lift drone instead. It carries a cleaning nozzle to the façade, and purified water is pumped to it from a unit on the ground. The same system washes glass, metal cladding, concrete and stone.",
    "Every job is planned around the building: its height, its surfaces, its surroundings and the people who use it.",
  ],
  valuesLabel: "How we work",
  valuesTitle: "Four things we hold to",
  values: [
    { title: "Safety first", body: "No one works at height. Every job has an exclusion zone, operating limits and an emergency plan." },
    { title: "Planned in writing", body: "Scope, schedule and safety measures are set down in a plan before any date is fixed." },
    { title: "Plain answers", body: "If a drone is not the right tool for your building, or covers only part of it, we say so." },
    { title: "A record every time", body: "Each clean ends with a before-and-after report." },
  ],
};

export const safetyPage = {
  metaTitle: "Safety in Drone Façade Cleaning for the Middle East",
  metaDescription:
    "How One Glyde plans a safe drone cleaning job: site assessment, exclusion zones, weather limits and emergency procedures for buildings in the Middle East.",
  eyebrow: "Safety",
  title: "How we keep a job safe",
  lede: "The main safety measure is the method itself: nobody leaves the ground. The rest is planning, written down before the first flight.",
  stepsLabel: "On every job",
  steps: [
    { title: "Site assessment", body: "Façade, height, wind, obstacles and the ground below are checked before a plan is written." },
    { title: "Exclusion zone", body: "The area under the drone is closed off, with zones and timings agreed with your facilities team." },
    { title: "Operating limits", body: "Limits for wind, visibility and heat are set for the site. Outside them, the work is rescheduled." },
    { title: "Trained crew on the ground", body: "The pilot and crew work from the ground, clear of the work area, with a live camera view." },
    { title: "Emergency procedures", body: "What happens if something goes wrong is agreed with your team in advance." },
  ],
  note: "We share the safety plan for your site with you before any job.",
};
