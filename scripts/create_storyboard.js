const fs = require('fs');
const path = require('path');

// Let's catalog all scenes and subtitles based on our inspection of the frames:
const scenes = [
  {
    id: 1,
    start: 0.0,
    end: 3.5,
    type: 'naim_shocked_phone',
    header: 'কেউ জানে না...\nতবু সবাই জানল!',
    caption: 'নাঈম কাউকে বলেনি,',
    naimExpr: 'shocked',
    hasPhone: true
  },
  {
    id: 2,
    start: 3.5,
    end: 6.0,
    type: 'babu_passport_relative',
    header: 'কেউ জানে না...\nতবু সবাই জানল!',
    caption: '“আর ভাইয়ের ভিসা”',
    babuRaisedVisa: true
  },
  {
    id: 3,
    start: 6.0,
    end: 10.2,
    type: 'relatives_thinking_82lakh',
    header: 'কেউ জানে না...\nতবু সবাই জানল!',
    caption: 'সবাই জেনে গেল',
    bubbles: ['৮২ লাখ!', '৮২ লাখ!', '৮২ লাখ!'],
    relatives: ['chachi', 'babu', 'chacha']
  },
  {
    id: 4,
    start: 10.2,
    end: 12.8,
    type: 'naim_confused_question',
    header: 'কেউ জানে না...\nতবু সবাই জানল!',
    caption: 'কে বলল?',
    naimExpr: 'confused_angry',
    showQuestionMark: true
  },
  {
    id: 5,
    start: 12.8,
    end: 15.6,
    type: 'rewind_flashback',
    rewindText: '<< এক সপ্তাহ আগে',
    silhouetteFigures: true
  },
  {
    id: 6,
    start: 15.6,
    end: 18.6,
    type: 'past_loss',
    headerBadge: 'আগের বার',
    caption: 'খুলে নাঈম সব হারিয়েছিল,',
    naimExpr: 'regret',
    flyingMoney: true
  },
  {
    id: 7,
    start: 18.6,
    end: 21.8,
    type: 'secret_saving',
    headerBadge: '২ বছর, চুপচাপ',
    caption: 'বছর ধরে চুপচাপ জমানো।',
    naimExpr: 'determined',
    holdingMoney: '৳ ৮০,০০০'
  },
  {
    id: 8,
    start: 21.8,
    end: 24.6,
    type: 'locked_friends_unknown',
    lockSymbol: true,
    pillBadge: 'আজাদ',
    caption: 'বন্ধু আজাদও জানে না,',
    friends: ['azad', 'rafik']
  },
  {
    id: 9,
    start: 24.6,
    end: 29.2,
    type: 'mother_almirah_and_broken_speaker',
    // split into passbook in almirah then broken phone
    caption1: 'থাকে মায়ের আলমারিতে,',
    caption2: 'আর মায়ের পুরোনো',
    caption3: 'কথা বললে পুরো',
    headerBadge: 'ফাটা স্পিকার!'
  },
  {
    id: 10,
    start: 29.2,
    end: 35.6,
    type: 'monday_babu_call',
    dayTab: 'som',
    phoneScreen: { name: 'বাবু', status: 'ইনকামিং কল...' },
    caption1: 'তারপর সোমবার,',
    caption2: 'খালাতো ভাই বাবুর ফোন।',
    caption3: '“ভাই, সৌদির ভিসার”',
    babuBadge: 'বাবু / খালাতো ভাই'
  },
  {
    id: 11,
    start: 35.6,
    end: 41.4,
    type: 'wednesday_chachi',
    dayTab: 'budh',
    chachiBadge: 'চাচি',
    caption1: 'বুধবার, চাচি।',
    caption2: '“মেয়ের ভর্তি, বাবা,”',
    caption3: '“লাখ জমাইছিস শুনলাম।”'
  },
  {
    id: 12,
    start: 41.4,
    end: 48.5,
    type: 'friday_chacha',
    dayTab: 'shukro',
    chachaBadge: 'পাশের বাসার চাচা',
    caption1: 'শুক্রবার, পাশের বাসার চাচা।',
    caption2: '“ঘরের টিনের চাল বদলামু,”',
    caption3: '“৩০ হাজার ধার”'
  },
  {
    id: 13,
    start: 48.5,
    end: 53.6,
    type: 'naim_steaming_angry',
    caption1: 'নাঈমের মাথা গরম।',
    caption2: 'অফিসে গেল।',
    steamEffect: true
  },
  {
    id: 14,
    start: 53.6,
    end: 64.8,
    type: 'office_confrontation_rafik',
    seniorBadge: 'রফিক ভাই / অফিসের সিনিয়র',
    caption1: '“আপনি কাউকে কিছু বলছেন?”',
    caption2: '“না নাঈম,”',
    caption3: '“রাগ কইরা দোষ”',
    caption4: '“খুঁজিস না।”',
    caption5: '“খোলা রাখ,”'
  },
  {
    id: 15,
    start: 64.8,
    end: 78.2,
    type: 'that_night_phone_call',
    headerBadge: 'সেই রাতে',
    caption1: 'ফোন বাজল,',
    caption2: 'নষ্ট স্পিকারে পুরো',
    caption3: 'ঘর শুনল।',
    khalaBadge: 'খালা ফোনে',
    caption4: '“কাউরে কই নাই,”',
    caption5: '“শুধু ভাবিরে কইছি।”'
  },
  {
    id: 16,
    start: 78.2,
    end: 87.0,
    type: 'mother_confession',
    caption1: 'মা চোখ নামালেন।',
    caption2: '“গল্প করতেছিল বাবা,”',
    caption3: '“আমার ছেলে কম কিসে,”',
    caption4: '“মুখ ফসকে বইলা”',
    caption5: '“ফেলছি রে।”'
  },
  {
    id: 17,
    start: 87.0,
    end: 93.5,
    type: 'naim_forgives_hug',
    caption1: 'নাঈম রাগ করল না,',
    caption2: '“এরপর কেউ জিজ্ঞেস”',
    caption3: '“করলে শুধু বলবা,”',
    heartIcon: true
  },
  {
    id: 18,
    start: 93.5,
    end: 99.0,
    type: 'book_48_laws',
    bookTitle: 'ROBERT GREENE\n48\nLAWS OF\nPOWER',
    bookBadge: 'সূত্র ৪: প্রয়োজনের চেয়ে কম বলো',
    caption1: 'রবার্ট গ্রিন \'দ্য',
    caption2: 'অব পাওয়ার\' বইয়ের'
  },
  {
    id: 19,
    start: 99.0,
    end: 104.0,
    type: 'moral_rule_1',
    rule1: 'প্রয়োজনের চেয়ে\nসবসময় কম বলুন।',
    shhAvatar: true
  },
  {
    id: 20,
    start: 104.0,
    end: 108.0,
    type: 'moral_rule_2',
    rule1: 'প্রয়োজনের চেয়ে\nসবসময় কম বলুন।',
    rule2: 'টাকা জমান চুপচাপ...\nবলুন শুধু, দোয়া করো।',
    heartIcon: true
  },
  {
    id: 21,
    start: 108.0,
    end: 114.97,
    type: 'final_conclusion',
    headerBox: 'যে নষ্ট স্পিকারটা সবাইকে শোনাত...\nআজ সেটাই নাঈমকে\nসত্যিটা শোনাল।',
    buttonPhoneWaves: true
  }
];

fs.writeFileSync('temp_inspect/nosto_speaker_scenes.json', JSON.stringify(scenes, null, 2));
console.log('Scene mapping created with 21 detailed storyboard blocks!');
