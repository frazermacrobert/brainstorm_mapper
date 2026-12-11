// Who Knew: people data
// ---------------------------------------------------------------
// DEMO DATA. The first person holds real facts under a placeholder
// name, team, office and start date: change those four fields.
// Everyone else is made up. Replace them with real colleagues only
// once each person has approved their facts.
//
// Fields
//   id      short unique id, never reused
//   name    full name as it should appear
//   role    job title, sentence case
//   team    must match a key in TEAM_COLOURS below
//   office  "York" or "London"
//   start   date they joined, YYYY-MM-DD (used for the three-year clue)
//   email   work email, switches on "Say hello on Teams" (optional)
//   photo   link or data URI for their hub photo (optional, avatar used if blank)
//   facts   approved facts in their own words, most surprising first.
//           Each appearance uses two facts as clues and one as a bonus.

window.TEAM_COLOURS = {
  "Creative": "magenta",
  "Strategy": "violet",
  "Client services": "peach",
  "Digital": "teal",
  "Content": "yellow",
  "Operations": "blue"
};

window.PEOPLE = [
  { id: "demo", name: "Jamie Hart", role: "Strategy director", team: "Strategy", office: "York", start: "2024-03-04", email: "", photo: "",
    facts: [
      "I ran my own nightclub brand with a bouncy castle, free tiaras on entry and unlimited candyfloss.",
      "I made a card game about collective animal nouns that sold in over 20 countries.",
      "I lived in Cambodia for four years.",
      "I used to DJ to crowds of over 1,000 every week.",
      "I worked with a behaviour change lab focused on the bottom of the economic pyramid across South East Asia and sub-Saharan Africa.",
      "I got the same MBA as football legends Petr Čech and Jürgen Klinsmann.",
      "I specialised as a consultant in an HSE comms agency."
    ] },

  { id: "p01", name: "Priya Shah", role: "Account director", team: "Client services", office: "London", start: "2019-04-01",
    facts: ["I've been to every Glastonbury since 2007, mostly in the rain.", "I once appeared as an extra in a period drama, holding a goose.", "I can solve a Rubik's cube in under a minute."] },
  { id: "p02", name: "Tom Ellery", role: "Senior designer", team: "Creative", office: "York", start: "2022-09-12",
    facts: ["I restore old Vespas in my garage.", "I was a junior county chess champion.", "I've walked the whole Pennine Way, twice."] },
  { id: "p03", name: "Aisha Bello", role: "Lead developer", team: "Digital", office: "York", start: "2018-01-15",
    facts: ["I taught myself to code by building fan sites for a boy band.", "I keep bees on my allotment.", "I've run four marathons, each one in fancy dress."] },
  { id: "p04", name: "Ben Whitlock", role: "Writer", team: "Content", office: "York", start: "2024-06-03",
    facts: ["I wrote a crime novel during lockdown, and a real publisher asked to read it.", "I used to present a show on hospital radio.", "I can name every prime minister in order."] },
  { id: "p05", name: "Chloe Martin", role: "Senior strategist", team: "Strategy", office: "London", start: "2021-02-08",
    facts: ["I lived on a canal boat for three years.", "I went on a TV quiz show and won a toaster.", "I speak fluent Portuguese."] },
  { id: "p06", name: "Daniel Okafor", role: "Creative director", team: "Creative", office: "London", start: "2017-05-22",
    facts: ["I designed a beer label that's sold in supermarkets.", "I play bass in a wedding band.", "I once shook hands with the King at a youth awards ceremony."] },
  { id: "p07", name: "Ellie Robson", role: "Office manager", team: "Operations", office: "York", start: "2016-03-14",
    facts: ["I'm a qualified scuba diver and I've swum with sharks.", "I grew up on a sheep farm in the Dales.", "I bake a cake for every birthday in the office."] },
  { id: "p08", name: "Farah Hussain", role: "UX designer", team: "Digital", office: "York", start: "2024-05-07",
    facts: ["I have a black belt in taekwondo.", "I once got lost in Tokyo for a whole day and loved every minute.", "I can make croissants from scratch."] },
  { id: "p09", name: "George Pike", role: "Client partner", team: "Client services", office: "York", start: "2015-10-05",
    facts: ["I used to be a magician at children's parties.", "I've climbed Kilimanjaro.", "I collect vintage maps."] },
  { id: "p10", name: "Hannah Lee", role: "Content editor", team: "Content", office: "London", start: "2025-01-13",
    facts: ["I've had a poem published in a national newspaper.", "I volunteer at a cat rescue every weekend.", "I've been to 40 countries."] },
  { id: "p11", name: "Isaac Grant", role: "Strategist", team: "Strategy", office: "York", start: "2020-07-20",
    facts: ["I studied astrophysics before I moved into comms.", "My old band once supported a well-known indie act.", "I brew my own cider."] },
  { id: "p12", name: "Jess Turner", role: "Designer", team: "Creative", office: "York", start: "2025-04-22",
    facts: ["I do a very convincing seagull impression.", "I make ceramic mugs and sell them at a local market.", "I've done three skydives."] },
  { id: "p13", name: "Kieran Walsh", role: "Developer", team: "Digital", office: "London", start: "2022-11-01",
    facts: ["I built a robot that waters my plants.", "I played rugby for Ireland at under-18 level.", "I run a podcast about forgotten 90s cartoons."] },
  { id: "p14", name: "Lucy Fenwick", role: "Finance manager", team: "Operations", office: "York", start: "2021-08-16",
    facts: ["I was born on a ferry.", "I've done stand-up comedy at the Edinburgh Fringe.", "I knit jumpers for my dogs."] },
  { id: "p15", name: "Marcus Reid", role: "Account manager", team: "Client services", office: "York", start: "2024-02-19",
    facts: ["I went on a TV cooking show and went out in the first round.", "I've cycled from Land's End to John o'Groats.", "I'm a trained barista."] },
  { id: "p16", name: "Nadia Kowalski", role: "Head of strategy", team: "Strategy", office: "York", start: "2019-09-02",
    facts: ["I lived in Iceland for a year and saw the Northern Lights more than 50 times.", "I play the harp.", "I've read every Agatha Christie novel."] },
  { id: "p17", name: "Owen Price", role: "Motion designer", team: "Creative", office: "York", start: "2023-03-06",
    facts: ["I grow giant pumpkins for competitions.", "I have a tattoo of my favourite typeface.", "I used to build sets for a touring theatre company."] },
  { id: "p18", name: "Phoebe Clarke", role: "Senior writer", team: "Content", office: "York", start: "2018-06-11",
    facts: ["I was a competitive Irish dancer for 12 years.", "I interviewed a Hollywood actor for my student magazine.", "I make my own hot sauce."] },
  { id: "p19", name: "Rahul Mehta", role: "Digital producer", team: "Digital", office: "York", start: "2017-02-27",
    facts: ["I once fixed a stranger's car on the hard shoulder of the M62.", "I can juggle five balls.", "I won a regional baking competition with a cardamom cake."] },
  { id: "p20", name: "Sophie Bennett", role: "Account director", team: "Client services", office: "London", start: "2023-01-09",
    facts: ["I trained as an opera singer.", "I have an identical twin who also works in comms.", "I've done a wing walk."] },
  { id: "p21", name: "Theo Barnes", role: "IT support", team: "Operations", office: "York", start: "2025-06-30",
    facts: ["I built my own canoe.", "I'm a qualified football referee.", "I can recite a whole Monty Python film from memory."] },
  { id: "p22", name: "Uma Patel", role: "Strategy partner", team: "Strategy", office: "London", start: "2016-11-07",
    facts: ["I swam the English Channel as part of a relay team.", "I ran a supper club from my flat for five years.", "I'm learning Japanese."] },
  { id: "p23", name: "Will Harper", role: "Illustrator", team: "Creative", office: "York", start: "2020-01-27",
    facts: ["I once won a sandcastle competition in Cornwall.", "I draw a comic strip for a local newspaper.", "I've seen the same band live 60 times."] },
  { id: "p24", name: "Yasmin Ali", role: "Content producer", team: "Content", office: "York", start: "2024-09-23",
    facts: ["I used to write horoscopes for a teen magazine.", "I've visited every county in England.", "I'm a trained yoga teacher."] },
  { id: "p25", name: "Zac Morgan", role: "Front-end developer", team: "Digital", office: "York", start: "2021-04-12",
    facts: ["I have a pet tortoise who is older than me.", "I speedrun old video games.", "I've finished a triathlon."] },
  { id: "p26", name: "Amelia Ross", role: "People partner", team: "Operations", office: "London", start: "2019-05-13",
    facts: ["I can drive a tractor.", "I've sung with a choir at the Royal Albert Hall.", "I learned to surf in my forties."] },
  { id: "p27", name: "Callum Fraser", role: "Account manager", team: "Client services", office: "York", start: "2022-03-28",
    facts: ["I play the bagpipes.", "I used to be a lifeguard in Australia.", "I own more than 300 vinyl records."] },
  { id: "p28", name: "Grace Liu", role: "Design director", team: "Creative", office: "York", start: "2017-08-21",
    facts: ["I make tiny furniture for dolls' houses.", "I illustrated a children's book.", "I've hiked the Inca Trail."] },
  { id: "p29", name: "Josh Atkinson", role: "Strategist", team: "Strategy", office: "York", start: "2025-02-10",
    facts: ["I make cheese at home.", "I'd lived in four countries before I turned 25.", "I was a contestant on a general knowledge game show."] }
];
