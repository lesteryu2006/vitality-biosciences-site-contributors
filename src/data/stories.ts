/**
 * The Google Site's Events and Projects, one story each, in the Google Site's order (newest first).
 * Text is the Google Site's, with typos fixed; "members" is lowercase except at the start of a sentence. Photos added 2026-12-05 come from the
 * Vitality Biosciences media collection. `cover: null` shows a photo placeholder.
 */

import { portalStories } from "./portal-news";

export type Section = { heading?: string; paragraphs: string[]; photo?: { src: string; alt: string } };
export type Story = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  cover: string | null;
  coverAlt: string;
  coverCaption?: string;
  summary: string;
  intro: string[];
  sections: Section[];
  outro?: string[];
  extra?: { src: string; alt: string; caption?: string }[];
  gallery?: { src: string; alt: string }[];
};

export const STORIES: Story[] = [
  {
    slug: "cauliflower-clones",
    title: "Cloning Brassica oleracea var. botrytis (Cauliflower): Tissue Culture and Micropropagation Lab",
    date: "November 6–7, 2026",
    tags: ["Lab", "Service"],
    cover: "/photos/cauliflower-preparation.webp",
    coverAlt: "Geetika and Cynthia preparing the growth media",
    summary: "Members grew new cauliflower plants from slivers of tissue, with every harvest set aside for local food banks.",
    intro: [
      "Introducing Vitality’s latest project: cauliflower clones! During our recent wet lab, members explored tissue culture and micropropagation, a technique scientists use to grow food crops and conserve endangered plant species. According to EBSCO, it works because of totipotency: the ability of plant cells to divide, differentiate, and develop into a complete living organism.",
    ],
    sections: [
      {
        heading: "Day 1 · Friday, November 6",
        paragraphs: [
          "Our first group of researchers met in the lab to prepare the agar plant growth media. Key to this experiment’s success was aseptic technique, since contamination from any unwanted microorganism prevents plant tissue from growing properly. Geetika, Cynthia, and Anvi wore lab coats and gloves, as always, and sprayed surfaces with ethanol before bringing out materials and reagents, including Murashige and Skoog powder, the primary nutrient source, and SDICN, a sterilizing chemical. After combining compounds with the magnetic stirrer and heating the mixture, they waited (a long, long time) for it to cool. Finally, working under the fume hood to preserve sterility, Anvi transferred the prepared media to individual vials and left them to settle overnight.",
        ],
        photo: { src: "/photos/cauliflower-weighing.webp", alt: "Geetika weighing Murashige and Skoog powder" },
      },
      {
        heading: "Day 2 · Saturday, November 7",
        paragraphs: [
          "The next day was explant insertion day. Kelly, Kylie, Emma, Rithika, Anvi, Nathan, and Ram selected a cauliflower floret and carefully cut it into several explants: the small pieces of plant tissue used to grow new plants. With the explants prepared, they went back to the fume hood. The explants were sterilized, then transferred with forceps into the set media from the day before. The vials were sealed, labeled, and placed in our warm, well-lit grow tent. We plan to observe our cultures regularly over the coming weeks and note new developments.",
        ],
        photo: { src: "/photos/cauliflower-floret.webp", alt: "Placing a cauliflower explant in a petri dish" },
      },
    ],
    outro: [
      "Beyond the lab, plant cloning has important applications. Micropropagation grows tiny slivers of tissue into entirely new plants, so it could change modern farming and, used to regenerate native species, restore ecological diversity. Our cauliflower goals are modest next to hundreds of ongoing projects, but they still aim to benefit the community: all yields will be donated to local food banks. Our fingers are crossed that the experiment succeeds. May the floret be with us!",
    ],
    gallery: [{ src: "/photos/cauliflower-fume-hood.webp", alt: "Cynthia and Geetika at the fume hood" }, { src: "/photos/cauliflower-pouring.webp", alt: "Pouring media into a graduated cylinder" }, { src: "/photos/cauliflower-grow-tent.webp", alt: "Cultures inside the grow tent" }],
  },
  {
    slug: "santa-cruz-forestry-challenge-2026",
    title: "Vitality Teams Spotted in the Wilderness During the 2026 Santa Cruz Forestry Challenge",
    date: "October 10–13, 2026",
    tags: ["Competition", "Field Work"],
    cover: "/photos/santa-cruz-01.webp",
    coverAlt: "Vitality's teams at Forestry Challenge orientation",
    coverCaption: "Vitality’s teams at orientation",
    summary: "Two Vitality teams spent four days in the redwoods of Redwood Glen and placed first and fourth of 31.",
    intro: [
      "On October 10, 2026, Vitality left the city, and cell service, behind for the dense redwood forests of the Santa Cruz Mountains. The Forestry Challenge is an environmental science competition focused on technical skills and current issues in forestry. Two teams represented Vitality: Cynthia, Geetika, Kelly, Kylie, and Mai; and Anvi, Haasini, and Nathan. Our members joined 30 other teams from across the Bay Area for four days of competition in Redwood Glen. We won first and fourth place overall, a tremendous result for our first time competing.",
    ],
    sections: [
      {
        heading: "Day 1 · Saturday, October 10",
        paragraphs: [
          "Our team arrived at Redwood Glen, Loma Mar, after a drive of winding mountain roads and stunning views. We loaded our luggage into our cabin and claimed bunks, then headed to Smith Hall for a buffet dinner from the talented on-site chefs. The challenge began that evening with an introduction to the site’s history and the session’s focus topic. The day ended with a hike along a gravel path between rows of towering redwoods to a small clearing. When we turned off our flashlights, the clarity of the stars was magical. We returned to a campfire and huddled by it against the chilly night air, then headed back to the cabin, knowing a full night’s sleep would matter for the day ahead.",
        ],
      },
      {
        heading: "Day 2 · Sunday, October 11",
        paragraphs: [
          "We woke early. The packed schedule of training rotations, data collection and oral presentation work filled the cabin with an anxious buzz. Members split up for field training, each heading to the track for their specialty, and the pace of learning was rapid. After a brief rest at lunch, it was time to apply our training. We headed into the forest, clipboards and data sheets in hand, to collect real measurements of site health at assigned plots, tramping over slopes and fallen branches, stretching diameter tapes around massive old-growth redwoods and documenting what we saw. The final task of the day was starting our oral presentations. We sat down with professional foresters, including John Sampson and Katarina Lourenco, to ask about timber harvest strategy for forest management.",
        ],
      },
      {
        heading: "Day 3 · Monday, October 12",
        paragraphs: [
          "The third day was just as busy. We took part in the pacing challenge (marking out exactly 66 feet, or one chain), took school photos, and learned about logging sports, including the single and double buck, where one or two people saw a log as fast as possible, and the choker race, a sprint through an obstacle course with a steel cable in hand. After lunch, field testing began at stations nestled between the redwoods. It was satisfying to connect our pre-competition study with the lectures and field training as we worked through the exams, which covered dozens of concepts, from tree identification and topographical maps to limiting distance and log tables. We rotated through the stations, watching the clock as we tried to measure precisely. In the evening, our teams spent hours finishing their slide decks and rehearsing for the next morning’s judging.",
        ],
      },
      {
        heading: "Day 4 · Tuesday, October 13",
        paragraphs: [
          "After four eventful days, we felt ready to present what we had learned about forestry. The judges thought highly of both teams’ presentations, and we received excellent feedback. We went into the Awards Ceremony confident and nervous. We are proud of both teams for placing first and fourth out of thirty-one, and thrilled that one team will advance to the state championship.",
        ],
      },
    ],
    outro: [
      "Vitality Biosciences is grateful to everyone who helped us excel at the 2026 Santa Cruz Forestry Challenge, especially UC Berkeley’s Forestry Club, whose members helped us prepare, and our mentor during the challenge, Mackenzie. We hope to bring the same energy to the Forestry Championship in April.",
    ],
    gallery: [{ src: "/photos/santa-cruz-02.webp", alt: "2026 Santa Cruz Forestry Challenge" }, { src: "/photos/santa-cruz-03.webp", alt: "2026 Santa Cruz Forestry Challenge" }, { src: "/photos/santa-cruz-04.webp", alt: "2026 Santa Cruz Forestry Challenge" }, { src: "/photos/forestry-team-sign.webp", alt: "Vitality teams at the 2026 Santa Cruz Forestry Challenge" }, { src: "/photos/forestry-presentations.webp", alt: "Team 2 preparing its presentation" }, { src: "/photos/forestry-study.webp", alt: "Members studying together" }, { src: "/photos/forestry-amphitheater.webp", alt: "Vitality teams in the amphitheater" }]
  },
  {
    slug: "ncf-envirothon-2026",
    title: "The Mountain Goats Take on Mississippi During the 2026 NCF-Envirothon",
    date: "July 19–24, 2026",
    tags: ["Competition", "Travel"],
    cover: "/photos/ncf-cover.webp",
    coverAlt: "The Vitality Mountain Goats at the NCF-Envirothon",
    coverCaption: "The Vitality “Mountain Goats” (Cynthia, Geetika, Mai, Kylie, and Kelly) on their first day in Mississippi.",
    summary: "California’s state champions met 41 teams from the United States and Canada and placed 17th, scoring 99 in Aquatics.",
    intro: [
      "The Vitality Biosciences “Mountain Goats” represented California at the 2026 National Conservation Foundation (NCF) Envirothon, an international environmental science competition. This year, 42 teams from across the United States and Canada gathered at Mississippi State University in Starkville to test their environmental knowledge and field skills. Our team placed 17th overall, a proud result for our first time at such a rigorous level.",
      "The competition has six parts: Aquatic Ecology, Forestry, Soils and Land Use, Wildlife, Current Issue, and a final Oral Presentation. The Mountain Goats spent months preparing, diving into the science of conservation and the specifics of Mississippi’s ecosystems.",
    ],
    sections: [
      {
        heading: "Day 1 · Sunday, July 19",
        paragraphs: [
          "After a long flight, our team arrived in Mississippi. We checked into our dorms, grabbed a quick dinner, and attended the Opening Ceremony, where Cynthia, our team lead, carried the California flag. At MSU’s Foster Ballroom we joined a trading session, exchanging California shirts and keychains for other teams’ items (like Ontario’s maple-flavored Oreos), and were treated to ice cream: fuel for the week ahead.",
        ],
      },
      {
        heading: "Day 2 · Monday, July 20",
        paragraphs: [
          "We were up before sunrise for a day of training with naturalist experts. Our team split between stations for Aquatics, Forestry, Soils and Wildlife, practicing skills like bird wing identification and tree volume estimation. Back inside, Dr. Beth Baker lectured on this year’s Current Issue, Non-Point Source Pollution. We spent the hours after dinner glued to our notes and practice tests, nervously anticipating the next day.",
        ],
      },
      {
        heading: "Day 3 · Tuesday, July 21",
        paragraphs: [
          "After another early start, we left for the testing site, a field dotted with a tent for each station. We got off to a strong start, with Kelly leading an effortless swim through the Aquatics exam, but the day grew hotter and harder. After the Soils station, where Mai stepped under the harsh sun to take samples from the pit, we were exhausted. Our spirits revived at the Current Issue station, where we confidently answered questions on watershed maintenance and pollution prevention.",
        ],
      },
      {
        heading: "Day 4 · Wednesday, July 22",
        paragraphs: [
          "Wednesday was a “Fun Day”: we spent the morning at Geyser Falls, a popular Mississippi water park. In the evening it was back to work, preparing ideas for the next day’s oral presentation.",
        ],
      },
      {
        heading: "Day 5 · Thursday, July 23",
        paragraphs: [
          "Thursday was a long, long day. We received the scenario and background for our Oral Presentation in the morning, then spent six hours in sequestration through the afternoon and evening. With no Internet, our team relied on provided documents and data, energy drinks and each other to complete a 28-slide land development proposal. We emerged proud of our work but anxious about presenting, and spent the night reciting what we could remember of our scripts.",
        ],
      },
      {
        heading: "Day 6 · Friday, July 24",
        paragraphs: [
          "Our Oral Presentation took place in the morning. We had 30 minutes to practice, then presented our slideshow to a panel of judges. It was a relief to be done, and we celebrated with a trip to the MSU Barnes and Noble.",
          "The awards and closing ceremony took place that night. We enjoyed watching the top three oral presentations, which were creative and thorough. When scores were released, we were pleased to see we had done exceptionally well in Aquatics, with a 99, and in the Oral Presentation.",
        ],
      },
    ],
    outro: ["Our team is grateful to have represented California at the 2026 NCF-Envirothon. We have our eye on Maryland for 2027."],
    gallery: [{ src: "/photos/ncf-02.webp", alt: "2026 NCF-Envirothon" }, { src: "/photos/ncf-03.webp", alt: "2026 NCF-Envirothon" }, { src: "/photos/ncf-04.webp", alt: "2026 NCF-Envirothon" }, { src: "/photos/ncf-05.webp", alt: "2026 NCF-Envirothon" }, { src: "/photos/ncf-06.webp", alt: "2026 NCF-Envirothon" }, { src: "/photos/ncf-07.webp", alt: "2026 NCF-Envirothon" }, { src: "/photos/ncf-field-1.webp", alt: "Members at a field station, 2026 NCF-Envirothon" }, { src: "/photos/ncf-field-2.webp", alt: "Members at a field station, 2026 NCF-Envirothon" }, { src: "/photos/ncf-field-3.webp", alt: "A member at a field station, 2026 NCF-Envirothon" }, { src: "/photos/ncf-site.webp", alt: "Field site, 2026 NCF-Envirothon" }]
  },
  {
    slug: "summer-workshops-2026",
    title: "2026 Vitality Summer Research Workshops Recap",
    date: "Summer 2026",
    tags: ["Workshop", "Service"],
    cover: "/photos/workshops-cover.webp",
    coverAlt: "Workshop participants with Vitality researchers",
    summary: "Two week-long workshops gave participants in grades 6–8 real lab time in a BSL-2 facility and their first research paper.",
    intro: [
      "Vitality Biosciences hosted two week-long workshops that gave middle school participants research skills and laboratory experience in a BSL-2 facility. Participants worked together to run advanced experiments and write a complete research paper.",
    ],
    sections: [
      {
        heading: "Session 1 · Water Quality",
        photo: {
          src: "/photos/workshops-01.webp",
          alt: "Jake, Zain, and Jupveer, Session 1 participants, with Vitality researchers Cynthia and Rithika after their final presentation",
        },
        paragraphs: [
          "Session 1 focused on water quality testing, and participants learned several techniques for analyzing samples. By the end, they had compiled what they learned into a research paper on the subject.",
          "On the first day, participants were introduced to lab safety and basic lab skills: personal protective equipment, correct disposal of waste, and equipment handling. They practiced using micropipettes, centrifuges, balances and a magnetic stirrer.",
          "The second day covered dissolved oxygen, total dissolved solids and pH. Participants learned proper culturing technique and used water samples to grow cells on plates; a plate with microbes from the lake water sample grew several colonies of bacteria. They also used a TDS meter and pH strips, then drew conclusions about how these measures affect aquatic habitats.",
          "On the third day, they measured nitrate and nitrite levels in the samples. On the fourth, they learned the concepts and procedure behind a titration lab, including moles, Avogadro’s number and molar mass, and applied them to dimensional analysis problems.",
          "On the last day, participants wrote their own research paper. Guided by Vitality researchers, they connected the week’s concepts and accurately analyzed the quality of four distinct water samples. The session closed with an engaging final presentation to their families.",
        ],
      },
      {
        heading: "Session 2 · DNA Profiling",
        photo: {
          src: "/photos/workshops-02.webp",
          alt: "Session 2 participants Siya and Ayan introduce their final presentation on simulated human DNA to their parents",
        },
        paragraphs: [
          "Session 2 introduced DNA profiling through a criminal investigation. Participants learned to analyze simulated human DNA samples, including cheek swabs from two suspects and the sample found at the scene. Their task: use genetic evidence to identify the culprit.",
          "As in Session 1, the first day covered lab safety and essential lab skills. On the second day, specialized research began: participants learned how the polymerase chain reaction (PCR) replicates genetic material, then used a mini-PCR machine to make millions of copies of DNA from the samples. They also studied DNA replication and cell reproduction, including mitosis and meiosis.",
          "On day 3, they ran the copies through gel electrophoresis, learning why sections of DNA cut by restriction enzymes move at different speeds, and practiced using each sample’s genetic fingerprint to identify it. For those wondering, the amplicons in lane 4, the evidence from the scene, aligned with lane 2, loaded with Suspect 1’s saliva sample.",
          "Day 4 focused on drawing conclusions from the gel results to determine which suspect was the culprit, and groups completed full research papers. On day 5, after a last round of edits, each group presented its findings to parents, who were intrigued by a practical use of DNA testing and, of course, eager to learn who the murderer was.",
        ],
      },
    ],
    outro: [
      "After months of planning, curriculum development and teacher training, we are proud of what participants in both sessions achieved. To hear about the next workshop, email vitalitybiosciences@gmail.com and we will add you to our mailing list. It is our privilege to keep guiding a future generation of researchers.",
    ],
    gallery: [{ src: "/photos/workshop-kylie-teaching.webp", alt: "Kylie teaching Session 1" }, { src: "/photos/workshop-jake-pipetting.webp", alt: "Jake pipetting, Session 1" }, { src: "/photos/workshop-zain-centrifuging.webp", alt: "Zain centrifuging, Session 1" }, { src: "/photos/workshop-jupveer-balancing.webp", alt: "Jupveer using the balance, Session 1" }, { src: "/photos/workshop-mai-gel-demo.webp", alt: "Mai giving a gel demonstration, Session 2" }, { src: "/photos/workshop-mai-teaching.webp", alt: "Mai teaching, Session 2" }, { src: "/photos/workshop-siya-gel-casting.webp", alt: "Siya casting an agarose gel, Session 2" }, { src: "/photos/workshop-siya-pipetting.webp", alt: "Siya loading DNA into a gel, Session 2" }],
  },
  {
    slug: "harmful-algal-blooms",
    title: "What Are Harmful Algal Blooms?",
    date: "Summer 2026",
    tags: ["Field Work", "Service"],
    cover: "/photos/hab-cover.webp",
    coverAlt: "Water sampling site on San Francisco Bay",
    summary: "With San Francisco Baykeeper, members tested Bay waters for signs of harmful algal blooms. Infographic by Rithika.",
    intro: [
      "During summer 2026, Vitality worked with San Francisco Baykeeper, a nonprofit dedicated to protecting San Francisco Bay, on a citizen science project tracking harmful algal blooms (HABs) in local waterways. By degrading water quality, blooms disrupt aquatic life and pose a serious threat to public health.",
      "Members of Vitality Biosciences travelled to sites across San Francisco Bay, with scouting trips to the Dumbarton Bridge and the Palo Alto Boat Launch. We tested water quality (pH, dissolved oxygen, nutrient concentration, turbidity and temperature) and recorded observations to flag visible signs of a bloom. The data has expanded understanding of the environmental factors behind these blooms’ widespread growth.",
      "Next, our goal is to build a biosensor to detect potential HABs and compile an open-access dataset for the community. Beyond the numbers, this project is about making science accessible and doing real, meaningful work for our communities.",
    ],
    sections: [{ paragraphs: [], photo: { src: "/photos/baykeeper-microscope.webp", alt: "A Bay water sample under the microscope, Palo Alto Boat Launch, August 8" } }],
    extra: [{ src: "/photos/hab-infographic.webp", alt: "Infographic on the causes and consequences of harmful algal blooms", caption: "The causes and consequences of harmful algal blooms, illustrated by Rithika." }],
  },
  {
    slug: "ca-envirothon-2026",
    title: "Vitality Places First Overall at the 2026 Envirothon CA State Championships",
    date: "April 11, 2026",
    tags: ["Competition"],
    cover: "/photos/ca-state-cover.webp",
    coverAlt: "The Mountain Goats with the 2026 California Envirothon trophy",
    coverCaption: "The Vitality Biosciences “Mountain Goats” brought home the 2026 Envirothon CA State Championship trophy after a long day under the Santa Monica sun.",
    summary: "The Mountain Goats won California and advanced to nationals in Mississippi.",
    intro: [
      "Vitality Biosciences competed in the 2026 CA Envirothon on April 11, 2026. In the weeks before, all our members studied California ecosystems extensively, becoming experts in state aquatics, forestry, soils and wildlife. Emma, Haasini, Kylie, Ram, and Rithika performed exceptionally well and were recognized for their high score in the Current Issue category. Congratulations to Alex, Cynthia, Geetika, Kelly, and Mai for placing first overall. They advance to the national competition in Mississippi in July. We wish them luck!",
    ],
    sections: [],
  },
  {
    slug: "san-francisco-team-bonding",
    title: "San Francisco Team Bonding",
    date: "January 3, 2026",
    tags: ["Team"],
    cover: "/photos/sf-cover.webp",
    coverAlt: "Vitality Biosciences researchers and mentors at Grace Cathedral",
    coverCaption: "2025–26 researchers and mentors at Grace Cathedral.",
    summary: "A day in the city planned by the Initiatives Committee: Grace Cathedral, Union Square and Chinatown.",
    intro: ["On January 3, after several weeks of planning by the Initiatives Committee, Vitality Biosciences travelled to San Francisco for a team bonding day."],
    sections: [
      {
        paragraphs: [
          "After a quick car ride, we spent several hours at Grace Cathedral. On a self-guided tour, we learned about the cathedral’s history, social justice work and art. The interior, including the organ, pulpit and World Tree of Hope, made the perfect backdrop for group pictures.",
        ],
      },
      {
        paragraphs: [
          "Our next stop was Union Square, where cranes were dismantling the Christmas tree. From there our group split up. Some of us walked to Chinatown, stopping for snacks on the way to the Dragon Gate; others went shopping. We met again at the Cheesecake Factory for lunch.",
        ],
      },
      {
        paragraphs: ["At the end of the day, we headed back to the lab with our carpools. It was a fun day out, but we always go back to work!"],
      },
    ],
    gallery: [{ src: "/photos/sf-01.webp", alt: "San Francisco team bonding day" }, { src: "/photos/sf-02.webp", alt: "San Francisco team bonding day" }, { src: "/photos/sf-03.webp", alt: "San Francisco team bonding day" }, { src: "/photos/sf-04.webp", alt: "San Francisco team bonding day" }]
  },
];

// Stories members publish from MyVitality come first, newest first (src/data/portal-news.ts).
STORIES.unshift(...portalStories(STORIES.map((s) => s.slug)));

export const storyBySlug = (slug: string) => STORIES.find((s) => s.slug === slug);
