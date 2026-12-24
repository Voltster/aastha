/* =========================================================================
   config.js  ·  "Your Name in Lights"  ·  Birthday-Website V3
   -------------------------------------------------------------------------
   EVERYTHING you can change lives in this one file: her name, your photos,
   the song, your message and every word on the screen. You never need to
   touch any other file.

   How to edit safely (no coding needed):
   1. Change only the words between the quote marks "like this".
      Apostrophes are fine inside them:  "I'm here"  works.
   2. Keep the commas at the ends of lines exactly where they are.
   3. Your message (part 7) sits between two backticks  `  ...  `
      Type it line by line. Leave ONE empty line to start a new card.
      Never type a backtick inside it.
   4. Save, then open  index.html?preview  in your browser. It skips the
      countdown and lists "rehearsal notes" if anything needs fixing.
   5. Lines that start with // are notes for you. The page ignores them.
   ========================================================================= */
window.BDAY_CONFIG = {

  /* ---------- 1. Who it's for --------------------------------------------- */
  name: "Aastha",        // her name, the way you'd write it in a sentence
  nickname: "Aastha",    // what you call her. "" = use her name instead
  lights: "AASTHA ♥",    // what the sign spells at the big moment.
                         // "" = her name. Up to 20 letters; spaces allowed.
                         // Examples: "AASTHA", "HBD AASTHA". Two words can wrap to two lines.
  portrait: "assets/images/WhatsApp Image 2026-12-24 at 11.02.51.jpeg",   // her picture for the scrapbook title page. "" = none

  /* ---------- 2. Who it's from -------------------------------------------- */
  from: "Rohit",         // your name (e.g. "Rohit"). "" = your name is never shown anywhere
  replyLink: "",         // optional: a link she can tap at the very end to message you,
                         // e.g. "https://wa.me/91XXXXXXXXXX". "" = no button

  /* ---------- 3. Dates and clocks ----------------------------------------- */
  birthdayDate: "",      // optional, written "YYYY-MM-DD", e.g. "2026-12-01".
                         // Before midnight of that day the page stays locked and shows
                         // a countdown. "" = never locked.
                         // Testing? Open index.html?preview to skip the lock.
  locale: "en-US",       // how dates are written: "en-US", "en-GB", "id-ID", ...
  clock: "12h",          // "12h" shows 12:03 AM, "24h" shows 00:03

  /* ---------- 4. The cake -------------------------------------------------- */
  age: null,             // optional. A number like 24 puts number candles "2" and "4"
                         // on the cake. null = plain candles instead
  candles: 5,            // how many plain candles when age is null (1 to 9)

  /* ---------- 5. Photos (1 to 12, any shape) ------------------------------- */
  // The scrapbook shows each photo whole. Leave "caption" empty to omit it.
  // The cover crops photos 3 and 6 into prints, falling back to 1 and 2.
  // When reordering them, update ui.dark.leftNote and ui.dark.rightNote too.
  // For a new photo, copy a row and change the file name, caption and music.
  // To remove a photo, delete its line.
  photos: [
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.00.49.jpeg", caption: "Still don’t know how you make every room stop and look.", music: "assets/audio/Dilruba Dilnasheen.mp3" },
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.00.50.jpeg", caption: "Brighter than every sparkler and diya put together.", music: "assets/audio/aaye_ho_meri_zindagi.mp3" },
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.01.32.jpeg", caption: "Effortlessly graceful — even when you don’t notice the camera.", music: "assets/audio/ek_dilruba.mp3" },
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.01.32 (1).jpeg", caption: "So much warmth and love in one single frame.", music: "assets/audio/meri_mehbuba.mp3" },
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.02.52.jpeg", caption: "Misty hills, green roads, and my favourite view right in front.", music: "assets/audio/tera_hone_laga_hun.mp3" },
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.02.51.jpeg", caption: "Double thumbs up for this smile every single time.", music: "assets/audio/romantic_h.mp3" },
    { src: "assets/images/WhatsApp Image 2026-12-24 at 11.02.51 (1).jpeg", caption: "And proof you still look cute fast asleep on a train.", music: "assets/audio/saiyaara.mp3" }
  ],

  /* ---------- 6. Music ----------------------------------------------------- */
  music: {
    src: "assets/audio/tera_hone_laga_hun.mp3",   // main song (record player, cake wish). "" = no music
    celebrationSrc: "assets/audio/hbd.mp3",       // plays right when she blows out the candles!
    volume: 0.9,                                  // 0 (silent) to 1 (full)
    // At the big moment (after blowing out the candles) hbd.mp3 plays and her
    // name lights up right on the beat. These three numbers fit hbd.mp3.
    nameAt: 50.36,                 // the second where hbd.mp3 sings the name
    beat: 0.673,                   // seconds per beat (89 beats a minute)
    songLength: 77.45              // how long hbd.mp3 is, in seconds
  },

  /* ---------- 7. Your message ---------------------------------------------- */
  // One line here = one line on a card. An EMPTY line starts the next card.
  // Up to 5 lines fit on a card; a longer card is split into smaller cards for you.
  // No empty lines at all? Then the lines are grouped into cards of about 3.
  // Every word is shown exactly as you type it.
  message: `
Aastha, I tried to pick
just one favourite photo of you.

Then I saw the one with the lights.
And the one in the hills.
And yes, even the one
where you fell asleep on the train.

So you get all of them.

Of all the days in the year,
this one is purely yours—
made for warmth, laughter,
and everything you love.

I put together this little room
full of lights, music, and memories—
a tiny piece of how special
you are to me.

Thank you for every laugh,
every late-night conversation,
and the effortless way you make
ordinary days feel brighter.

I hope this new year brings you
calm mornings, wild dreams,
and the courage to chase
every single thing your heart wants.

Never forget how bright you are,
how deeply you're appreciated,
and how lucky the world is
to have you in it.

That smile and two thumbs up?
I hope this year gives you
a hundred more reasons
to do exactly that.

Happy birthday, Aastha ♥
Make a wish, take your time,
and let this year be your favourite one yet.
`,

  /* ---------- 8. Analytics (optional) -------------------------------------- */
  googleAnalyticsId: "",   // "" = no tracking script is loaded at all

  /* ---------- 9. Every word on the screen ---------------------------------- */
  // Reword or translate anything below. Words in {curly braces} are filled in
  // for you, so keep them as they are:
  //   {name} {nickname} {from} {lights} {age} {time} {date} {n} {total}
  // A line that uses {from} is simply not shown while "from" (part 2) is "".
  ui: {
    meta: {
      title: "Happy birthday, {name}"                     // the browser tab
    },
    chrome: {                                             // the thin bar at the top
      slate: "Page {n} of {total}",
      soundHint: "(Sound on, if you can)",
      pauseMusic: "Pause music",
      playMusic: "Play music"
    },
    countdown: {                                          // only if birthdayDate is in the future
      slug: "INT. A DARK ROOM — NOT YET",
      lead: "Not yet, {nickname}.",
      line: "This room opens at midnight on your birthday.",
      oneDay: "{n} DAY",                                  // shown before the clock: 1 DAY 03:14:09
      manyDays: "{n} DAYS",                               // 2 DAYS 03:14:09
      hint: "(Leave this open. It starts by itself.)",
      timerLabel: "Time left until midnight"              // read aloud by screen readers
    },
    dark: {                                               // scene 1: blank dark room -> scrapbook cover
      cordLabel: "Pull for the lights",
      cordAria: "Pull the cord to turn on the lights",
      cordHint: "(A tap works too.)",
      slug: "24 December 2026",
      greeting: "Happy Birthday,",
      line: "Seven little memories, one big wish for you.",
      leftNote: "so graceful",
      rightNote: "that smile!",
      playRecord: "Open your surprise",
      soundHint: "Best with sound on"
    },
    record: {                                             // scene 2: the record player
      title: "A song for {nickname}",
      playing: "I picked a song for each photo, too.",
      blocked: "(No sound? Tap Play music, up top.)",
      missing: "(The record’s quiet tonight. The show goes on.)",
      projectorOn: "Open the scrapbook"
    },
    projector: {                                          // scene 3: the photos
      starring: "My favourite person",
      portraitAlt: "{name}",
      next: "Next memory",
      back: "Back",
      skip: "Skip to the cake",
      counter: "Memory {n} of {total}",
      photoAlt: "Photo {n} of {total}",
      captionHint: "(add a caption in config.js)",        // only seen with ?preview
      bringCake: "Bring out the cake"
    },
    cake: {                                               // scene 4: candles and the wish
      enter: "(Candles first. Then a wish.)",
      strike: "Strike a match",
      strikeHint: "(Tap it, or swipe the match along the box.)",
      light: "Light the candles",
      lightHint: "(Touch the flame to each wick, or tap Light the candles.)",
      counter: "{n} of {total} lit",
      candleAria: "Light candle {n} of {total}",
      wish: "Make a wish. Take your time.",
      hold: "Hold to blow out the candles",
      holdLonger: "Hold it a little longer.",
      useMic: "or blow into your mic",
      micNote: "(Nothing is recorded.)",
      listening: "Blow now. I’m listening.",
      micFailed: "Couldn’t hear you. Hold the label instead."
    },
    peak: {                                               // scene 5: your name in lights
      title: "Happy birthday,",
      wishMade: "(Wish made at {time}. Don’t tell anyone.)",
      openCard: "Open your card",
      encore: "Light your name again",
      sr: "Happy birthday, {name}. Your name is in lights.",
      srCustom: "Happy birthday, {name}. The sign says {lights}."
    },
    card: {                                               // scene 6: the cue cards
      next: "Next card",
      back: "Back",
      counter: "{n} / {total}",
      cardLabel: "Card {n} of {total}",
      lightsOff: "One last light",
      readAll: "Read the whole letter"
    },
    letter: {                                             // the whole message on one page
      heading: "For {nickname}",
      stamp: "({date} · {time})",
      signoff: "— {from}",
      save: "Save it as a picture",
      saved: "(Saved. Look in your downloads.)",
      savedIos: "(Press and hold the picture to keep it.)",
      close: "Close",
      fileName: "a-letter-for-{name}"
    },
    curtain: {                                            // scene 7: one light stays on
      direction: "I’ll leave this little light on for you.",
      title: "Happy birthday, {name}.",
      playbill: "You made a wish · {date} · {time}",
      credit: "Lights, music and words by {from}.",
      replay: "Open it again",
      relight: "Relight the candles",
      reply: "Write back to {from}",
      replyNoName: "Write back",
      secretOpen: "One last surprise",
      secretLabel: "P.S. — FOR {nickname}",
      secretTitle: "There’s one more thing…",
      secretNote: "Text me \"ready\" when you see this. The rest of your surprise is waiting for you. ♥",
      secretClose: "Close"
    },
    rehearsal: {                                          // notes for YOU, only with ?preview
      heading: "REHEARSAL NOTES",
      start: "(Tap anywhere to start the show.)",
      roll: "(Rehearsal: {scene}. Tap anywhere to roll.)",
      photoFailed: "{file} didn’t load, so it’s skipped.",
      tooManyPhotos: "Only the first 12 photos are shown.",
      portraitFailed: "{file} didn’t load. The scrapbook title page shows the name only.",
      musicFailed: "{file} didn’t load. The show runs without music.",
      songSync: "Your song isn’t {seconds} seconds long, so the big moment restarts it from the top.",
      signTrimmed: "The sign fits 20 characters, so it shows “{lights}”.",
      signEmoji: "The sign can’t light up emoji (a heart works), so it shows “{lights}”.",
      signSmall: "On phones the sign comes out small. A shorter word, or two words, reads bigger.",
      dateInvalid: "birthdayDate “{value}” isn’t a date like 2026-12-01, so there’s no countdown.",
      cardSplit: "A card had more than 5 lines, so it was split to fit.",
      replyRefused: "replyLink should start with https://, so the Write back button is hidden.",
      missingText: "Some words are missing in config.js: {key}.",
      unknownWord: "{key} has {word}, which the page doesn’t know, so it’s left out. Check the spelling."
    }
  }
};
