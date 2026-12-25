// This is the only file you need to edit to customize the doors.
//
// Each { ... } block below is one door. Visitors get them in this order.
//
//   photo  a picture in this "crew" folder (PNG, JPG, GIF, WebP or SVG)
//   sign   the note taped to the closed door
//   name   who is behind it
//   says   the line shown once the photo has been clicked
//   link   the words on the torpedo
//   url    where that link goes (start it with https://)

window.CREW_CONFIG = {
  doors: [
    {
      photo: "captain.svg",
      sign: "Captain's quarters. He is NOT napping.",
      name: "Captain Soggybottom",
      says: "He has been lost since Tuesday. We're still in the harbor.",
      link: "The unluckiest ship in the Navy",
      url: "https://en.wikipedia.org/wiki/USS_William_D._Porter_(DD-579)",
    },
    {
      photo: "duck.svg",
      sign: "Admiral's bath. Knock first.",
      name: "Admiral Quack",
      says: "Forty years at sea. Mostly in a tub.",
      link: "The admiral's missing fleet",
      url: "https://en.wikipedia.org/wiki/Friendly_Floatees_spill",
    },
    {
      photo: "seal.svg",
      sign: "Top secret SEAL team",
      name: "An actual seal",
      says: "There was a mix-up with the paperwork.",
      link: "The Navy really did hire sea animals",
      url: "https://en.wikipedia.org/wiki/United_States_Navy_Marine_Mammal_Program",
    },
    {
      photo: "octopus.svg",
      sign: "Kitchen. All hands on deck.",
      name: "Chef Eight-Hands",
      says: "Washes up in nine seconds. Drops everything in ten.",
      link: "The Navy's real ice cream boat",
      url: "https://en.wikipedia.org/wiki/Ice_cream_barge",
    },
    {
      photo: "submarine.svg",
      sign: "Stealth department (shh)",
      name: "Kevin the Submarine",
      says: "Kevin is afraid of the deep end.",
      link: "Kevin's very famous cousin",
      url: "https://en.wikipedia.org/wiki/Boaty_McBoatface",
    },
  ],
};
