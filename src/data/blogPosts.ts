export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  snippet: string;
  readTime: string;
  content: string[];
}

const blogPosts: BlogPost[] = [
  {
    slug: "how-often-replace-hvac-filter",
    title: "How Often Should You Replace Your HVAC Filter?",
    date: "Jan 12, 2025",
    category: "Maintenance",
    snippet:
      "A simple monthly check can extend your system's life and keep your energy bills in check. Here's how to know when it's time.",
    readTime: "4 min read",
    content: [
      "Your HVAC filter is the unsung hero of indoor comfort. It traps dust, pollen, pet dander, and other airborne particles before they reach your furnace, air handler, or AC coils. When it gets clogged, your system has to work harder — and that costs you money in higher utility bills and shorter equipment life.",
      "The short answer: most homeowners should replace a standard 1-inch fiberglass or pleated filter every 30 to 90 days. But the right interval depends on your filter type, your home, and your lifestyle.",
      "If you have pets, kids, or live in a dusty area, lean toward the 30-day end. If your home is small, you don't have pets, and your system runs lightly, every 90 days is usually fine. Higher-MERV pleated filters can last 60–90 days; thicker 4- to 5-inch media filters can last 6–12 months.",
      "How to check: pull the filter out and hold it up to a light. If you can't see light through it, replace it. If the filter looks gray or matted with debris, replace it — even if you replaced it recently.",
      "Why this matters: a dirty filter restricts airflow, which makes your blower work harder. That extra strain can shorten the life of your motor, freeze your AC coils in summer, or cause your furnace to short-cycle in winter. A $10 filter saved in time can prevent a $1,000 repair.",
      "Pro tip: write the install date on the edge of the filter with a marker. Or set a reminder on your phone for the first of every month. Future you will thank you.",
    ],
  },
  {
    slug: "signs-replace-furnace",
    title: "5 Signs It's Time to Replace Your Furnace",
    date: "Dec 4, 2024",
    category: "Buying Guide",
    snippet:
      "Strange noises, rising bills, uneven heating — your furnace is trying to tell you something. Here's what to listen for.",
    readTime: "6 min read",
    content: [
      "A well-maintained furnace can last 15 to 20 years. Beyond that, you're often spending more in repairs and energy bills than a new system would cost. Here are five signs your furnace is asking to be retired.",
      "1. It's older than 15 years. The U.S. Department of Energy estimates the average furnace lasts 15–20 years. If yours is in that range and starting to act up, replacement usually beats repair.",
      "2. Your energy bills keep climbing. Furnaces lose efficiency as they age. If your gas bill is creeping up year over year — even after accounting for rate hikes — your system is working harder for less heat.",
      "3. You're calling for repairs more than once a season. The general rule: if a single repair costs more than 50% of a new furnace, replace. If you're spending $300–500 every winter on patches, that money is better invested in a new high-efficiency unit.",
      "4. Strange noises. Banging, popping, screeching, or rattling are signs of internal damage — cracked heat exchangers, failing motors, or loose components. Some are serious safety issues (a cracked heat exchanger can leak carbon monoxide).",
      "5. Uneven heating or short cycling. If some rooms are freezing while others bake, or your furnace turns on and off rapidly, the system can no longer keep up. New equipment with proper sizing fixes both.",
      "When in doubt, get a professional opinion. A reputable HVAC contractor will tell you honestly whether a repair makes sense or replacement is the better long-term move. Watch out for anyone who pushes a new system without inspecting the old one first.",
    ],
  },
  {
    slug: "heat-pump-vs-furnace",
    title: "Heat Pump vs. Furnace: Which Is Right for You?",
    date: "Nov 18, 2024",
    category: "Comparison",
    snippet:
      "Both heat your home — but they work very differently. We break down the costs, climate fit, and long-term savings.",
    readTime: "8 min read",
    content: [
      "If you're replacing your heating system, you've probably heard the heat pump pitch: more efficient, cleaner, and one unit handles both heating and cooling. But are they really better than a traditional furnace? It depends on where you live, what fuel you have, and how much you're willing to pay up front.",
      "How they work: a furnace generates heat by burning gas, oil, or propane (or via electric resistance). A heat pump moves existing heat from outside air into your home using a refrigerant cycle — even in cold weather, there's heat in the air to extract.",
      "Efficiency: a modern heat pump can deliver 2–4 times more heating energy than the electricity it consumes. Even high-efficiency furnaces top out around 95–98% conversion. On paper, the heat pump wins big.",
      "But cold climates change the math. As outdoor temperatures drop below freezing, heat pump efficiency falls. Below about 20°F, most standard heat pumps need supplemental heat (electric resistance or a backup furnace). Cold-climate heat pumps work down to -15°F but cost more.",
      "Cost: heat pumps usually cost more to install — $4,000–$8,000 for a standard unit vs. $3,000–$6,000 for a comparable gas furnace. Cold-climate models or full dual-fuel systems can run $10,000+. Federal and state rebates can knock thousands off heat pump installs in 2024–2025.",
      "Operating cost: in mild climates with cheap electricity, heat pumps almost always cost less to run. In colder climates with cheap natural gas, a furnace can come out ahead. Run the numbers using your local utility rates before deciding.",
      "Environmental impact: a heat pump powered by your grid will almost always produce fewer emissions than burning fossil fuels at home — especially as the grid gets cleaner. If decarbonization matters to you, the heat pump is the clear choice.",
      "Bottom line: in mild and moderate climates, heat pumps are increasingly the obvious pick. In harsh cold climates with affordable gas, a high-efficiency furnace (or a dual-fuel hybrid) is still hard to beat. A trusted local HVAC contractor can model both options for your specific home.",
    ],
  },
  {
    slug: "ductless-mini-split-pros-cons",
    title: "Ductless Mini-Splits: Are They Worth It?",
    date: "Oct 22, 2024",
    category: "Buying Guide",
    snippet:
      "Quiet, efficient, and zone-controlled — but not the right fit for every home. Here's when a mini-split makes sense.",
    readTime: "5 min read",
    content: [
      "Ductless mini-split systems have exploded in popularity over the last decade. They're efficient, quiet, and don't require existing ductwork. But they're not always the right answer — here's how to decide.",
      "How they work: a mini-split has an outdoor compressor connected to one or more indoor air handlers via a small refrigerant line. Each indoor unit cools (or heats, if it's a heat pump model) one zone independently. No ducts. No central air handler.",
      "When mini-splits shine: home additions, garages, finished basements, sunrooms, or any space where extending existing ductwork would be expensive or impossible. Older homes without forced-air systems are also great candidates.",
      "Energy efficiency: because each zone is controlled independently, you only cool or heat the rooms you're using. That can cut operating costs by 20–40% compared to running a central system for the whole house.",
      "What you give up: aesthetics. The indoor air handlers are visible — usually mounted high on a wall, ceiling, or floor. Some homeowners love the modern look; others find them intrusive. There are recessed and concealed-duct mini-split options if appearance matters.",
      "Cost: a single-zone mini-split runs $3,000–$5,000 installed. Multi-zone systems for a whole house can hit $10,000–$15,000+. That's competitive with central HVAC if you don't have ductwork, but more expensive if you do.",
      "Bottom line: mini-splits are fantastic for additions, problem rooms, and ductless homes. For a typical American home with existing ductwork in good shape, central HVAC is usually still the better value.",
    ],
  },
  {
    slug: "annual-hvac-maintenance-checklist",
    title: "Your Annual HVAC Maintenance Checklist",
    date: "Sep 30, 2024",
    category: "Maintenance",
    snippet:
      "A 15-minute monthly walk-through and two professional tune-ups a year is all it takes to add years to your system.",
    readTime: "5 min read",
    content: [
      "An HVAC system is the most expensive appliance in most homes. A little routine maintenance keeps it running efficiently and avoids the kind of breakdowns that always seem to happen on the hottest or coldest day of the year. Here's what to do — and when.",
      "Monthly (5 minutes). Check the air filter. Replace if dirty. Walk around the outdoor condenser and clear away leaves, grass clippings, or anything within 2 feet of the unit. Glance at your thermostat — make sure the schedule still matches your routine.",
      "Quarterly (15 minutes). Vacuum the supply and return vents. Visually check the indoor unit for any signs of moisture, rust, or unusual noise. Test your thermostat by switching modes — make sure heat and cool both kick on within a minute or two.",
      "Spring (before cooling season). Schedule a professional tune-up for the AC. The tech will check refrigerant levels, clean the outdoor coil, test electrical connections, lubricate moving parts, and inspect the condensate drain.",
      "Fall (before heating season). Same idea, but for the furnace or heat pump. The tech will inspect the heat exchanger for cracks, test the burner and ignition, check carbon monoxide levels, and verify the blower motor is operating cleanly.",
      "Why it matters: skipping annual service is like skipping oil changes on your car. The system will run for a while, but parts wear out faster, efficiency drops, and warranty claims often require proof of regular maintenance. A $150 tune-up is the cheapest insurance you can buy.",
    ],
  },
  {
    slug: "smart-thermostat-upgrade",
    title: "Should You Upgrade to a Smart Thermostat?",
    date: "Sep 8, 2024",
    category: "Buying Guide",
    snippet:
      "Smart thermostats save most homeowners 10–15% on heating and cooling. Here's whether the upgrade pays for itself.",
    readTime: "4 min read",
    content: [
      "Smart thermostats are one of the simplest HVAC upgrades — a $200 device that often pays for itself within two years. But they're not magic, and they don't work equally well for every household.",
      "What they do better: smart thermostats learn your schedule and adjust automatically. They know when you're home, asleep, or away. Some use your phone's location to set back when you leave. Most show you energy-use reports so you can see exactly where your money is going.",
      "Real savings: ENERGY STAR estimates 8–10% savings on heating and 10–15% on cooling for most homes. That's $100–$200 per year for a typical American home. Higher savings if your old thermostat was a non-programmable analog dial.",
      "When upgrading is a no-brainer: you have a non-programmable thermostat, you forget to adjust it manually, your schedule changes often, or you want remote control from your phone. Vacation homes especially benefit — turn the AC on from your phone an hour before you arrive.",
      "When it might not be worth it: if you already have a well-set programmable thermostat that matches your routine, the savings shrink. Same if you're home all day, every day, with a fixed schedule.",
      "Compatibility: most modern HVAC systems work fine. The catch: some older heat pumps or zoned systems need extra wiring (specifically a C-wire). A reputable installer can usually run one in 30–60 minutes.",
      "Top picks: Google Nest, Ecobee, and Honeywell Home all make solid options in the $130–$250 range. All of them work with major voice assistants and most home-automation systems.",
    ],
  },
  {
    slug: "ac-not-cooling",
    title: "5 Reasons Your AC Isn't Cooling Properly",
    date: "Aug 14, 2024",
    category: "Troubleshooting",
    snippet:
      "Before you call for service, check these five things. Some are 30-second fixes you can handle yourself.",
    readTime: "5 min read",
    content: [
      "Your AC is running but the house isn't cooling down. Frustrating — but before you assume the worst, check these five common causes. Two or three of them you can fix in under a minute.",
      "1. Dirty air filter. The most common cause. A clogged filter restricts airflow so badly that the system can't move enough cool air through the house. Pull it out, hold it up to the light. If it's gray or matted, replace it. Cooling often improves within 30 minutes.",
      "2. Thermostat is set wrong. Sounds obvious, but it happens — especially with smart thermostats running schedules you forgot about. Make sure it's set to COOL (not just FAN) and the temperature is at least 3°F below the current room temperature.",
      "3. Outdoor unit is blocked. The outdoor condenser needs airflow to dump heat. If it's surrounded by tall grass, leaves, mulch, or a fence less than 2 feet away, it can't breathe. Clear a 2-foot perimeter and gently hose off the fins (no pressure washer).",
      "4. Frozen evaporator coil. If you see ice on the indoor unit's refrigerant lines, your coil is frozen. Common causes: low refrigerant or restricted airflow (back to that filter again). Turn the system OFF for 2–4 hours to thaw. If it freezes again after restart, call for service.",
      "5. Refrigerant leak. AC systems are sealed — they don't burn refrigerant like a car burns gas. If your system is low on refrigerant, you have a leak. This isn't a DIY fix. Call a licensed HVAC tech to find and repair the leak before recharging.",
      "If none of these fix it: you're probably looking at a failing capacitor, contactor, or compressor. Time to call a pro. Most diagnostic visits run $80–$150, and most repairs are well under $500.",
    ],
  },
  {
    slug: "indoor-air-quality-guide",
    title: "Indoor Air Quality: A Beginner's Guide",
    date: "Jul 21, 2024",
    category: "Indoor Air Quality",
    snippet:
      "Filters, humidifiers, dehumidifiers, UV lights — what actually moves the needle on the air you breathe at home.",
    readTime: "6 min read",
    content: [
      "Indoor air can be 2–5 times more polluted than outdoor air. We spend roughly 90% of our time inside. That math should make every homeowner pay attention to indoor air quality (IAQ). Here's what actually works — and what doesn't.",
      "Better air filters. The simplest upgrade: switch from a basic fiberglass filter (MERV 4–6) to a pleated MERV 11–13 filter. You'll trap pollen, pet dander, mold spores, and most fine dust. Don't go higher than MERV 13 unless your system was designed for it — too restrictive can damage your blower.",
      "Whole-home humidifier. If your home feels dry in winter (static shock, dry skin, cracked wood floors), a whole-home humidifier installed on your furnace plenum can keep humidity in the comfortable 30–45% range. Cheap to run; huge comfort improvement.",
      "Whole-home dehumidifier. Common in basements and humid southern climates. Keeps indoor humidity below 55% to prevent mold growth, dust mites, and that damp basement smell. Often paired with a fresh-air intake.",
      "UV germicidal lights. Mounted inside the air handler, UV-C lamps kill mold and bacteria as air passes by. Modest improvement for most homes, bigger benefit for households with allergies, asthma, or compromised immune systems.",
      "What doesn't work as well as advertised: ozone generators (actually bad for your lungs), most ionizers (mixed results), and air purifiers that you have to run separately in every room (true HEPA portables work, but only in the room they're in).",
      "Where to start: a MERV 11–13 filter and a humidity check. That covers 80% of the IAQ wins for most homes. Beyond that, talk to a professional about what your specific home needs.",
    ],
  },
  {
    slug: "summer-energy-bill-spike",
    title: "Why Did My Summer Energy Bill Spike?",
    date: "Jun 5, 2024",
    category: "Troubleshooting",
    snippet:
      "Got a sticker-shock electric bill in July or August? Here are the seven most common reasons — and how to fix each.",
    readTime: "5 min read",
    content: [
      "You opened your electric bill and your jaw dropped. Before you panic — most summer bill spikes have a small handful of usual suspects. Walk through these seven causes and you'll likely find your culprit.",
      "1. The weather. Obviously. Hotter summers mean longer AC runtime. Check your bill's degree-day comparison if your utility provides one — it'll tell you whether it was actually hotter than last year.",
      "2. Dirty filter. We say it a lot because it's true. A clogged filter forces your AC to run longer to hit the same temperature. Costs you 5–15% in efficiency.",
      "3. Thermostat set lower than usual. Even one or two degrees lower can add 10–20% to your cooling cost. Try 78°F when home, 82°F when away. Use a ceiling fan to feel cooler at higher set points.",
      "4. New appliance. Did you add a second fridge, a hot tub, an EV, or a window AC? Any of those can show up as a meaningful jump on the bill.",
      "5. Air leaks and poor insulation. If your home leaks cool air to the outside, your AC is essentially cooling the neighborhood. Check door and window weatherstripping. An energy audit (often free or subsidized) can pinpoint the worst leaks.",
      "6. Aging AC. Older systems lose 1–2% efficiency per year. A 15-year-old AC might use 25%+ more electricity than a new high-SEER model to deliver the same comfort.",
      "7. Refrigerant leak. Low refrigerant means the AC runs constantly without ever cooling well. You'll usually notice the comfort drop before the bill does, but not always. A tech can verify in one visit.",
      "Quick wins: replace the filter, raise the thermostat 2°F, run ceiling fans, and close blinds on south- and west-facing windows during peak sun. Those four changes alone often cut summer bills 15–20%.",
    ],
  },
];

export default blogPosts;
