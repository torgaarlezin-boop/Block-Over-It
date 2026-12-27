
// A skin with more than one tag lists them together: tag: ["Thermal", "Icons"]
// Two separate tag: lines don't work, only the last one counts.
window.SKIN_DEFINITIONS = {
  default: {
    name: "Blocky",
    collection: "Blocky",
    copies: "N/A",
    color: "#335699",
    gameUnlock: true,
    artist: "Block Over It Dimension"
  },
  chairlord: {
    name: "Chairlord (OG)",
    collection: "Chairlord",
    copies: "1/5",
    color: "#d4d2c7",
    gold: true,
    artist: "Chairlord",
    tag: ["OG", "Icons"]
  },
  sunset: {
    name: "Sunset",
    collection: "Sunset",
    copies: "1/3",
    color: "#eaee00",
    artist: "chairlord",
    tag: "OG"
  },
  rainbowmonster: {
    name: "Rainbow Monster",
    collection: "Rainbow Monster",
    copies: "1/10",
    color: "#f51600",
    artist: "chairlord",
    tag: "OG"
  },
  burningheart: {
    name: "Burning Heart",
    collection: "Burning Heart",
    copies: "1/4",
    color: "#130c10",
    artist: "Seppe",
    tag: "OG"
  },
  tv: { name: "TV", collection: "TV", copies: "1/2", color: "#f1eef4", artist: "Seppe",tag: "OG" },
  // Worn over another skin rather than instead of it: see TV_OVERLAY below
  tvremastered: {
    name: "TV (Remastered)",
    collection: "TV",
    copies: "1/4",
    color: "#1e90ff",
    artist: "Torgaar",
  },
  cubemouth: {
    name: "Cube Mouth",
    collection: "Cube Mouth",
    copies: "1/9",
    color: "#1101d1",
    artist: "chairlord",
    tag: "OG"
  },
  firstplacedaddy: {
    name: "First Place Daddy",
    copies: "1/1",
    color: "#eee6e6",
    desc: "First Place",
    gold: true,
    artist: "Ligmadaddy69 & Torgaar",
    firstPlace: true,
    tag: "OG"
  },
  dino: {
    name: "Dino",
    collection: "Dino",
    copies: "1/68",
    color: "#aefe61",
    artist: "Mcdongos",
    tag: "OG"
  },
  emo: {
    name: "Emotions",
    collection: "Emotions",
    copies: "1/3",
    color: "#398dfa",
    artist: "ejohnson",
    tag: ["OG", "Animated"]
  },
  emo2: {
    name: "Emotions 2",
    collection: "Emotions",
    copies: "1/5",
    color: "#476ffa",
    artist: "ejohnson",
    tag: ["OG", "Animated"]
  },
  emo3: {
    name: "Emotions 3",
    collection: "Emotions",
    copies: "1/5",
    color: "#388bf6",
    artist: "ejohnson",
    tag: ["OG", "Animated"]
  },
  kingbanana: {
    name: "King Banana",
    collection: "King Banana",
    copies: "1/13",
    color: "#f2c94c",
    artist: "Torgaar",
    unlockCode: true,
    tag: "OG"
  },
  j_imbo: {
    name: "J_imbo",
    copies: "1/1",
    color: "#0a9cdd",
    desc: "First Place",
    gold: true,
    artist: "Torgaar",
    firstPlace: true,
    tag: "OG"
  },
  bluecoins: {
    name: "Blue Coins",
    copies: "N/A",
    color: "#2976bd",
    artist: "Torgaar",
    gameUnlock: true,
    versions: [
      {
        name: "Blue Gem", img: "bluegem.png",
        name: "Blue Coins", img: "bluecoins.png"
      }
    ]
  },
  coolguy: {
    name: "Cool Guy",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#009fe3",
    artist: "Torgaar",
    tag: "OG"
  },
  rainbownoir: {
    name: "Rainbow Monster (Noir)",
    collection: "Rainbow Monster",
    copies: "1/4",
    color: "#7e8185",
    artist: "Chairlord & Torgaar",
    tag: "Shop S4"
  },
  rainbowretro: {
    name: "Rainbow Monster (Retro)",
    collection: "Rainbow Monster",
    copies: "1/5",
    color: "#e9a13e",
    artist: "Chairlord & Torgaar",
    tag: "Shop S4"
  },
  vintageemo: {
    name: "Emotions (Vintage)",
    collection: "Emotions",
    copies: "1/3",
    color: "#85bdd4",
    artist: "ejohnson & Torgaar",
    tag: "Animated"
  },
  dasher: {
    name: "Dasher",
    collection: "Dasher",
    copies: "1/1",
    color: "#e8e800",
    desc: "Honorary",
    gold: true,
    artist: "Chairlord",
    honorary: true,
  },
  dasher2: {
    name: "Dasher 2",
    collection: "Dasher",
    copies: "1/1",
    color: "#00e813",
    desc: "Honorary",
    gold: true,
    artist: "Chairlord",
    honorary: true,
  },
  metallic: {
    name: "Metallic Fire",
    copies: "N/A",
    color: "#df433d",
    artist: "Torgaar",
    gameUnlock: true,
    versions: [
      { name: "Original", img: "metallic_old.png" },
      { name: "Old", img: "metallic.png" },
      { name: "New", img: "metallicnew.png" },
    ],
  },
  galaxy: {
    name: "Galaxy",
    collection: "Galaxy",
    copies: "N/A",
    color: "#243175",
    artist: "Torgaar",
    gameUnlock: true,
    version: [
      { name: "Galaxy (Old)",  },
      {name: "Galaxy (New)"}
    ]
  },
  golden: {
    name: "Golden",
    copies: "N/A",
    color: "#d9b552",
    artist: "Torgaar",
    gameUnlock: true,
    versions: [
      { name: "Golden Clock (Original)", img: "goldenclock.png" },
      { name: "Golden (Old))", img: "golden.png" },
      { name: "Golden (New)", img: "goldennew.png" },
    ],
  },
  rainbowcoolguy: {
    name: "Cool Guy (Rainbow Glasses)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#01a0e6",
    artist: "Chairlord & Torgaar",
  },
  coolerguy: {
    name: "Cool Guy (Cooler)",
    collection: "Cool Guy",
    copies: "1/2",
    color: "#93c3f7",
    artist: "Chairlord & Torgaar",
  },
  coolerguytexture: {
    name: "Cool Guy (Cooler Texture)",
    collection: "Cool Guy",
    copies: "1/2",
    color: "#1f2b80",
    artist: "Chairlord & Torgaar",
  },
  thecat: {
    name: "The Cat",
    copies: "1/1",
    color: "#df191f",
    desc: "First Place",
    gold: true,
    artist: "Mcdongos",
    firstPlace: true,
  },
  efanballoon: {
    name: "Efan Balloon",
    copies: "1/1",
    color: "#1801aa",
    desc: "Honorary",
    gold: true,
    artist: "Torgaar",
    honorary: true,
  },
  deacy: {
    name: "Cool Guy (Deacy)",
    copies: "1/1",
    color: "#0000000",
    desc: "Honorary",
    gold: true,
    artist: "Dbumgarner",
    honorary: true,
    collection: "Cool Guy"
  },
  triplet: {
    name: "Tung Tung Tung Sahur",
    copies: "1/5",
    color: "#e5ab52",
    artist: "jude",
    tag: "Brainrot Series"
  },
  cityboi: {
    name: "City Boy",
    collection: "City Boy",
    copies: "1/11",
    color: "#165392",
    artist: "Torgaar & Ligmadaddy69",
    unlockCode: true,
    tag: "Brainrot Series"
  },
  cityboilegend: {
    name: "City Boy (Legendary)",
    collection: "City Boy",
    copies: "1/2",
    color: "#135fbb",
    artist: "Torgaar & Ligmadaddy69",
  },
  coolguylogo: {
    name: "Cool Guy (Logo)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#2493d4",
    artist: "Torgaar",
  },
  coolguylogomonogram: {
    name: "Cool Guy (Logo Monogram Special Edition)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#348fc4",
    artist: "Torgaar",
  },
  coolguysignature: {
    name: "Cool Guy (Signature Logo)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#7fb8e0",
    artist: "Torgaar",
    unlockCode: true,
    versions: [
      { name: "Original", img: "coolguysignature.png" },
      { name: "Remaster", img: "coolguylogosignature.png" },
    ],
  },
  coolguytorgaarsignature: {
    name: "Cool Guy (Torgaar Signature)",
    collection: "Cool Guy",
    copies: "1/1",
    color: "#d4a51f",
    desc: "Honorary",
    gold: true,
    artist: "Torgaar",
    honorary: true,
    versions: [
      { name: "Original", img: "coolguytorgaarog.png" },
      { name: "Remaster", img: "coolguytorgaarsignature.png" },
    ],
  },
  coolguyoregon: {
    name: "Cool Guy (Oregon Signature)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#076b65",
    artist: "Torgaar",
    unlockCode: true,
    versions: [
      { name: "Original", img: "coolguyoregon.png" },
      { name: "Remaster", img: "coolguyoregonnew.png" },
    ],
  },
  mistymountains: {
    name: "Misty Mountains",
    copies: "1/1",
    color: "#713e34",
    desc: "Honorary",
    gold: true,
    artist: "Novalis & Torgaar",
    honorary: true,
  },
  jimbotree: {
    name: "J_imbo Tree",
    copies: "1/1",
    color: "#3ab5fd",
    desc: "Honorary",
    gold: true,
    artist: "Seppe & Torgaar",
    honorary: true,
  },
  smiley: {
    name: "Smiley",
    copies: "1/1",
    color: "#6eb9f6",
    desc: "First Place",
    gold: true,
    artist: "Torgaar",
    firstPlace: true,
    tag: "Animated",
  },
  deathfire: {
    name: "Death Fire",
    copies: "1/1",
    color: "#3c71a0",
    desc: "First Place",
    gold: true,
    artist: "Jude",
    firstPlace: true,
    tag: "Animated",
  },
  earth: {
    name: "Earth",
    collection: "Earth",
    copies: "N/A",
    color: "#76a0bb",
    artist: "MidgeMidge22",
    gameUnlock: true,
  },
  tothemoon: {
    name: "Cool Guy (To the Moon)",
    collection: "Cool Guy",
    copies: "1/7",
    color: "#232f71",
    artist: "Torgaar",
    unlockCode: true,
  },
  WINSTONTHEGREAT: {
    name: "WINSTONTHEGREAT",
    copies: "1/1",
    color: "#24babd",
    desc: "Honorary",
    gold: true,
    artist: "Torgaar & WINSTONISTHEBEST",
    honorary: true,
    tag: "Animated",
  },
  coolguygalaxy: {
    name: "Cool Guy (Galaxy)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#243378",
    artist: "Torgaar",
    tag: "Shop S1",
  },
  earthpolluted: {
    name: "Earth (Polluted)",
    collection: "Earth",
    copies: "1/3",
    color: "#69858a",
    artist: "MidgeMidge22 & Torgaar",
    gameUnlock: true,
  },
  blockynosleep: {
    name: "Blocky (No Sleep)",
    collection: "Blocky",
    copies: "1/3",
    color: "#0ebbd9",
    artist: "Crosby & Torgaar",
  },
  cubemouthdevourer: {
    name: "Cubemouth (Devourer)",
    collection: "Cube Mouth",
    copies: "1/3",
    color: "#3e54bb",
    artist: "Torgaar & Chairlord",
    blockySummer: true,
    blocktober: true,
  },
  midgemidge: {
    name: "Cool Guy (Alien MidgeMidge)",
    copies: "1/1",
    color: "#6223b2",
    desc: "Honorary",
    artist: "MidgeMidge22",
    honorary: true,
    collection: "Cool Guy",
    versions: [
      { name: "MidgeMidge", img: "midgemidge.png" },
      { name: "Cool Guy (Alien MidgeMidge)", img: "coolguymidgemidge.png" },
    ],
  },
  blackbeard: {
    name: "Blackbeard",
    copies: "1/11",
    color: "#813a0a",
    artist: "Torgaar",
    unlockCode: true,
  },
  coolguypainted: {
    name: "Cool Guy (Painted)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#c7ad23",
    artist: "Torgaar",
    unlockCode: true,
  },
  redtrail: {
    name: "Blocky (Red Trail)",
    collection: "Blocky",
    copies: "1/3",
    color: "#c0392b",
    artist: "Torgaar & pedro",
    unlockCode: true,
  },
  demon: {
    name: "Nightmare",
    copies: "N/A",
    color: "#000000",
    artist: "Torgaar",
    gameUnlock: true,
    collection: "Nightmare",
    versions: [
      {
        name: "Demon", img: "demon.png",
      },
      { name: "Nightmare", img: "nightmare.png" }
    ]
  },
  coolguymoney: {
    name: "Cool Guy (Money)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#cbae62",
    artist: "Torgaar",
    tag: "Shop S1",
  },
  reddino: {
    name: "Dino (Red)",
    collection: "Dino",
    copies: "N/A",
    color: "#fc5455",
    artist: "Torgaar & Mcdongos",
    blockySummer: true,
    tag: "OG Season"
  },
  bluedino: {
    name: "Dino (Blue)",
    collection: "Dino",
    copies: "N/A",
    color: "#025289",
    artist: "Torgaar & Mcdongos",
    blockySummer: true,
    tag: "OG Season"
  },
  rainbowmonsterremastered: {
    name: "Rainbow Monster (Remastered)",
    collection: "Rainbow Monster",
    copies: "1/2",
    color: "#f5b80d",
    artist: "Torgaar & Chairlord",
    blockySummer: true,
    tag: "OG Season"
  },
  coolguy10: {
    name: "Cool Guy (1.10!)",
    collection: "Cool Guy",
    copies: "1.10",
    color: "#30547a",
    artist: "Torgaar",
    tag: "Shop S1",
  },
  coolguytrail: {
    name: "Cool Guy (Trail)",
    collection: "Cool Guy",
    copies: "1/4",
    color: "#009fe3",
    artist: "Torgaar",
  },
  coolguybloody: {
    name: "Cool Guy (Bloody)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#a20306",
    artist: "Torgaar",
    blocktober: true,
  },
  alien: {
    name: "Alien",
    collection: "Alien",
    copies: "1/21",
    color: "#7ed957",
    artist: "Torgaar",
    blocktober: true,
  },
  alienblocktober: {
    name: "Alien (Martian)",
    collection: "Alien",
    copies: "1/5",
    color: "#fadb43",
    artist: "Torgaar",
    blocktober: true,
  },
  burningheartremastered: {
    name: "Burning Heart (Remastered)",
    collection: "Burning Heart",
    copies: "1/8",
    color: "#ffa629",
    artist: "Seppe",
    tag: "Seppe Collection",
  },
  clouds: {
    name: "Clouds",
    copies: "1/5",
    color: "#38b6ff",
    artist: "Seppe",
    tag: "Seppe Collection",
  },
  eyes: {
    name: "Eyes",
    copies: "1/5",
    color: "#9747ff",
    artist: "Seppe",
    tag: "Seppe Collection",
  },
  coolerguyredseppe: {
    name: "Cool Guy (Cooler Red)",
    collection: "Cool Guy",
    copies: "1/3",
    color: "#930000",
    artist: "Seppe",
    tag: "Seppe Collection",
  },
  coolguyrainbowmonster: {
    name: "Cool Guy (Rainbow Monster)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#f5b80d",
    artist: "Torgaar & Chairlord",
    tag: "Shop S2",
  },
  coolguysunset: {
    name: "Cool Guy (Sunset)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#eaee00",
    artist: "Torgaar & Chairlord",
    tag: "Shop S2",
  },
  coolguydino: {
    name: "Cool Guy (Dino)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#aefe61",
    artist: "Torgaar & Chairlord",
    tag: "Shop S2",
  },
  coolguyrounded: {
    name: "Cool Guy (Rounded)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#009fe3",
    artist: "Torgaar",
    tag: "Rounded Series",
  },
  ghost: {
    name: "Ghost",
    copies: "1/18",
    color: "#FFFFFF",
    artist: "Torgaar",
    blocktober: true,
  },
  americancoolguy: {
    name: "Cool Guy (Very American)",
    collection: "Cool Guy",
    copies: "1/10",
    color: "#FFFFFF",
    artist: "Mcdongos",
  },
  desert: {
    name: "Desert",
    copies: "1/2",
    color: "#ede98a",
    artist: "Seppe & Torgaar",
    tag: "Seppe Collection",
  },
  coolguyfunky: {
    name: "Cool Guy (Funky)",
    copies: "1/1",
    collection: "Cool Guy",
    color: "#ffa629",
    artist: "seppe",
    tag: "Seppe Collection"
  },
  coolguypumpkin: {
    name: "Cool Guy (Pumpkin)",
    copies: "1/3",
    collection: "Cool Guy",
    color: "#d7ac73",
    artist: "Mcdongos & Torgaar",
    blocktober: true
  },
  dinoclordconcept: {
    name: "Dino (Dragon)",
    copies: "1/1",
    collection: "Dino",
    color: "#aefe61",
    artist: "Torgaar, Chairlord, & Mcdongos",
    tag: "Clord Concept"
  },
  pinnochio: {
    name: "Pinnochio",
    copies: "1/3",
    color: "#dba465",
    artist: "Torgaar",
    tag: "Clord Concept"
  },
  coolguysignatureconcept: {
    name: "Cool Guy (Signature Logo-Clord Concept)",
    copies: "1/4",
    collection: "Cool Guy",
    color: "#7fb8e0",
    artist: "Torgaar",
    tag: "Clord Concept"
  },
  chicken: {
    name: "Chicken",
    copies: "1/8",
    artist: "Deacon",
    tag: "Farm",
    color: "#ef8313",
    collection: "Chicken"
  },
  pig: {
    name: "Pig",
    copies: "1/10",
    artist: "Deacon",
    tag: "Farm",
    color: "#ea75c9",
    collection: "Pig"
  },
  coolguyfarmer: {
    name: "Cool Guy (Farmer)",
    copies: "1/2",
    collection: "Cool Guy",
    artist: "Deacon",
    color: "#0d99ff",
    tag: "Farm"
  },
  cat: {
    name: "Cat",
    copies: "1/11",
    collection: "Cat",
    artist: "Deacon",
    color: "#fff1c0",
    tag: "Farm"
  },
  catblack: {
    name: "Cat (Black)",
    copies: "1/5",
    collection: "Cat",
    artist: "Deacon & Torgaar",
    color: "#000000",
    tag: "Farm"
  },
  catdark: {
    name: "Cat (In the Dark)",
    copies: "1/1",
    collection: "Cat",
    artist: "Deacon & Torgaar",
    color: "#1e1e1e",
    tag: "Farm"
  },
  cattabby: {
    name: "Cat (Tabby)",
    copies: "1/6",
    collection: "Cat",
    artist: "Deacon & Torgaar",
    color: "#ff751f",
    tag: "Farm"
  },
  coolguysad: {
    name: "Cool Guy (Sad)",
    copies: "1/6",
    collection: "Cool Guy",
    artist: "MidgeMidge22",
    color: "#009fe3",
    tag: "Shop S3"
  },
  coolguymagmanew: {
    name: "Cool Guy (Magma)",
    copies: "1/5",
    collection: "Cool Guy",
    artist: "Deacon",
    color: "#ff751f",
    tag: "Shop S3"
  },
  catlavender: {
    name: "Cat (Lavender)",
    copies: "1/3",
    collection: "Cat",
    artist: "Torgaar & Deacon",
    color: "#272030",
    tag: "Farm"
  },
  coolguyalien: {
    name: "Cool Guy (Alien)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "MidgeMidge22 & Torgaar",
    color: "#7ed957",
    blocktober: "true"
  },
  coolguyalienalternate: {
    name: "Cool Guy (Alien Alternate)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "MidgeMidge22 & Torgaar",
    color: "#ff751f",
    blocktober: true,
    tag: "Extra Styles Blocktober"
  },
  coolguyalientraditional: {
    name: "Cool Guy (Alien Traditional)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar & MidgeMidge22",
    color: "#38b6ff",
    blocktober: true,
    tag: "Extra Styles Blocktober"
  },
  coolguygreenstripes: {
    name: "Cool Guy (Stripes Green)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar",
    color: "#a8d67c",
    gameUnlock: true,
  },
  coolguyorangestripes: {
    name: "Cool Guy (Stripes Orange)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar",
    color: "#ff751f",
    gameUnlock: true,
  },
  coolguybluestripes: {
    name: "Cool Guy (Stripes Blue)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar",
    color: "#ff751f",
    gameUnlock: true,
  },

  skeleton: {
    name: "Skeleton",
    copies: "N/A",
    collection: "Skeleton",
    artist: "Mcdongos",
    color: "#dee7ec",
    blocktober: true,
  },
  skeletonred: {
    name: "Skeleton (Red)",
    copies: "N/A",
    collection: "Skeleton",
    artist: "Mcdongos",
    color: "#ff3131",
    blocktober: true,
    tag: "Extra Styles Blocktober"
  },
  skeletonblue: {
    name: "Skeleton (Blue Glow)",
    copies: "N/A",
    collection: "Skeleton",
    artist: "Mcdongos",
    color: "#38b6ff",
    blocktober: true,
    tag: "Extra Styles Blocktober"
  },
  skeletoninverted: {
    name: "Skeleton (Inverted)",
    copies: "N/A",
    collection: "Skeleton",
    artist: "Mcdongos",
    color: "#000000",
    blocktober: true,
    tag: "Extra Styles Blocktober"
  },
  blockyorange: {
    name: "Blocky (Orange)",
    collection: "Blocky",
    copies: "N/A",
    color: "#d9772b",
    artist: "Block Over It Dimension",
    gameUnlock: true,
  },
  blockygreen: {
    name: "Blocky (Green)",
    collection: "Blocky",
    copies: "N/A",
    color: "#3d8f4f",
    artist: "Block Over It Dimension",
    gameUnlock: true,
  },
  blockypurple: {
    name: "Blocky (Purple)",
    collection: "Blocky",
    copies: "N/A",
    color: "#6f4aa8",
    artist: "Block Over It Dimension",
    gameUnlock: true,
  },
  blockypink: {
    name: "Blocky (Pink)",
    collection: "Blocky",
    copies: "N/A",
    color: "#d0618f",
    artist: "Block Over It Dimension",
    gameUnlock: true,
  },
  blockywhite: {
    name: "Blocky (White)",
    collection: "Blocky",
    copies: "N/A",
    color: "#e6e6e6",
    artist: "Block Over It Dimension",
    gameUnlock: true,
  },
  clown: {
    name: "Clown",
    collection: "Clown",
    copies: "N/A",
    artist: "Torgaar",
    color: "#e0383e",
    blocktober: true,
    tag: "In The Dark Blocktober"
  },
  coolguyscribbled: {
    name: "Cool Guy (Scribbles)",
    copies: "1/4",
    artist: "Torgaar",
    color: "#009fe3",
    tag: "Scribbled",
    collection: "Cool Guy"
  },
  cubemouthscribbled: {
    name: "Cubemouth (Scribbles)",
    copies: "1/3",
    artist: "Torgaar",
    color: "#1101d1",
    tag: "Scribbled",
    collection: "Cube Mouth"
  },
  rainbowscribbled: {
    name: "Rainbow Monster (Scribbles)",
    copies: "1/3",
    artist: "Torgaar",
    color: "#f51600",
    tag: "Scribbled",
    collection: "Rainbow Monster"
  },
  nightmarescribbled: {
    name: "Nightmare (Scribbles)",
    copies: "1/1",
    artist: "Torgaar",
    color: "#000000",
    tag: "Scribbled",
    collection: "Nightmare",
  },
  galaxyscribbled: {
    name: "Galaxy (Scribbles)",
    copies: "1/2",
    artist: "Torgaar",
    color: "#243175",
    tag: "Scribbled",
    collection: "Galaxy",
  },
  clownscribbled: {
    name: "Clown (Scribbles)",
    copies: "1/3",
    artist: "Torgaar",
    color: "#e0383e",
    tag: "Scribbled",
    collection: "Clown",
  },
  chairlordcrowned: {
    name: "Chairlord (Crowned)",
    copies: "1/1",
    color: "#d4d2c7",
    gold: true,
    artist: "Chairlord",
    collection: "Chairlord",
    firstPlace: true,
    animated: true
  },
  chairlordremastered: {
    name: "Chairlord (Remastered)",
    copies: "1/5",
    color: "#d4d2c7",
    gold: true,
    artist: "Chairlord",
    collection: "Chairlord",
    tag: "Icons",
    animated: true
  },
  jdoglime: {
    name: "Cool Guy (Jdog Lime)",
    copies: "1/1",
    color: "#13ff1c",
    artist: "Jdog",
    collection: "Cool Guy",
    honorary: true
  },
  jdog: {
    name: "Cool Guy (Jdog)",
    copies: "1/4",
    color: "#ffc800",
    artist: "Jdog",
    collection: "Cool Guy",
    tag: "Icons"
  },
  blockyrectangular: {
    name: "Blocky (Deluxe)",
    copies: "1/2",
    artist: "Designer Torgaar",
    collection: 'Blocky',
    tag: "Designer",
    gold: true
  },
  coolguylibrarian: {
    name: "Cool Guy (Librarian)",
    copies: "1/3",
    color: "#38b6ff",
    artist: "Jdog",
    collection: 'Cool Guy',
    tag: "Shop S5"
  },
  coolguypurplestripes: {
    name: "Cool Guy (Stripes Purple)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar",
    color: "#cb6ce6",
    gameUnlock: true,
  },
  coolguyyellowstripes: {
    name: "Cool Guy (Stripes Yellow)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar",
    color: "#ffde59",
    gameUnlock: true,
  },
  coolguyredstripes: {
    name: "Cool Guy (Stripes Red)",
    copies: "N/A",
    collection: "Cool Guy",
    artist: "Torgaar",
    color: "#ff3131",
    gameUnlock: true,
  },
  mrolsen: {
    name: "Cool Guy (Mr. Olsen)",
    copies: "1/5",
    collection: "Cool Guy",
    artist: "Torgaar, Bode H, Mcdongos",
    color: "#fff1c0",
    tag: "Icons",
  },
  mrolsenpink: {
    name: "Cool Guy (Mr. Olsen Pink House)",
    copies: "1/3",
    collection: "Cool Guy",
    artist: "Torgaar, Bode H, Dbumgarner",
    color: "#ff00de",
    tag: "Icons",

  },
  zombie: {
    name: "Cool Guy (Zombie)",
    copies: "1/4",
    artist: "Jdog",
    collection: "Cool Guy",
    color: "#7ed957",
    blocktober: true,
  },
  coolguytorgaargold: {
    name: "Cool Guy (Torgaar Gold)",
    copies: "1/1",
    honorary: true,
    gold: true,
    collection: "Cool Guy",
    artist: "Torgaar",
    tag: "Bigtopia"
  },
  coolguytorgaarblue: {
    name: "Cool Guy (Torgaar Blue)",
    copies: "1/5",
    collection: "Cool Guy",
    artist: "Torgaar",
    tag: ["Icons", "Bigtopia"],
    color: "#87bec7"
  },
  coolguytorgaargreen: {
    name: "Cool Guy (Torgaar Green)",
    copies: "1/3",
    collection: "Cool Guy",
    artist: "Torgaar",
    tag: ["Icons", "Bigtopia"],
    color: "#7ed957"
  },
  surprised: {
    name: "Surprised",
    copies: "1/5",
    artist: "MidgeMidge22 & ejohnson",
    color: "#476ffa",
    tag: "Shop S5"
  },
  earthmagma: {
    name: "Earth (Magma)",
    copies: "N/A",
    collection: "Earth",
    artist: "MidgeMidge",
    gameUnlock: true,
    color: "#ff3131",
  },

  largeto: {
    name: "Large To",
    copies: "N/A",
    color: "#fbd93f",
    artist: "Torgaar",
    tag: "ToBreaker"
  },
  ticklor: {
    name: "Ticklor",
    copies: "N/A",
    color: "#fff1c0",
    artist: "Benjuhman1 & Torgaar",
    tag: "Peanut Man"
  },
  catstreetborn: {
    name: "Cat (Street Born)",
    copies: "N/A",
    collection: "Cat",
    color: "#545454",
    artist: "Torgaar & Deacon",
    theCity: true,
  },
  fato: {
    name: "Fato",
    copies: "N/A",
    color: "#fbd97a",
    artist: "Torgaar",
    tag: "ToBreaker"
  },
  coolguycartelleader: {
    name: "Cool Guy (Cartel Leader)",
    copies: "N/A",
    collection: "Cool Guy",
    color: "#000000",
    artist: "Benjuhman1 & Torgaar",
    tag: "Peanut Man"
  },
  lilto: {
    name: "Lil To",
    copies: "N/A",
    color: "#ff3b30",
    artist: "Torgaar",
    tag: "ToBreaker"
  },
  coolguyto: {
    name: "Cool Guy (To)",
    copies: "N/A",
    collection: "Cool Guy",
    color: "#00a2e8",
    artist: "Torgaar",
    tag: "ToBreaker"
  },
  peanutmanmask: {
    name: "Peanut Man (Mask)",
    copies: "N/A",
    collection: "Peanut Man",
    color: "#b08f6b",
    artist: "Benjuhman1 & Torgaar",
    tag: "Peanut Man"
  },
  peanutmanink: {
    name: "Peanut Man (Ink)",
    copies: "N/A",
    collection: "Peanut Man",
    color: "#ffffff",
    artist: "Benjuhman1 & Torgaar",
    tag: "Peanut Man"
  },

  mrolsenrobot: {
    name: "Cool Guy (Mr. Olsen Robot)",
    copies: "1/3",
    color: "#e7191f",
    artist: "Charliekirkedger41",
    collection: "Cool Guy",
    tag: "Icons"
  },
  mrolsenbeanie: {
    name: "Cool Guy (Mr. Olsen Beanie)",
    copies: "1/3",
    color: "#e7191f",
    artist: "Deacon",
    collection: "Cool Guy",
    tag: "Icons"
  },
  mrolsenking: {
    name: "Cool Guy (Mr. Olsen King)",
    copies: "1/3",
    color: "#ffde59",
    artist: "Crosby & Deacon",
    collection: "Cool Guy",
    tag: ["Medieval", "Icons"],
  },
  blockygold: {
    name: "Blocky (Gold)",
    collection: "Blocky",
    copies: "N/A",
    color: "#d4af37",
    artist: "Block Over It Dimension",
    tag: "Blockydays",
    animated: true
  },
  blockysilver: {
    name: "Blocky (Silver)",
    collection: "Blocky",
    copies: "N/A",
    color: "#c0c0c0",
    artist: "Block Over It Dimension",
    tag: "Blockydays",
    animated: true
  },
  blockybronze: {
    name: "Blocky (Bronze)",
    collection: "Blocky",
    copies: "N/A",
    color: "#cd7f32",
    artist: "Block Over It Dimension",
    tag: "Blockydays",
    animated: true
  },
  dinowarrior: {
    name: "Dino (Warrior)",
    collection: "Dino",
    copies: "1/4",
    color: "#000000",
    artist: "Crosby",
  },
  pixels: {
    name: "Pixels",
    copies: "1/5",
    color: "#000000",
    tag: "Pixelated",
    artist: "Deacon"
  },
  pixelmonster: {
    name: "Pixel Monster",
    tag: ["Pixelated", "Animated"],
    artist: "Deacon",
    copies: "1/3",
    color: "#000000"
  },
  dinopixelated: {
    name: "Dino (Pixelated)",
    collection: "Dino",
    tag: "Pixelated",
    artist: "Crosby",
    copies: "1/4",
    color: "#c1ff72"
  },
  coolguybrokenglasses: {
    name: "Cool Guy (Broken Glasses)",
    collection: "Cool Guy",
    artist: "Crosby",
    copies: "1/3",
    color: "#38b6ff"
  },
  dinoforehead: {
    name: "Dino (Forehead)",
    collection: "Dino",
    artist: "Crosby",
    tag: "Foreheads",
    copies: "1/4",
    color: "#c1ff72"
  },
  coolguyforehead: {
    name: "Cool Guy (Forehead)",
    collection: "Cool Guy",
    artist: "Crosby",
    tag: "Foreheads",
    copies: "1/4",
    color: "#38b6ff"
  },
  coolguyking: {
    name: "Cool Guy (King)",
    collection: "Cool Guy",
    artist: "Crosby",
    tag: "Medieval",
    copies: "1/3",
    color: "#ffde59"
  },
  gingerbreadman: { //put these two in bundle
    name: "Gingerbread Man",
    artist: "Deacon",
    tag: "Blockydays",
    copies: "N/A",
    color: "#8D5732"
  },
  snowman: {
    name: "Snowman",
    artist: "Deacon",
    tag: "Blockydays",
    copies: "N/A",
    color: "#ffffff"
  },
  caroler: {
    name: "Caroler",
    artist: "Deacon",
    tag: "Blockydays",
    copies: "N/A",
    color: "#14ae5c"
  },
  coolguybackrooms: {
    name: "Cool Guy (Backrooms)",
    artist: "Torgaar & MidgeMidge22",
    tag: "Backrooms",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#535335"
  },
  hazmat: {
    name: "Hazmat",
    artist: "Torgaar",
    tag: "Backrooms",
    copies: "1/5",
    color: "#ffff00",
    collection: "Hazmat"
  },
  hazmatinfected: {
    name: "Hazmat (Atomic Infection)",
    artist: "Torgaar",
    tag: ["Backrooms", "SEC Styles"],
    copies: "1/3",
    color: "#ffff00",
    collection: "Hazmat",
  },
  blockypixelated: {
    name: "Blocky (Pixelated)",
    artist: "Deacon",
    tag: "Pixelated",
    copies: "1/5",
    color: "#fadb43",
    collection: "Blocky"
  },
  coolguypixelated: {
    name: "Cool Guy (Pixelated)",
    artist: "Crosby & Deacon",
    tag: "Pixelated",
    copies: "1/5",
    color: "#38b6ff",
    collection: "Cool Guy"
  },
  cubemouthpixelated: {
    name: "Cube Mouth (Pixelated)",
    artist: "Crosby & Deacon",
    tag: "Pixelated",
    copies: "1/4",
    color: "#0571d3",
    collection: "Cube Mouth"
  },
  zombiepixelated: {
    name: "Cool Guy (Zombie Pixelated)",
    artist: "Crosby & Deacon",
    tag: "Pixelated",
    copies: "1/3",
    color: "#7ed957",
    collection: "Cool Guy"
  },
  mrolsenpixelated: {
    name: "Cool Guy (Mr. Olsen Pixelated)",
    artist: "Crosby & Deacon",
    tag: ["Pixelated", "Icons"],
    copies: "1/3",
    color: "#fff1c0",
    collection: "Cool Guy"
  },
  dinozombie: {
    name: "Dino (Zombie)",
    artist: "Crosby & Jdog",
    copies: "1/3",
    color: "#7ed957",
    collection: "Dino"
  },
  catsanta: {
    name: "Cat (Santa Hat)",
    artist: "Shadow & Torgaar",
    copies: "N/A",
    color: "#e7191f",
    collection: "Cat",
    tag: ["Blockydays", "Santa Hats"]
  },
  shadow: {
    name: "Cat (Santa Shadow)",
    artist: "Shadow & Torgaar",
    copies: "1/1",
    color: "#cb6ce6",
    collection: "Cat",
    honorary: true
  },
  coolguybuilding: {
    name: "Cool Guy (Building)",
    artist: "Torgaar",
    copies: "1/4",
    color: "#fadb43",
    collection: "Cool Guy",
    theCity: true,
  },
  redgreenblue: {
    name: "Cool Guy (Red Green Blue)",
    artist: "Torgaar",
    copies: "1/3",
    color: "#7ed957",
    collection: "Cool Guy",
    tag: "Bigtopia"
  },
  midas: {
    name: "Cool Guy (Midas)",
    artist: "seppe",
    copies: "1/3",
    color: "#ffde67",
    collection: "Cool Guy",
    tag: ["Bigtopia", "Seppe Collection"]
  },
  bigtopia: {
    name: "Bigtopia",
    artist: "seppe & Torgaar",
    copies: "1/5",
    color: "#5d9210",
    tag: ["Bigtopia", "Seppe Collection"]
  },
  blockyblock: {
    name: "Blocky (Block)",
    artist: "Torgaar",
    copies: "1/7",
    color: "#444444",
    collection: "Blocky"
  },
  blockylava: {
    name: "Blocky (Lava)",
    artist: "Torgaar",
    copies: "1/7",
    color: "#de2511",
    collection: "Blocky"
  },
  peanutmangold: {
    name: "Peanut Man (Gold)",
    artist: "Benjuhman1 & Torgaar",
    copies: "1/1",
    color: "#eeba2b",
    collection: "Peanut Man",
    tag: "Peanut Man"
  },
  coolguycolorscribbled: {
    name: "Cool Guy (Color Scribbles)",
    artist: "Torgaar",
    copies: "1/1",
    color: "#ffe03b",
    collection: "Cool Guy",
    tag: ["Scribbled", "Color Scribbles"],
  },
  dinocolorscribbled: {
    name: "Dino (Color Scribbles)",
    artist: "Torgaar & Mcdongos",
    copies: "1/3",
    color: "#ffe03b",
    collection: "Dino",
    tag: ["Scribbled", "Color Scribbles"],
  },
  dinoscribbled: {
    name: "Dino (Scribbles)",
    artist: "Torgaar & Mcdongos",
    copies: "1/7",
    color: "#aeff61",
    collection: "Dino",
    tag: "Scribbled"
  },
  catscribbled: {
    name: "Cat (Scribbles)",
    artist: "Torgaar & Mcdongos",
    copies: "1/7",
    color: "#fff1c0",
    collection: "Cat",
    tag: "Scribbled"
  },
  coolguynotebook: {
    name: "Cool Guy (Notebook Scribbles)",
    artist: "Torgaar",
    copies: "1/5",
    color: "#38b6ff",
    collection: "Cool Guy",
    tag: ["Scribbled", "Notebook Scribbles"],
  },
  nightmarenotebook: {
    name: "Nightmare (Notebook Scribbles)",
    artist: "Torgaar",
    copies: "1/4",
    color: "#e7191f",
    collection: "Nightmare",
    tag: ["Scribbled", "Notebook Scribbles"],
  },
  catnotebook: {
    name: "Cat (Notebook Scribbles)",
    artist: "Torgaar & Deacon",
    copies: "1/5",
    color: "#ff751f",
    collection: "Cat",
    tag: ["Scribbled", "Notebook Scribbles"],
  },
  galaxynotebook: {
    name: "Galaxy (Notebook Scribbles)",
    artist: "Torgaar",
    copies: "1/5",
    color: "#ac2ed0",
    collection: "Galaxy",
    tag: ["Scribbled", "Notebook Scribbles"],
  },
  blockyscribbled: {
    name: "Blocky (Scribbles)",
    artist: "Torgaar",
    copies: "1/7",
    color: "#335699",
    collection: "Blocky",
    tag: "Scribbled",
  },
  rainbowsanta: {
    name: "Rainbow Monster (Santa Hat)",
    artist: "Shadow & Chairlord",
    copies: "1/5",
    color: "#e7191f",
    collection: "Rainbow Monster",
    tag: ["Blockydays", "Santa Hats"]
  },
  catgangster: {
    name: "Cat (Gangster)",
    artist: "Torgaar, Deacon, & TOBYISBETTER",
    copies: "1/4",
    color: "#675a5a",
    collection: "Cat",
    theCity: true,
    tag: "Animal Gangsters"
  },
  chickengangster: {
    name: "Chicken (Gangster)",
    artist: "Torgaar, Deacon, & TOBYISBETTER",
    copies: "1/4",
    color: "#fadb43",
    collection: "Chicken",
    theCity: true,
    tag: "Animal Gangsters"
  },
  piggangster: {
    name: "Pig (Gangster)",
    artist: "Torgaar, Deacon, & TOBYISBETTER",
    copies: "1/4",
    color: "#ea75c9",
    collection: "Pig",
    theCity: true,
    tag: "Animal Gangsters"
  },
  blockysanta: {
    name: "Blocky (Santa Hat)",
    artist: "Shadow",
    copies: "1/5",
    color: "#e7191f",
    collection: "Blocky",
    tag: ["Blockydays", "Santa Hats"]
  },
  emotionssanta: {
    name: "Emotions (Santa Hat)",
    artist: "Shadow, Ejohnson, & Torgaar",
    copies: "1/5",
    color: "#e7191f",
    collection: "Emotions",
    tag: ["Blockydays", "SEC Styles", "Animated", "Santa Hats"]
  },
  clownsanta: {
    name: "Clown (Santa Hat)",
    artist: "Shadow & Torgaar",
    copies: "1/5",
    color: "#e7191f",
    collection: "Clown",
    tag: ["Blockydays", "Santa Hats"]
  },
  coolguysanta: {
    name: "Cool Guy (Santa Hat)",
    artist: "Shadow & Torgaar",
    copies: "1/5",
    color: "#e7191f",
    collection: "Cool Guy",
    tag: ["Blockydays", "Santa Hats"]
  },
  coolguystarry: {
    name: "Cool Guy (Starry)",
    artist: "Torgaar",
    copies: "1/4",
    color: "#ffffff",
    collection: "Cool Guy",
    tag: "Starry",
  },
  santa: {
    name: "Santa",
    copies: "N/A",
    color: "#e7191f",
    tag: "Blockydays",
    artist: "Deacon, Crosby, and Torgaar"
  },
  coolguypresent: {
    name: "Cool Guy (Present)",
    copies: "N/A",
    color: "#c0392b",
    collection: "Cool Guy",
    tag: "Blockydays",
    artist: "Deacon, Crosby, and Torgaar"
  },

  coolguysantasuit: {
    name: "Cool Guy (Santa)",
    copies: "N/A",
    color: "#e7191f",
    collection: "Cool Guy",
    tag: "Blockydays",
    artist: "Deacon, Crosby, and Torgaar"
  },
  mssanta: {
    name: "Ms. Santa",
    copies: "N/A",
    color: "#e7191f",
    tag: "Blockydays",
    artist: "Deacon"
  },
  blockysnow: {
    name: "Blocky (Snow)",
    collection: "Blocky",
    copies: "N/A",
    color: "#335699",
    tag: "Blockydays",
    artist: "Torgaar",
    animated: true
  },
  jcat: {
    name: "Cat (Jcat)",
    collection: "Cat",
    copies: "1/5",
    color: "#13ff1c",
    tag: "Icons",
    artist: "Jdog"
  },
  dinocubemouth: {
    name: "Dino (Cubemouth)",
    collection: "Dino",
    copies: "1/6",
    color: "#c1ff72",
    artist: "MidgeMidge22"
  },
  coolguycubemouth: {
    name: "Cool Guy (Cubemouth)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#38b6ff",
    artist: "MidgeMidge22 & Torgaar"
  },
  rainbowcubemouth: {
    name: "Rainbow Monster (Cubemouth)",
    collection: "Rainbow Monster",
    copies: "1/2",
    color: "#ffa629",
    artist: "MidgeMidge22 & Torgaar"
  },
  emocubemouth: {
    name: "Emotions (Cubemouth)",
    collection: "Emotions",
    copies: "1/3",
    color: "#368efd",
    artist: "MidgeMidge22 & Torgaar",
    tag: "Animated"
  },
  nightmarecubemouth: {
    name: "Nightmare (Cubemouth)",
    collection: "Nightmare",
    copies: "1/5",
    color: "#b80100",
    artist: "MidgeMidge22 & Torgaar"
  },
  earthcubemouth: {
    name: "Earth (Cubemouth)",
    collection: "Earth",
    copies: "1/6",
    color: "#056a80",
    artist: "MidgeMidge22 & Torgaar"
  },
  blockycubemouth: {
    name: "Blocky (Cubemouth)",
    collection: "Blocky",
    copies: "1/7",
    color: "#335699",
    artist: "MidgeMidge22 & Torgaar"
  },
  dinosanta: {
    name: "Dino (Santa Hat)",
    collection: "Dino",
    copies: "1/5",
    color: "#e7191f",
    artist: "Shadow & Mcdongos",
    tag: ["Blockydays", "Santa Hats"]
  },
  coolguyminer: {
    name: "Cool Guy (Miner)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#ffc800",
    artist: "TOBYISBETTER & Big To",
    tag: "Icons"
  },
  blockyhitbox: {
    name: "Blocky (Hitbox)",
    collection: "Blocky",
    copies: "N/A",
    color: "#ff0000",
    artist: "Torgaar"
  },
  blockyhitboxneon: {
    name: "Blocky (Neon Blue Hitbox)",
    collection: "Blocky",
    copies: "N/A",
    color: "#00e5ff",
    artist: "Torgaar",
    tag: ["SEC Styles"]
  },
  blockycolorchange: {
    name: "Blocky (Color Change)",
    collection: "Blocky",
    copies: "N/A",
    color: "#d23c3c",
    artist: "Torgaar",
    animated: true
  },
  coolguycolorchange: {
    name: "Cool Guy (Color Change)",
    collection: "Cool Guy",
    copies: "N/A",
    color: "#009fe3",
    artist: "Torgaar",
    animated: true
  },
  dinocolorchange: {
    name: "Dino (Color Change)",
    collection: "Dino",
    copies: "N/A",
    color: "#aefe61",
    artist: "Mcdongos",
    animated: true
  },
  blockycamo: {
    name: 'Blocky (Camo)',
    collection: "Blocky",
    copies: "1/5",
    color: "#507335",
    artist: "Torgaar",
    tag: ["Camouflage", "Blocky Military"]
  },
  coolguycamo: {
    name: 'Cool Guy (Camo)',
    collection: "Cool Guy",
    copies: "1/5",
    color: "#507335",
    artist: "Torgaar",
    tag: ["Camouflage", "Blocky Military"]
  },
  coolguyremastered: {
    name: 'Cool Guy (Remastered)',
    collection: "Cool Guy",
    copies: "N/A",
    color: "#009fe3",
    artist: "Torgaar",
    tag: "OG Season"
  },
  dinoremastered: {
    name: "Dino (Remastered)",
    collection: "Dino",
    copies: "N/A",
    color: "#aefe61",
    artist: "Torgaar & Mcdongos",
    tag: "OG Season"
  },
  dinorainbow: {
    name: "Dino (Rainbow)",
    collection: "Dino",
    copies: "N/A",
    color: "#9400ff",
    artist: "Torgaar & Mcdongos",
    tag: "OG Season"
  },
  cubemouthremastered: {
    name: "Cubemouth (Remastered)",
    collection: "Cube Mouth",
    copies: "N/A",
    color: "#1101d1",
    artist: "Torgaar & chairlord",
    tag: "OG Season"
  },
  cubemouthlion: {
    name: "Cubemouth (Lion)",
    collection: "Cube Mouth",
    copies: "N/A",
    color: "#ffa629",
    artist: "Torgaar & chairlord",
    tag: "OG Season"
  },
  cubemouthflames: {
    name: "Cubemouth (Flames)",
    collection: "Cube Mouth",
    copies: "N/A",
    color: "#de2511",
    artist: "Torgaar & chairlord",
    tag: "OG Season"
  },
  kingbananaog: {
    name: "King Banana (OG)",
    collection: "King Banana",
    copies: "N/A",
    color: "#f2c94c",
    artist: "Torgaar",
    tag: "OG Season"
  },
  sunsetremastered: {
    name: "Sunset (Remastered)",
    collection: "Sunset",
    copies: "N/A",
    color: "#eaee00",
    artist: "Torgaar & chairlord",
    tag: "OG Season"
  },
  coolguybronze: {
    name: "Cool Guy (Bronze)",
    collection: "Cool Guy",
    copies: "1/1",
    color: "#cd7f32",
    artist: "Torgaar",
    tag: "Blocky Cup",
    animated: true
  },
  coolguysilver: {
    name: "Cool Guy (Silver)",
    collection: "Cool Guy",
    copies: "1/1",
    color: "#c0c0c0",
    artist: "Torgaar",
    tag: "Blocky Cup",
    animated: true
  },
  coolguygold: {
    name: "Cool Guy (Gold)",
    collection: "Cool Guy",
    copies: "1/1",
    color: "#d4af37",
    artist: "Torgaar",
    tag: "Blocky Cup",
    animated: true
  },
  watermelon: {
    name: "Watermelon",
    copies: "1/5",
    color: "#ff4f61",
    artist: "Torgaar",
  },
  icecream: {
    name: "Ice Cream",
    copies: "1/5",
    color: "#ff9ecb",
    artist: "Torgaar",
  },
  octopus: {
    name: "Octopus",
    copies: "1/8",
    color: "#ff6f52",
    artist: "Torgaar",
    tag: "Sea"
  },
  shark: {
    name: "Shark",
    copies: "1/8",
    color: "#4f8bb0",
    artist: "Torgaar",
    tag: "Sea"
  },
  coolguythermal: {
    name: "Cool Guy (Thermal)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#ff6d1f",
    artist: "Torgaar",
    tag: ["Blocky Military", "Thermal"]
  },
  catthermal: {
    name: "Cat (Thermal)",
    collection: "Cat",
    copies: "1/5",
    color: "#ff6d1f",
    artist: "Torgaar & Deacon",
    tag: ["Blocky Military", "Thermal"]
  },
  ghillie: {
    name: "Ghillie",
    copies: "1/3",
    color: "#5f8038",
    artist: "Torgaar",
    tag: "Blocky Military"
  },
  coolguysoldier: {
    name: "Cool Guy (Soldier)",
    collection: "Cool Guy",
    copies: "1/5",
    color: "#38b6ff",
    artist: "Torgaar",
    tag: "Blocky Military"
  },
  dinohatchling: {
    name: "Dino (Egg)",
    collection: "Dino",
    copies: "N/A",
    color: "#aefe61",
    tag: "OG Season",
    artist: "Torgaar"
  }
};


