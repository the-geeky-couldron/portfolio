// Facts come from each project's README. Download counts come from the résumé.
export const products = {
  waypoint: {
    scene: "map",
    colors: ["#ff4358", "#35e0ea", "#ffffff"],
    intro: "Waypoint is an Android navigation app that draws real streets in the style of 38 game worlds. Every map style is made from scratch for the project.",
    viewer: {
      title: "Pick a world",
      note: "The same London streets, in six of the 38 styles.",
      kind: "phone",
      items: [
        ["Night City", "waypoint-night-city", "Red blocks and glowing cyan roads"],
        ["Los Santos", "waypoint-los-santos", "White roads on a near-black map"],
        ["Pixel World", "waypoint-pixel-world", "Blocky green parks and wooden buildings"],
        ["Old West", "waypoint-old-west", "Parchment map with hand-lettered street names"],
        ["The Continent", "waypoint-continent", "Pale roads on an aged paper map"],
        ["Sheikah Slate", "waypoint-sheikah", "Golden roads over darkened aerial imagery"],
      ],
    },
    wide: ["waypoint-auto", 720, 406, "Waypoint on an Android Auto screen, guiding a turn in the Old West style"],
    wideTitle: "The same world on your dashboard",
    wideText: "Waypoint runs on Android Auto too, with routes that scale as you zoom and switch between day and night colours.",
    features: [
      ["Spoken directions", "Turn-by-turn guidance for car, motorcycle, bicycle and walking."],
      ["Quests", "Turn errands into tasks with reminders, focus timers, XP and badges. They stay on your phone."],
      ["3D vehicles", "Choose a car, motorcycle or bicycle that turns with your direction of travel."],
      ["Nothing to unlock", "No ads, accounts or paywalls. All 38 worlds are open from the start."],
    ],
  },
  stow: {
    scene: "transfer",
    colors: ["#5fe3c4", "#ffb347", "#ffffff"],
    intro: "Stow copies a whole Android phone to a USB-C drive, microSD card or computer. It never needs a cloud account or spare space on the phone.",
    viewer: {
      title: "On the phone and the desktop",
      note: "Android 8 or newer, with companion apps for macOS, Windows and Linux.",
      kind: "mixed",
      items: [
        ["Desktop app", "stow-desktop", "A 34.77 GB backup running over USB-C, 68% complete", 1304, 814],
        ["Phone, light", "stow-phone", "Choosing what to back up and where", 331, 710],
        ["Phone, dark", "stow-phone-dark", "The same screen in the dark theme", 331, 710],
      ],
    },
    features: [
      ["Resumes at the exact byte", "If the cable comes loose partway through, Stow picks up a large file where it stopped."],
      ["No temporary files", "Data streams through a 64 KB buffer, so it works even when the phone is nearly full."],
      ["Checked and encrypted", "Every file is verified with SHA-256, and backups can be locked with AES-256-GCM."],
      ["More than photos", "Contacts, call logs, calendars, messages, folders and installed apps are included."],
    ],
  },
  signalbound: {
    scene: "wave",
    colors: ["#ff8d55", "#ffd0a8", "#ffffff"],
    intro: "Signalbound is a workbench for making audiobooks from EPUB and PDF files. You review the chapters and choose the voices, and every word of the book is kept.",
    viewer: {
      title: "The workbench",
      note: "Four steps: book, chapters, cast and master.",
      kind: "mixed",
      items: [
        ["Desktop", "signalbound", "Setting up a new book on a large screen", 1224, 636],
        ["Phone", "signalbound-phone", "The same workbench on a small screen", 800, 1550],
      ],
    },
    features: [
      ["Private or directed", "Narrate on your own machine with IndicF5, or direct a cast of Gemini voices."],
      ["Faithful to the book", "Text is never summarised, shortened, translated or reordered."],
      ["11 languages", "It supports every language published for IndicF5."],
      ["Safe to stop", "Finished audio is saved as it goes, so an interrupted book can carry on later."],
    ],
  },
  wallmuse: {
    scene: "poster",
    colors: ["#ffc23d", "#ff6f59", "#ffffff"],
    intro: "WallMuse Studio turns a photograph and a few words into a poster ready for print. Its layouts were measured from 246 real sheets, so the spacing holds up on a wall.",
    viewer: {
      title: "From layout to print",
      note: "Choose a layout, edit it live, then export at 480 DPI.",
      kind: "mixed",
      items: [
        ["Editor", "wallmuse-studio", "Editing a quote poster with colour, grain and type controls", 1280, 640],
        ["Layouts", "wallmuse-gallery", "Choosing from six measured layouts", 1280, 640],
        ["References", "wallmuse-library", "The searchable library of 246 reference sheets", 1280, 640],
      ],
    },
    features: [
      ["Six measured layouts", "Photo Lead, Quote Lead, Quote Hero, Gazetteer, Diptych and Type Only."],
      ["AI that knows its place", "Gemini can suggest a palette and crop. Fixed rules decide where everything goes."],
      ["Works without a key", "With no API key, built-in rules make the suggestions instead."],
      ["Real print sizes", "Export A4, A3 or A2 at 480 DPI, with eleven duotone palettes."],
    ],
  },
};
