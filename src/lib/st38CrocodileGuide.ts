const card = (code: string, name: string, file: string, count: number | null = null, role = "Character") => ({
  code, name, img: `/Cards/${file}`, count, role
});

const leader = card("ST38-001", "Mr.0(Crocodile)", "ST38/ST38-001 Mr. 0 (Crocodile).jpg", 1, "Leader");
const shirahoshi = card("OP05-082", "Shirahoshi", "OP05/OP05-082.png", 3);
const mr3 = card("OP09-056", "Mr.3(Galdino)", "OP09/OP09-056.jpg", 4);
const valentine = card("OP14-087", "Miss.Valentine(Mikita)", "OP14/OP14-087.jpg", 4);
const zoro = card("OP17-095", "Roronoa Zoro", "OP17/New OP17/OP17-095.jpg", 4);
const mr1New = card("OP18-047", "Mr.1(Daz.Bonez)", "OP18/OP18-047 Mr.1 (Daz.Bonez).jpg", 1);
const mr4 = card("OP18-051", "Mr.4 & Miss.MerryChristmas", "OP18/OP18-051 Mr4 and Miss.MerryChristmas.jpg", 1);
const monday = card("OP18-054", "Mr.8 & Ms. Monday", "OP18/OP18-054 Mr.8 and Ms. Monday .jpg", 2);
const bentham = card("OP14-091", "Mr.2.Bon.Kurei(Bentham)", "OP14/OP14-091.jpg", 4);
const mr3Block = card("OP16-056", "Mr.3(Galdino)", "OP16/OP16-056.jpg", 2);
const mr1 = card("EB01-027", "Mr.1(Daz.Bonez)", "EB01/EB01-027.png", 4);
const golden = card("OP18-050", "Mr.3 & Miss.Goldenweek", "OP18/OP18-050 Mr. 3 and Ms. Goldenweek .jpg", 1);
const mr0 = card("ST38-008", "Mr.0(Crocodile)", "ST38/ST38-008 Mr 0 (Crocodile).jpg", 4);
const croc = card("OP14-120", "Crocodile", "OP14/OP14-120.jpg", 2);
const sunday = card("OP18-046", "Mr.0 & Ms. All Sunday", "OP18/OP18-046 Mr. 0 and Ms All Sunday.jpg", 2);
const pray = card("OP18-059", "I Pray For Your Success.", "OP18/OP18-059 I Pray For Your Success !.jpg", 4, "Event");
const ground = card("OP14-096", "Ground Death", "OP14/OP14-096.jpg", 2, "Event");
const disappointed = card("OP14-099", "Disappointed?", "OP14/OP14-099.jpg", 4, "Event");
const realize = card("ST38-016", "Do You Realize Who I Am?!", "ST38/ST38 offical/ST38-016.jpg", 2, "Event");
const tempest = card("OP07-096", "Tempest Kick", "OP07/OP07-096.png", null, "Event");

export const title = "ST38 Mr.0 (Crocodile) Deck Guide";
export const description = "ST38 Mr.0 (Crocodile) OP18 deck guide with decklist, mulligan priorities, curve guide, tech cards, matchups, and gameplay tips.";
export const guideIcon = "/assets/guides/ST38-001 Mr.0 (Crocodile).png";
export const decklist = [leader, shirahoshi, mr3, valentine, zoro, mr1New, mr4, monday, bentham, mr3Block, mr1, golden, mr0, croc, sunday, pray, ground, disappointed, realize];
export const simDeckCode = decklist.flatMap((entry) => {
  const lines: string[] = [];
  let remaining = entry.count ?? 0;
  while (remaining > 4) { lines.push(`4x${entry.code}`); remaining -= 4; }
  if (remaining > 0) lines.push(`${remaining}x${entry.code}`);
  return lines;
}).join("\n");

export const guideIntro = "Mr.0 focuses on controlling the board with powerful effects that activate on K.O. By disrupting opponents' plays while developing its own board, the Blue/Black deck aims to set the pace and maintain tempo throughout the match.";