Object.keys(window.SKIN_DEFINITIONS).forEach(function (id) {
  var d = window.SKIN_DEFINITIONS[id];
  if (!d || !d.animated) return;
  var tags = d.tag ? (Array.isArray(d.tag) ? d.tag.slice() : [d.tag]) : [];
  if (tags.indexOf("Animated") < 0) d.tag = tags.concat("Animated");
});

window.skinFillsHitbox = function (id) {
  var d = window.SKIN_DEFINITIONS[id];
  return !!d && d.collection === "Blocky";
};

window.ANIMATED_SKINS = [
  "smiley",
  "deathfire",
  "WINSTONTHEGREAT",
  "pixelmonster"
];

window.SKIN_IMAGE_OVERRIDES = {
  coolguytrail: "coolguy.png",
  kingbanana: "kingbanana2.png",
  kingbananaog: "kingbanana.png",
  dino: "dinoskin.png",
  bluedino: "bluedinoskin.png",
  reddino: "reddinoskin.png",
  coolguyreflection: "coolguyreflectionwhite.png",
  coolguysignature: "coolguylogosignature.png",
  metallic: "metallicnew.png",
  golden: "goldennew.png",
  ghost: "ghostnew.png",
  dinoclordconcept: "dinodragonchairlord.png",
  coolguyoregon: "coolguyoregonnew.png",
  demon: "nightmare.png",
  coolguysignatureconcept: "coolguysignaturechairlord.png",
  pinnochio: "pinnochiochairlord.png",
  alienblocktober: "alienmartian.png",
  chairlordcrowned: "chairlordnormal.png",
  chairlordremastered: "chairlordnormal.png",
  galaxy: "galaxynew.png",
  coolguygalaxy: "coolguygalaxynew.png",
  midgemidge: "coolguymidgemidge.png",
  largeto: "skins/bigto/blockoverit.png",
  fato: "skins/fato/blockoverit.png",
  lilto: "skins/lilto/blockoverit.png",
  coolguyto: "skins/coolto/blockoverit.png",
  deacy: "coolguydeacy.png",
  dinowarrior: "dinowarrior2.png",
  dinoforehead: "dinoforehead2.png",
  dinopixelated: "dinopixelated2.png",
  mrolsenking: "mrolsenking2.png",
  shadow: "catshadow.png",
  dinoforehead: "dinoforehead2.png"
};


