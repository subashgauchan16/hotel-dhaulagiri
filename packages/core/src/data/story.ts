import { GREETING } from '../i18n.ts';

/**
 * "Our story": where Thakali food comes from, told by two illustrated guides, Didi and Dai.
 * The guides are invented picture-book characters, not portraits of anyone.
 * The history lines follow published sources (see docs/STORY-SOURCES.md); the family should check
 * every line, and the Nepali wording, before this goes in front of guests.
 */
export interface StoryChapter { id: string; image: string; alt: string; title: { en: string; ne: string }; body: { en: string; ne: string } }

export const STORY_GUIDES = { en: 'Told by Didi and Dai', ne: 'दिदी र दाइको कथा' };

export const STORY: StoryChapter[] = [
  {
    id: 'hello', image: 'story-1.jpg',
    alt: 'Two picture-book guides: a woman in Thakali dress greeting with a namaste, and a man in daura suruwal and a Dhaka topi waving.',
    title: { en: `${GREETING.latin}!`, ne: `${GREETING.devanagari}!` },
    body: {
      en: 'That is how we say hello in Thakali. We are Didi and Dai. Sit with us a minute and we will tell you where the food on your plate comes from.',
      ne: 'थकाली भाषामा हामी यसरी अभिवादन गर्छौँ। हामी दिदी र दाइ। एकछिन बस्नुहोस्, तपाईंको थालीको खाना कहाँबाट आयो भनेर सुनाउँछौँ।',
    },
  },
  {
    id: 'valley', image: 'story-2.jpg',
    alt: 'The two guides on a ridge looking over a high valley with a river between two snow mountains.',
    title: { en: 'The valley below Dhaulagiri', ne: 'धौलागिरिमुनिको उपत्यका' },
    body: {
      en: 'Our people come from Thak Khola, a high valley in Mustang. The Kali Gandaki river runs through it, with Dhaulagiri on one side and Annapurna on the other.',
      ne: 'हाम्रा पुर्खा मुस्ताङको थाक खोलाका हुन्। त्यहाँ एकातिर धौलागिरि र अर्कोतिर अन्नपूर्णको बीचबाट काली गण्डकी बग्छ।',
    },
  },
  {
    id: 'salt', image: 'story-3.jpg',
    alt: 'A mule caravan carrying sacks of salt and baskets of grain along a mountain trail, led by the two guides.',
    title: { en: 'The salt road', ne: 'नुनको बाटो' },
    body: {
      en: 'For generations Thakali traders carried salt down from Tibet and grain up from the south. In Tukuche, in our valley, the two were exchanged.',
      ne: 'पुस्तौँसम्म थकाली व्यापारीले तिब्बतबाट नुन र दक्षिणबाट अन्न ओसारे। हाम्रै उपत्यकाको टुकुचेमा नुन र अन्न साटिन्थ्यो।',
    },
  },
  {
    id: 'bhatti', image: 'story-4.jpg',
    alt: 'Inside a trailside inn: the woman serves a brass thali to two travellers while the man cooks over a clay hearth.',
    title: { en: 'A kitchen for every traveller', ne: 'हरेक बटुवाका लागि भान्सा' },
    body: {
      en: 'Along those trails Thakali families opened inns, called bhatti, and fed whoever came through the door. That is how the Thakali thali became known across Nepal.',
      ne: 'ती बाटाभरि थकाली परिवारले भट्टी खोले र ढोकामा आउने जति सबैलाई खुवाए। थकाली थाली नेपालभर यसरी नै चिनियो।',
    },
  },
  {
    id: 'clans', image: 'story-5.jpg',
    alt: 'A village gathering with drums, dancing and prayer flags, the two guides in the middle.',
    title: { en: 'Four clans, one family', ne: 'चार थर, एउटै परिवार' },
    body: {
      en: 'We Thakali are four clans: Sherchan, Gauchan, Bhattachan and Tulachan. Every twelve years we gather at Kobang, in Thak Khola, for the Lha Phewa festival.',
      ne: 'हामी थकाली चार थरका छौँ: शेरचन, गौचन, भट्टचन र तुलाचन। हरेक बाह्र वर्षमा थाक खोलाको कोबाङमा ल्हफेव पर्व मनाउन भेला हुन्छौँ।',
    },
  },
  {
    id: 'pokhara', image: 'story-6.jpg',
    alt: 'The two guides at the lit doorway of a three-storey brick hotel at dusk, holding out a thali.',
    title: { en: 'Our table in Pokhara', ne: 'पोखरामा हाम्रो भान्सा' },
    body: {
      en: 'Our family, the Gauchans, brought that kitchen to Prithvi Chowk. At Hotel Dhaulagiri we cook the thali the way we cook it at home. Come in, you are home.',
      ne: 'हाम्रो गौचन परिवारले त्यही भान्सा पृथ्वीचोकमा ल्यायो। होटल धौलागिरिमा हामी घरमै जस्तै थाली पकाउँछौँ। भित्र आउनुहोस्, यो तपाईंकै घर हो।',
    },
  },
];