export const mulliganIntro = [
  "Your opening hand should let you fill your Trash quickly while finding the cards you need for your midgame combos."
];
export const mulligan = [
  { title: "Priority Cards", cards: [valentine, disappointed, mr3, mr0, mr1], titleAboveCards: true, paragraphs: [
    "OP14-087 Miss.Valentine(Mikita) and OP14-099 Disappointed? are especially useful in the early game because they let you search for your combo pieces while filling your Trash.",
    "You particularly want to put Events in your Trash to gradually increase the Power of EB01-027 Mr.1(Daz.Bonez), one of the deck's main offensive threats.",
    "OP09-056 Mr.3(Galdino) is another Searcher, but unlike Miss.Valentine and Disappointed?, it places the remaining cards at the bottom of your deck instead of in your Trash.",
    "ST38-008 Mr.0(Crocodile) is a central card in your game plan. You want access to it on your 7 DON!! turn so you can develop multiple Characters from your Trash by combining its On Play and On K.O. effects with your Leader's effect.",
    "EB01-027 Mr.1(Daz.Bonez) is also essential. Not having access to your copies of Mr.1 can make your offensive game plan much harder."
  ]},
  { title: "Matchup-Specific Cards", cards: [zoro, sunday], titleAboveCards: true, paragraphs: [
    "OP17-095 Roronoa Zoro is particularly important against Rocks because it protects your Characters, especially Mr.1, from Gloriosa's Removal effects. You want to develop it before exposing your main threats.",
    "OP18-046 Mr.0 & Ms. All Sunday is especially important against decks that can develop a large board, notably Green Yellow Robin. Its ability to raise your Leader's base Power to 7000 during your opponent's turn can greatly reduce offensive pressure."
  ]}
];
export const mulliganGuidelines = [
  "Prioritize a hand with several search tools that can fill your Trash from the early game.",
  "Make sure you also keep enough Counter to withstand pressure before you can develop your main midgame threats.",
  "Your goal is to reach your 7 DON!! turn with ST38-008 Mr.0(Crocodile) available and enough relevant targets in your Trash to make full use of its effects."
];
export const curveIntro = ["In most matchups, it is better to go first."];
export const curveFirst = [
  { title: "1 DON!!", cards: [valentine, disappointed, mr3], orBetween: true, paragraphs: [
    "Start searching for your combo pieces and filling your Trash with OP14-087 Miss.Valentine(Mikita), OP14-099 Disappointed?, and OP09-056 Mr.3(Galdino).",
    "Miss.Valentine and Disappointed? are especially useful for starting to fill your Trash with Events and Characters you can play later through your effects."
  ]},
  { title: "3 DON!!", cards: [valentine, mr3, zoro], plusThenBreak: true, paragraphs: [
    "Keep using your Searchers to prepare for the midgame.",
    "Also use your Leader's When Attacking effect to improve your hand and place the cards you will need in your Trash.",
    "Against Rocks, you can develop OP17-095 Roronoa Zoro to prepare for Gloriosa's Removal effects."
  ]},
  { title: "5 DON!! — Option 1: Mr.1(Daz.Bonez)", cards: [mr1], paragraphs: [
    "You have two main options.",
    "Play EB01-027 Mr.1(Daz.Bonez) directly to start applying offensive pressure.",
    "Its On Play effect lets you draw two cards, then trash one card from your hand, improving your resources while filling your Trash.",
    "It gains 1000 Power for every two Events in your Trash."
  ]},
  { title: "5 DON!! — Option 2: Mr.2.Bon.Kurei(Bentham)", cards: [bentham, mr1], arrow: true, paragraphs: [
    "Play OP14-091 Mr.2.Bon.Kurei(Bentham), then use your Leader's effect to K.O. it.",
    "You can draw a card with your Leader and use Mr.2's On K.O. effect to play a Character with Baroque Works in its type and a Cost of 5 or less from your hand or Trash, except Mr.2.Bon.Kurei(Bentham).",
    "This interaction lets you develop EB01-027 Mr.1(Daz.Bonez) for only 4 DON!!.",
    "You can use your remaining DON!! to play a Searcher or OP18-059 I Pray For Your Success. to keep improving your hand."
  ]},
  { title: "7 DON!! — Double Mr.1 Combo", cards: [mr0, mr1], arrow: true, paragraphs: [
    "ST38-008 Mr.0(Crocodile) is your main play at this point in the game.",
    "Its On Play effect lets you choose between developing a Character from your Trash and putting an opposing Character with a Cost of 5 or less K.O.",
    "You can then use your Leader's effect to K.O. Mr.0, draw a card, and use its effect a second time through its On K.O. effect.",
    "Several combos are possible.",
    "Play ST38-008 Mr.0(Crocodile). Use its On Play effect to play EB01-027 Mr.1(Daz.Bonez) from your Trash.",
    "Use your Leader's effect to K.O. Mr.0, draw a card, and use its On K.O. effect to play a second Mr.1 from your Trash.",
    "This combo lets you develop two major offensive threats while refreshing your hand."
  ]},
  { title: "7 DON!! — Double Mr.3 Combo", cards: [mr0, mr3Block], arrow: true, paragraphs: [
    "Play ST38-008 Mr.0(Crocodile). Play OP16-056 Mr.3(Galdino) from your Trash with its On Play effect.",
    "Use Mr.3's Activate: Main effect to place it in your Trash, draw two cards, and prevent an opposing Character with a Cost of 9 or less from attacking.",
    "Use your Leader's effect to K.O. Mr.0, then use its On K.O. effect to play Mr.3 from your Trash again. Activate Mr.3's effect a second time.",
    "This combo lets you draw five cards in total, including the one from your Leader, and prevent up to two opposing Characters with a Cost of 9 or less from attacking on your opponent's next turn."
  ]},
  { title: "7 DON!! — Board Control Combo", cards: [mr0, golden], arrow: true, paragraphs: [
    "You can use one of Mr.0's two effects to K.O. an opposing Character with a Cost of 5 or less, then use the other to develop a Character from your Trash.",
    "OP18-050 Mr.3 & Miss.Goldenweek is an especially useful defensive option. It lets you develop a 6000-Power Blocker while preventing an opposing Character with a Cost of 7 or less from attacking.",
    "Adapt your choice to the opposing board, your resources, and the Characters available in your Trash."
  ]},
  { title: "9 DON!!", cards: [sunday, croc], orBetween: true, paragraphs: [
    "OP18-046 Mr.0 & Ms. All Sunday is especially useful against decks that can develop a large board.",
    "Its On Play effect lets you draw two cards and give up to two rested DON!! to each of your Characters and your Leader.",
    "If you developed two Characters on the previous turn with ST38-008 Mr.0(Crocodile), you can immediately strengthen their attacks without spending additional DON!!.",
    "During your opponent's turn, its On Your Opponent's Attack effect lets you trash a card from your hand to raise your Leader's base Power to 7000 for the rest of the turn.",
    "Another option is to develop OP14-120 Crocodile to prevent an opposing Character with a Cost of 9 or less from attacking.",
    "You can then use your Leader's effect to K.O. it and draw a card.",
    "By trashing a card from your hand, its On K.O. effect lets you play it again from your Trash and neutralize a second threat with its On Play effect.",
    "You can also draw a card each time its On Play effect resolves if your opponent has a Character with a Cost of 0 or 8 or more."
  ]},
  { title: "10 DON!!", cards: [mr0, mr3Block, sunday, mr4, mr1New], paragraphs: [
    "Continue adapting your game plan to the situation.",
    "Develop more Mr.1 with ST38-008 Mr.0(Crocodile).",
    "Use OP16-056 Mr.3(Galdino) to neutralize the main opposing threats and refresh your hand.",
    "Develop OP18-046 Mr.0 & Ms. All Sunday to strengthen your offensive pressure and defense.",
    "Use OP18-051 Mr.4 & Miss.MerryChristmas when you need to put multiple opposing Characters at the bottom of the deck.",
    "At this point, your Mr.1 can reach especially high Power thanks to the Events accumulated in your Trash.",
    "You can also use OP18-047 Mr.1(Daz.Bonez) to give your Leader Unblockable when you are looking for lethal."
  ]}
];