window.SKIN_END_FACES = {
  emotionssanta: { win: "emotionssantawin.png", dead: "emotionssantadead.png" },
  emocubemouth: { win: "emocubemouthwin.png", dead: "emocubemouthdeath.png"}
};

window.TV_OVERLAY = {
  id: "tvremastered",
  aspect: 216 / 600,
  screen: { left: 45 / 216, top: 251 / 600, width: 126 / 216, height: 272 / 600 },
  bodyTop: 210 / 600,
  unsupported: ["pinnochio", "dinodragon"],
  showcase: ["coolguy", "zombie", "hazmatinfected", "cubemouthscribbled"],
  showcaseMs: 1600,
  picture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANgAAAJYCAYAAAAADygcAABjmElEQVR42u29ebxcZZUu/OyhpjMPGU5OEjKRgYQpQAiggECQoVHAbltsxPZq0+rn9VPbtq9D39Zup+bXol83th+29Ket3ejlKioQRFCBSOBKEhIIQ4DMJ+M5J8mZTw17+P7Ye+3znkoNe+/au6rOrvX8qF9VDlW7du39Pu9a63nXuxbAYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWBUARJfAsYMGp/mTPsBCt9DRh2SSi1CKNkes9JMJBuDUWtiFZrwYwDiRbwtpd69MHYRGfUA2X42APQCuA7A2wAsBtBtk2wQQD+A5wE8DuBFAJpANIOtGoNRPExJAfgfAE7aRCHCFHoYAF4C8DEA7QJJZb6cDMbp5FoBYIdAHg1ADoCe99Dsh0jAIwD+0vbGJCYZgzGdXJcDOGaThUhlungQ4YhovwawIM/lZDAaOua6EMApmyCaS2IVIlrOfr0FQAfrCwzw2hbmAXitQnKJj6z9/AubwEwwRkNbr/8U3EIzoAcd6x94nZfRyOS6KCCrVUhdNAGMAljD8RijUQn2HyFYLzPP3fwxE4zRiLFXJ6xF43JrXUFYsmvYVWSgwWT5DSGRqpAVe7TWiiKbT0a1Ldhb7WetCuP6aliL2GatxjoTjFEtGPbzWVWwKhKs9bEEgJtrOdaZYIxqWS8DQBOAc6vstr3Fftb5NjAQcfVwnZAKZYQch9Hx98FKJK5JLMYWjFFNDMOS5quJXgCLmGCMKIP2afUDSFfZLY0DOJ8JxmgE5GDlDKLKwspqJhgDDbIWlqjB9y7NIxwTjBFJxKs85ui7lgkuo8QEYyCii8xnYErRq+b3LgXQDF4HYyDaMv1a203Uq2xJ2mHtPwNbMEaUcTZqU0BUhlWZqupQ62BmE0t2mfYMZ/LKe6TcQ82Ov95eo4ndQHXVy7qo3Cr5LETJwIzMor++Cln0xbI5hgHMqoWLqNbAYplCJvUaWNsXeu1HC6zUlt8BeMx+n1wriZWBIBeZ34OpLHq1it8tAXgdVr3Fhgh0OwF8HMDTQqGSQrPOSwBuFWYdjhdndvOG3wuuf7UsGO2Y/l7UN14SOa6yZxORSJpNNC2v4CRdpJ8A6OGdqTOeZL8MsIKUV4J9qk40h1B98Pdj+o5TrUxGtS7cjIMAzmOSzej7/+0Q63CUir+ymNoiEzkviH7QcgADPmcwuiHHYW13YJLNLJDV+FSVCUbjbGMtywbIVTr+f7NVnJwPcqi2NZsD4AFY2QA6x2QzTuR4o8qTIxHqR1G1XvQDEwB2BRDg5oQa5JLwYMwML2YFrK0q1dhsSePsTVi7qCNZSptmqmtDMPtf5UyUGTfRxjFVKluvknv411EOKcj3/tuAfW+6OddzPDbjxsI/5NWRD9N6vQprXTWyjSDIuvwkYHlWF9bJWrmTxowaC2faYlWYbiJN5HdEeQIW46/XQ3ALiKxfZys240j2ToFcRkjk+m2j+N3dsArxB30x6VgZTEn3HI/NHFfx7wL2agzB7XwJU4kJUtQXF28I0R2g2eo/mWAzatJtRXBpU/ldLp/HVAUpuRFmqv8Z4uIiXdRJTFWLZZLV/6T7HxWQyxA6WoqfHwPwBaHeh8zpMcFasS9EOdcsQuPhfwQ0HsSiol+GVXMjf39hXVkahLR63x2yLywJW9HBmzTrllw6gCthrV+aFYhSk7Dk9+dh7cbYaFsvSdgKZTbSxX0i5Axqmsn2o4blkRmuxK5XfbqG9P49ABYXIXDduoRyiBdVqYIFI8yHlYrDBKvP8fVNO072k0NKG20ftCdS1R5bqtBFxWjEWSsFoK8KuWc0w72P47C6jLs+WIEXYwgx2zkzcc0zTNOaglUuC1XK1u7gMV1X40qHVUXqGxWMNbJMvwKwU7BYDU0w0e+OV5FgnDZVX73AVAD/L6wSEX7qIJIYMg5ruWdG3tswLdisKhGM0FajmnuMwmPqc7Daxeo+3TpDiN9etI/BhY+Ei/mOKu39oTWVf+a8xLoh10UAJiq4/xRXvzzTPZOwXcRqWpR+dhFRD7uXJTvuSgVQIvsLsHJZlZnqmYTtIlajniH9hr3sItbcc6EKTldW4BqSlP//wapEJXMCAQpmh3ytCpvrxG0P6zkfseYT9dkAhipwDUnK344pBZo9kiIX+74qVBGim3gUllrFNwQ1Xft8LIA1r1EAF0YlnparIHaECXId/gvAKViqJbuItXENPwLgOpsolaiGfwVgm5DDyCjiIn6wCgVO6Nj3Yqo9jcJWrCZ1L/sDcA3/nZVg9+7C/JB2MxdzLXYBuJhJVpN7/fMKXEP6zAuYWsvke+dyZvtxleqRkyUbty0nnQPfqPBDgNsq3EAZubgrKiUDCpGMbvJdTLKqWK5OVFbUiCbeO5lc/m6Aapv+arWtMYSb9nd800KfQL8WgGvIcVdARf+1KnbVoO/6OG9hCc39P892yf14KLzeFaAV6wVwooquIn2PwfvEQr2vD/mcOA0hXr6YrVcwrsTfVSGro5jwkQHwR0yyQO/nLQHEXf+dyRVsLPZ7gWR6lUk2DOBqJlkg97IFVnFPPwQjcv2Y09qC99mXAni2QH07rUqL0SMA3m6fS4x9ft/W63/6dA11Yb1yDsdd4bWw+VsAxwok62pVINlYnrvIM6i3SfIs2xvwGk8bwj2+kl3D8G6SLGzv/1NYCcG/ArBbmBWNkEk2AeCTwrlw1od7gn3fZwI3TZ6fY3KFb8nkIjHaRuFmZIXyyJrgSgYp4f8OwKqZUFuvTsh1gUAswwe5HuG4q7pEU/KsRwJW5ddsiZuoBxCviSQbsa2ZwtasLMHu92G96B722zE4E6yGN5EG+TkAvgjguwD+YLuQd2GqkV9Q8ZoorjwFYA2TrCi51gvXyo/1+h+s4NaPVcv/m9js/E5MZehrAVuzcQCf5hzGggT73z6UQ7o3ryDirVxn4k2NCWSThHLJgNVJ44EiligIa/ZtJtk0cr21QlHpdrZe9W3VpDwLR/9+O4AdeZbIqNCaUXzxH0Ltc5n3enm2XvTep3kIz+x4LQHgEwAGAxRBiGQ/Exq6SQ1qvd5W4SbYa1mWx4zOLJCFhOLvCeSo1G0ULVkjKl80ofyyAuv1U467oiOM0E28DJbyGITaSCT7xwYjmbjupXlUDsW2vuezLB9NtzFmu42nKrRmIkHf3UCuDv3Gf/ax7kXX6/9h1zC6g4Nu6iJUvnZGxNwLoKcBXB5JqMp8zKf1Ogyr4BG7hw3iNt6IqboRfpTGRmouQVL6/1VB7PUptl6N5zZ22EG3H5LRe09EfGYWW/8+73G/F71vB7hXdkO6jVLezmrDZ8rPZyK8aFpJJTBeVGa30RlAfwqrjICXQSSm/SQjOkOT2ve/PLqHulDAJsbWq7FJRjPrhyoowrMhgjGGWAJ70ufk89/YejHEAfDvHmdqEju+EMGBpAoN77xI82InyiRbL0Z+Xb+0h9maiPjLiA0kSVg/3OlR3IjypMMIoNLVdg8DSheaFCgRIpkiLGf4dZs557AG/cHqHTqsIjheEbX+Y/R73gtvLX/pcyfsSaca7YKZYDMs7uiqUPaPgjU3YDWs/yOPY4IIdsrnRMUEi7iLeCGsMmRuXT0aULvteEyKgDWj3z0PVqUvP5/txtS2HgYTzPnNN9mDRPNokZ6NqEzvd7JoBbCEFURG/ozd5yGoNwSh4+IITU6FBB8/+Yf/xiIHQyTFv/jMVngjgruciRRXCXmausc8TQ3AOiYZkwsALvGxkTAX8aZ+dG0+7iMhWkyVmsMkY4I97tF6iX2El0Q4diVSfEIgjuHRVdwMq60skwyNmR51p4+2O2S9ftAAwhCR4iMVkOxJJlljWq4VsEo4+8lWMGDVB2wE5ZVI8UFhW4/ukWSvYKomB1dKbhCCbaxAJdvYYDK0uLVn3ON1E+v+v4+bazTGQPGzBV60cpc14LqhIlT2Peojy56s3rcwtU+MrVlEm8b5acJOg+n7DbwoT7HrmZjKtPdCMjEuW16gMBEDM38R9dEKrNcQgJUNnrepCClRvxZIZvhoFfXXsLqcsjWLyKB4X4XNur/Cati03x/H9I2qhg+X8Q+Yng3D1myGWq65sOoZeiWYIdRCnMU5dgVbAH/RRy8A0ZplAPwTphKMWQSZgbPt93y4huL7P8rWq2TxoA9gake4V2WW3v86gOtL9Idj1GlQ/ukKXcOn89omMQoXD7oWwIDPGFd8/w9sj4Ot2Qwg17t91j6k96YxlbjKN7r89V4DKwnai/hRSGk8CuCOiG5sjczNvgxTLWYNn9bri+waer7ucwD8xifJ8psnbsSUpC/zJFc/MddyAAcrdA3/gMZtuheEwvjdCjra6HmS/qfBC9R1c3OXAXjTJ7lMId/ucrZeqLQPwKeEe6BX2C/7/wC4iK1Z7bMMdvtUDMXP3MXkCkxhfAeAkxXcE1EEScPah8cL1DUg13IAeyq4kWJXkFZ2DQNVGM8G8JrPuKyQpP8sgHNYaaweuVZgaiHZb6tYnQtnhnqPZgH4VQW92fKt2TiAvxLIxSQL6catBLCvQnLR5+7mmxVqfKxieg0UvYLJkD77WzvunhGTojTDyLUqQHL9jlvuVE38+JiQie/3vhnCMY7Aqm3JJAtwNjwLwP6A3MIDABaz9aqq+HEdpjI/cj7vn/jZ46hNGT2pzGMa/nudzwIiuQ4EMAOST7+B466aiB8rAbwYAMloDPQB6BVIVmyglyKELFhbxT5X1fZuYoKoInmw3HQMmJi+tbteG8NVarm4UXf9uPldmCrhoAdgyb5W5H5KIXtnZJ1jsJYRlEJvoLWGd8BKd1HsH10Ps54JoAnWjtiLbYKoFXRTUQB8HcDnffxOqchsiCJ17I0IdmKppLE6BDLRvf0crD13cgWdYSQAgwDeBWtZYALWdhi9jFdElioBoN1+tJV4ptcpwbLFBHKpsJpgDMJaAxwA8JJkn4hs/2EDgJfqhGR0Dl+1CVEJueiz34ZVXFMWZsFSJJKFG6lXMMORa9oIZKLrVuw3t8Baz1oF4AxYpfTmC2TxC8M2FMOwqof1w5L144K7J7p9zQA67OeY6NKFYSVodt8N4BpYOX21JBmdVxJWe9JlFdwAItd/wNrDJOfNfuKAKPd74/YsttAeHG2Ci6Da/z8DK7t8F4BjwjFloV2QGcFNmHqB36Xa1+lCWGXcLgCwFlZysFTH/dJMlxNwqS48JgBJbMFDJNsKq1dUv32BtBrdOMMmFvX/9UowctMUAP8bwO3Cby31m1IAemyF8Qz7sch+XgyrcURTGbeGdu2+CuB+AP8LwCFh4qB0H32GNfWT8giV//86AZwrEOkCWKls8SIWxwgw9cksQJJyarkUtqKe3+OKSPYmrH1VLwr+sxHQYJBcxji6fbO22hbCD8EkAN+BtQaT/3uTtmuyClZWyApb4VoBYLb9nZKLme60WUu4ZvTvUQAPA/hPAJts16WQJTAKHLNeSaXY12qdQKZzhKq++ddKF47VMGuOhZrIEclOAvi/7RnYLLCmYRaZPQrtBC5ldkud1zzbbW3yQDBT6Pv1DwC+bFug1fZsulIgU0+R2RUF3J58YUNyMZsaBdStQwAeg1Xt6lk79jVKdNKsBemKkSpuE+p6ADfAaiSvFiETItbLOjCCiQNDtgfB12Ftox8N6DspZpHtm5a01Zyk7aKdgrVSn4GVFnO1QHy3BDsAYAus7Q7zhYyNUoqflOf6SQH69UaB2XsMVl2KF21x6UXbJT5R5L6IMY9RYpILklTNAK6wCXUdrCUTqYCrJ4PLLLgmmGh16KIPwmp2/Tys2uPjtmpDj0mh73GH7Sp0FnndYYsFSXvgy8KMrcBa3xiEVeyyx3ZBKlWZqkEkt2qXUWR/E2023AUrw3+nTbpXYNVoNMuQQy5gPc0Sca5URKBoAvA2WEs3f2SLOg3v7gVNMNFNklwE9Vqd1bkjQrl162pxfuJ5FtvrRAVQX4e1NYceu2HtJjhhT0iVosm2VO+0SXVGAVLxpscQCFbIAsg+F1q9DnbDBbmjBLPA5KCUeO8EgMO2KLUflvI7KDwG7FhaF649LX8stWPSM2GptRfYsSqTqkYEcyOPsv9dHUvndtBrALIF3GvZJlkxtY9JlT+oJevymaZZdYIxak88M0/tdBsb6QUW3OtmMNPr/H/Ts2EYzoCX5alTp7/lk0E8TqHvoc+Inxf/XSsLxqh/EtbVFiVxYBMx6G+6rlc0oKPoIjIYZUkkSRJM05xmdUohHo+jtbUVc+fORWdnJ9ra2tDe3l7wOZfLYXR0FGNjYxgaGsKxY8fQ39+PY8eOYXx8HE1NTUilUqc9ksnktNf07/znWCyGnp4ePPTQQ/jKV74CWZZhGO5SS1UeCqUHRzF3In+QlPt3I1yvYkTS9elZVbIsI5VKobu7G/Pnz3cevb290/49d+5cpFIpqKpa8J6UQy6Xg67rUBQFiqJMcyO9gI4xODjo+d6qTCLrNV180zRPGxC+gltJgqIoTqwAYNqsN9MJKMsyZFmedr3yr1s8HkdPTw9WrFiB5cuXY8WKFVi6dKlDoI6ODsTjcdcDn0hb7NqZpuncS1mWEYvFEIvFCr4vP84SP58/RgzDgKIo6OrqcqxXoUm2ZgQrZRHCnPndkohm3PzPxmIxqKrquCvt7e1ob29HU1MTMpkMxsfHMTExgYmJCYyNjSGTyUDXdWSzWei6Dk0rnSdNs2r+wKlX8tGkoes6DMNwrlksFsP8+fOxYsUKh0zLly/HypUr0dvbi2QyWTpQtO+HaZrOPconnXj/XAegBa4jiSZeLCJ976JFi9DS0oKRkZFgYzA6ITrhQizPV3hEN8HLgFEUpeBsGJQlyp9hZ82ahSVLlmDJkiVYvHgxlixZgoULF07z81taWqCqqkM4cUbVNM15zmazGB8fx8DAAA4dOjTt0dfXh76+PvT392NiYqLkudFALqRkVZt8dE3FSUiSJCxatAhXXHEFLr/8clx++eVYsmQJ4vF4STeLLEQxZbCu1SL73G+44QY89thjzkRTNyKHoiiIxWKIx+Nob29HMpmEpmnI5XLQNA3j4+MYGxubNoBoMBcjtmEYnkhEBKLnJUuWoKenB8lksio3OZvNYmRkZBrx9u/fjz179mDPnj04cOAAhoeHS/4mcn9Elylo608Ep0mKJsyenh7ccsstuO2223DJJZcgkUi4JtJMIFEpaJoGVVXx3e9+Fx/5yEcQi8WgaVrZa16SYHRhFy1ahJ6eHhw6dAimaRZUXpqbm9HR0VH20d7ejkQicdqsODExgV27duG5557DT3/6U2zdutW1UhOLxdDd3X0aeUQSpVKpkjeZyOpmYJTzv0WrY5qmqwDbMAyMjIzg4MGD2LNnD/bu3es8du/ejSNHjmBycrLk91LMJ8Z9bjwI0fLny+TJZBIbNmzAe9/7Xtx4443o6OhwCERuIlnbKBDJDW6//Xbcf//9UFV1mqvsmWCqqkLTNHzqU5/CN7/5TYyNjUGWZWfAVKLMlDPHW7ZswW9+8xvs2bMHg4ODSCQSiMfjzqOjo8Mh0NKlSzFv3jw0NTW5JhEpXtUaGPmWRhz4RIxSlu/EiRPYu3cv9uzZg3379jkk3LNnD06cOIFcLhfYuXZ2duKKK67ANddcgxtvvBHLli2bRiqKlRqBTIXcxMnJSXziE5/A9773PcdQFJvEXBHswx/+MO69915Hriw1a9MNEC2A24FMny034NwEzIUC43oeEPmqlmEYziRW6jOTk5M4fPgw9uzZg6NHj2JgYAADAwPo7++f9vrUqVOO+iXel2QyiSVLlmDZsmVYunQp1q5diyuvvBLd3d3T7gtZqkYjVbFxLssyfvSjH+HjH/84hoeHi3o1rlTEyclJ18pMJRZNHEyiL0+zRCGZtZBLJwoRM23ZgJ5FkaOQ2kmxWFNTk6PaFZu0SHzJ5XJQVdUhLsVaqVTqtPtGExV9TxieCmbw8o6mabjjjjuwaNEiXHXVVUWle9XNrEoE8ypvViqKlJP6G3m9rpDVo4e4FiTLshMrl4sBRfdZluUZOVFVc7kil8vhiiuuwF/+5V/i3nvvhSzLpy+quzlgOp1u6EFezzeaCKEoyrSlBHG5ws2DFmbFzzLcCUNXXXVVUe/Ok4vIBItG2hcj2Gu7YMECRwDKdxNlNy4iWbBGy7FjBCMI5D+8fr7e0dvbW3BN0JMFI1WLMbMHPFwuI5R6LW4xKaUQl7KeIuHEDBGyAKJiWe8q5sjISNG0ONcEI0WJUV8kyU+hyk9cpfWqcgJVtQeueD6FliJI/aTYUkxMqJdxSNf60KFD0DTNu4qYT7BCmcmMyixIIQtRaCeuSJRKiEGJupRDmcvlMDExgcnJSYyPj2NyctLz63Q67SyriPmnZHny/5ZMJp1cz9bWVrS1taGlpQUdHR3o7e3Fyy+/jMceewxHjx5FKpXC2WefjXe84x249dZbkUqlTst6r/X9PHLkiGPZ81VE1W0M5jZtKequlFdi5BOkUsthmiZyuRxyuRwmJycxNDSE4eFhDA8PY2hoCENDQxgZGXFe09+JDEQm2gVA5BAf9Rb3vPLKK/jJT36CVatW4f7778fatWvrypIRwQrdyxm30JFP9HJWoVCycLFnL2t9fmdQTdOgaRp0XUc6nXZ24o6NjTmvR0dHTyOJSCD6Ny0e53K5UCbA/O38ovTvR/Qqdh/yF9Lzv4f+vWvXLtx+++14/vnn0dLSUnNLJp5XRTJ9tWcK8UTJr6U0rWqdi+jiiPuVdF3HxMREUWIU+1uh/zc5OemQzU1mtpe1GTH7xY2AUez357uX1UD+94j7zl577TXce++9+Ou//uvTEo2rPUZlWUY6ncZzzz1XPMvJTTb9woUL8frrr4fq/4pbI0rlOx45cgQDAwPQNA2ZTAbZbBbZbBaZTAa5XG7as/j3Qu8r9blC783lckin08hms9MsURjBf36KWLHnRipTQJtTly9fjh07dqCpqalmVows7fbt27Fu3bpp23rqzoKRdaLUHHELgKqq2LdvH376059i48aN2LJlCzKZTMEZttY3v5grVc6SFFv7qZbFmEnhgSRJePPNN7F582Zce+21NbNiRLDnnnvOGb+F7pdabjYVN8+FZWoVRcHx48fxq1/9Cs8//zy2b9+OiYkJyLKM7u5u7NixAydOnCiasVxsV3WhZ7czvxcLkU92JgZClfdN08Tx48drarVpEt26dWvJmFz1OjuHsb/mn/7pn3DXXXeVJBHNUoWsVhi7ehn1nZ40MTGBWqrMsiwjm83i2WefLToua+oikln913/9V/zN3/zNtOzv/BQZN/U1GI1FsNHR0ZpvvNy7dy/27dtXcmKviQUjt3B8fBzf/OY3nQtHi6AMRjmCjY2N1cxjofjr2WefRTabLVmIVK6FBaOT+cUvfoG9e/cWXAFnMEot4ZAFq4WCSN9J8Vcpfshe88aCxFNPPVWTdTbGzAdZsGoTjLwvTdPKxl81sWDiCW7btq3sCTIY9UYwADhw4EDJDI6aq4jHjx/H66+/zspfJX07pOmNUqxbJEH4hzgy7Otsumu0Ik07snBMqXDjltPuoWm9wyzXRs4s8NnyA7xWBKP4a/PmzchkMmUbQbgimJf64W5OUFEUvPjii5iYmHBd47uxCGMNZum0gW0CpgHTsJuH5g1e/5fRLPqn8O5MZUcWY7BqZnPQ9/zhD3+Yll1SEcGampoCIxiRae/evUVT/Gd2N6hCBiHPwoiDwTRhmobFDjPP4pS+05DVOORYAnJTK5SmNiipViipNijNwuumVush/B2SDBh21rz93aZpCH8z7df2/9M1mLk09GwGZjYNI5eBkUvDzFoPPZeGmcvAyFrPejYNM5eGkU3b78tY/9aykJQY5FgCUONQkk3QJ0aROb7flwWrdka9GN5s3rzZVXijumFrKpUKfGNeqRR/9+NZhiTLxVMqS03pZb9XKj7jFsrWN40S0747CyOpMUhqDEqqDbH2WVDbuhFrmwW11XptPWYh1tZt/a19FmKtXZDiSUiyCklRISkSoACSAsgKpjo8G2W8sWJeYn5HbXmqn6apC8fU7Wfn7yZMUwd0w3o2TZiGla8HWQFMA2prM078/iG8/vc3W/fDgwkeGxur+iZgspT79+93FX95smCF2rugghSTQ4cOBfCLDZh6nQkkkgxJUSDJKiArUOJxSMkWKIlmqM0dUB3iWGRR22ZBbe22CNVqkUhJtUJS45BUFbIKSDFAUqeavjoGz5hqAkv32fqbCRMGrEtj5LmgkpuR5MK1m7LEkhib0fiQJUhQAQWQpdNTy03DABRAbekUvrN8qwQa0CdOnEA2m63qJmCv8VfVCSa2pyGCeYm/JFmBaehoX/t2LLj975DtP4DcUD+08SGYuSyMXAamloWp2a9zWRhaFmYuYx1AUSErKiRZARRrxoekQFbt17JiP6uQlanXRBhJVSFJ9Fn7b7E4lEQTpGQzlGQLlEQT5GQzlGQz5GQL5HjCOi59XpUs0qi2NTAES2DkWQUTMLImzIwxNehpUOe7mqLgIUkAFEgKBBNW5c615ukvp49WE9ABpakNkqLC1DV4rYNx8uRJNDc3V339y2385dlFDEqMyGQyvghGAyo+ez66LnsLjMylkFTZGajOwDSmBiiM6ROyJJ82AU8tVtAkL0+fkKepYWYRj1H8TrIuggFxLEwO0HOCUOGciJSnAk6dpCTVZs9TxbFoKYMpSzBNQGlqnyKYh14/6XQahw8fxsKFC6sicviJv1xbMDEGCwLj4+MVZUPLSgx6GtBGNTsGM09zUaQiLpGZJ5GZZeKraS6Ri3hOKiCfT3spSQBkSIrMqqkxZcG8xkG0N7Bayzxi/OVlecnVLyMzXOkPoZM8cuRIRdnQcrwJsgJIimzFOhWofVyWs4YwATmegJxshj455imO13UdR48erRrB/MRfZTM5gnYR6fPHjx936sh5O6a9oTGZskILXj6b0QbMNAFJTSDWPru8l1BgXBLBqglSD92ql64q+xLBgvJzh4aGKjqeFEvat4IZNtMZJsdVxGef4Ws8iOXSUKUNlgcOHPBkGFwRjFTEoBaZiWDeL4zdsC6Rsl+xgzejPUTDgJwAEnMWuVybnD6OyIKFTTBR/d6/f3/9Eoxw8uRJfxaMyn7FU2y8orH3BJIKJGYv9F3w01+o4Q8TExPBEgx5KmK9uIhyggkWGY7pQHzWwqnFZ48WTGxMEnYG/fHjx3Hq1ClvY7WaFowIRSfpddZxClHGUvbCP7uIM3x7skUwOwazFg/d39Ph4eGqSvVHjx5FJpOpf4KRBfN+UWyCJZJswaJSIUoHEnPOgBxPuhYSabknm83ilVdeqeqWJ6/fI7spDU3tR4PKQ/RqZvPXfGWOwaKjJOpArGM2lOYO+Gkx7DbpNuiOMIFYsCB3NIvFN/25iFN5NEywaK2FyfGUI3R4HcBe16Wq3S206vk6uVzOcRH9+u1yPGkLihyDzfx0KQNyUkZy/oq8ZFG4Kpz0yiuvONtWwrZiM4ZgJNP7uSCSrDgqImsciMZaWBxoWnyOL49oz549GB4eRrXLo9ctwcbHx/3lIUpT6fByjF3ESCmJGtC0+Fxbtve2u314eLhqtV1mzZqFeDxenwSjH3/y5EnkcrkK9jNaFoxdxKjwS4aRA5qWnGN5Ji5dE9o+YpqmoySGVZ2MrNasWbM87z+rugUbHh6uiGCQJE/bGxgzQOjQgXjXXCTnLfOV9EsWLGwkk0nMnTvXUzxWdQs2Pj5emSmXJIALlUZP6EjF0LR0re2lyJ7GFFmwsNsYxWIx9PT01CfBIDRUF8tt+QnFJIkJFkWho3nx2fBTgn379u0YHR0NrQSgJEnOdxHB6tZFrLztjGRJuSxyRE7oSC05zxY6NM9FbMPO6CCCzZs3L3gLFkSSL/1w0YL55xeLG9EUOs6FkmpxvXVFFDqef/75qpRhnzNnzsywYP5JK9XitBlhW7CciWTPPLSvvdYhnZfJ/4UXXqhKRgdZMLdEnnkEY5EjolvDDEgxoPvKP/Xk6tFA/8Mf/uD06gorDhNjsLojGP3oimOwaQ0IGJFyEyeBjgtvRHzWAmvriks3EQD27dvneTu/H4J1d3c7aqUbI1F1U5DNZiurxyHJzK+IuomGpiPe3YaOi25wkgrcbufPZDJOQdAw47DW1laoqhpsDBbkjFDxWoUkswWL+LJYx4Vvt+V73dM2KIrDwihCSsdsa2sLnmCUeREE0aiWuN9jSbJdAZdl+mi6iRmg7dyrobbPsuu6Sa7jMFISSVkMA83NzUgkEpUTTDzBilKb8maAiov1swWLfNqU2taF1IKVrq0RjdWXX34Zg4ODoZ6iqqpobW0NJgajA1DlnqBOsDJ+ybxPJcIMMw0DSgJI9i73tD8MsPJcw97hrKoq2trawnERgySY3wtg6prQWYGB6OVNQYpDSPx135iBrFiYQoeiKGhpaalfglVa597qmphlLzHilaYSNsHclnIjb+u1116rSe/milzEIGOwzs7OCi2YDj09zgSLrJNo5yX2LrfCAZel3MQ4LEyhwzRNTy2Pq64idnR0VNTMzzR0GOlx2zVnKTGqib+JniWQU62ut4eRS/jqq69ifHw81FMMjWBBWLCOjg5/a2HEJUODkR7z1KyNMcOURLtvWLy719MGTAAYHBzE3r17QxM6ArVgYbiIXV1dnusa5O8dIhfRZIZFtm+YpMYQ65jrSaqXZRmapmHnzp2hEsyLgFJ1kWPu3Lmet11PmTDr/UZ6nJX6iJswOQbEOub4Kmz7xhtvNKYFM00TyWQSa9as8af02O/XJ0d5x0qkM+tNSDE4FszrbHrw4MHQtq6EKnIEFRyeddZZvghGtRqyg4cgKYX6KTMisxamALH2Ob52bFBWfVhbV0JzESs9WSLUxRdfXNFiYHbwMMBrzZFvkB7rmF2kMX1pgh08eNBzF5SauohBpUqRyb7++utxxhlnwDAMb1bMvoCZgT4YGXfbGRgzVKo3plxE0/TWN+zYsWMYGRmpf4LlW7BKV8clSYKu62htbcUf//EfA/C6fcW0LVgfjKwJyKzVRzYnURdEDtP0JNVPTEw4cVjQLqKu607TPzfHdtUfjDZJBrmv5i/+4i+QSCSgaZpr4jrnM9gHIzvJ21aia8BsF3Eu5FjCc98wwzBw6NCh0AhGhZsCs2BBZtPLsgzDMLB69Wq85z3v8bUJUxsfZiUx8ln1gNo2y+rH7SMMoW0rQRMsnU574kNVXcR8fOxjH3MWBz0d29BhpCfsWY1NGKLZHx1SIolY+yz4Kacd9L4wsaZM3cr0+Rfhoosuwrp169yT1xTyEclFZERSRIQByGpCyObwdogTJ04grMrUdSty5Isdsizjkksu8b4oaOgwMhOcjxjx1pfStGwOb2OPLFjQi82Tk5P1nSqVb3L95CWahgEjM8n5iBGvkyirwmKzRyGMCBZ0WBOoBaOTDYNgJGzs37/fQzA69R49O8EuYsSDMCkGqO2zPVkwGkfkIgbVEKJQXc+KZfqwXESSU0+dOoVNmzZ5y+qwz8F0RA5GlKG2dpw2ubrB2NhYoOp3oe5AdesiEpmeeOIJHD9+3GPOmJ3wm51kgkUdBqA2d3pKl4Kw2Kx7bEcbGYLRyf3qV7/yH4iyf9gQ6VJKS4evdKnx8fFACZbfHahuVUTaGJdOp727h4KrICkxVhAbwoJ1+E6XCsNF9Nq8xLMFqzRgpM/v3bsXfX19vo8pKzEegFEvfmMCSnOHr6RuTdOcnMG6dRHDUBHpmLt27UIul/Ou8thvlVS2YI2w2Ky2dFjeiselMF3XneI3QaqIobmIQRVypBMdHR316XaSi6jyIGyAfESlucOaTOE9KbfydsWn6wahiByapgWeNDk2NuaDYMJ7OQZDIxS/keNJKE2tNSdYfgzmlg81s2C0Ic6vcCIrKvMr+tlSkJTYlNDhwUc0DCNQFzHfggXuIgZlwehE/VkwIQRWVNuCsVwf9fJtik0wycOesEC6qVaTYEFZMDpRisF8EVeWHL+c6RVllcOEpEythXm920GqiPkEC8RFFHc0B23BiGB+JVzHgjHDop2PqAprYR7HWJA78fNjsMB3NNeVBZNkS+RgRL8+ogKoLZ2+sneoslQQa7czJgbzOxNM8xAkCTLL9A1jwby6iGFZMNM0g3URw4zBKjmeJEmcKtVAmHIRvd3woAlmGEY4FsxrwXsvcr3fPs2SSjI9B2GIeD6i0uIto54m8aCLjxqG4fmYNSNYpZnWbMHQOBn1TW2+JuWgYjCRYF7TBuVaBrAVFc7jGKxh1sKURMqTixhmDBYawcw6arQgSbKVTc8WrDEMWTzpa9MlESyonfiiBQtU5AiDYBUdT5YBhevSN0TCrwnI04qPSp4FtSBjsIawYLIasy4eW7DI53LABOREk689YVSxLKixG5qLaJpmfVkwRYXdBZ0R/Wwpqy+cB2uUXxIwKEum67rnMgQz04IpMa7J0RjrzIAMGJNjMHXNtwULCtls1rOaXlWCicfwdzyJGMbrXw0iIUoSoE+OFayNGUZRWwSc0STPNOvFaDDIgDY5MpWD6gGJRCLQcMZPRtPMVBEZjZOLKAOZI7un9eiGy7qbvb29gcdgoVgwJgSjJhqHLMPIABP7X3a9DkZFlGKxGJYuXRpYZ1ZyOb3W8KwqwcQKUslkkkcQo0xBDhn6ZA4T+170PAbb2towf/78QC1YMpkMh2BhyPSpVKpCeYkR+XIBCpA71Y/0sX2uBQ4i06JFi9Dc3BzoKSUSCc/dWKvuItJxiGASy+2MYu2LYsDEgZ1WLzgPLiIALF++HIqiwDCMwMaYLMuehZOaE8xPTUQ/e4MYM3Oz5aQdf7mtg0lkOuussyred4gCLbfqnmCEpqamyvwHRtQVDpgaMNn3Gvx07lm1alXgHpIsy452EGjhUTEGC6o2fUUxGCP6C8yKDH3SxMTBV6itqSvrZRgGYrEY1qxZEwrBQrFgkiQ5J1rpCQcSg7EBi77AIQP62BDSh97wPLF3d3djyZIlgRNMVVW0tbUFTzA/zC3nIxPBeH2NUSz+Sh95E9r4sOtJlST0s846K1AFkZaXJEnyLP3LboO7oF26ighmGmzFGkFBPPgKYBp2Bod7BfHMM88EYGVeBLnZEkA4BIvH4571/zBFDj09BlPPcb5vxDF58DVfOYhdXV2Be0d0rJ6enuBdxFQqFRjBgnARjVwG+sQIEwzRVhBzwwO+Pt7R0RFCmYrp8r/bfWGym4MmEgl/fZSDdhHtt5paDtrYkD2xsa8YwWJSME143gNGY6m9vT3wc6Lxv379erS1tU2r9ltXFgyC0pNfltj1hdQ16ONDgMxZU1FWEk0t66seIrUtCgM9PT04//zzp5GuYoL5SXIsdxF6enp8bIgznZ3M+viQ/ZIZFtViN6bmr3XxwMBAKC4iNVW/9NJLXQsdrlzEMAg2Z84cn8qk9Xlt7JR99kyw6FqwyggWdFhDY/eSSy5xHYe5tmBBl8JKpVKYPXu252PSe7XxYSsGY35FNg6T1LivGIwIFnQiORH20ksvRXt7u6vwxhPBgpQ9E4kE5s6d6+/KA9CG+nkURrnajQzIyWZPbYtofA4ODjqDP8gxS2SaO3cu1q9f78pKunIRSZUJetMlrSl4mmnsz04ceBl6Gr7q5THq3Tu0O1sm/a2V9vf3B974AUKvPAC48sorXY1dVxZs3rx5AIJL/afj+CEYkXN87w7oE2lIisRSYkRrcTgWzIeLGGR/5kJu4tve9jaHcKXGryuC+XLlXFyIOXPm+N6qkj1xGNnjByApLHQgotWklEST797Mx44dCyXXlci0du1aLF68uDKRgywNWbCgg8ZFixZ5t4ymlWpt5rIY37cDUpwThiPLsUSzp+0TYnm1o0ePhkYwwzCQSqUcK1ZqjVgudyCRYEGb2dWrV0OWZc/buql818TenbaSyASLZM0bchE93F8aW2ERTDQIJHSU+o6yLmIsFvMnRrism+Arb4yEjv07oU+y0BHZvmA+RI58giGUJYSp8QuUztqX3WS9B00wQnt7u3OS3oQOawaZ2PMC9LFxFjoQwc6WJiDZMZgfK9Tf3x86wZYtW1a2/KBcbiY499xz0dnZGYofK0mSs7Xb06q7fb0zg4cw9sYfICemSMeIkgXzFoOhSHJEWASbO3cuZs2a5Y9gdJDLLrsMQHk50q8fu3LlSp81G6wqQ8Pbf2MpiWzBoheDUeM9D/e2MoUanrORli1bVtJAyKXqcANTeVdBu4d+99dM29VsE0wbM2zCMcmiRDA/PeCIYH7S8Lx6YOQmlvoeuZh7aJomlixZgmuuuSbUxMnVq1cjkUh43rZiGvaC874XMdn3BuQ4W7FIJiR6aB0rDvwFCxaEWtjW7RKWXCr+et/73ofW1tZAaxvkE6y3t9fzNmzHTZQVmLkshnf8BnIcMA2Ow6K1acXfmGttbXVCj7ArR5MKXkyIkYvte0mlUnjf+94XuplNpVKOG+rXSo7s+C2MDMv10WzS7E/do7ocYYMEQNcEo0F+6623YsWKFTAMI3D3MN/MUuKkn+pDADDy8tPIDg5AUlmuj1II5jUGo3F69tlnB16XvhiZiWDFspHkYuLGnXfeGfpFpAtyzTXXIJFIeHdFTWuHszZ6CiMvPwU5yXJ9hOreQKOiN5LkScCistlGFUIG0YIVGrtyfv1DALj66qudPKuwrFd+Hbtzzz3XlztKbuHwjidZRIxg4VHxHsNFB8qw6tKX2u3veh2M/Mj3v//9/qRzn3UOZFn2rVaSsDG8/TfIjWQgqQq7iVHI5MgB6aN7PO8zjMfjodSld1NWviTBRNHhqquuCt165c8EV199NYCpDW1e8xLTR97ExO4XLDWRCTazGz/ICvQ0kD78pueF5jlz5ji7NKpBMNc7mulk1qxZ46whVAN0gpdcconPptVCVseLT0KOuevEwajvxg9GegLpo7uniVluO1tWs3OPawtGA/3CCy+ELMuhrH2VkutbW1v9x320y/mN57mMQCRaF1kbarWRE549Icrg8FNvsyoWjHK4qulmkdrzlre8pSK5fuz156GNjHJ2/YzWN2yB4+geGLmM59axRDCjSkkHsiy7s2BEqGot0BWaBS677DKoqupDrreesiePYmLfS7zLeaYriAqQHTjoSUEUY7BqGgjXBCPGU0lrVFU0khx59YwzzqgoDhvb9RzHYZj59Tiyg4c9lWyj8RKLxapKMNdVpeiEiGDV8F/z47BkMulsj/Efh22106ZkHqiYoZ1VckB28JCvLHqqJlWt8ZvNZku6o3J+Bz9yEatJMNGCrlu3zucMZMv1/fthZExA5rK/M5NfMowMkB3o8yzRA8Dk5GRVxi+Nz8nJyfIEg9BorxYuonhBqBSW1yCV7oM2PABDy1qJosyvmVfRVwKMbA4Z24KZPglWLaTT6dNIV5RgsVjMya2qtgUTVUzRonq1YLnhQRiZCUjcnK/h1MdauIjlLKacP8hVVa3pherp6ams4bppskQ/k7enmICkxqC2dHrROBwcP3582qbhalkw31Wlqm3Buru7KypYojS3QU4k2T2cwQyTFEBpbve0KYzI1NfXh2w2WzWLKbqIrjdc1hITExPI5XK+d+epLZ2QlJhlxNhNnLHrYGpTm68Bf+zYMYyNjVXtdD27iLUimFi4388MROfddMYaKKkYYBjMsJnIL8OAHANiXfPgx0ecmJjAkSNHqrYW5tmC1TpI7e/v92fB7BvRvHKdVSeR63NgJi80J3uXeZLpSRTTNA19fX1VJ1jdWzDCU089Zbl6qurhAklOR/qWlZfAyPkr+cWok71gGpCcv8K2aLrnlLtqECw/BnNNsFpZL0VRMDk5iR//+McAPK6D2acd65iDpsXnwMzVPpZkVJDVowHJ3hWQ40lf6VKHDx+umihHMZiroje1GpREpkceeQS7d+92Oq64/7HWz2hZdQnU9jaYmgleCJvBSqIOxDrnItbhry/doUOHqlYywFMMVisXkUz797///YouTPv5G6AkvbkVjDp0EQ1ASaYcN1Fy6e6TFSGClerbVRORoxbkotJamzdvxmOPPQbAay0QCaahQ44l0HHhdTDSnOiLGa8k6pCTQMommNcm6MePH3dKT4QVh+W7iHVLMMK9997rxGLekkOn1MPUwhW2wMHuYRTWwhKkJHoUHo4fPx5aE/RiFsxVDKbretV3MsuyjD179uDBBx/0txPVdh86LrgeShNsNZEJNuPdRB1IzjvTs5IIACMjIxgeHq6KyOHJRcxms6F1Zy8lbjz++OOYmJiAoigeCW7J85KsoOOi62Hk3PvrjPpWEk0NSMxZZG2k9ZiWk8lknJzEunIRNU1z0kyqYclI3Ni8eXNF3TdSi9ageel5MLIAZLZeUVASTR2Iz1oA2e5y6YZfNGZ1XQ+VYOIxPVkwXderlsdlmiZkWcb4+DiefvppX+4hiRkdF14PtVWFqbF7GBWl3jQAJdWCeHevp6RfmrTDtmA0Xj3FYJqmYXx8vKru4datWx1Z1fssZylFHeuus0pwsLgRIYYBciKOxGxvNVrofaOjo1UxEuUK5cr57KuWi0jHJ+vlLTVqikyJnqVoWXmZVYeD4y9ESqqPA/E5i3wl/VajKrVrgonMr4aLaJqms7GTCOaV0FPu4dsR60jC0HS2YFGT6mNW+pufZmHVIli5sKYowaohchw5cgRbtmzxV4PDlm47LrqOByN3uUQt9jWaplk2KaImFozItGXLFoyOjjo1ODy5h6aJWFs32lZfwe5hpAtpm75Cj2rUlqlrFxEAXnvtNQDec8aITM1nXgC1owumzgIHW7Cp+prxeNx3v7lIuIjkH+/ataui9a/mFRdDScFRExkRq4+YBiaPvEExAbwUTqpGCyPRRSwr09MbSKYP68Ro/UvXdbz88ssVxV8tK9exPB/ZXEQZ2sgYRl95xnULI5q4161bh1QqVZUOK65jMAKtH4R9YkNDQ9i9e7d3a2nHX0qqBc3LL4aR5fgrevwyICeAsdefQ/bEEdelA2gc3XjjjVXp0OpJ5BAzkcOUOel7Xn/9dZ8Jmfb615zFiHXMsuMvHpSRi7tM4Phj/+66wwrFXx0dHQ7Bwt4P5otgfX19TvugMOIwcgcp/vJaIJIsa3z2GZBjMXB9tghWlUrJGHvjJZx85sFpfbjduIfXXXcdenp6nH2GdUeww4cPl01gDAL9/f3+LCURrGsu5BhgGlxhNHIdLlXg+MZ/g6nn7LZU7t3Dd77znVVbx/Uk00PYSzMwMBD6SVa6X4cb7EVT3JDjCib392Hwyftd7wUj97Cnpwc33HBD1TI5PPUHg5B+H2bZKzqhU6dO+a89D8DMZa1mHOwdRir/UEkCw9sfhzZ2yoq9XIxBItP69evR2dlZtf7MiqKUbbgu58vnYZe9yieYXxKbWtb2HJhhEfMQMbH/ZV/l2pYsWQIgfPVQJDb1UXBVF5EIRttHwrBg9B1DQ0MVHSc3MijU32B3EZFYXFZgZIX2sR7HH7UfrhYURSnbqKSgoxqWBSPCmqbpEMwrien92YE+GNmM9QuYX5FZ/5JigNrW7WuLCmpQbtC1iwhMSejPPfccDMPwvkerKtsJ7EZ7Q/0wJkY5BotaBocKxNpn+9qicuzYsfq2YESm7du3+8uy8BCHlfNdy/ALRmYC2ROHIClgExYlGEBi7mL7Xuu+m+9VC55iMKpLmM1m8V//9V+BE0w8Cf9dLE27+quOzKBFMJbsoxOD6Rmgfe0GyMlma4HZxQQsbn/K5XKhd7cUkzA8uYjiyd53333o7+/3UUrNXQxVSZtYyj3MDvZBUsEtY6NUDzFrItF7BtrOvsJ12WwaU7t27cL27duruk7qWeQgK3bkyBHcd999/oqBhkwwmtVyA4d5UEZxLSwBdKy7wXMJCsMw8Pjjjwc+ZkuNY08uYv6Hv//97yOdTgduxUSCVbIgmDlxCCb3AovePrCMVYpPjiWsTA4PbuKvf/1rAAhVoBM54tlFFBsy7N6922mIF9SMQCfW3NxckdpkuYiHrO0q3OwhUm6ikQNSC5ej5axLPbuJW7ZswZtvvlk1N9HXOhgwler/+9//PtCTpeMsWLCg4mNkBvpgZLN2c3qOw6JT1VeD0gR0XHCd6/UwCm0ymQx+97vfhe4m5ruIvns0k/QZdG7X4sWLK7gI9lrYqWPQ02PsIUbUipEFc9vQg8botm3bqlIuQHQRPcVg+U3Jg1xboOMsXbp0mjvqB0Z2ErlTx3ktLHL8kmHmgOal5yHWMdv1mjNN1s8++yxyuVwo2kE+mZuamtyXzi5GMMpODuJk6cRWrVqFrq6uSpI5YGo55E4ehSTzWlj0GqGbUNs70Lx8nec4bPfu3di/f39V4rC2tjZ/BINQrz6Mk+zq6sJ5553n0zqajnKYPXUMUHhMIopyfQpoWbXeUxwmyzIymUzV1sPa29srI5iqqoH6spIkObtA161b59tXJuUwd/Ko5SKyBYsgyYDk3CWuq0qJk3XYFozGbMUWTFGUwINFOt4FF1xQsdqTO3UMMHgwRtFNhCHUpvc4Rg4ePFiV6mgiwQp9l1yOBNSkIQyCXXzxxUgmk/6EDnvCyJ48anW25LWw6HW51AG1Y65QVUpyHYeRBQsr8Ve0YKWqV7myYGGd3MKFC3HmmWf6nGlMx0WcyuZgNzFS62EGEO/sgRRLeO5yeeDAAeRyudCqo4kWrJQRchWDBd2xgoqUqKqKc845x9exnY2Xp47ByObsxWYelojY1hWlqQ1qc5vncXHo0KFQ+yzQeG1vb0csFqvcggU9C1Dc5b+G+NRis5Gd5MXmKDa5NAEplkCso8fzBsyxsbFQS19ASJUqlY/oyYKFgYULF1Z0EYz0OLThQZtgbMIi10Y2pjhCh+RSqieluhprYbFYzJHqPYkcYRMsvxKQZyWRdjbnMsiePAIorNRHz0U0IKmW0OGlRke1pHriBymJvixYLpcLlWA9PT1OSos3N3GqKKJVQ48tGKLYBCIGxDvnwk863tGjR1GNuhxEME8WjFhPFXjDUmOSyWTFUqqp5Xg0RhWyUGXKo9Ahjt0wywZUZMGGh4dDs2KAtfHSP8EkO9s6x/VHI1yIVE62+KqTGCbBRCL7isHEWaBcgftKXMREIlHxWpupZX3dAMbMIJiSaJoeeLsc+CMjI1UhWMUWLJPJIEyZ068Fo+tmajmuj4iIZtULFszr/Bl2eFORBYPQbYWalYdxkrFYrAILJriIDER2sTnZ7NuCVaNOfWtra1F+yOW2YJumiRdeeCG0LdiKolRWYQqAoXEMFuFiv5BTzUIIIHmyYGHqB3CxZUV2Eye99NJLofmysiz7JxidD6uIkW4lqySaPVUOEy1YGPoBPGy6lN2kM23duhW6roeyBVskmO/SAXqWLVhEkzksFbEZEoURHu5zOp3G+Ph46PmIvglGH3j11Vexb9++UOIwNwX03a+DsYoYuYx6IpjsPaMol8s5QkeY2Ryii5hvJGQ3pbDS6TR+85vfhBKHVeQiksjBKmLERY6WKQvmAZqmVdyquNI9Ya4d26effjqUDWyVEQyOimhyt8vo2rFYApKa8ByDGYZRFQvW1tZWdMuK7HZbyZNPPonh4eFQOlfE4/GKtqwYWo7LBiC6C82SokBJNfuyLhMTE1XZE1YsKV52m/5//PhxbN68ORQ3sWLCGsyuKMv0kqxCTjTDT1O+aqyDldoTJrsVIgA4JYmDtmB0Efwel+txRFhFhGXBZFpslvxt7A0TqqoWzeaQvZzkb3/7W+i6HnjniopnGVnh8CvCLiJkGYqdLiW5vNE00KtFsGL5iLIXF+7VV1/FG2+8EXgzCP8XQXI6IzLBorsQJsmAnGyqzeTt0sOryIJRxdRsNusU1g+ynVGlF2GqrBevg0WyMboCx4L5rf0SditZykf0LdOTPP/qq68GLnBUfBFkmdfBIi1yQIjBJF8EC0umL9fvTvZ6oFdeeSXQeolBWTC2XVHeECZm1NefyAEUb2PkmWAvvfQS0ul0oHts/F8Ec0rkYIZF10UULVidxWDEAWpjVLEF6+/vx4kTJwI9weBiMPYTo7nS7N+ChVGZOhSCQchQpmo9QViwIGIwXgdD9Osj+hQ5Kt2p4ZVgFbmIVPL62LFjgRIskHUwdhGjHYalvBW+obFZaZ6r2/U2isHyOSFXUm+u5jGYme8iMqJbl6PZ15gLm2AEUhErIhixlSxY7WMwQeRgRNuCOS6i6Wl9qloEC8SCEYhgQfi1IsEqykVkFxENUfjGpwULKwbLb4ZekchBBCAXMYi9YcGIHGzBIr+rOdUiLDK7r1FPW6HCBhEsEAt26tSpQOvNBSJyMCLbSRZ2GyPJY48qWZYrLkdRVYLRh8fGxuokF9FkC9YwRJM9p0kFsVverYsoEll0R31ZsLGxscDKYVXiIppCDMZVs6POMNlXOYpquYjxeLxgyOTbggWVglKRBXMYxhYs+vzyZ8HIskghZ4PHYjF/pbPr2YJhKh/GV6Y1AzMrrd6sftXomhAsl8sFVkzEMIyKhRKJLVikeQUJ0CdHYRqa553GYbdAFr+rYhcRQr250dHRQLI5dF2v4BimU7OB18Giu8osyYA+MSysgZlV6D1XQwumaRrGxsbqxoL5CYAZMyvfVxsfcX2vg+w95/a7AhE5RKsTFMGCEEtYpo/+fjB9wnu3ympaMFmWK7dgoqUhgtXWRRQIxi4iotynWR8f9ixkVYNgNHaHhoYKtkqS/ZrEdDpdexfR5EyORoFOLiLqk2CDg4PBECwo145OLBCRgzdcRnu7ig5oYyfhtXJYNV1E2uWfnz7o24IFtQ4WSMoVu4gR5pcEMwfkhgdcZ9OLIkf4IaJ1PsePHy+YAO+b3kSw2sVgEpcMaJAUKVMDtJFB+C0XUKhvV9AqIvUx910yAAUWm+tmoVlW2YAhugVvDE1DziaYl7FSrKVQkNaLlgGKFeStuYsYhIoIx4JxqlTk+CUBppaFNjxYt9WbBwcHnXqhgewHCzoGq4hgksQyPaIt0RuTE1MyvQ9jEBbIWu3cubNoJ82aE6zyhWbJWWhm+xXNNCltZBCGlq07gpFh2L59OwAU7Do0411ESZJ4HSzKib4ykBsZgEkEM+uHYKQYUvxVaBzPfBdRLHrDJiyaFoziL6ofUAcEo45D4+Pj+P3vf190yanmBCuWw8VgUB4iKYhSHSV1E5m2bduGvr6+UiFkbdfBmFyMcsud+uSYrw21YVswAHjqqaeKxl91EYMFYcFYQIx4k0s9V1eTt2mazkZOIlgxQ1OxBav0R8ichcEoM3UadUYwwpEjR7B169aSKX+yX9MYlAVjF5FRtrmKkzXkz0UMurslkenpp5/G6OgoZFkOz4LVhchhmtQvmxHB1kWSk/Jk+lpjDWsSJ/WwlBdWFy4iWzFG0blTBxKzF1mvPe68GB8fD5xglH+YzWbx5JNPlt0RIvv9cnYRGdXaC5aYs8ge3YYrN1Gs31loN34Q6uGrr76KN998s+yxZb9fHFThUbZgjFLlsk0NiM9dBDme8hyGjY+PB96jmazVU089BV3XoShKaYJRXyO/TGYLxkDIrYtiHXMQ65zrWegYHR0NzNNCXs/nTZs2uTMgy5cvr6lczhaMUdJFNEwoySRSC89yPSGHUeJd3Lg5NjaG5557ztWO/JpbMF4HY5QWOXQoKSC1cJXnbI6JiYnANgaLY37fvn0YHBx0O77lmhCMZiJJktiCMcqq9akFKz13uNQ0zVESgyTYzp07oWlayfWvqXIxPiufsgVjVM1NzAGJeWfaQqLuqwJ1EONVVBDdjl3Zb3H8IAkWyEIzI7otZAHI8UTBgkcoo3QHacHIGFGBGzccqNiCVUoOdg8Z7mpzKJ5TpYIs8U4CRyaTwc6dO70TzOtAD8qCtbS0VNRH1zR06BMjVnEUzpWKZDK91UFHdS1wiGXayIIFNV77+/tx6NAh9wSrlchBSKVS6O3t9UFy0+m0kRs6DnDVgGhDUX15O0FaMMCqIJXNZj3UxK2RyEEXKxaL+STY1PtzQ8ctrnEsFk0TZtoNPjyMj6AtGH1+dHTU09qa7Lc4YxAWjBbp5s+f7y8eo82fQ/1cjyPqPBNdRMk9wYKyYAQqz5Zfg74owfy2gg2SYGTB/CI3NAAzxz2aIy1yyN5EjqAJRuN9ZGTEkzGQjx075oswQZYlJoJ5Jq39/uzwcRi5+iqKwqhtDBaWBfNMMOoK4XVwz549u+LuKHSS5CJ6P5bpuIimZnou68WYOYUDvMZgNJ5Fl64mBKOcKr8EC0Lo6O3tddJOJE8X0XrODh2HkcvaQgcPyEjuavYg04sYGhoKlGBkEV0TzGu2MVmZuXPnBkawefPm+ezlZDfxGz0FM5dloSPK8BiDia1dgyAYHc/rspbsV5iYM2dOYDNDW1tbRc3SjFwGRmacCdYAC86VWLAghLl4PO7J45P9WBxVVQMlWCwWQ1tbWwVbGjQnm4N9xKjGYabv5uRBbLqkcU4EC82C0ZcETbD29nbvx6NrbmjQJ0atX8P8YuQRLMg9YVWxYL29veju7g7spFVVRUdHh2/CmobB+YiNUYMUflQ/L6lNbgkWigWjAG/9+vVIJBIwDKMiCyb6xf5cxKmWKkYuzTEYM+w0ZLNZR1qve4IRLrzwworXwPKznv1dhKl1L7W5w6rqxSxjfmF6L3ESOupa5JAkyQkWL7744kB3I6fTaacFjKeLQKlpahxqa6fT05cRVYaZvup3BkGwqokcs2fPxjnnnBP44p3fBW+LYDEoLV1swRgFvSMiWF2LHGStLr/8crS1tXnOuiil9Bw5cgTpdNr3cZRkM5RUM2DwwGKcbnXCcBFDs2A33ngjgGAq+4oE0zTNx2KgvS7X2gVJifF2MEZJgtWtBZMkCbquo729HTfccMO0AiBBEOyNN97wFdORAVVbuiCpce7TzKiqBXPjwcle3MMNGzagt7c3EPdQPEEqg+X9mNb7lZZOSMp02Z7BMiIKbJKsdKx6rcIme7E0N910U6DuIVlBqtLjWfYnZaerB3Lce3sbRuRFRADAqVOnAhPlvJYZlN0w1zAMdHZ24vrrrw/MPYSQjLlr166KTHhi7mJIMa7JEe0dK6bvEIQsWBDLSoqiBEswOqlrr70WPT09FWdvFIq//AahZLEScxbB1HkcsocY/p4wr8ZF9uoeGgG5YXScnTt3wjCMsn2WCk9rRLDFFsF4lZkZViThl8ZbpUJHoC4iuYfd3d2huIcVCRz22+VEComeJTA1rskRaW4Zhm8zFmRGfaAuIrmHb3/72zF79uzA3ENRjXnllVcqmlli7bOgtnXzInNkMzKsG6s0N8GWimu6ZSVQC0YnSNYrKPeQjjs5OelYMK/Hph+ZmLMEcjzltn0vYybBMCHHJEgqcOKZh6xd6z6afaTT6cCqSwUWg5F7mEgk8Ja3vCWUVkOTk5OOhOoZtjuYOmMNlCZqa8MMi5DpghSXoE+O4ZVPX4d99/ylc89Rw4x6VVU98UAtt1dr0aJFWLhwYaDJvbRQ7bUMcaGSUi0rLuCy2VEklyJBGx3Fa1+4DmO7/g8kRYXpc6zouo7JyclATi2TyXjytuRyLtiFF16IeDweaPxVefApwTR0SEoMLSsvhZEFJG7kFx1+GTqUZuDoT//JIlcsAVPXfIsckiTBbx+8/LDm1KlTnsasWo5g559/vhMjBe0idnR0IB6Pey9KYu+zlJNNiM9eCNO59mzFomC9ZFVFdnACA7/9D+tPWrbilLyg1O8TJ054qlKlltqoJhIsSOtFx+rs7EQ8HofX+viSrMDUNXS/9U+QmN0GbUKHFOP+RZGpQ68CSGvQxoYCG2+VGgci08mTJysnGH1YUZRAq0flE6ytrQ3r1q3DE088AUVRXFsyyuBoPfsKaJOANjpqVX5lRCP+UmPQxsYDHW9e93EVAxFMlmVXsZhaTjFpaWkJ5Trqug5FUfBXf/VXeOKJJ5xsDleih2lAkhUcvO+vceDfPsXqYUSJpk+OBtKD2zTNwEQOr4nDZQnW2toaSi9lRVFgGAauv/56/PjHP8btt9/ukM5Nxr5p6MgND/BAZMDN4nCl3YBo/FMM5lbuL0mwRCKB5ubmUH+4ruu47bbb0Nvbi09/+tPYunUrJEly5+Ny7iFqW8pasv6TJMiSbKWHmiZMw4QJ61mSrBQ2WbGaexi64T4zPoC8QV3Xcc455+DMM8+syFDQ58iCeVlPM/MfkiSZAMyFCxeaExMTpmmapmEYZljQNM00DMPUdd185plnzGuvvdYEYMqybBY6P35U/yFJkilJkqkoiqmqakX3RlGU0O+tLMumoigmAPNnP/uZM84qxYYNG5zf4OY81HJxklmFBVwx9nrLW96Cu+++GxdddBGy2WxgRfsZ3mdrUt9M03Tuj+i6y7KM9vZ2LF26FCtWrMDKlSsxb948NDc3o7W1FW1tbdB1HQMDA+jr68PGjRuxefNmR8yivL4gNvCK6100bg3DwN///d/jXe96lxPjV5IYoeu6I3IEYsE6OzvNkZGR0C2YiGw2a5qmaX7hC18wAZixWMxUFMU5J34Eb5UkSTJlWTZVVTVVVS14rSVJMufMmWNee+215mc+8xnzP//zP81t27aZJ0+eNHVdd3VvDcMwd+7caX75y18216xZM+3Yxb7Xy28hq6iqqjlnzhzzxz/+cSCWi8b+5OSkuXjxYk/eVcGWkGQ1WltbceDAAXR2dgZWh8PtbKFpGt71rnfh4YcfdiRRWZYdcYRmqGrM5OK/6RFW72pPM2OB94rnVuy1G++kvb0dq1evxtq1a3Heeedh7dq1WLVqlSN6ocD+Prof+d9F3yNu9chms3j44Ydxzz33YNOmTc59J4vpKR3JHh/JZBIf+tCH8O53vxuXXnqpI2wEUV5QkiSMjIxg0aJFGBoa8uRZFbVgTU1N5pEjR6pqwcTvymQy5je/+U1z3bp1ZjKZrMqsTr57I1hMWZbN5uZmc9myZeY111xjfvCDHzTvvvtu88knnzQHBgYK3nPDMMxcLmfmcjlT13XTMAxPY0PX9WkWxTAMc9OmTeaf/MmfmPF4/DSrJsvyNEtbyOrSvbrnnnuc7zAMI5CYSxyPBw8eNFOp1DSOVGTBkskkXnvtNSxevDiUVKlys4Zpms6Mtm/fPjz99NPYtWsX9u3bh6NHj2LPnj04evRoqHFaLBZDPB5He3s7Zs2ahVmzZmH27NloaWlxzpFmb7Ksbv9mGAZ0XXeexdd+/ibLMpqbm9HU1ISmpqbTXjc3NyOVSmH27NlYvHgxFi1ahEWLFjkZNaXicHEfVFCeDJ0zHfPVV1/Fd77zHfzkJz/BiRMnyt5X+v+dnZ347ne/i3e/+93I5XKQZdnzvi2U2X0vyzJeeuklXHjhhZ5qeJYkWDwex4svvohVq1ZVnWBEMvpeulhkrvv7+3Hrrbfi2Wefdb2q7mYrwuc//3ksW7YMLS0tmD17tkOqlpYWxOPxwHd0l3L9xG3upf5GrynnTpZlqKrqeYB5IZM4aYjuc7nJstD7dF2fls504sQJ/P73v8fvfvc7PPXUU+jr60Mmk0E2m3VIKcsyFi9ejJtuugkf+chHsHLlymnrqAghKeKpp57CVVddFUwuIvnJVDO+VmoWXTCaqRVFwcmTJ3HTTTdhy5YtgZFLlmVomobx8XG8//3vLzmhkAUqN4D9/n/6e5DFXfOJSQNaPAc330fHoc/6mXSJJPm/k65rd3c3brnlFtxyyy3OPRkeHsbAwACGhobQ3NyMWbNmYf78+UilUo7KGfbk56cdrVoqqDNNE/39/YFVRa2UAPT82c9+Flu2bIGqqoG0BxUHzt13340NGzbg+uuvRy6XO60GQxCJo2GII8WIGhRZRSsEWKXQnnvuOezYsQMjIyMYGhrCyMiIY43E7503bx4WLFiA5cuX461vfStaWloKCiJ0bCIMye7t7e1ob2/HGWecUZCsQWbLl9uq4qffc9HFQADmd77zHdM0TTOXy5m1BAWsDz30kKeFPq8LoADMm2++2QmWGeY0wWDnzp3mHXfcYXZ3d3uW0QGYvb295t/+7d+6TmAgEYUSETRNM3Vdd4SMaoDG/je+8Q1nGcC1kFTOfSELVmvQDPWv//qvvrYquAl6aVZ95JFHsH37difVBtwGCLlcDp/85CdxwQUX4Ec/+pEjQqiqOu2hKMppj1gs5ngCR48exVe+8hXccsstOHnypCshgx60TBO0iIEQKwSX9XWIYFIN8/5o4O/evRubNm1yXSRHXFMh/76UK0EukK7r+OQnP+m4iI2aSSKu/7z73e/GP//zP0PXdacuhWma0DRt2oMUTfGRy+WgaZpzvFgshscffxwf/ehHEfUmEnI5v/P48eOhFLzxQ7BnnnkGk5OTzs11s/ioKArOPfdcrF27Fs3NzdOk4WLfpSgKNm3ahM997nN1EX/WGh/4wAfwyCOPIBaLOaTyKywZhoFcLgdVVfHAAw/ge9/7XqDpUmHCTzN1Txas1gNN3OzmhlwXXnghtm3bhhdeeAHbtm3Djh07cPPNN5etL0KB87e+9S08//zzgSmVMwl0Df7t3/4NP//5z6EoCnK5XGBjgK7nN77xDYyPj9e1p0BjxY+g5sqC+WFuGCoONUovRQ4iw9KlS/Hggw/ivPPOc95/5pln4qc//SmuvPLKaYpYqf1qd999d0O6hoqi4NixY/jSl74UaE3MfE/hjTfewAMPPBBY154w4adAU1mCDQwMVNTeNcgZhAjmZqb70pe+hDPOOMPJyKcLpKoqvvGNbzgEKkZWTdMgyzIeeOAB/PznP28owYN+50MPPYSjR4+6ti4kl5PgUc7ToGN++9vfRjqdhqqqde2OkwULJAaDUBzU6y7OsJBMJktaMLJeF1xwAf7sz/4MgJXqRCoUle46//zzce6557oWb77yla84C5mNEI+RELRx40ZPkyCtX5HgUS77h6zYCy+8gL/5m7+p23hXnKADj8EymQyOHTtWFz+0o6Oj5E2gm3nDDTc4RXTyF4k1TYOqqo6CVYpg5Bbt2LEDzz//fEMIHqT0pdNpvPzyy65+M4lOc+bMwcc//nHcc889+NznPoeFCxeWJRlNXPfccw9+9rOf1bWnEHgMRhdu//79dTG4yhGM/t7T04NyTSfuvPNOXHfddWVVRVVVYRgGHn744VBikXp2h9y45GLMu3nzZvzLv/wLPvrRj+JrX/saXnzxRVx99dVlSUbH/+pXv1rXnkLgFowuyp49e2pKMLIy7e3tJc+D3rdjx46yiaoAcP/992PevHmuqhaLBScbARMTE2UrMVH/AgD4wQ9+gDPPPNNRGnO5HDo7O3Hfffeht7e35DUmAm7fvh3f+9736m4iC0VFFLF3796ar4UBwNy5c52LX+hmkWuxceNGHDp0qOxMGIvFXP+mtra2hloTc1ODna7dHXfcgcsvvxyapiEWi0FVVcRiMWSzWSxZsgS333572XxIuq5f/OIXsW/fPkeEqgeXOTQLJmZQiL42apTou3r1amegVyIv09+2bNmCw4cPu7rAy5YtQyOhtbW1ZKkzcXH4wx/+cMEJmNzxW2+9texismmaUFUV/f39uP/+++vSHfebWF42QbO7u9s8efJk1Xc25+8o1XXdvOiii8rWRKDz/vWvf10wUZmSeG+66aaSicN0nGQyae7evbshEoDpWk9MTJgLFiwounuX/nbGGWeY4+PjRccG/e3mm28um6RN93T9+vXO52ox3gqdv2EY5qWXXuq52pnstuA9NcqrhQWj2U+WZaxdu7asu0ru4yc+8QkcP37cESrE9a0HH3wQjzzySMmZlY5z8cUXOxasUWKwWCzmiEqlfjPlGZbDv//7v2P9+vUlRSUaWy+++CL27dtXVy45xZWBuohicuwLL7xQF2b7hhtuKLvqT+sru3btwp133un8lmw2C1VVcfjwYXz2s58tO3jo/91xxx3T0ocaAbQPq5zrfPToUWcJo9DYoEz87u5u3Hbbba5j+Xq7zpSDGbjIQT90586dNf3h4hrXihUryqY6kdz78MMP4wtf+AIURUE8Hsfo6Cje85734M033ywZSNN6zIoVK/De9763LkSeankLdE2WLl1a8nfT5Putb32r5PtozPT19bk6B6qBUk9EoyTlwAlGF3vr1q01XaMgVy6ZTDpBdbmLT+7I1772NXzqU5/CL3/5S1x33XXYvHlz2UYTdOwPf/jDaG5uPm3ROsqge37OOee4ur6PPvoofvjDHzoL+YXEi4mJCTz22GMlvSAi6EUXXYSurq66s+ilBDZfIocYzDY3N9ekhFuxgPOqq65yvbs0P0gvF6TS+xcsWGAODg7WRbBdi93jv/rVr1xf24ULF5p9fX2nCUEkMN11111lrz3dy69//et1sYs+f9zdcsstnnfTy14WHg8ePFjzBWdaA/v2t7+NWbNmQdM0V/UYaCesm/UVmkk/+MEPoru7u6FiL/H3n3/++WWFDorT+/r6HM9CrKuhqip2796Nu+66q2ySAKWxUZxdLy45jRfKEAp0R7NYAIc2X9ZS2aHYaPXq1di4cSPmz5/v3MhSv0GsIejGFe3q6sJf/MVfNEzsVWgi6+npwU033VR2kZhCh0cffRSf/exnp212nZycxJ133omTJ0+WDC/oGr/zne/EeeedVzbGrsVi8+zZs8PJ5KAfeuTIkbqQTil+uvjii/H0009jzZo1ThZBpZaGfuudd96JhQsXNpz1yh9UlIVRbmIikt111134/ve/75DrAx/4AJ566qmyMS/9v4997GN1m/O5cOFCX+O/rB8Zi8VMAOY//MM/TGvQUC+xQn9/v/m2t72t4tY4FE/09PSYhw4darjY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",
};

