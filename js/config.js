/* =====================================================================
   💖  YAHI EK FILE HAI JISME Aap SAB KUCH BADAL SAKTE HO  💖
   ---------------------------------------------------------------------
   - Naam, letter, quiz, coupons, tasks, captions... sab yahin se change hota hai.
   - {her}  = uska naam (herName)      {you} = tumhara naam (yourName)
   - Text ke andar double quote (") use karna ho to \" likho, ya single quote (') use karo.
   - Har line ke end me comma (,) lagana mat bhoolna.
   - Images ka naam change karna ho to bas yahan path badal do.
   ===================================================================== */

window.CONFIG = {

  /* 🎨 THEME: "pink" | "night" | "scrapbook" | "rosegold"
     (Website ke upar 🎨 button se bhi badal sakte ho, par asli default yahan set hota hai) */
  theme: "pink",
  // her : "Monika",
  herName: "Moni ",              // ✏️ Uska naam ya pyaar wala nickname
  yourName: "your love",     // ✏️ Tumhara naam (page ke end me "Made with 💖 by ..." aayega)
  pageTitle: "Happy Birthday {her} 💖",

  /* Pehli baar kholne par jo "tap to open" screen aati hai */
  welcome: {
    title: "Ik surprise , to make your birthday special 🎁",
    text: "enjoy this with volume 💕",
    button: "Open karo 💝"
  },

  /* 🏠 Home page */
  home: {
    small: "Happy Birthday Monika",
    lines: [
      // "Aaj ka din sirf Aapka hai 👑",
      "My faveroute day of the year ❤️",
      " 💖",
      "Chalo, start karte hain  ✨"
    ],
    startButton: "Surprise shuru karo 🎉"
  },

  /* 🎵 Music (optional): audio/music.mp3 naam se apna gaana daal do. Na ho to button apne aap chhup jaata hai */
  music: { file: "audio/music.mp3" },

  /* true = photo na mile to placeholder par file ka naam dikhega (testing ke liye helpful).
     Deploy se pehle sab photos daal do ya isko false kar do. */
  showPlaceholderHints: true,

  /* 📸 IMAGES  (sab "images" folder me rakho)
     hero.jpg     -> Home, Cake, Letter
     together.jpg -> Letter, Surprises
     photo1..8    -> Memories gallery (+ photo1-4 Timeline, photo1-6 Memory Match game)  */
  images: {
    hero: "images/hero.jfif",
    together: "images/together.jpg",
    gallery: [
      { src: "images/photo1.jpg", caption: "can't forget jab Aapko pahali bar dekha" },
      { src: "images/photo2.jpg", caption: "Wo day jab sab shuru hua 💫" },
      { src: "images/photo3.jpg", caption: "🥹all Thanks to your family, ki unhone aapke liye mujhe chuna. 🙏 💍 ❤️" },
      { src: "images/photo4.jpg", caption: "Aapki cute si smile, i will try ki ye hamesha bani rahe 🤭 " },
      { src: "images/photo5.jpg", caption: "meri Real-Life Fairytale Princess 🫶 🥰 " },
      { src: "images/photo6.jpg", caption: "I think my phone deserves compensation for overheating  🔥🔥🔥" },
      { src: "images/photo7.jpg", caption: "Aapka mera vo pahle touch 😍  " },
      { src: "images/photo8.jpg", caption: "one of the most memorable ,AAke sath bitaya vo first moment, it was a real start of our relationship 💕 🌸" }
    ]
  },

  // /* 🧵 Hamari kahani (Memories -> Story). Jitne chaho utne add/remove karo */ 
    // timeline: [
    //   { date: "when i see you first time.",  title: "the first impression",  img: "images/photo1.jpg",
    //     text: "✏️ this was the pic , i see you first and can't believ on my eyes. muje yakin nahi that ki hamari bat itne aage badh jayegi" },
    //   { date: "Wo pehli baat",            title: "Dil ki baat",    img: "images/photo2.jpg",
    //     text: "✏️have you remember this day , ghar valo ne suddenly hamara ye mulakat fix ki . is unplannded meet ke bare me main jitna explain karu kam hi lagta hain . Aap is din pahali bar dekhna bhi ik dream hi lag  rha tha , jab tak Aap bat nahi hui " },
    //   { date: "A big thanks to all of these.",        title: "A big thanks to all of these.",  img: "images/photo3.jpg",
    //     text: "meri family ke alava ik big thanks to your family members , jinki decision se Aap meri life me as life partner ban kar aaye " },
    //   { date: "Smile war",                  title: "",  img: "images/photo4.jpg",
    //     text: "✏️i thought these are  the old lines from every sayar , but now i can related ki kisi ik person ki smile hmari life me kis lavel tak sukun dee sakti hain " }
    // ],
timeline: [
  {
    date: "The day I first saw you",
    title: "The First Impression",
    img: "images/photo1.jpg",
    text: "I still can't believe this was the picture where I saw you for the very first time. Us waqt mujhe zara bhi yakeen nahi tha ki hamari baat itni aage badh jayegi. ❤️"
  },
  {
    date: "pehli mulaqat",
    title: "A Dream Come True",
    img: "images/photo2.jpg",
    text: "Do you remember this day? Ghar walon ne suddenly hamari yeh mulaqat fix kar di thi. Is unexpected meeting ke baare mein jitna bhi explain karun, shayad kam hi lagega. Aapko pehli baar saamne dekhna kisi dream se kam nahi lag raha tha…  jab tak aapse baat nahi hui 🥹💕"
  },
  {
    date: "A heartfelt thank you",
    title: "The People Behind Our Story",
    img: "images/photo3.jpg",
    text: "Meri family ke alawa, a big thank you to your family too. Unke ek decision ki wajah se aap meri life mein meri life partner bankar aaye. Maybe they knew all along that we were meant to be each other's better half. "
  },
  {
    date: "The Smile War",
    title: "Your Smile, My Sukoon",
    img: "images/photo4.jpg",
    text: "Pehle mujhe lagta tha ki yeh sab shayaron ki bas likhi hui lines hain. But now I can actually relate ki kisi ek insaan ki smile aapki life mein itna sukoon la sakti hai. Ab samajh aaya ki kisi ki smile ko dekhkar bhi dil itna khush kaise ho sakta hai. 😊🌸"
  }
  ],
  /* 🎂 Cake page */
  cake: {
    candles: 5,
    title: "Wish karo, {her} 🎂",
    hint: "Candles ko tap karo, ya neeche wala button dabao",
    finalMessage: "Happy Birthday my love! 🎉 Jo bhi wish ki hai, wo zaroor poori hogi — aur agar uss wish me main hoon, to aur bhi jaldi 😘"
  },

  /* 💌 LOVE LETTER — ✏️ YAHAN APNA LETTER LIKHO ✏️
     Har paragraph alag "..." me, aur beech me comma. Paragraph ke andar nayi line ke liye \n likho. */
  letter: {
    title: "Aapke naam ek chitthi 💌",
    hint: "Envelope ko tap karo 💖",
    heading: "Meri sizuka ,{her},",
  paragraphs: [
    "Aaj aapka birthday hai, and I just want to tell you how special you are to me. Kabhi kabhi sochta hoon ki meri life mein aapka aana kitni beautiful baat hai. I never imagined ki koi insaan meri life mein aakar itni saari cheezein badal sakta hai. Aap sirf meri life partner nahi, balki meri happiness, mera sukoon aur meri favourite person ho. ❤️",

    "You know what? You are the only medicine to my overthinking. Jab mera mind unnecessary cheezon mein uljha hota hai, aapse baat karke sab kuch better lagne lagta hai. Aapki ek smile, ek message ya bas aapka saath mere liye kaafi hota hai. I love the way you care for me, understand me and make even ordinary days feel special. 🥹💕",

    "I know ki hum dono ke har decision ke peeche kuch na kuch reason tha. And honestly, I believe ki aapke liye gaye decisions bhi is relationship ko aur strong aur better banane ke liye zaroori the. Maybe har decision us waqt easy nahi raha hoga, but I want you to know ki please kabhi bhi unhe lekar regret mat karna. I don't want either of us to look back and feel bad about the choices we made. Jo bhi hua, usse seekhkar let's make our bond even stronger. I want us to keep understanding each other, supporting each other and choosing each other, no matter what. ❤️",

    "I don't promise ki life hamesha perfect hogi, but I promise ki har situation mein aapka saath duga . I want to make countless memories with you, celebrate every little happiness, fight over silly things, make up, laugh together and grow old together. Bas ek wish hai ki humari story mein pyaar, trust aur understanding hamesha bani rahe. 💍",

    "Happy Birthday, meri Moni! Thank you for being you, for coming into my life and for making it so much more beautiful. I hope aapki life ki har khushi aapko mile, because you deserve all the happiness in this world. I love you, aaj bhi, kal bhi aur hamesha. 💖"
 
  ],
    signoff: "Your Love,"
  },


  reasons: [
    "Your smile meri day ka sabse favourite part hai. 🥹❤️",

    "Aapse milne ke baad meri oxytocin levels ne bhi finally comeback kar liya. 😂🦋",

    "Aapki awaaz ya ek glimpse bhi mere stress ko instantly low kar deta hai.🌸",

    "Aapka gussa, cute se nakhre aur childish behaviour… honestly, I love all of it. 😘",

    "Aapke saath even the simplest moments feel like the best memories. 🤍",

    "Aapki presence mein overthinking kam aur smiling zyada hoti hai. 🫶",

    "I love how we can be silly, childish and completely ourselves together. 🤭",

    "Aapke saath future ke har little dream ko reality banta dekhna chahta hoon. 💍",

    "Aapko Good Night kehne se lekar Good Morning bolne tak, the wait always feels too long. 🥹❤️",

    "Some things don't need to be said aloud… Aap bas samajh jaana. ilu 🤫❤️"
  ],

  /* 🧠 Love Quiz — ✏️ Apne hisaab se sawaal badlo (answer = sahi option ka number, 0 se shuru) */
  quiz: [
    {
      q: "Meri overthinking ka sabse best ilaaj kya hai?",
      options: [
        "Sleeping pills 💊",
        "Headache medicine 💊",
        "Ignoring everything 🙄",
        "Aake saath din mein 3 baar time spend karna ❤️"
      ],
      answer: 3,
      right: "Doctor sahiba, aap hi meri permanent medicine ho! 😘",
      wrong: "Galat! Meri prescription mein sirf Aap ho 😂❤️"
    },
    {
      q: "Jab main stress mein hota hoon toh mujhe sabse zyada kya chahiye hota hai?",
      options: [
        "Akele rehna",
        "Kisi se baat na karna",
        "Aapka saath  ❤️",
        "Bas 8 ghante ki neend"
      ],
      answer: 2,
      right: "Exactly! YOU come , stress Out",
      wrong: "you know , but jaan buj kar nahi chuna na vo option"
    },
    {
      q: "Jab maine Aapko pehli baar dekha tha, mere mann mein kya doubts aaye the?",
      options: [
        "Kya ye sach mein mujhe pasand karti hai?",
        "Kya ye sach mein itni beautiful hai?",
        "Kya ye sach mein itni innocent hai?",
        "Upar ke teeno! 😂❤️"
      ],
      answer: 3,
      right: "Haha! Bilkul sahi. Aur dekho, aaj bhi teeno questions ke answers YES hain! ❤️",
      wrong: "Teeno doubts the madam! Aur teeno ka answer YES nikla 😂"
    },
    {
      q: "Meri sabse badi weakness kya hai?",
      options: [
        "Food 🍕",
        "Sleep 😴",
        "game 🤯",
        "Aaki smile ❤️"
      ],
      answer: 3,
      right: "Caught me! Aapki smile ke aage main haar jaata hoon 😍",
      wrong: "Itni obvious weakness bhi nahi pata? 😂"
    },
    {
      q: "Mera mood instantly kaise theek ho sakta hai?",
      options: [
        "Favourite food khilakar",
        "Ek long drive par lekar",
        "aapk ki ek pyaari si hug se",
        "Upar ke teeno"
      ],
      answer: 3,
      right: "Exactly! Aapka saath har problem chhoti lagti hai ❤️",
      wrong: "Ek baar hug dekar try toh karo, answer khud mil jayega 🤗"
    },
    {
      q: "Agar main Aapse naraz ho jaun toh mujhe kaise manana chahiye?",
      options: [
        "Sorry bolkar",
        "chup raha kar 😘",
        "Tight hug dekar",
        "belan se 😂"
      ],
      answer: 2,
      right: "Smart girl! You know the secret formula ❤️",
      wrong: "Madam, thoda pyaar aur lagao! 😂"
    },
    {
      q: "Main Aapki kaunsi cheez sabse zyada notice karta hoon?",
      options: [
        "Aapki eyes 👀",
        "Aapki smile 😊",
        "Aapka cute behaviour",
        "all things ❤️"
      ],
      answer: 3,
      right: "Because I notice everything about my favourite person! ❤️",
      wrong: "Main toh Aapki har chhoti baat notice karta hoon 🙈"
    },
    {
      q: "Agar mujhe Aapke saath poora ek din mil jaaye toh main kya choose karunga?",
      options: [
        "Movie date 🎬",
        "Long drive 🚗",
        "Candlelight dinner 🕯️",
        "all things but not without you"
      ],
      answer: 3,
      right: "Exactly! Place doesn't matter, as long as you're with me. 🥹",
      wrong: "Mujhe activity nahi, Aapka saath chahiye ❤️"
    },
    {
      q: "Meri life mein Aapki sabse special jagah kya hai?",
      options: [
        "My best friend",
        "My happiness",
        "My peace",
        "My favourite person and my forever home ❤️"
      ],
      answer: 3,
      right: "And that's exactly what you are to me. My today and all my tomorrows! ❤️",
      wrong: "Ek baar phir socho... Aap mere liye kitni special ho 🥹"
    }
  ],
  /* Quiz ke end me score ke hisaab se message */
  results: [
    { min: 0, text: "Koi baat nahi, mere paas poori zindagi hai Aapko apni baatein batane ke liye 😘" },
    { min: 3, text: "Not bad! Thoda aur practice, phir Aap meri 'Mind Reader' ban jaogi 😄" },
    { min: 5, text: "100%! Aap mujhe mujhse zyada jaanti ho 👑💖" }
  ],

  /* 🔍 Love Meter ke funny results */
  meter: [
    { pct: "999%", text: "Scanner hang ho gaya! Itna pyaar handle nahi hua 💥" },
    { pct: "∞%",   text: "Math ke rules tut gaye, pyaar infinity cross kar gaya 🚀" },
    { pct: "1000%", text: "Error: 100% se zyada pyaar mila. Please doosra scanner laao 😂" }
  ],

  /* ❓ "Will you..." sawaal (Surprises). "Nahi" button bhaagta rehta hai 😜 */
  willYou: {
    question: "{her}, kya Aap bhi ese hi carring rahogi? 🥺",
    yes: "Haan, hamesha! 💖",
    no: "Nahi",
    noTexts: ["Nahi", "Pakka? 🥺", "Soch lo ek baar aur", "Dil toot jayega 💔", "Please? 🥹", "Ye button kaam nahi karta 😜", "Arre pakdo mujhe! 🏃", "Last chance!", "Chalo ab haan bol do 😘"],
    finalTitle: "Yayyy! Mujhe pata tha! 🥰",
    finalText: "now in document you are mine , no return policy 😜💖"
  },

  /* 🎟️ Scratch cards — scratch karne par ye messages nikalte hain */
  scratch: [
      "Plot twist: Meri har favourite story mein Aap hi hoti hain. 💖",

      "Aaj ek extra tight hug pending hai… interest ke saath! 🤗",

      "Aapki ek smile ke badle, meri taraf se unlimited ice-cream. 🍦",

      "Breaking news: Someone is thinking about you right now… guess who? 😉",

      "Aapke saath ek aur beautiful memory banana abhi baaki hai. 🌸",

      "Secret revealed: My heart has already picked its forever favourite. ❤️"
  ],

  /* ✅ Tasks (Surprises -> Tasks). Sab complete karne par final surprise khulta hai */
  tasks: [
    "Apni pyaari si selfie khinch kar mujhe bhejo 🤳",
    "Mujhe ek voice note me 'I love you' bolo 🎙️",
    "give me a task , jo app chahte ho ki muje apke lie karna chahie aj specially",
    "tell me what you do not like in me and need to be change 😊",
    "have a lunch or dinner with me ,lets order jo tumhe jyada pasand ho ",
    "Mujhe batao: aaj Aapko sabse zyada kya pasand aaya? 💬"
  ],
  finalSurprise: {
    title: "🎁 Final Surprise!",
    text: "✏️ Chalo, jaldi milte hain aur celebrate karte hain! 💖"
  },

  /* 🎁 Love coupons — ✏️ Apne promises likho jo wo redeem kar sake */
  coupons: [

    { emoji: "🍕", title: "Dinner Date",  text: "Aapki pasand ki jagah, aapka favourite menu. ❤️" },
    { emoji: "🎬", title: "Movie Night",  text: "Jab bhi aapka mann ho, movie meri taraf se. 🍿" },
    { emoji: "🚗", title: "Long Drive",  text: "Jahan bhi aap mere saath jaana chahein. 🌸" },
    { emoji: "🌟", title: "A Wish",  text: "Jo mere bas mein ho aur jo aap mujhse chahein. 😌" },
    { emoji: "🤗", title: "A Big Hug",  text: "Kabhi bhi, kahin bhi. Bas maang lijiye. ❤️" },
    { emoji: "🤞", title: "A Promise",  text: "Any promises jo App mujse chaho , just ask. 💕" },
  ],

  /* ✨ Bonus: compliment button */
  compliments: [
    "aapki smile se duniya roshan hai ☀️",
    "Aap bahut bahut bahut cute ho 🥰",
    "time ke bad apke liye effert normal lage but love and respect will remain consistent ",
    "Aap life ka sabse best decision ho 💖",
    "Losing interest in every other girl Aap se milne ke bad swear, it's real . 🌹",
    "Aaj Aap aur bhi pyaari lag rahi ho (waise roz lagti ho) 😘"
  ],
  /* ✨ Bonus: "Open when..." cards */
  openWhen: [

    { label: "angry with me? 😤",            text: "✏️ I may make mistakes, but I'd never do anything to hurt you, cheat on you or break your trust.  " },
    { label: "Jab udaas ho 😔", text: "Though you are very strong , but remember, I'm always here to listen. 🤗❤️" },
    { label: "Jab neend na aaye 🌙",         text: "✏️ Soch lo, main bhi Aap ke bare me  soch raha hoon. 😴" },
    { label: "Jab yaad aaye 🥺",       text: "✏️ Aankhein band karo, ek gehri saans lo. Main aapke pass me hi to hoon 💖" }
  ],

  /* Peeche udte hue emojis */
  floaters: ["💖", "✨", "🌸", "💕", "🦋", "💗"]
};