export const curveSecond = [
  { title: "2 DON!!", cards: [valentine, mr3, disappointed], separators: ["OR/+", "OR/+"], paragraphs: [
    "Use your Searchers to find your combo pieces and fill your Trash.",
    "You can play two 1-cost Searchers from Miss.Valentine, Mr.3, and Disappointed?."
  ]},
  { title: "4 DON!!", cards: [bentham, mr1], arrow: true, paragraphs: [
    "OP14-091 Mr.2.Bon.Kurei(Bentham) gives you access to your 5-cost or lower Characters a turn earlier.",
    "Play Mr.2, then use your Leader's effect to K.O. it and play EB01-027 Mr.1(Daz.Bonez) from your hand or Trash.",
    "This lets you develop your main offensive threat as early as your 4 DON!! turn."
  ]},
  { title: "6 DON!!", cards: [mr1], paragraphs: [
    "Keep developing your Mr.1 cards while preparing for your next turn.",
    "You can play EB01-027 Mr.1(Daz.Bonez) directly and use your remaining DON!! to improve your hand with a Searcher or keep an Event Counter available.",
    "OP14-091 Mr.2.Bon.Kurei(Bentham) is also an option for developing a Character while keeping more DON!! available."
  ]},
  { title: "8 DON!! — Option 1: ST38-008 Mr.0(Crocodile)", cards: [mr0, mr1, mr3Block, golden], separators: ["→", "OR", "OR"], paragraphs: [
    "You now have access to two of your main midgame plays.",
    "Use the same combos as when going first to develop multiple Mr.1 cards, neutralize opposing threats with Mr.3, or control the opposing board.",
    "You can use your remaining DON!! for a Searcher or keep it available for an Event Counter."
  ]},
  { title: "8 DON!! — Option 2: OP14-120 Crocodile", cards: [croc], paragraphs: [
    "You can also develop Crocodile directly as a 10000-Power Character.",
    "By combining its On K.O. effect with your Leader's effect, you can play it again from your Trash and prevent up to two opposing Characters with a Cost of 9 or less from attacking."
  ]},
  { title: "10 DON!!", cards: [sunday, mr0, mr1], separators: ["OR", "→"], paragraphs: [
    "Your game plan now becomes similar to when going first.",
    "OP18-046 Mr.0 & Ms. All Sunday lets you strengthen your attacks with rested DON!! while greatly improving your defense during your opponent's turn.",
    "You can also keep developing Mr.1 with ST38-008 Mr.0(Crocodile) or use your various board control options.",
    "Your late-game goal is to take advantage of your Mr.1 cards' high Power while using Removal, Stun, and your defensive resources to limit your opponent's options."
  ]}
];

