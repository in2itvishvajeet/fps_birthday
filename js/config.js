/* =====================================================================
   💖  YAHI EK FILE HAI JISME TUM SAB KUCH BADAL SAKTE HO  💖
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
    title: "Ek chhota sa surprise hai tumhare liye 🎁",
    text: "Phone ka volume on kar lo, {her} 💕",
    button: "Open karo 💝"
  },

  /* 🏠 Home page */
  home: {
    small: "Happy Birthday Monika",
    lines: [
      // "Aaj ka din sirf tumhara hai 👑",
      "My faveroute day of the ❤️",
      " 💖",
      "Chalo, ek chhota sa surprise dekhte hain ✨"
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
      { src: "images/photo1.jpg", caption: "Wo din jab sab shuru hua 💫" },
      { src: "images/photo2.jpg", caption: "Tumhari ye smile 😍" },
      { src: "images/photo3.jpg", caption: "Hamari pehli trip 🚗" },
      { src: "images/photo4.jpg", caption: "Bina wajah ki hasi 🤭" },
      { src: "images/photo5.jpg", caption: "Mera favourite pal 💕" },
      { src: "images/photo6.jpg", caption: "Tum aur main 🫶" },
      { src: "images/photo7.jpg", caption: "Cutie pie 🥰" },
      { src: "images/photo8.jpg", caption: "Hamesha aise hi hasna 🌸" }
    ]
  },

  /* 🧵 Hamari kahani (Memories -> Story). Jitne chaho utne add/remove karo */
  timeline: [
    { date: "Jab hum pehli baar mile",  title: "Pehli mulaqat",  img: "images/photo1.jpg",
      text: "✏️ Yahan likho ki pehli baar kab aur kahan mile the, aur tumhe kya laga tha." },
    { date: "Wo pehli baat",            title: "Dil ki baat",    img: "images/photo2.jpg",
      text: "✏️ Wo din jab tumne pehli baar mera dil jeet liya." },
    { date: "Hamari pehli trip",        title: "Saath ghoomna",  img: "images/photo3.jpg",
      text: "✏️ Koi yaadgaar trip, date ya funny incident likho." },
    { date: "Aaj tak",                  title: "Aur ab bhi...",  img: "images/photo4.jpg",
      text: "✏️ Aaj bhi tum mere liye utni hi special ho, balki usse bhi zyada." }
  ],

  /* 🎂 Cake page */
  cake: {
    candles: 5,
    title: "Wish karo, {her} 🎂",
    hint: "Candles ko tap karo, ya neeche wala button dabao",
    finalMessage: "Happy Birthday meri jaan! 🎉 Jo bhi wish ki hai, wo zaroor poori hogi — aur agar uss wish me main hoon, to aur bhi jaldi 😘"
  },

  /* 💌 LOVE LETTER — ✏️ YAHAN APNA LETTER LIKHO ✏️
     Har paragraph alag "..." me, aur beech me comma. Paragraph ke andar nayi line ke liye \n likho. */
  letter: {
    title: "Tumhare naam ek chitthi 💌",
    hint: "Envelope ko tap karo 💖",
    heading: "Meri pyaari {her},",
    paragraphs: [
      "✏️ Yahan apna pehla paragraph likho. Jaise: aaj tumhara birthday hai aur main tumhe batana chahta hoon ki tum meri life me kitni special ho.",
      "✏️ Dusra paragraph: wo cheezein jo tumhari mujhe sabse zyada pasand hain, wo yaadein jo kabhi nahi bhoolunga.",
      "✏️ Teesra paragraph: aage ke liye tumse kiye gaye promises, sapne, aur dher saara pyaar.",
      "Happy Birthday, meri jaan. I love you, hamesha aur humesha. 💖"
    ],
    signoff: "Hamesha sirf tumhara,"
  },

  /* 💝 Reasons I love you (Memories -> Reasons) — tap karne par card palatta hai */
  reasons: [
    "Tumhari hasi meri sabse favourite awaaz hai 😊",
    "Tum mujhe bina bole samajh jaati ho 🥹",
    "Tumhara gussa bhi cute lagta hai (par please zyada mat karna 😜)",
    "Tum mere har bure din ko achha bana deti ho 🌈",
    "Tumhare saath khaana khaana bhi ek celebration hai 🍕",
    "Tumhari care mujhe sabse special feel karwati hai 💕",
    "Tum jaisi ho waisi hi perfect ho ✨",
    "Tumhare saath chup rehna bhi pasand hai 🤍",
    "Tum meri sabse achhi dost bhi ho 🫶",
    "Bas... tum, tum ho 💖"
  ],

  /* 🧠 Love Quiz — ✏️ Apne hisaab se sawaal badlo (answer = sahi option ka number, 0 se shuru) */
  quiz: [
    { q: "Hamari pehli mulaqat kahan hui thi?",
      options: ["Option A", "Option B", "Option C", "Option D"], answer: 0,
      right: "Wah! Meri yaadasht ki topper! 🏆", wrong: "Aww, koi baat nahi. Sahi jawab pehla wala tha 🙈" },
    { q: "Mera favourite colour kaunsa hai?",
      options: ["Pink", "Blue", "Black", "Green"], answer: 1,
      right: "Perfect! Tum to mujhe jaanti ho 😍", wrong: "Hmm... aaj ki sazaa: ek hug 🤗" },
    { q: "Main tumhe pyaar se kya bulata hoon?",
      options: ["Jaanu", "Babu", "Cutie", "Bhoot"], answer: 0,
      right: "Bilkul sahi, meri jaan! 💖", wrong: "Oye! Itni jaldi bhool gayi? 😤" },
    { q: "Hamari favourite date kaunsi hai?",
      options: ["Movie", "Long drive", "Dinner", "Ice-cream"], answer: 2,
      right: "Yesss! Wo din best tha 🍽️", wrong: "Galat! Par chalo, phir se ek date plan karte hain 😉" },
    { q: "Duniya ki sabse pyaari ladki kaun hai?",
      options: ["Tum", "Tum hi", "Sirf tum", "Upar ke teeno"], answer: 3,
      right: "Correct! Is sawaal me galat jawab hai hi nahi 😌", wrong: "Ye to hona hi nahi chahiye tha 😂" }
  ],
  /* Quiz ke end me score ke hisaab se message */
  results: [
    { min: 0, text: "Koi baat nahi, mere paas poori zindagi hai tumhe apni baatein batane ke liye 😘" },
    { min: 3, text: "Not bad! Thoda aur practice, phir tum meri 'Mind Reader' ban jaogi 😄" },
    { min: 5, text: "100%! Tum mujhe mujhse zyada jaanti ho 👑💖" }
  ],

  /* 🔍 Love Meter ke funny results */
  meter: [
    { pct: "999%", text: "Scanner hang ho gaya! Itna pyaar handle nahi hua 💥" },
    { pct: "∞%",   text: "Math ke rules tut gaye, pyaar infinity cross kar gaya 🚀" },
    { pct: "1000%", text: "Error: 100% se zyada pyaar mila. Please doosra scanner laao 😂" }
  ],

  /* ❓ "Will you..." sawaal (Surprises). "Nahi" button bhaagta rehta hai 😜 */
  willYou: {
    question: "{her}, kya tum hamesha meri rahogi? 🥺",
    yes: "Haan, hamesha! 💖",
    no: "Nahi",
    noTexts: ["Nahi", "Pakka? 🥺", "Soch lo ek baar aur", "Dil toot jayega 💔", "Please? 🥹", "Ye button kaam nahi karta 😜", "Arre pakdo mujhe! 🏃", "Last chance!", "Chalo ab haan bol do 😘"],
    finalTitle: "Yayyy! Mujhe pata tha! 🥰",
    finalText: "Ab tum meri ho gayi hamesha ke liye. No takraar, no return policy 😜💖"
  },

  /* 🎟️ Scratch cards — scratch karne par ye messages nikalte hain */
  scratch: [
    "Tum meri favourite insaan ho 💖",
    "Aaj ek bada sa hug due hai 🤗",
    "Aaj ki saari ice-cream meri taraf se 🍦",
    "Tumhari smile = mera din ban gaya ☀️",
    "Next date: tumhari pasand ki jagah 🍽️",
    "Surprise: main tumse bahut pyaar karta hoon 😘"
  ],

  /* ✅ Tasks (Surprises -> Tasks). Sab complete karne par final surprise khulta hai */
  tasks: [
    "Apni sabse pyaari selfie khinch kar mujhe bhejo 🤳",
    "Mujhe ek voice note me 'I love you' bolo 🎙️",
    "Ek flying kiss do (hawa me 😘)",
    "Teen baar muskurao, abhi! 😊",
    "Ek glass paani piyo (apna dhyan rakho!) 💧",
    "Mujhe batao: aaj tumhe sabse zyada kya pasand aaya? 💬"
  ],
  finalSurprise: {
    title: "🎁 Final Surprise!",
    text: "✏️ Yahan wo baat likho jo tum sabse end me kehna chahte ho. Jaise: Is website se zyada tumhe pyaar karta hoon. Chalo, jaldi milte hain aur celebrate karte hain! 💖"
  },

  /* 🎁 Love coupons — ✏️ Apne promises likho jo wo redeem kar sake */
  coupons: [
    { emoji: "🤗", title: "Ek Lamba Hug",        text: "Kabhi bhi, kahin bhi. Bas maang lena." },
    { emoji: "🍕", title: "Dinner Date",          text: "Tumhari pasand ki jagah, tumhara menu." },
    { emoji: "🎬", title: "Movie Night",          text: "Jo picture tum chaho, popcorn mere taraf se." },
    { emoji: "🙏", title: "Ek Galti Maaf",        text: "Ek baar mujhse galti ho jaye to bina bahas ke maaf." },
    { emoji: "💆", title: "Head Massage",         text: "Tumhare thake hue din ke liye 😌" },
    { emoji: "🛍️", title: "Shopping Trip",        text: "Main bag uthaunga, tum bas khush raho." }
  ],

  /* ✨ Bonus: compliment button */
  compliments: [
    "Tumhari smile se duniya roshan hai ☀️",
    "Tum bahut bahut bahut cute ho 🥰",
    "Tumhari hasi sunne ke liye main kuch bhi karunga 😂",
    "Tum meri sabse achhi decision ho 💖",
    "Tum jaisi koi nahi, na hogi 🌹",
    "Aaj tum aur bhi pyaari lag rahi ho (waise roz lagti ho) 😘"
  ],
  /* ✨ Bonus: "Open when..." cards */
  openWhen: [
    { label: "Jab mujhe yaad aaye 🥺",       text: "✏️ Aankhein band karo, ek gehri saans lo. Main aapke dil me hi to hoon 💖" },
    { label: "Jab gussa aaye 😤",            text: "✏️ Pehle ek chocolate khao. Phir mujhe call karo. Main sunne ke liye hoon 🍫" },
    { label: "Jab udaas ho 😔",              text: "✏️ Tum bahut strong ho aur main hamesha tumhare saath hoon 🤗" },
    { label: "Jab neend na aaye 🌙",         text: "✏️ Soch lo, main bhi tumhi ko soch raha hoon. Good night, meri jaan 😴" }
  ],

  /* Peeche udte hue emojis */
  floaters: ["💖", "✨", "🌸", "💕", "🦋", "💗"]
};