window.tvSupportsSkin = function (id) {
  var tv = window.TV_OVERLAY || {};
  if (!id) id = "default";
  if (id === tv.id) return false;
  if ((tv.unsupported || []).indexOf(id) >= 0) return false;
  var def = (window.SKIN_DEFINITIONS || {})[id] || {};
  return (tv.unsupportedCollections || []).indexOf(def.collection) < 0;
};

window.TOBREAKER_SKIN_DIR = "skins/";

window.SOLID_SKIN_COLORS = {
  default: "#335699",
  redtrail: "red",
  blockyorange: "#d9772b",
  blockygreen: "#3d8f4f",
  blockypurple: "#6f4aa8",
  blockypink: "#d0618f",
  blockywhite: "#e6e6e6",
  blockyrectangular: "#335699",
  blockygold: "#D4AF37",
  blockysilver: "#C0C0C0",
  blockybronze: "#CD7F32",
  blockysnow: "#335699",
  blockycolorchange: "#d23c3c",
  blockyhitbox: "rgba(255, 0, 0, 0.2)",
  blockyhitboxneon: "rgba(0, 229, 255, 0.2)",
};


window.SKIN_FX = {
  blockycolorchange: "hue",
  blockyhitbox: "hitbox",
  blockyhitboxneon: "hitbox-neon",
  coolguycolorchange: "part:coolguycolorchange",
  dinocolorchange: "part:dinocolorchange",
  coolguygold: "glint:coolguygold.png",
  coolguysilver: "glint:coolguysilver.png",
  coolguybronze: "glint:coolguybronze.png",
};
window.SKIN_FX_PARTS = {
  coolguycolorchange: "coolguycolorchange-part.png",
  dinocolorchange: "dinocolorchange-part.png",
};

