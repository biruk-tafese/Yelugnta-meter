// app/data/scenarios.ts
import { ChoiceScenario } from './types';

export const SCENARIOS: ChoiceScenario[] = [
  // ==========================================
  // 🍔 CATEGORY: FOOD (ምግብ እና ማህበራዊ መዝናኛዎች)
  // ==========================================
  {
    id: 'f1',
    category: 'food',
    leftOption: { 
      text: 'Roadside Shiro on a plastic table', 
      textAm: 'መንገድ ዳር ላይ በፕላስቲክ ወንበር ሽሮ መብላት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Bole Burger specifically for social media', 
      textAm: 'ለማህበራዊ ሚዲያ ብሎ ቦሌ በርገር ማዘዝ', 
      weight: 20 
    }
  },
  {
    id: 'f2',
    category: 'food',
    leftOption: { 
      text: 'Traditional Buna ceremony with neighborhood elders', 
      textAm: 'ከመንደር ሽማግሌዎች ጋር በባህላዊ ሲኒ ቡና መጠጣት', 
      weight: -10 
    },
    rightOption: { 
      text: 'Long queue for a luxury Macchiato just to network', 
      textAm: 'ሰዎችን ለማግኘት ብሎ ውድ ማኪያቶ ለመግዛት መሰለፍ', 
      weight: 15 
    }
  },
  {
    id: 'f3',
    category: 'food',
    leftOption: { 
      text: 'Packing a home-made lunch box (Sufferer) to the office', 
      textAm: 'ከቤት ስንቅ በዕቃ ይዞ መስሪያ ቤት ምሳ መብላት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Ordering expensive fast food delivery so coworkers do not judge', 
      textAm: 'ባልደረቦቼ እንዳይንቁኝ ብሎ በየቀኑ ውድ ምግብ ማዘዝ', 
      weight: 20 
    }
  },
  {
    id: 'f4',
    category: 'food',
    leftOption: { 
      text: 'Eating raw kitfo at a crowded, local butcher shop', 
      textAm: 'በተጨናነቀ ተራ ስጋ ቤት ቁጭ ብሎ ጥሬ ክትፎ መብላት', 
      weight: -10 
    },
    rightOption: { 
      text: 'Paying triple at a fancy lounge for aesthetics and live band', 
      textAm: 'ባንድ ስላለ ብቻ ለጌጥነት ውድ ላውንጅ ሶስት እጥፍ መክፈል', 
      weight: 15 
    }
  },
  {
    id: 'f5',
    category: 'food',
    leftOption: { 
      text: 'Drinking local draft beer at a plastic table grocery', 
      textAm: 'ሰፈር ግሮሰሪ ውስጥ በፕላስቲክ ወንበር ድራፍት መጠጣት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Buying imported cocktails at an over-priced rooftop bar', 
      textAm: 'ፎቅ ላይ ባለ ውድ ባር ውስጥ የውጭ ኮክቴል ማዘዝ', 
      weight: 20 
    }
  },
  {
    id: 'f6',
    category: 'food',
    leftOption: { 
      text: 'Finishing left-overs from a family dinner at home', 
      textAm: 'ማታ ከቤት የተረፈውን ትናንትና ምግብ አሙቆ መብላት', 
      weight: -20 
    },
    rightOption: { 
      text: 'Going to an international buffet brunch to look successful', 
      textAm: 'የተሳካለት ሰው ለመምሰል ሆቴል ቪአይፒ ቡፌ መሄድ', 
      weight: 25 
    }
  },
  {
    id: 'f7',
    category: 'food',
    leftOption: { 
      text: 'Eating dry bread and tea when broke before payday', 
      textAm: 'ደመወዝ ከመድረሱ በፊት ሲያጥር ሻይና ዳቦ መብላት', 
      weight: -20 
    },
    rightOption: { 
      text: 'Taking a loan to buy a round of drinks for the group', 
      textAm: 'ሰው ፊት ላለመሸማቀቅ ተበድሮ ለጓደኞች መጠጥ መጋበዝ', 
      weight: 30 
    }
  },

  // ==========================================
  // 🏢 CATEGORY: HABITAT (የመኖሪያ ቤት እና የኑሮ ህልሞች)
  // ==========================================
  {
    id: 'h1',
    category: 'habitat',
    leftOption: { 
      text: 'Renting a tiny, cozy place to maximize savings', 
      textAm: 'ገንዘብ ለመቆጠብ ትንሽዬና ምቹ ቤት መከራየት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Splitting an expensive studio in Bole to have the location', 
      textAm: 'ቦሌ እኖራለሁ ለማለት ውድ ስቱዲዮ መጋራት', 
      weight: 20 
    }
  },
  {
    id: 'h2',
    category: 'habitat',
    leftOption: { 
      text: 'Using public transport (Anbessa Bus) to keep living costs low', 
      textAm: 'ወጪ ለመቀነስ በአንበሳ አውቶቡስ ረጅም መንገድ መጓዝ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Taking premium Ride cars every single day on a tight salary', 
      textAm: 'አቅም ሳይኖር በየቀኑ በራይድ ታክሲ ተምዘግዝጎ መሄድ', 
      weight: 25 
    }
  },
  {
    id: 'h3',
    category: 'habitat',
    leftOption: { 
      text: 'Furnishing your room with local, durable Mercato furniture', 
      textAm: 'ክፍልዎን በመርካቶ ተራና ጠንካራ እቃዎች ማደራጀት', 
      weight: -10 
    },
    rightOption: { 
      text: 'Buying expensive imported Turkish luxury decor on credit', 
      textAm: 'ሰው እንዲያይለት የቱርክ የቅንጦት እቃ በዕዳ መግዛት', 
      weight: 20 
    }
  },
  {
    id: 'h4',
    category: 'habitat',
    leftOption: { 
      text: 'Staying at your parents home after graduation to build capital', 
      textAm: 'ካፒታል ለመገንባት ከምረቃ በኋላ ከወላጆች ጋር መኖር', 
      weight: -20 
    },
    rightOption: { 
      text: 'Renting a penthouse room early just to host high-end parties', 
      textAm: 'ፓርቲ ለማዘጋጀት ብቻ ገና ሳይቀናጅ ውድ ፎቅ መከራየት', 
      weight: 25 
    }
  },
  {
    id: 'h5',
    category: 'habitat',
    leftOption: { 
      text: 'Living in a deep neighborhood far from the main city centers', 
      textAm: 'ከመሀል ከተማ ርቆ ሰፈር ውስጥ ገባ ብሎ መኖር', 
      weight: -15 
    },
    rightOption: { 
      text: 'Living above your budget in a luxury condo to post views', 
      textAm: 'ፎቶ ለመነሳት ብቻ ከአቅም በላይ በሆነ ኮንዶሚኒየም መኖር', 
      weight: 20 
    }
  },
  {
    id: 'h6',
    category: 'habitat',
    leftOption: { 
      text: 'Doing your own home laundry and cleaning on weekends', 
      textAm: 'ቅዳሜና እሁድ የቤት ውስጥ ልብስ በገዛ እጅ ማጠብ', 
      weight: -10 
    },
    rightOption: { 
      text: 'Hiring full-time maids just to show visiting friends you are rich', 
      textAm: 'እንግዶች ሲመጡ ባለጸጋ ለመምሰል ሰራተኛ መቅጠር', 
      weight: 15 
    }
  },
  {
    id: 'h7',
    category: 'habitat',
    leftOption: { 
      text: 'Buying a reliable, old manual Vitz for simple movement', 
      textAm: 'ለመንቀሳቀስ ብቻ አሮጌ ማኑዋል ቪትዝ መኪና መግዛት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Taking a giant bank loan for a high-end electric SUV', 
      textAm: 'ደረጃን ለማሳየት በባንክ ዕዳ ዘመናዊ ኤሌክትሪክ መኪና መግዛት', 
      weight: 30 
    }
  },

  // ==========================================
  // 👥 CATEGORY: PEOPLE (የወዳጅነት እና የሰፈር ክበቦች)
  // ==========================================
  {
    id: 'p1',
    category: 'people',
    leftOption: { 
      text: 'Tea shop with childhood friends talking pure trash', 
      textAm: 'ከመንደር ጓደኞች ጋር ሻይ ቤት ቁጭ ብሎ መጨዋወት', 
      weight: -20 
    },
    rightOption: { 
      text: 'High-end networking mix where everyone has an accent', 
      textAm: 'ሀብታሞች በሚሰበሰቡበት ፕሮግራም ላይ መገኘት', 
      weight: 15 
    }
  },
  {
    id: 'p2',
    category: 'people',
    leftOption: { 
      text: 'Attending a small, low-key wedding celebration with close family', 
      textAm: 'በቀላል ወጪ የቅርብ ዘመዶች ብቻ ባሉበት ሰርግ ማድረግ', 
      weight: -25 
    },
    rightOption: { 
      text: 'Taking out massive credit to feed 500 guests to avoid family gossip', 
      textAm: 'ሰው ምን ይላል ብሎ በዕዳ 500 ሰው የሚበላበት ሰርግ መደገስ', 
      weight: 35 
    }
  },
  {
    id: 'p3',
    category: 'people',
    leftOption: { 
      text: 'Skipping a high-school reunion because you are building a startup', 
      textAm: 'ስራ ላይ ስለሆንክ ብቻ የተማሪዎች መገናኛ ፕሮግራም መቅረት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Renting a designer suit just to flex at the reunion gala', 
      textAm: 'ለመታየት ብቻ ልብስ ተከራይቶ የተማሪዎች ግብዣ መሄድ', 
      weight: 25 
    }
  },
  {
    id: 'p4',
    category: 'people',
    leftOption: { 
      text: 'Giving a simple, honest gift to your friend on their birthday', 
      textAm: 'ለጓደኛ ልደት ቀለል ያለና ከልብ የሆነ ስጦታ መስጠት', 
      weight: -10 
    },
    rightOption: { 
      text: 'Buying an expensive perfume container you cannot afford to impress them', 
      textAm: 'ለመደነቅ ተብሎ ከአቅም በላይ የሆነ ውድ ሽቶ መግዛት', 
      weight: 20 
    }
  },
  {
    id: 'p5',
    category: 'people',
    leftOption: { 
      text: 'Telling your relatives directly that you cannot lend them money right now', 
      textAm: 'አሁን ገንዘብ የለኝም ብሎ ለዘመድ በግልፅ መናገር', 
      weight: -30 
    },
    rightOption: { 
      text: 'Emptying your emergency business savings to save family face', 
      textAm: 'የተቸገረ ዘመድ ፊት ላለመውረድ ያለሽን የቁጠባ ሳንቲም መስጠት', 
      weight: 25 
    }
  },
  {
    id: 'p6',
    category: 'people',
    leftOption: { 
      text: 'Sitting on a local local wooden bench for a fresh haircut', 
      textAm: 'በቀላል ሰፈር ፀጉር አስተካካይ ዘንድ ተራ ቁጭ ብሎ መስተካከል', 
      weight: -10 
    },
    rightOption: { 
      text: 'Going to an elite VIP salon just to get coffee and take mirror selfies', 
      textAm: 'ፎቶ ለመነሳትና ቡና ለመጠጣት ብቻ ውድ ሳሎን መሄድ', 
      weight: 15 
    }
  },
  {
    id: 'p7',
    category: 'people',
    leftOption: { 
      text: 'Wearing standard comfortable clothes from local boutiques', 
      textAm: 'ተራ ተራ ልብሶችን በምቾት ለብሶ ከተማ ውስጥ መዘዋወር', 
      weight: -15 
    },
    rightOption: { 
      text: 'Buying original branded luxury wear just to look rich at clubs', 
      textAm: 'ክለብ ውስጥ ለመቆለል ብሎ ውድ ብራንድ ልብሶችን መግዛት', 
      weight: 20 
    }
  },

  // ==========================================
  // 🎓 CATEGORY: ACADEMIC (ትምህርት እና የዕውቀት ጉዞ)
  // ==========================================
  {
    id: 'a1',
    category: 'academic',
    leftOption: { 
      text: 'Studying in the dusty local public library until late midnight', 
      textAm: 'እስከ እኩለ ሌሊት ድረስ በተራ ህዝብ ቤተ-መጻሕፍት ማጥናት', 
      weight: -20 
    },
    rightOption: { 
      text: 'Sitting in an expensive modern cafe buying iced lattes to look intellectual', 
      textAm: 'ሊቅ ለመምሰል ውድ ካፌ ውስጥ አይስ ላቴ እያዘዙ መቀመጥ', 
      weight: 15 
    }
  },
  {
    id: 'a2',
    category: 'academic',
    leftOption: { 
      text: 'Choosing a difficult STEM degree that actually fits your local skills', 
      textAm: 'ከችሎታዎ ጋር የሚስማማ ከበድ ያለ የቴክኖሎጂ ትምህርት መምረጥ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Enrolling in an expensive, trendy private college just for the prestige stamp', 
      textAm: 'ስም ስላለው ብቻ ውድ የግል ዩኒቨርሲቲ ገብቶ መመዝገብ', 
      weight: 25 
    }
  },
  {
    id: 'a3',
    category: 'academic',
    leftOption: { 
      text: 'Carrying old printed books and cheap plastic folders to class', 
      textAm: 'አሮጌ መጽሐፍትንና የላስቲክ ፎልደር ይዞ ወደ ክፍል መሄድ', 
      weight: -10 
    },
    rightOption: { 
      text: 'Demanding parents buy the newest high-end MacBook to sit in lectures', 
      textAm: 'ክፍል ውስጥ ለመታየት ብቻ ከወላጆች አዲስ ማክቡክ መፈለግ', 
      weight: 20 
    }
  },
  {
    id: 'a4',
    category: 'academic',
    leftOption: { 
      text: 'Presenting a highly technical, unique local research topic', 
      textAm: 'በጥልቅ የሚያስረዳ ጠቃሚ የሀገር ውስጥ ምርምር ማቅረብ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Using generic international buzzwords to sound overly smart to the panel', 
      textAm: 'ዳኞች ፊት እውቅና ለማግኘት የውጭ ትልልቅ ቃላትን መጠቀም', 
      weight: 15 
    }
  },
  {
    id: 'a5',
    category: 'academic',
    leftOption: { 
      text: 'Admitting you do not know the answer to a professor’s question directly', 
      textAm: 'መምህሩ ሲጠይቅ መልሱን አላውቅም ብሎ በግልፅ መናገር', 
      weight: -25 
    },
    rightOption: { 
      text: 'Faking an accent and talking in circles to protect your top-student status', 
      textAm: 'አዋቂ ለመምሰል ቃላትን እያዛቡ ማውራትና መለማመጥ', 
      weight: 20 
    }
  },
  {
    id: 'a6',
    category: 'academic',
    leftOption: { 
      text: 'Skipping the lavish graduation after-party to save money for projects', 
      textAm: 'ለስራ ማስጀመሪያ ገንዘብ ለመቆጠብ የምረቃ ፓርቲውን መቅረት', 
      weight: -20 
    },
    rightOption: { 
      text: 'Renting a luxury hotel hall for your family graduation brunch celebration', 
      textAm: 'ለቤተሰብ ጉራ ተብሎ በውድ ሆቴል አዳራሽ የምረቃ ግብዣ ማድረግ', 
      weight: 30 
    }
  },
  {
    id: 'a7',
    category: 'academic',
    leftOption: { 
      text: 'Self-studying free programming courses online via your phone data link', 
      textAm: 'በስልክ ካርድ ኢንተርኔት በነፃ ኮርሶችን በራስ ማጥናት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Paying huge fees for short, useless certified bootcamps just to post on LinkedIn', 
      textAm: 'ሊንክድኢን ላይ ለመለጠፍ ብቻ የማይጠቅም አጭር ሰርተፍኬት በውድ መግዛት', 
      weight: 20 
    }
  },

  // ==========================================
  // ❤️ NEW CATEGORY: RELATIONSHIP (ፍቅር እና ትዳር)
  // ==========================================
  {
    id: 'r1',
    category: 'relationship',
    leftOption: { 
      text: 'Going on a simple date drinking traditional tea by the street corner', 
      textAm: 'መንገድ ዳር ላይ ሻይ እየጠጡ ቀለል ያለ የፍቅር ቀጠሮ ማሳለፍ', 
      weight: -20 
    },
    rightOption: { 
      text: 'Booking an expensive luxury hotel dinner to impress on the very first date', 
      textAm: 'በመጀመሪያው ቀጠሮ ለመደነቅ ተብሎ ውድ ሆቴል እራት ማዘዝ', 
      weight: 25 
    }
  },
  {
    id: 'r2',
    category: 'relationship',
    leftOption: { 
      text: 'Keeping your partnership private until the foundational bond is strong', 
      textAm: 'ግንኙነቱ እስኪጠነክር ድረስ ከሰዎች እይታ በጥንቃቄ መደበቅ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Posting matching couple videos on TikTok immediately for viral engagement', 
      textAm: 'ታዋቂ ለመሆን ብቻ ገና በጅምር ላይ ያለን ፍቅር ቲክቶክ ላይ መለጠፍ', 
      weight: 20 
    }
  },
  {
    id: 'r3',
    category: 'relationship',
    leftOption: { 
      text: 'Proposing with a simple, heartfelt token during a quiet walk', 
      textAm: 'ብቻችሁን በሆናችሁበት ቦታ ቀለል ያለና የልብ ቀለበት ማቅረብ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Hiring an expensive production team for a public flash mob proposal at a mall', 
      textAm: 'ሰው እንዲያይልኝ ብሎ ሞል ውስጥ ካሜራ አሰልፎ ቀለበት ማድረግ', 
      weight: 30 
    }
  },
  {
    id: 'r4',
    category: 'relationship',
    leftOption: { 
      text: 'Introducing your partner to your parents in their everyday home setting', 
      textAm: 'ፍቅረኛን በተለመደው የቤት ውስጥ ሁኔታ ለወላጆች ማስተዋወቅ', 
      weight: -10 
    },
    rightOption: { 
      text: 'Renting a luxury car just to show up looking rich to their family house', 
      textAm: 'የተንደላቀቀ ህይወት ለማሳየት መኪና ተከራይቶ ቤተሰቦቻቸው ጋ መሄድ', 
      weight: 25 
    }
  },
  {
    id: 'r5',
    category: 'relationship',
    leftOption: { 
      text: 'Dating someone based on genuine emotional alignment and shared core character', 
      textAm: 'ባላቸው የባህሪ መጣጣምና እውነተኛ ፍቅር ብቻ ተመስርቶ መውደድ', 
      weight: -25 
    },
    rightOption: { 
      text: 'Choosing a partner solely based on their family status and high social standing', 
      textAm: 'የቤተሰባቸውን ዝና እና ሀብት ብቻ አይቶ ግንኙነት ውስጥ መግባት', 
      weight: 20 
    }
  },
  {
    id: 'r6',
    category: 'relationship',
    leftOption: { 
      text: 'Splitting the cafe bill naturally based on current financial capacity', 
      textAm: 'በኪስ አቅም መሰረት የካፌ ሂሳብን በግልፅ ተካፍሎ መክፈል', 
      weight: -20 
    },
    rightOption: { 
      text: 'Emptying your last pocket cash to pay the full bill so you do not look broke', 
      textAm: 'ደሃ ላለመምሰል የመጨረሻዋን ሳንቲም ጨርሶ ሙሉ ሂሳቡን መሸፈን', 
      weight: 25 
    }
  },
  {
    id: 'r7',
    category: 'relationship',
    leftOption: { 
      text: 'Celebrating anniversaries with a quiet, home-cooked meal together', 
      textAm: 'የፍቅር አመታዊ በዓልን ቤት ውስጥ ምግብ ሰርቶ በሰላም ማሳለፍ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Buying expensive trendy gifts on credit just to stay dynamic on Instagram stories', 
      textAm: 'ኢንስታግራም ላይ ለመፎከር ተብሎ በዕዳ ውድ ስጦታዎችን መግዛት', 
      weight: 20 
    }
  },

  // ==========================================
  // 💼 NEW CATEGORY: CAREER (ስራ እና የሙያ ጎዳና)
  // ==========================================
  {
    id: 'c1',
    category: 'career',
    leftOption: { 
      text: 'Working at a raw, grinding startup to gain deep technical execution experience', 
      textAm: 'እውነተኛ እውቀት ፍለጋ ገና በማደግ ላይ ባለ ድርጅት ውስጥ መልፋት', 
      weight: -20 
    },
    rightOption: { 
      text: 'Taking a boring desk position at a prominent institution just for the corporate title', 
      textAm: 'ስም ስላለው ብቻ ትልቅ ቢሮ ውስጥ የማይጠቅም ስራ ተቀምጦ መዋል', 
      weight: 15 
    }
  },
  {
    id: 'c2',
    category: 'career',
    leftOption: { 
      text: 'Declining a project because your current timeline capacity is fully saturated', 
      textAm: 'ጊዜ ስለሌለኝ ስራውን አልቀበልም ብሎ ደፍሮ ለደንበኛ መናገር', 
      weight: -25 
    },
    rightOption: { 
      text: 'Accepting everything to look high-profile, then missing all your delivery dates', 
      textAm: 'ሁሉንም እሰራለሁ ብሎ ተቀብሎ በመጨረሻ ቀጠሮዎችን ማጠፍ', 
      weight: 20 
    }
  },
  {
    id: 'c3',
    category: 'career',
    leftOption: { 
      text: 'Commuting by public transport minivans to build your independent agency step-by-step', 
      textAm: 'የራስን ድርጅት ለማቆም ሰማያዊ ታክሲ እየተጋፉ ስራ ቦታ መሮጥ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Spending your entire operational capital on a premium office in Bole to look official', 
      textAm: 'ድርጅት አለኝ ለማለት ብቻ ያለውን ካፒታል ቦሌ ቢሮ ኪራይ ላይ መጨረስ', 
      weight: 25 
    }
  },
  {
    id: 'c4',
    category: 'career',
    leftOption: { 
      text: 'Presenting your raw project features using simple, highly clear slides', 
      textAm: 'የስራ ውጤትን ግልጽና ቀላል በሆነ መንገድ ብቻ አቅርቦ ማስረዳት', 
      weight: -10 
    },
    rightOption: { 
      text: 'Over-loading your portfolio with global tech keywords to charm management', 
      textAm: 'አለቆችን ለማስደመም ብቻ በሪፖርት ላይ የውጭ አጉል ቃላትን መደርደር', 
      weight: 15 
    }
  },
  {
    id: 'c5',
    category: 'career',
    leftOption: { 
      text: 'Charging a highly competitive, fair rate to secure long-term client relations', 
      textAm: 'ዘላቂ ደንበኛ ለማፍራት ተመጣጣኝና ትክክለኛ የስራ ዋጋ መጠየቅ', 
      weight: -15 
    },
    rightOption: { 
      text: 'Quoting a massive price to look high-class, losing the contract instantly', 
      textAm: 'ውድ ባለሙያ ለመምሰል የማይገናኝ ትልቅ ዋጋ ጠርቶ ስራውን ማጣት', 
      weight: 20 
    }
  },
  {
    id: 'c6',
    category: 'career',
    leftOption: { 
      text: 'Admitting an operations error directly to your tech supervisor to fix it early', 
      textAm: 'የተፈጠረውን የስራ ስህተት በግልፅ ለአለቃ ተናግሮ ቀድሞ ማስተካከል', 
      weight: -30 
    },
    rightOption: { 
      text: 'Covering up an infrastructure bug to maintain your image as a flawless expert', 
      textAm: 'ምንም ስህተት የማይሰራ ባለሙያ ለመምሰል ስህተትን ደብቆ ማቆየት', 
      weight: 25 
    }
  },
  {
    id: 'c7',
    category: 'career',
    leftOption: { 
      text: 'Building specific code features that directly deliver production value', 
      textAm: 'ለስራው አስፈላጊ እና ጠቃሚ የሆኑ ነገሮችን ብቻ በጥራት መስራት', 
      weight: -15 
    },
    rightOption: { 
      text: 'Adding flashy, unnecessary systems just to talk fancy on LinkedIn updates', 
      textAm: 'ሊንክድኢን ላይ ጉራ ለመንዛት ብቻ ሰዓት የሚያባክኑ ቴክኖሎጂዎችን መጨመር', 
      weight: 20 
    }
  }
];