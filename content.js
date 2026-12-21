/*
  ============================================================
   LASER DESK WEBSITE: ALL THE WORDS AND LINKS LIVE HERE
  ============================================================
   How to edit:
   - Change any text between the quote marks "like this".
   - Wrap words in **double stars** to make them bold.
   - Wrap words in `backticks` to show them like a file path.
   - To add a feature, setup step or list item, copy one line
     (from { to },) and paste it right under itself.
   - Keep the commas at the ends of lines.
   - Save, then refresh the page to see the change.
   Colors and fonts are at the top of style.css.
  ============================================================
*/

window.SITE = {

  // The page title in the browser tab
  pageTitle: "Laser Desk: the free touch desk for Pangolin BEYOND",

  // Where every Download button goes
  downloadLink: "https://github.com/rickyymendezz/LaserDesk/releases",
  githubLink: "https://github.com/rickyymendezz/LaserDesk",
  instagramLink: "https://www.instagram.com/laser.desk/",

  // ---------- Top of the page ----------
  hero: {
    badge: "Public beta 0.9 · Version 1.0 on February 2, 2027",
    title: "The touch desk\nfor BEYOND.",
    text: "Laser Desk runs next to Pangolin BEYOND on your show laptop. Color, phaser FX and strobes for every laser, played on a touchscreen, a tablet or your keyboard.",
    downloadButton: "Download for Windows",
    secondButton: "Set up in 5 steps",
    smallLine: "Free · Windows 10 and 11 · Nothing to install"
  },

  // ---------- Features ----------
  featuresTitle: "Everything you reach for in a live set.",
  featuresText: "Laser Desk talks to BEYOND over OSC, so the cues you already built keep working. You play them faster.",
  // The first feature gets the big card with the laser beams
  features: [
    { title: "Color for every laser", text: "Set each laser or a whole row with one tap, matched to BEYOND's color slider. Calibration makes every laser show the same color." },
    { title: "Phaser FX", text: "Ready-made colorways like Fire/Ice, Sunset and Police." },
    { title: "Dimmer FX", text: "Wave, Breathe and Flicker at any BPM, with tap tempo." },
    { title: "Strobes and PANIC", text: "Strobe on the beat, and one button that stops everything." },
    { title: "Direction", text: "Flip all your lasers left or right at once." },
    { title: "Key Binds", text: "Play the desk from your keyboard, flash or toggle." },
    { title: "Layout map", text: "Place your lasers the way they sit on stage." },
    { title: "Zone names from BEYOND", text: "Your lasers are named for you. Needs BEYOND Ultimate." },
    { title: "Bridge status", text: "Lights that show if BEYOND and the desk are connected." },
  ],

  // ---------- Showcase: phasers, keyboard shortcuts and chasers ----------
  // Each block gets its own picture, in this order: phasers, keys, chase.
  showcaseTitle: "Built for busking.",
  showcaseText: "The three things you play most in a live set, one tap or one key away.",
  showcase: [
    {
      label: "Phasers",
      title: "Color that moves across the rig",
      text: "Pick a phaser and the color rolls from laser to laser in time with the music. Fade, Snap or Split each one to change its feel.",
      points: [
        "**30+** ready-made looks on Classic, Duo, Themes and Dimmer pages",
        "Fire/Ice, Sunset, Ocean, Miami, Galaxy, Police and more",
        "Spread it **Linear**, in **Wings**, **Blocks** or **Groups**",
        "Phaser Editor to build and save your own",
      ],
    },
    {
      label: "Keyboard shortcuts",
      title: "Play the desk from your keys",
      text: "Bind any key to a color, phaser, strobe or chase on the Key Binds page. Your hands stay on the keyboard and your eyes stay on the stage.",
      points: [
        "**Flash:** on while you hold the key",
        "**Toggle:** press on, press again off",
        "**Press:** fires once",
        "Jump between phaser pages from the keyboard",
      ],
    },
    {
      label: "Chasers",
      title: "Zone chase in the order you tap",
      text: "Tap your lasers in the order you want, then hold or latch the chase. It steps through them on the beat or as fast as 10 times a second.",
      points: [
        "Left to right, right to left, bounce or random",
        "White, Dim or Solo white styles",
        "Rates from 2 beats down to a 10 Hz blur",
        "**Hold** to flash it, **Latch** to leave it running",
      ],
    },
  ],

  // ---------- Setup ----------
  setupTitle: "Set up in five steps.",
  setupText: "About five minutes, once. After that, every show is: start BEYOND, then open Laser Desk.",
  steps: [
    { title: "Download", text: "Open the newest release and click **LaserDesk-x.x.x-Windows.zip** under Assets." },
    { title: "Unzip", text: "Unzip it to a folder you'll keep, like `Documents\\LaserDesk`. Don't run it from inside the zip." },
    { title: "Turn on OSC in BEYOND", text: "Settings › Configuration › OSC. Enable OSC input on port **12000**." },
    { title: "Start BEYOND, then Laser Desk", text: "Double-click **LaserDesk.exe**. BEYOND shows \"Laser Desk connected\"." },
    { title: "Allow it the first time", text: "If Windows says it protected your PC, click **More info**, then **Run anyway**. If the firewall asks, allow **Private networks**." },
  ],
  needsTitle: "What you need",
  needs: [
    "A Windows 10 or 11 PC",
    "Pangolin BEYOND, Essentials or higher",
    "Optional: a touchscreen, or a tablet on the same Wi-Fi",
    "Optional: BEYOND Ultimate, for zone names",
  ],

  // ---------- Touchscreen ----------
  touchTitle: "Made for touch.",
  touchText: "Big buttons built for fingers, not a mouse. Play it on a touchscreen laptop or touch monitor, or walk the room with a tablet on the same Wi-Fi. No app to install.",
  touchSteps: [
    "On a touchscreen PC, just tap. Display › iPad switches to the big-button touch layout.",
    "For a tablet, set the PC's Wi-Fi to Private in Windows, then open the address the Laser Desk window shows, like `http://192.168.1.42:8765/`.",
    "On an iPad, tap Share › Add to Home Screen for a full-screen desk.",
  ],

  // ---------- Last section ----------
  finalTitle: "Free. For every show.",
  finalText: "No account, no subscription, no ads.",
  finalButton: "Download Laser Desk",

  // ---------- Bottom of the page ----------
  legal: "Laser Desk is an independent project. It is not made by, affiliated with or endorsed by Pangolin Laser Systems. Pangolin and BEYOND are trademarks of Pangolin Laser Systems, Inc.",
  copyright: "© 2026 Laser Desk",
  creditsLink: "Credits",

};
