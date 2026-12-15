// Content for the electronic press kit at /epk.
// Figures verified from the live platforms on 21 November 2026.

export const EPK_DIR = "/epk";
export const EPK_EMAIL = "info@celticworship.co.uk";

export const EPK = {
  artist: "Celtic Worship",
  line: "Hymns and new worship songs, carried by fiddle and pipes, built for a room that sings back.",
  links: {
    spotify: "https://open.spotify.com/artist/0h2AQKpVBEEXQQ03KGf7ep",
    youtube: "https://www.youtube.com/@CelticWorshipMusic",
    instagram: "https://www.instagram.com/celtic_worship",
  },
  video: { id: "3zGhq1ZKbjg", title: "I Need Thee" },

  figs: [
    { v: "176", sup: "K", k: "Monthly listeners", s: "Spotify" },
    { v: "9", sup: "M+", k: "Streams", s: "Spotify, all time" },
    { v: "33", sup: "M", k: "Views", s: "YouTube, all time" },
    { v: "159", sup: "K", k: "Subscribers", s: "YouTube" },
  ],
  figNote: "Verified 21 November 2026",

  gig: {
    date: "2026-12-17",
    day: "17",
    month: "Dec",
    venue: "O2 Academy Glasgow",
    note: "O Holy Night, with Zerua Music. 1,296 seated. Doors 7pm.",
    url: "https://www.ticketmaster.co.uk/celtic-worship-glasgow-17-12-2026/event/3E0064B6C3704E18",
  },

  lede: "Celtic Worship are a seven piece from Scotland who set much loved hymns and new worship songs in a Celtic idiom. Fiddle, pipes, guitar and close harmony sit at the heart of the arrangements, drawing on Scottish traditional music without ever losing the congregation.",

  // Highlights, in the order Gus suggested (CW - Les the Legend, 8 Sep 2026).
  recent: [
    { y: "2026", t: "Praise Gathering, special guests, 5,000 across two nights at Glasgow Royal Concert Hall" },
    { y: "2026", t: "JOY (Celtic Worship Mix) with Martin Smith" },
    { y: "2026", t: "Big Church Festival, Garden Stage" },
    { y: "2025", t: "Special guests of Keith and Kristyn Getty, SEC Armadillo" },
    { y: "2022", t: "Step FWD Awards: Contemporary Worship Song of the Year (Come Thou Fount)" },
    { y: "", t: "BBC One's Songs of Praise and Reflections at the Quay" },
    { y: "", t: "TBN UK series A Celtic Christmas and A Celtic Easter" },
    { y: "", t: "Premier Praise Easter specials, 2024 and 2025" },
    { y: "", t: "Headline tours across Scotland and Ireland, including sold-out dates" },
    { y: "", t: "Four studio albums since 2019, carried worldwide by MultiTracks and Loop Community" },
  ],

  liveBody: [
    "Live, Celtic Worship are a seven piece running a click based show with tracks, built to hold a room of any size. The set moves between hymns the audience already knows and newer material from Harvest, with fiddle and pipes carrying the melodies a congregation can sing back.",
    "It works as a concert and as an act of worship, and the band shape it either way depending on the room.",
    "The band travels with its own front of house engineer, Allen and Heath Avantis console, stage box and IEM rack. Electric guitar, pedal steel and bass all run through amp modellers and DIs, so no backline amplification is required.",
  ],

  // Matches the input list and rider PDFs. Stereo pairs always start on an odd
  // channel (9/10, 11/12, 17/18, 19/20, 21/22).
  channels: [
    "Kick In", "Kick Out", "Snare Top", "Snare Btm", "Hats", "Tom 1", "Tom 2", "Tom 3",
    "OH L", "OH R", "SPD Tracks L", "SPD Tracks R", "SPD Click", "SPD Cues", "SPD Sub",
    "Tenor Gtr", "Elec Gtr L", "Elec Gtr R", "Pedal Steel L", "Pedal Steel R", "Bass L", "Bass R",
    "Fiddle DI", "Fiddle Mic", "Pipes", "Whistle", "Ac Gtr, Naomi", "Ac Gtr, David",
    "Mhairi Vox", "Naomi Vox", "David Vox", "Gus BV", "Gus Talkback",
  ],
  spec: [
    ["Band size", "7 piece"],
    ["Set lengths", "2 × 45 min / 1 × 75 min"],
    ["Channels", "33"],
    ["Monitor mixes", "7, all IEM"],
    ["Soundcheck", "60 to 90 min"],
    ["Console", "Band supplies A&H Avantis"],
    ["Engineer", "Band supplies FOH"],
    ["Backline amps", "Not required"],
    ["Power", "240v per position"],
  ],
  specNote: "Full rider, stage plot and input list in downloads. Technical contact: Gus Stirrat.",

  members: [
    ["Naomi Stirrat", "Vocals & guitar", "naomi"],
    ["David Hogg", "Vocals & guitar", "david"],
    ["Chris Amer", "Guitars", "chris"],
    ["Mhairi Marwick", "Fiddle", "mhairi"],
    ["Calum MacAskill", "Pipes & whistles", "calum"],
    ["Gus Stirrat", "Bass & MD", "gus"],
    ["Ifedade Thomas", "Drums", "dade"],
  ],

  bio: [
    "A live expression of worship rooted in the sound of Scotland. Celtic Worship take hymns that congregations have sung for generations, along with new songs of their own, and set them in the sound of Scottish traditional music.",
    "The seven piece is built around fiddle, pipes, guitar, bass, drums and close vocal harmony. Very little of it starts on paper. The band arrange collaboratively in the room, which is why the records carry the looseness of a session alongside the discipline of a group who have played these songs together for years.",
    "Harvest, released in October 2025, was written and arranged at Cowfords Farm in Morayshire. Ten tracks, opening with All Creatures of Our God and King and closing on When I Survey, it is the most fully realised thing they have made.",
    "Their arrangements are now carried worldwide by MultiTracks and Loop Community, so a congregation booking the band may already know the material.",
  ],

  disco: [
    ["2026", "JOY (Celtic Worship Mix), with Martin Smith"],
    ["2026", "He Is Making All Things Right, with Stillcreek"],
    ["2025", "Harvest"],
    ["2022", "Come Behold: Christmas Collaborations"],
    ["2021", "Morningtide"],
    ["2019", "Homeward"],
  ],

  // The first quote is the lead pull quote. Quotes with empty text are not shown.
  quotes: [
    {
      t: "My absolute favourite vocal in Christian music. This is absolutely immaculate Celtic Worship.",
      s: "Rend Collective",
      c: "on Come Behold, November 2026",
    },
    {
      t: "Some of the most captivating and inventive musicians in Scotland's thriving contemporary music scene.",
      s: "TBN UK",
      c: "",
    },
    {
      t: "They have a distinctive sound using heritage instruments to give new life to classic hymns and songs.",
      s: "Premier Praise",
      c: "",
    },
    { t: "A very listenable collection of songs.", s: "Never For Nothing", c: "on Harvest" },
  ],
  rating: { v: "10/10", s: "Never For Nothing", c: "on Morningtide" },

  downloads: [
    ["One sheet", "PDF", "celtic-worship-one-sheet.pdf"],
    ["Technical rider", "PDF", "celtic-worship-technical-rider.pdf"],
    ["Input list", "PDF", "celtic-worship-input-list.pdf"],
    ["Stage plot", "PDF", "celtic-worship-stage-plot.pdf"],
    ["Biography, four lengths", "PDF", "celtic-worship-biography.pdf"],
    ["Press photos, eight images", "ZIP", "celtic-worship-press-photos.zip"],
    ["Logo pack, SVG and PNG", "ZIP", "celtic-worship-logo-pack.zip"],
  ],
  rights: "All promotional materials containing images and likeness must be approved before use.",
} as const;