export const techCards = [
  { title: "OP18-050 Mr.3 & Miss.Goldenweek", cards: [golden], paragraphs: [
    "Currently played at one copy, Mr.3 & Miss.Goldenweek could be increased to two copies to strengthen the deck's defense.",
    "It is the only Blocker in this decklist. Its On Play effect also prevents an opposing Character with a Cost of 7 or less from attacking on your opponent's next turn.",
    "By combining the On Play and On K.O. effects of ST38-008 Mr.0(Crocodile), you could develop two copies of Mr.3 & Miss.Goldenweek from your Trash during the same turn.",
    "You would have two 6000-Power Blockers while preventing two opposing Characters from attacking.",
    "This option is especially useful against Red Purple Luffy, particularly to neutralize its Zoro."
  ]},
  { title: "OP07-096 Tempest Kick", cards: [tempest], paragraphs: [
    "Tempest Kick is an option for adding Cost Reduction to the deck.",
    "One of this decklist's main limitations is its inability to deal with certain opposing threats because of the Cost restrictions on its Removal and Stun effects.",
    "In particular, Tempest Kick would let you:"
  ], bullets: [
    "K.O. an opposing Character with a Cost of 8 using ST38-008 Mr.0(Crocodile).",
    "Prevent an opposing Character with a Cost of 10 from attacking using OP14-120 Crocodile."
  ], after: ["This card would expand the deck's board control options, especially against the largest Characters in the meta."]},
  { title: "OP17-095 Roronoa Zoro / OP18-054 Mr.8 & Ms. Monday", cards: [zoro, monday], paragraphs: [
    "The split between these two Removal Protection cards can be adjusted.",
    "Roronoa Zoro can protect your Characters multiple times during the same turn, provided you have enough cards in your Trash.",
    "Mr.8 & Ms. Monday can only protect them once per opposing turn, but can be found through its Baroque Works type.",
    "Removal Protection remains especially important against Rocks, since Gloriosa can easily put EB01-027 Mr.1(Daz.Bonez), one of your main offensive threats, at the bottom of your deck."
  ]},
  { title: "OP14-096 Ground Death / ST38-016 Do You Realize Who I Am?!", cards: [ground, realize], paragraphs: [
    "The current split of two copies of each Event can also be adjusted.",
    "Both cards provide 4000 Counter for only 1 DON!! when you have at least ten cards in your Trash.",
    "Their Main effects are the main difference:"
  ], bullets: [
    "Ground Death: neutralizes the effects of an opposing Character with a Cost of 5 or less.",
    "Do You Realize Who I Am?!: lets you return a card with Baroque Works in its type from your Trash to your hand."
  ], after: [
    "Do You Realize Who I Am?! is particularly useful for recovering your ST38-008 Mr.0(Crocodile) cards when they have been placed in your Trash.",
    "The split between these two Events remains to be determined based on their respective effectiveness."
  ]}
];