window.SKIN_FX_CYCLE_S = 6;
window.boiSkinFxLayer = function (kind) {
  if (!kind) return null;
  var part = /^part:(.+)$/.exec(kind);
  // A metal glint over a picture, kept inside its shape
  var glint = /^glint:(.+)$/.exec(kind);
  if (
    kind !== "hue" && kind !== "hitbox" &&
    kind !== "hitbox-neon" && !part && !glint
  )
    return null;
  if (part && !window.SKIN_FX_PARTS[part[1]]) return null;
  if (!document.getElementById("boi-skin-fx-css")) {
    var css = document.createElement("style");
    css.id = "boi-skin-fx-css";
    css.textContent =
      ".skin-fx-layer{position:absolute;inset:0;pointer-events:none}" +
      ".skin-fx-hitbox{box-shadow:inset 0 0 0 1px rgba(255,0,0,.8)}" +
      ".skin-fx-hitbox-neon{box-shadow:inset 0 0 0 1px rgba(0,229,255,.8)}" +
      ".skin-fx-hue{animation:boi-skin-hue var(--fx-cycle) linear infinite}" +
      ".skin-fx-part{background-size:inherit;background-position:inherit;background-repeat:no-repeat;animation:boi-skin-hue-rotate var(--fx-cycle) linear infinite}" +
      ".skin-fx-glint{overflow:hidden;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}" +
      ".skin-fx-glint::before{content:'';position:absolute;top:-25%;bottom:-25%;left:0;width:70%;background:linear-gradient(90deg,transparent 0 16%,rgba(255,255,255,.8) 16% 52%,transparent 52% 66%,rgba(255,255,255,.6) 66% 80%,transparent 80%);transform:translateX(-160%) skewX(-25deg);animation:boi-skin-glint 4.5s linear var(--glint-at,0s) infinite}" +
      "@keyframes boi-skin-glint{0%{transform:translateX(-160%) skewX(-25deg)}13%,100%{transform:translateX(260%) skewX(-25deg)}}" +
      "@media (prefers-reduced-motion: reduce){.skin-fx-glint::before{animation:none;display:none}}" +
      "@keyframes boi-skin-hue{0%,100%{background-color:#d23c3c}17%{background-color:#e0b030}33%{background-color:#3fb04a}50%{background-color:#2fb3c4}67%{background-color:#335699}83%{background-color:#a23cc8}}" +
      "@keyframes boi-skin-hue-rotate{from{filter:hue-rotate(0deg)}to{filter:hue-rotate(360deg)}}" +
      "@media (prefers-reduced-motion: reduce){.skin-fx-layer{animation-duration:30s!important}}";
    document.head.appendChild(css);
  }
  var el = document.createElement("div");
  el.className = "skin-fx-layer skin-fx-" + (part ? "part" : glint ? "glint" : kind);
  if (glint) {
    // On the metal Blockies' own clock, so they all glint together
    el.style.setProperty("--glint-at", -((performance.now() / 1000) % 4.5) + "s");
    el.style.webkitMaskImage = el.style.maskImage = "url('" + glint[1] + "')";
    return el;
  }
  var cycle = window.SKIN_FX_CYCLE_S;
  el.style.setProperty("--fx-cycle", cycle + "s");
  el.style.animationDelay = -((performance.now() / 1000) % cycle) + "s";
  if (part)
    el.style.backgroundImage = "url('" + window.SKIN_FX_PARTS[part[1]] + "')";
  return el;
};