export const matchupIntro = ["ST38 Mr.0(Crocodile) has a flexible game plan that lets you adapt your board control to opposing threats through the different Characters available in your Trash."];
export const matchups = [
  { title: "Green Yellow Robin", leader: card("EB05-010", "Nico Robin", "EB05/EB05-010 Nico Robin .jpg", null, "Leader"), rating: "Favorable", ratingTone: "favorable", intro: [
    "Your priority is to survive Robin's offensive pressure in the early and midgame until you can develop OP18-046 Mr.0 & Ms. All Sunday.",
    "Keep enough Counter in hand and anticipate the different opposing attacks. When your defensive resources are limited, it is especially useful to defend the weaker attacks.",
    "OP16-056 Mr.3(Galdino) can limit opposing pressure by preventing a Character from attacking while refreshing your hand.",
    "OP18-046 Mr.0 & Ms. All Sunday is the key card in this matchup. By trashing a card from your hand during an opposing attack, your Leader can reach 7000 base Power for the rest of the opposing turn, greatly reducing the effectiveness of 5000- and 6000-Power attacks.",
    "When attacking opposing Life, prioritize attacks with EB01-027 Mr.1(Daz.Bonez) before those from your stronger Characters. Opposing Triggers, especially those that play Rayleigh, can disrupt your attack sequence by removing a Character with 7000 Power or less that has not attacked yet."
  ]},
  { title: "OP14 Red Law", leader: card("OP14-001", "Red Law", "OP14/OP14-001.jpg", null, "Leader"), rating: "Slightly Favorable", ratingTone: "slightly-favorable", intro: [
    "EB01-027 Mr.1(Daz.Bonez) is your main offensive threat in this matchup.",
    "Try to fill your Trash quickly with OP14-087 Miss.Valentine(Mikita) and OP14-099 Disappointed? to gradually increase its Power.",
    "When the opposing board has no threat that requires immediate Removal or Stun, prioritize developing multiple Mr.1(Daz.Bonez) with the On Play and On K.O. effects of ST38-008 Mr.0(Crocodile).",
    "Their high Power helps them withstand opposing Power reduction effects.",
    "Your Counter Events can also increase their Power when they enter your Trash. This interaction can be especially useful when your opponent tries to remove a Mr.1(Daz.Bonez) by attacking after reducing its Power.",
    "OP18-046 Mr.0 & Ms. All Sunday can then strengthen your offensive pressure by distributing rested DON!! to your Characters already on the board.",
    "OP14-120 Crocodile is not necessarily a priority in this matchup."
  ]},
  { title: "Rocks", leader: card("OP17-039", "Rocks D. Xebec", "OP17/New OP17/OP17-039.jpg", null, "Leader"), rating: "Unfavorable", ratingTone: "unfavorable", intro: [
    "Removal Protection is especially important in this matchup.",
    "Gloriosa is a direct threat to EB01-027 Mr.1(Daz.Bonez), since she can put it at the bottom of your deck and prevent you from playing it again from your Trash.",
    "Try to develop OP17-095 Roronoa Zoro before exposing your Mr.1(Daz.Bonez) to opposing Removal effects.",
    "Unlike OP18-054 Mr.8 & Ms. Monday, Roronoa Zoro can protect your Characters multiple times during the same turn, provided you have enough cards in your Trash.",
    "Make sure you still keep enough resources there to maintain your Mr.1 cards' Power and prepare your next combos.",
    "OP16-056 Mr.3(Galdino) can also slow opposing threats while refreshing your defensive resources."
  ]},
  { title: "Red Purple Luffy", leader: card("ST10-002", "Monkey.D.Luffy", "ST10/ST10-002.png", null, "Leader"), rating: "Slightly Unfavorable", ratingTone: "slightly-unfavorable", intro: [
    "OP18-050 Mr.3 & Miss.Goldenweek is an especially useful defensive option in this matchup.",
    "Its On Play effect can prevent the opposing Zoro from attacking while developing a 6000-Power Blocker.",
    "Increasing its count to two copies could strengthen the deck's defense and make more use of the On Play and On K.O. effects of ST38-008 Mr.0(Crocodile)."
  ]}
];
export const matchupGroups = [
  { label: "Favorable", tone: "favorable", icon: "↑", leaders: [
    { name: "Green Yellow Robin", image: "/assets/guides/Nico Robin EB05.png" },
    { name: "OP18 Gunko", image: "/assets/guides/Gunko OP18.png" },
    { name: "OP18 Franky", image: "/assets/guides/Franky op18.png" },
    { name: "OP15 Enel", image: "/assets/guides/enel-op15.png" },
    { name: "OP13 Monkey D. Luffy", image: "/assets/guides/monkey-d-luffy-op13.png" }
  ]},
  { label: "Slightly Favorable", tone: "slightly-favorable", icon: "↗", leaders: [
    { name: "OP14 Red Law", image: "/assets/guides/trafalgar-law-op14.png" }
  ]},
  { label: "Slightly Unfavorable", tone: "slightly-unfavorable", icon: "↘", leaders: [
    { name: "Red Purple Luffy", image: "/assets/guides/Luffy ST10-002.png" }
  ]},
  { label: "Unfavorable", tone: "unfavorable", icon: "↓", leaders: [
    { name: "Rocks", image: "/assets/guides/Rocks.DXebec op17.png" },
    { name: "OP09 Buggy", image: "/assets/guides/BuggY OP09.png" },
    { name: "OP18 Spandam", image: "/assets/guides/Spandam OP18.png" },
    { name: "OP13 Sabo", image: "/assets/guides/Sabo OP13-004.png" }
  ]}
];