window.skinFileExtension = function (id) {
  return window.ANIMATED_SKINS.includes(id) ? "gif" : "png";
};

window.skinImageFile = function (id) {
  if (id === "default") return "blockoverit.png";
  if (window.SKIN_IMAGE_OVERRIDES[id]) return window.SKIN_IMAGE_OVERRIDES[id];
  return id + "." + window.skinFileExtension(id);
};

window.AGE_GATED_TAGS = ["Animal Gangsters"];
(function () {
  var KEY = "boi-age-13";
  var ok = false;
  try { ok = localStorage.getItem(KEY) === "yes"; } catch (e) {}
  var listeners = [];
  var gate = (window.boiAgeGate = {
    ok: function () { return ok; },
    // silent: from saved settings, no popup
    confirm: function (silent) {
      if (ok) return;
      ok = true;
      try { localStorage.setItem(KEY, "yes"); } catch (e) {}
      unblurAll();
      stop();
      if (!silent) listeners.forEach(function (f) { try { f(); } catch (e) {} });
    },
    onConfirm: function (f) { listeners.push(f); if (ok) try { f(); } catch (e) {} },
    ids: gatedIds,
  });
  if (ok) return;

  function gatedIds() {
    var defs = window.SKIN_DEFINITIONS || {};
    var out = [];
    Object.keys(defs).forEach(function (id) {
      var d = defs[id] || {};
      var tags = d.tag ? (Array.isArray(d.tag) ? d.tag : [d.tag]) : [];
      if (d.ageGate || tags.some(function (t) { return window.AGE_GATED_TAGS.indexOf(t) >= 0; }))
        out.push(id);
    });
    return out;
  }
  function needles() {
    var set = {};
    gatedIds().forEach(function (id) {
      set[id] = 1;
      try { set[String(window.skinImageFile(id)).split("/").pop()] = 1; } catch (e) {}
    });
    return Object.keys(set);
  }
  var selector = null;
  function sel() {
    if (selector === null) {
      selector = needles()
        .map(function (n) {
          var q = n.replace(/["\\]/g, "");
          return '[src*="' + q + '"],[style*="' + q + '"]';
        })
        .join(",");
    }
    return selector;
  }
  function scan() {
    if (ok || !document.body || !sel()) return;
    var els = document.querySelectorAll(sel());
    for (var i = 0; i < els.length; i++) els[i].classList.add("boi-age-blur");
    // A picture changed to another skin loses the blur
    var old = document.querySelectorAll(".boi-age-blur");
    for (var j = 0; j < old.length; j++) if (!old[j].matches(sel())) old[j].classList.remove("boi-age-blur");
  }
  function unblurAll() {
    var old = document.querySelectorAll(".boi-age-blur");
    for (var j = 0; j < old.length; j++) old[j].classList.remove("boi-age-blur");
    var p = document.getElementById("boi-age-pop");
    if (p) p.remove();
  }

  // Only what was added or changed is looked at here (searching the whole
  // page on every change made levels with trails and particles lag); the
  // whole page is still checked every 1.5s.
  var queued = false;
  var changed = [];
  function scanSome() {
    queued = false;
    var list = changed;
    changed = [];
    if (ok || !sel()) return;
    var s = sel();
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (!el.isConnected) continue;
      // A level's blocks and trails (the whole-page check every 1.5s still
      // covers the player)
      var d = window.activeLevelDisplay;
      if (d && d.world && d.world.contains(el)) continue;
      if (el.matches(s)) el.classList.add("boi-age-blur");
      else if (el.classList.contains("boi-age-blur")) el.classList.remove("boi-age-blur");
      if (el.firstElementChild) {
        var els = el.querySelectorAll(s);
        for (var j = 0; j < els.length; j++) els[j].classList.add("boi-age-blur");
      }
    }
  }
  function queue(records) {
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes") changed.push(r.target);
      else
        for (var j = 0; j < r.addedNodes.length; j++)
          if (r.addedNodes[j].nodeType === 1) changed.push(r.addedNodes[j]);
    }
    if (queued || !changed.length) return;
    queued = true;
    setTimeout(scanSome, 60);
  }
  var observer = null, timer = null;
  function stop() {
    if (observer) observer.disconnect();
    if (timer) clearInterval(timer);
    window.removeEventListener("click", onClick, true);
  }

  function popup() {
    if (document.getElementById("boi-age-pop")) return;
    var wrap = document.createElement("div");
    wrap.id = "boi-age-pop";
    wrap.innerHTML =
      '<div class="boi-age-box">' +
      '<button type="button" class="boi-age-x" aria-label="Close">&times;</button>' +
      '<div class="boi-age-title">AGE CHECK</div>' +
      '<div class="boi-age-text">This skin is for players 13 or older. Are you 13 or older?</div>' +
      '<div class="boi-age-btns">' +
      '<button type="button" class="boi-age-btn boi-age-yes">YES</button>' +
      '<button type="button" class="boi-age-btn boi-age-no">NO</button>' +
      "</div></div>";
    wrap.addEventListener("click", function (e) {
      e.stopPropagation();
      if (e.target.closest(".boi-age-yes")) gate.confirm(false);
      else if (e.target.closest(".boi-age-no") || e.target.closest(".boi-age-x") || e.target === wrap) wrap.remove();
    });
    document.body.appendChild(wrap);
  }
  function onClick(e) {
    if (ok) return;
    if (e.target.closest && e.target.closest("#boi-age-pop")) return;
    var hit = e.target.closest && e.target.closest(".boi-age-blur");
    if (!hit && document.elementsFromPoint && e.clientX + e.clientY > 0) {
      var under = document.elementsFromPoint(e.clientX, e.clientY);
      for (var i = 0; i < under.length; i++)
        if (under[i].classList && under[i].classList.contains("boi-age-blur")) { hit = under[i]; break; }
    }
    if (!hit) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    popup();
  }

  function start() {
    if (ok) return;
    var css = document.createElement("style");
    css.textContent =
      ".boi-age-blur{filter:blur(9px)!important;cursor:pointer}" +
      "#boi-age-pop{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:'Courier New',Courier,monospace}" +
      "#boi-age-pop .boi-age-box{position:relative;background:linear-gradient(135deg,#1a1a1a 0%,#222 100%);border:3px solid #333;border-radius:0;padding:36px;max-width:min(500px,100%);box-sizing:border-box;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.5)}" +
      "#boi-age-pop .boi-age-title{font-size:clamp(1.2rem,4.5vw,1.8rem);color:#335699;margin-bottom:15px;padding:0 24px;text-transform:uppercase;font-weight:bold;letter-spacing:2px}" +
      "#boi-age-pop .boi-age-text{font-size:1.1rem;color:#ccc;margin-bottom:30px;line-height:1.5}" +
      "#boi-age-pop .boi-age-btns{display:flex;gap:15px;justify-content:center;flex-wrap:wrap}" +
      "#boi-age-pop .boi-age-btn{background:#335699;border:2px solid #2a4a7a;color:#fff;padding:12px 30px;font-size:1rem;cursor:pointer;border-radius:0;text-transform:uppercase;font-weight:bold;font-family:inherit;box-shadow:none}" +
      "#boi-age-pop .boi-age-btn:hover{background:#3d6ab8;border-color:#eee}" +
      "#boi-age-pop .boi-age-no{background:#555;border-color:#777}" +
      "#boi-age-pop .boi-age-no:hover{background:#666;border-color:#eee}" +
      "#boi-age-pop .boi-age-x{position:absolute;top:10px;right:10px;background:transparent;border:none;color:#666;font-size:1.5rem;cursor:pointer;line-height:1;padding:0;font-family:inherit}" +
      "#boi-age-pop .boi-age-x:hover{color:#fff}" +
      "@media (max-width:560px){#boi-age-pop{padding:12px}#boi-age-pop .boi-age-box{padding:24px 18px}#boi-age-pop .boi-age-text{font-size:1rem;margin-bottom:20px}#boi-age-pop .boi-age-btn{padding:12px 20px;font-size:.9rem}}";
    document.head.appendChild(css);
    window.addEventListener("click", onClick, true);
    scan();
    observer = new MutationObserver(queue);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    timer = setInterval(scan, 1500);
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