export const tips = [
  { title: "Use Your Trash as a Resource", cards: [valentine, disappointed], paragraphs: [
    "Your Trash is an essential resource for this deck.",
    "OP14-087 Miss.Valentine(Mikita) and OP14-099 Disappointed? let you search for your combo pieces while filling your Trash.",
    "Putting some Characters in your Trash is not necessarily a loss of resources, since you can play them later with ST38-008 Mr.0(Crocodile) or OP14-091 Mr.2.Bon.Kurei(Bentham).",
    "Try to have several different targets in your Trash so you can adapt your next plays to the situation."
  ]},
  { title: "Track Mr.1's Power During Both Turns", cards: [mr1, disappointed, ground, realize], paragraphs: [
    "EB01-027 Mr.1(Daz.Bonez) is one of your main offensive threats.",
    "It gains 1000 Power for every two Events in your Trash.",
    "This decklist contains 12 Events, so it can theoretically reach 12000 Power without any DON!! attached.",
    "OP14-099 Disappointed? is especially useful for filling your Trash. If its effect puts an Event in your Trash, Disappointed? itself becomes a second Event after it resolves.",
    "This can immediately give all your EB01-027 Mr.1(Daz.Bonez) cards on the board an additional 1000 Power.",
    "EB01-027 Mr.1(Daz.Bonez) can also gain Power during your opponent's turn.",
    "When you use a Counter Event, it goes to your Trash after resolving.",
    "If this gives you another pair of Events in your Trash, your Mr.1 cards immediately gain another 1000 Power.",
    "Account for this increase when calculating how much Counter you need to defend an attack targeting Mr.1.",
    "This interaction is especially useful against decks that reduce Power, such as Red Law."
  ]},
  { title: "Adapt Mr.0's On Play and On K.O. Effects", cards: [mr0, mr1, mr3Block, golden], paragraphs: [
    "You do not always need to use ST38-008 Mr.0(Crocodile) to develop two Mr.1(Daz.Bonez) cards.",
    "By combining its On Play and On K.O. effects with your Leader's effect, you have several options:"
  ], bullets: [
    "Develop two Mr.1 cards to maximize your offensive pressure.",
    "Use OP16-056 Mr.3(Galdino) to refresh your hand and prevent opposing Characters from attacking.",
    "Develop OP18-050 Mr.3 & Miss.Goldenweek to get a Blocker and neutralize a threat.",
    "K.O. opposing Characters with a Cost of 5 or less."
  ], after: [
    "You can also combine these options during the same turn.",
    "Your choice should depend on the opposing board, your hand, and the resources available in your Trash."
  ]},
  { title: "Double Mr.3 Combo", cards: [mr0, mr3Block], paragraphs: [
    "You do not necessarily need two copies of OP16-056 Mr.3(Galdino) in your Trash to perform the Double Mr.3 Combo.",
    "Play the first Mr.3 with the On Play effect of ST38-008 Mr.0(Crocodile), then use its Activate: Main effect to place it in your Trash, draw two cards, and prevent an opposing Character from attacking.",
    "Then use your Leader's effect to K.O. Mr.0 and play the same Mr.3 again with its On K.O. effect.",
    "You can then use its Activate: Main effect a second time.",
    "This sequence lets you draw five cards in total, including the one from your Leader, and prevent up to two opposing Characters with a Cost of 9 or less from attacking."
  ]},
  { title: "Double Removal with Mr.4 & Miss.MerryChristmas", cards: [mr4], paragraphs: [
    "OP18-051 Mr.4 & Miss.MerryChristmas is an interesting alternative to Gravity Blade Raging Tiger.",
    "If OP14-091 Mr.2.Bon.Kurei(Bentham) is already on your board, you can K.O. it with your Leader's effect to play Mr.4 & Miss.MerryChristmas.",
    "You then only need to pay 5 DON!! to use its Bottom Deck effect on two eligible opposing Characters, one with a Cost of 6 or less and the other with a Cost of 5 or less.",
    "If Mr.2 is not on your board yet, you can play it for 4 DON!! and perform the same sequence.",
    "This gives you a Double Removal option for 9 DON!! without necessarily needing Mr.4 & Miss.MerryChristmas in hand, since you can play it from your Trash."
  ]},
  { title: "Protect Your Characters from Removal", cards: [zoro, monday], paragraphs: [
    "OP17-095 Roronoa Zoro and OP18-054 Mr.8 & Ms. Monday let you protect your Characters from certain opposing effects.",
    "Roronoa Zoro can use its protection multiple times during the same turn, unlike Mr.8 & Ms. Monday.",
    "Against Rocks, try to develop your Removal Protection before exposing your Mr.1(Daz.Bonez) cards to Gloriosa's effects.",
    "A Mr.1 placed at the bottom of your deck can no longer be played directly from your Trash."
  ]},
  { title: "Refresh Your Hand with I Pray For Your Success.", cards: [pray], paragraphs: [
    "OP18-059 I Pray For Your Success. lets you refresh your resources when your hand contains too many cards without Counter or several copies of a Character you do not immediately need.",
    "Its Counter effect also lets you turn a card that is unusable for defense into a defensive resource.",
    "The Characters you discard can then become targets for effects that let you play from your Trash.",
    "This Event also helps increase the Power of your Mr.1(Daz.Bonez) cards when it enters your Trash."
  ]},
  { title: "Recover Mr.0 with Do You Realize Who I Am?!", cards: [realize, mr0], paragraphs: [
    "ST38-016 Do You Realize Who I Am?! is a solution when your copies of ST38-008 Mr.0(Crocodile) have been placed in your Trash.",
    "Its Main effect lets you recover eligible cards you need to prepare your next turns.",
    "Do not automatically treat this Event as just a 4000 Counter defensive resource."
  ]},
  { title: "Anticipate High-Cost Characters", cards: [mr3Block, croc], paragraphs: [
    "OP16-056 Mr.3(Galdino) and OP14-120 Crocodile can prevent opposing Characters with a Cost of 9 or less from attacking.",
    "However, this decklist has no Cost Reduction to extend that restriction to 10-cost Characters.",
    "You need to anticipate their attacks and keep enough defensive resources to deal with them.",
    "Also remember that OP14-120 Crocodile's On Play draw effect requires an opposing Character with a Cost of 0 or 8 or more. Preventing a 7-cost Character from attacking does not guarantee a card draw."
  ]},
  { title: "Plan Your Attack Order", cards: [mr1], paragraphs: [
    "The order of your attacks can be very important against decks with Triggers that can deal with your board.",
    "Against Green Yellow Robin or Spandam, prioritize attacks with your Mr.1(Daz.Bonez) cards before those from your Characters that are less vulnerable to opposing Removal effects.",
    "This reduces the risk of losing an attack to an opposing Trigger."
  ]},
  { title: "Keep Resources for Board Control", cards: [mr0, mr4], paragraphs: [
    "Do not automatically spend all your DON!! on an uncertain lethal attempt.",
    "When your opponent still has enough cards in hand, it may be better to keep DON!! to develop a Character or control their board if your first attacks are not enough.",
    "ST38-008 Mr.0(Crocodile) and OP18-051 Mr.4 & Miss.MerryChristmas are options for taking back control of the board."
  ]},
  { title: "Watch Your Deck Count", cards: [shirahoshi], paragraphs: [
    "Between your Searchers, your Leader's effect, and your various draw effects, your deck can lose a large number of cards quickly.",
    "OP05-082 Shirahoshi is mainly in this decklist to limit the risk of decking out.",
    "Her effect lets you put two cards back into your deck.",
    "She is also a 2000 Counter when you do not need her effect.",
    "Regularly check how many cards remain in your deck, especially in games that extend into the late game."
  ]}
];
