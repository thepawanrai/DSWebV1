import { SITE_CONFIG } from '../config/siteConfig';

export type DurationTier = 'short-term' | 'mid-term' | 'long-term' | 'unconfirmed';
export type AvailabilityStatus =
  | 'Registration Open'
  | 'Coming Soon'
  | 'Registration Closed'
  | 'Completed';

export interface LearningCategory {
  id: Exclude<DurationTier, 'unconfirmed'>;
  index: string;
  title: string;
  durationLabel: string;
  description: string;
  image: string;
  filterParam: string;
}

export interface ProgramModuleItem {
  number: string;
  title: string;
  summary: string;
  points: string[];
  isArchangelModule?: boolean;
}

export interface ProgramBonusItem {
  title: string;
  description: string;
  highlights: string[];
  image?: string;
}

export interface ProgramFaqItem {
  question: string;
  answer: string;
}

export interface ProgramEntry {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  modality: string;
  durationTier: DurationTier;
  durationLabel: string;
  format: string;
  price: number | null;
  priceNote: string;
  availability: AvailabilityStatus;
  featured: boolean;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string[];
  highlights: string[];
  whatYouWillLearn: string[];
  curriculum: ProgramModuleItem[];
  whoShouldJoin: { title: string; description: string }[];
  bonuses: ProgramBonusItem[];
  faqs: ProgramFaqItem[];
  batchNote: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadlinePrefix?: string;
  heroHeadlineAccent?: string;
  heroSubheadline?: string;
  heroChecklist?: string[];
  heroCtaNote?: string;
  heroHighlightTitle?: string;
  heroHighlightStrike?: string;
  heroHighlightSub?: string;
  introHeading?: string;
  introLead?: string;
  introImage?: string;
  introImageAlt?: string;
  introCaption?: string;
  introPillars?: { num: string; text: string }[];
  whyLearnKicker?: string;
  whyLearnHeading?: string;
  whyLearnLead?: string;
  whyLearnCards?: {
    num: string;
    title: string;
    description: string;
    icon: 'feather' | 'heart' | 'compass' | 'book' | 'eye' | 'layers';
  }[];
  whyLearnTransition?: string;
  timeline?: { step: string; title: string; desc: string }[];
  includedChecklist?: { text: string; isBonus?: boolean; note?: string }[];
  platformPillars?: {
    id: 'recordings' | 'certification' | 'support';
    title: string;
    description: string;
  }[];
  earlyOffer?: {
    kicker: string;
    title: string;
    subtitle: string;
    marketPrice: number;
    regularPrice: number;
    earlyPrice: number;
    bonusTitle: string;
    bonusValue: number;
    bonusDescription: string;
    ctaLabel: string;
  };
  valueBreakdown?: {
    items: {
      num: string;
      name: string;
      sub: string;
      amount: number;
      tag: string;
      isBonus?: boolean;
    }[];
    coreTotal: number;
    grandTotal: number;
    finalPrice: number;
    finalLabel: string;
    summaryNote: string;
  };
  audienceHeading?: string;
  finalCtaTitle?: string;
  finalCtaSubtitle?: string;
  finalCtaMeta?: string[];
}

export interface ModalityCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
}

export interface ModalityEntry {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  shortIntro: string;
  learningDescription: string;
  associatedProgramSlug?: string;
  associatedProgramTitle?: string;
  statusNote: string;
}

export interface WorkshopEvent {
  id: string;
  title: string;
  category: 'One-Day Masterclass' | 'Live Group Program' | 'Special Learning Event' | 'Past Event';
  dateLabel: string;
  timeLabel: string;
  batchPreference: string;
  format: string;
  status: AvailabilityStatus;
  programSlug?: string;
  description: string;
  ctaLabel: string;
}

export interface ArchangelEntry {
  index: string;
  label: string;
  topics: string;
  image: string;
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: 'short-term',
    index: '01',
    title: 'Short-Term Programs',
    durationLabel: '1-Day Masterclasses',
    description:
      'Focused single-day live online masterclasses introducing a specific angelic or occult modality with clear guidance and intention-setting.',
    image: SITE_CONFIG.assets.angelNitikaArt,
    filterParam: 'short-term',
  },
  {
    id: 'mid-term',
    index: '02',
    title: 'Mid-Term Programs',
    durationLabel: '3–7 Day Specialised Workshops',
    description:
      'Structured multi-day live workshops covering foundational principles, guided practices, prayers, symbols, attunements and Q&A.',
    image: SITE_CONFIG.assets.heroMainArt,
    filterParam: 'mid-term',
  },
  {
    id: 'long-term',
    index: '03',
    title: 'Long-Term Programs',
    durationLabel: '14+ Day Advanced Learning Programs',
    description:
      'In-depth learning tracks designed for serious seekers and practitioners exploring broader occult traditions and sustained guided study.',
    image: SITE_CONFIG.assets.longTermWisdomArt,
    filterParam: 'long-term',
  },
];

export const ARCHANGEL_GALLERY: ArchangelEntry[] = [
  {
    index: '01',
    label: 'Archangel Michael',
    topics: 'Protection, courage, truth, and energetic cord-cutting.',
    image: '/src/assets/images/archangels/01-michael.jpg',
  },
  {
    index: '02',
    label: 'Archangel Raphael',
    topics: 'Spiritual healing traditions, inner balance, and guidance for healers.',
    image: '/src/assets/images/archangels/02-raphael.jpg',
  },
  {
    index: '03',
    label: 'Archangel Gabriel',
    topics: 'Clear communication, creative expression, and new beginnings.',
    image: '/src/assets/images/archangels/03-gabriel.jpg',
  },
  {
    index: '04',
    label: 'Archangel Uriel',
    topics: 'Wisdom, mental clarity, illumination, and calm insight.',
    image: '/src/assets/images/archangels/04-uriel.jpg',
  },
  {
    index: '05',
    label: 'Archangel Chamuel',
    topics: 'Inner peace, compassion, and harmonious relationships.',
    image: '/src/assets/images/archangels/05-chamuel.jpg',
  },
  {
    index: '06',
    label: 'Archangel Jophiel',
    topics: 'Beauty, uplifted thinking, positivity, and creative clarity.',
    image: '/src/assets/images/archangels/06-jophiel.jpg',
  },
  {
    index: '07',
    label: 'Archangel Zadkiel',
    topics: 'Forgiveness, mercy, reflection, and releasing heavy emotions.',
    image: '/src/assets/images/archangels/07-zadkiel.jpg',
  },
  {
    index: '08',
    label: 'Archangel Ariel',
    topics: 'Connection with nature, grounding, and mindful stewardship.',
    image: '/src/assets/images/archangels/08-ariel.jpg',
  },
  {
    index: '09',
    label: 'Archangel Azrael',
    topics: 'Comfort, gentle transition, solace, and quiet closure.',
    image: '/src/assets/images/archangels/09-azrael.jpg',
  },
  {
    index: '10',
    label: 'Archangel Haniel',
    topics: 'Intuition, lunar symbolism, grace, and inner poise.',
    image: '/src/assets/images/archangels/10-haniel.jpg',
  },
  {
    index: '11',
    label: 'Archangel Jeremiel',
    topics: 'Life review, gratitude, and clarity on the path ahead.',
    image: '/src/assets/images/archangels/11-jeremiel.jpg',
  },
  {
    index: '12',
    label: 'Archangel Metatron',
    topics: 'Sacred geometry, focus, discipline, and spiritual alignment.',
    image: '/src/assets/images/archangels/12-metatron.jpg',
  },
  {
    index: '13',
    label: 'Archangel Raguel',
    topics: 'Fairness, harmony, understanding, and reconciliation.',
    image: '/src/assets/images/archangels/13-raguel.jpg',
  },
  {
    index: '14',
    label: 'Archangel Raziel',
    topics: 'Mystical wisdom, intuition, and deeper spiritual study.',
    image: '/src/assets/images/archangels/14-raziel.jpg',
  },
  {
    index: '15',
    label: 'Archangel Sandalphon',
    topics: 'Prayers, sound vibration, grounding, and gentle devotion.',
    image: '/src/assets/images/archangels/15-sandalphon.jpg',
  },
];

export const PROGRAMS: ProgramEntry[] = [
  {
    slug: 'angel-nitika-activation',
    number: '01',
    title: 'Angel Nitika Activation Masterclass',
    shortTitle: 'Angel Nitika Activation',
    subtitle: 'One-Day Live Masterclass on Angelic Abundance & Intention-Setting',
    category: 'Abundance & Prosperity Modalities',
    modality: 'Angelic Modalities',
    durationTier: 'short-term',
    durationLabel: 'One-Day Live Masterclass',
    format: 'Live Online Masterclass',
    price: 888,
    priceNote: 'Current listed masterclass fee',
    availability: 'Registration Open',
    featured: true,
    ctaLabel: 'Explore Masterclass',
    image: SITE_CONFIG.assets.angelNitikaArt,
    imageAlt: 'Classical golden angelic artwork representing the Angel Nitika Activation Masterclass',
    shortDescription:
      'Discover Angel Nitika and explore the traditional spiritual practices associated with angelic abundance, intention-setting and activation through a focused one-day live online masterclass.',
    heroHeadlinePrefix: 'Awaken Abundance Awareness With the',
    heroHeadlineAccent: 'Angel Nitika Masterclass',
    heroSubheadline:
      'A 1-Day Live Online Experience Exploring Angel Nitika, Angelic Abundance Traditions, and Guided Intention-Setting.',
    heroChecklist: [
      'Explore Angel Nitika in Traditional Angelic Study',
      'Learn Mindful Intention-Setting Frameworks',
      'Understand Angelic Abundance Prayers & Practices',
      'Experience a Guided Live Activation Session',
      'Structured One-Day Online Learning Experience',
    ],
    heroCtaNote: 'Join the DivyaShakti Angel Nitika Activation Masterclass.',
    heroHighlightTitle: 'Masterclass Enrollment Fee: ₹888',
    heroHighlightSub: '1-Day Live Online · DivyaShakti Occult Sciences',
    introHeading: 'What Is the Angel Nitika Activation Masterclass?',
    introLead: 'Explore the Connection Between Angelic Traditions, Gratitude, and Mindful Intention.',
    introImage: SITE_CONFIG.assets.introAngelicArt,
    introImageAlt: 'Serene classical angelic hands illuminated by soft golden light',
    introCaption:
      'A calm, structured spiritual education experience centered on clarity, gratitude, reflection, and disciplined practice.',
    introPillars: [
      { num: '01', text: 'Traditional context of Angel Nitika in angelic studies' },
      { num: '02', text: 'Gratitude, clarity and mindful intention-setting' },
      { num: '03', text: 'Invocation etiquette and respectful prayer routines' },
      { num: '04', text: 'Guided live activation & contemplative reflection' },
      { num: '05', text: 'Integrating simple spiritual habits into daily life' },
    ],
    whyLearnKicker: 'Why Join This Masterclass',
    whyLearnHeading: 'A Focused Introduction to Angelic Abundance Study',
    whyLearnLead: 'Six core pillars explored during the one-day live online masterclass.',
    whyLearnCards: [
      {
        num: '01',
        title: 'Angel Nitika Foundations',
        description: 'Understand the traditional symbolism and spiritual background associated with Angel Nitika.',
        icon: 'feather',
      },
      {
        num: '02',
        title: 'Intention Clarity',
        description: 'Learn calm, structured ways to articulate personal goals and spiritual intentions with mindfulness.',
        icon: 'heart',
      },
      {
        num: '03',
        title: 'Invocation Etiquette',
        description: 'Explore respectful prayer, invocation and gratitude practices rooted in angelic study traditions.',
        icon: 'compass',
      },
      {
        num: '04',
        title: 'Guided Activation',
        description: 'Participate in a guided live meditation and activation session during the masterclass.',
        icon: 'eye',
      },
      {
        num: '05',
        title: 'Simple Daily Routine',
        description: 'Carry forward clear reflective practices that fit peacefully into your everyday schedule.',
        icon: 'book',
      },
      {
        num: '06',
        title: 'Accessible Format',
        description: 'A welcoming single-day introduction for beginners as well as practitioners expanding their study.',
        icon: 'layers',
      },
    ],
    whyLearnTransition: 'Begin with focused one-day live guidance from DivyaShakti Occult Sciences.',
    timeline: [
      {
        step: '01',
        title: 'Phase 1: Orientation & Traditional Context',
        desc: 'Introducing Angel Nitika, angelic study traditions, and preparing a respectful personal practice space.',
      },
      {
        step: '02',
        title: 'Phase 2: Intention-Setting & Gratitude',
        desc: 'Structuring sincere intentions, reflection prompts, and gratitude-centered spiritual frameworks.',
      },
      {
        step: '03',
        title: 'Phase 3: Prayers & Guided Invocation',
        desc: 'Walking through traditional invocation concepts and gentle meditative preparation.',
      },
      {
        step: '04',
        title: 'Phase 4: Live Guided Activation & Reflection',
        desc: 'Experiencing the guided activation session, closing reflection, and guidance on continued practice.',
      },
    ],
    overview: [
      'The Angel Nitika Activation Masterclass is a focused one-day live online learning experience offered under the DivyaShakti Occult Sciences platform.',
      'It introduces learners to Angel Nitika and the traditional spiritual practices associated with angelic abundance, mindful intention-setting and activation within a respectful, structured environment—taught strictly as spiritual education without financial guarantees.',
    ],
    highlights: [
      'One-day live online masterclass',
      'Traditional spiritual practices associated with Angel Nitika',
      'Angelic abundance and intention-setting orientation',
      'Guided activation session within the live format',
    ],
    whatYouWillLearn: [
      'Introduction to Angel Nitika in traditional angelic learning.',
      'Understanding intention-setting practices associated with angelic abundance.',
      'Exploring structured activation practices guided live.',
      'Foundational framing for personal spiritual reflection and practice.',
    ],
    curriculum: [
      {
        number: 'Module 01',
        title: 'Introduction to Angel Nitika & Traditions',
        summary: 'Foundational orientation to Angel Nitika within classical angelic study frameworks.',
        points: [
          'Understanding the spiritual context of Angel Nitika.',
          'Respectful preparation and mindset for angelic study.',
          'Clarifying spiritual learning versus material promises.',
        ],
      },
      {
        number: 'Module 02',
        title: 'Intention-Setting & Gratitude Practices',
        summary: 'Structured frameworks for mindful intention and daily reflective awareness.',
        points: [
          'Formulating clear, grounded spiritual intentions.',
          'Traditional gratitude and affirmation practices.',
          'Building consistency in personal contemplation.',
        ],
      },
      {
        number: 'Module 03',
        title: 'Invocation & Guided Activation Session',
        summary: 'Interactive live orientation culminating in a calm guided activation experience.',
        points: [
          'Walking through angelic prayer and invocation flow.',
          'Guided live Angel Nitika activation meditation.',
          'Post-session reflection and closing guidance.',
        ],
      },
    ],
    platformPillars: [
      {
        id: 'recordings',
        title: 'Session Access',
        description:
          'Official joining links, session reminders and any cohort recording policy are shared upon enrollment confirmation.',
      },
      {
        id: 'certification',
        title: 'Structured Guidance',
        description:
          'Delivered under DivyaShakti Occult Sciences (MSME Registered & ISO 9001:2015 Certified) with calm, educational framing.',
      },
      {
        id: 'support',
        title: 'Dedicated Team Support',
        description:
          'Receive responsive assistance from the DivyaShakti team for batch details, joining help and general enquiries.',
      },
    ],
    whoShouldJoin: [
      {
        title: 'Curious Beginners',
        description:
          'Learners interested in exploring angelic modalities through a focused, welcoming one-day masterclass.',
      },
      {
        title: 'Spiritual Seekers',
        description:
          'Individuals seeking structured guidance on intention-setting and reflective angelic practices.',
      },
      {
        title: 'Existing Practitioners',
        description:
          'Reiki, Tarot or Astrology learners wishing to broaden their familiarity with specialised angelic traditions.',
      },
      {
        title: 'Mindful Learners',
        description:
          'Anyone wanting a calm, respectful space to explore gratitude and contemplative spiritual habits.',
      },
    ],
    includedChecklist: [
      { text: '1-Day Live Online Angel Nitika Activation Masterclass.' },
      { text: 'Introduction to Angel Nitika and traditional spiritual perspectives.' },
      { text: 'Structured intention-setting and gratitude practice framework.' },
      { text: 'Guided live activation & meditative reflection session.' },
      { text: 'Official joining instructions and DivyaShakti team support.' },
    ],
    bonuses: [],
    faqs: [
      {
        question: 'What is the format of the Angel Nitika Activation Masterclass?',
        answer:
          'It is conducted as a one-day live online masterclass. Confirmed session timings and joining instructions are shared by the DivyaShakti team upon registration.',
      },
      {
        question: 'What is the listed program fee?',
        answer:
          'The current listed program price is ₹888. Batch dates and payment details are shared upon enquiry or when official checkout is active.',
      },
      {
        question: 'Do I need prior experience in Reiki or occult sciences?',
        answer:
          'No prior experience is required. The masterclass is designed as an accessible, structured single-day introduction for beginners and practitioners alike.',
      },
      {
        question: 'How is this masterclass framed?',
        answer:
          'All sessions at DivyaShakti are taught strictly as spiritual education, contemplation and personal reflection without medical or financial guarantees.',
      },
    ],
    batchNote:
      'Batch dates and timings vary by cohort. Please submit an enquiry to receive upcoming live masterclass schedule details.',
    audienceHeading: 'Is This Masterclass Right for You?',
    finalCtaTitle: 'Step Into Angelic Abundance Study With Clarity.',
    finalCtaSubtitle:
      'Join the one-day live Angel Nitika Activation Masterclass with DivyaShakti Occult Sciences.',
    finalCtaMeta: ['FEE ₹888', '1-Day Live Online', 'DivyaShakti Occult Sciences'],
    seoTitle: 'Angel Nitika Activation Masterclass | DivyaShakti Occult Sciences',
    seoDescription:
      'Discover Angel Nitika and traditional spiritual practices for angelic abundance, intention-setting, and activation in a one-day live masterclass by DivyaShakti.',
  },
  {
    slug: 'angel-reiki-healing',
    number: '02',
    title: 'Angel Reiki Healing Program',
    shortTitle: 'Angel Reiki Healing',
    subtitle: 'Three-Day Live Group Learning Program',
    category: 'Angelic & Healing Programs',
    modality: 'Reiki & Healing',
    durationTier: 'mid-term',
    durationLabel: '3-Day Live Group Program',
    format: 'Live Online Group Learning Program',
    price: 1555,
    priceNote: 'Special early enrollment fee (Regular ₹2,555 · Market Reference ₹3,555)',
    availability: 'Registration Open',
    featured: true,
    ctaLabel: 'Explore Angel Reiki',
    image: SITE_CONFIG.assets.heroMainArt,
    imageAlt: 'Three luminous classical angels representing the Angel Reiki Healing Program',
    shortDescription:
      'Explore the world of Angel Reiki through a structured 3-day live learning experience covering Angel Reiki practices, self-healing, distance-healing concepts, angelic connections and the knowledge of 15 Archangels.',
    heroHeadlinePrefix: 'Discover the World of Angels Through',
    heroHeadlineAccent: 'Angel Reiki Healing',
    heroSubheadline:
      'A 3-Day Live Learning Experience to Explore Angel Reiki, Discover 15 Archangels and Learn Spiritual Healing Practices.',
    heroChecklist: [
      'Learn Angel Reiki Healing',
      'Explore 15 Archangels',
      'Understand Angelic Prayers & Invocations',
      'Learn Self & Distance Healing Practices',
      'Experience Angel Reiki Attunement',
    ],
    heroCtaNote: 'Join the DivyaShakti Angel Reiki Learning Experience.',
    heroHighlightTitle: 'Special Early Enrollment Offer: ₹1,555',
    heroHighlightStrike: 'Regular ₹2,555',
    heroHighlightSub: '3-Day Live Online · DivyaShakti Occult Sciences',
    introHeading: 'What Is Angel Reiki?',
    introLead: 'Explore the Connection Between Angels, Spiritual Energy and Healing Practices.',
    introImage: SITE_CONFIG.assets.introAngelicArt,
    introImageAlt: 'Classical fine-art painting of serene hands held open beneath warm golden light',
    introCaption:
      'A calm, structured spiritual education approach focused on understanding, prayer, meditation, and disciplined practice.',
    introPillars: [
      { num: '01', text: 'Angels & their spiritual significance' },
      { num: '02', text: 'Angelic prayers & invocations' },
      { num: '03', text: 'Reiki energy & healing intentions' },
      { num: '04', text: 'Spiritual awareness & meditation' },
      { num: '05', text: 'Self-healing & distance-healing practices' },
    ],
    whyLearnKicker: 'Why Learn Angel Reiki',
    whyLearnHeading: 'Discover a New Dimension of Spiritual Learning',
    whyLearnLead: 'Six foundational pillars explored throughout the 3-day live online program.',
    whyLearnCards: [
      {
        num: '01',
        title: 'Angelic Connection',
        description:
          'Explore traditional spiritual practices for connecting with Angels through prayers, invocations and meditation.',
        icon: 'feather',
      },
      {
        num: '02',
        title: 'Self-Healing Practices',
        description: 'Learn guided Angel Reiki practices for personal spiritual wellbeing.',
        icon: 'heart',
      },
      {
        num: '03',
        title: 'Distance Healing',
        description: 'Understand the traditional methods of practising distance Angel Reiki healing.',
        icon: 'compass',
      },
      {
        num: '04',
        title: 'Archangel Knowledge',
        description: 'Discover the roles, symbolism and spiritual associations of 15 Archangels.',
        icon: 'book',
      },
      {
        num: '05',
        title: 'Intuition & Spiritual Awareness',
        description: 'Explore meditation, inner reflection and spiritual awareness practices.',
        icon: 'eye',
      },
      {
        num: '06',
        title: 'Learning a New Modality',
        description:
          'Understand how Angel Reiki can become part of your broader spiritual learning journey.',
        icon: 'layers',
      },
    ],
    whyLearnTransition: 'Explore structured Angel Reiki learning guided live at DivyaShakti Occult Sciences.',
    timeline: [
      {
        step: '01',
        title: 'Phase 1: Angel Reiki Foundations & Principles',
        desc: 'Understanding Angel Reiki, its origins, principles, angelic healing traditions, and core practices.',
      },
      {
        step: '02',
        title: 'Phase 2: Prayers, Invocations & Sacred Symbols',
        desc: 'Learning traditional angelic prayers, invocations, meditation routines, and sacred Angel Reiki symbols.',
      },
      {
        step: '03',
        title: 'Phase 3: Healing Processes & Live Attunement',
        desc: 'Self-healing, distance healing, in-person fundamentals, and the guided Angel Reiki attunement session.',
      },
      {
        step: '04',
        title: 'Phase 4: 15 Archangels, Guardian Angels & Mantras',
        desc: 'Exploring all 15 Archangels, Guardian Angels, repeating Angel Numbers (111–555), Switchwords, and Mantras.',
      },
    ],
    overview: [
      'Within spiritual healing traditions, Angel Reiki is presented as a contemplative practice involving Reiki principles and a mindful connection with angelic energies. It is taught strictly as a spiritual learning and personal practice modality without scientific or medical claims.',
      'Across three structured live days with DivyaShakti Occult Sciences, learners explore the traditional foundations of angelic prayer, invocations, Reiki energy intentions, quiet meditation, and structured frameworks for self-healing and distance healing.',
    ],
    highlights: [
      'Angel Reiki learning & structured modules',
      'Knowledge of 15 Archangels',
      'Angel Reiki attunement',
      'Angel prayers and invocations',
      'Angel Reiki symbols',
      'Self and distance-healing practices',
      'Archangel Michael Cord-Cutting Meditation bonus',
    ],
    whatYouWillLearn: [
      'Foundational concepts, origins and principles of Angel Reiki.',
      'Traditional prayers, angelic invocations and daily meditative routines.',
      'Sacred Angel Reiki symbols and their spiritual significance.',
      'Step-by-step self-healing, distance-healing and foundational in-person frameworks.',
      'Preparation for and participation in a guided Angel Reiki attunement.',
      'Roles, associations, elements, colours and crystals of 15 Archangels.',
      'Reflective practices around Guardian Angels, Angel Numbers, Switchwords and Mantras.',
    ],
    curriculum: [
      {
        number: 'Module 01',
        title: 'Introduction to Angel Reiki',
        summary: 'Foundational concepts, heritage, and core principles of angelic healing traditions.',
        points: [
          'Understanding Angel Reiki.',
          'Origin and principles of Angelic Reiki.',
          'Understanding angelic healing traditions.',
          'Introduction to Angel Reiki practices.',
        ],
      },
      {
        number: 'Module 02',
        title: 'Angel Prayers & Invocations',
        summary: 'Structured prayers, invocation etiquette, and daily contemplative practice.',
        points: [
          'How to call upon Angels through traditional prayers.',
          'Understanding Angelic Invocations.',
          'Daily spiritual practices.',
          'Connecting through meditation and intention.',
        ],
      },
      {
        number: 'Module 03',
        title: 'Sacred Angel Reiki Symbols',
        summary: 'Symbolic literacy and thoughtful integration within guided Reiki sessions.',
        points: [
          'Introduction to Angel Reiki symbols.',
          'Understanding their spiritual significance.',
          'Learning how to incorporate them into practices.',
        ],
      },
      {
        number: 'Module 04',
        title: 'Complete Angel Reiki Healing Process',
        summary: 'Step-by-step frameworks for personal self-healing, distance work, and foundational sessions.',
        points: [
          'Step-by-step self-healing process.',
          'Understanding distance healing.',
          'Guided healing practices for others.',
          'Learning the fundamentals of in-person healing.',
        ],
      },
      {
        number: 'Module 05',
        title: 'Angel Reiki Attunement',
        summary: 'Preparation, understanding, and a guided live attunement experience.',
        points: [
          'Introduction to Angel Reiki attunement.',
          'Understanding the attunement process.',
          'Guided live attunement session.',
        ],
      },
      {
        number: 'Module 06',
        title: 'The 15 Archangels',
        summary: 'Dedicated guided study covering roles, specialisations, symbolism, and traditional associations.',
        points: [
          'Individual Archangel introductions.',
          'Their traditional roles and specialisations.',
          'Their spiritual associations.',
          'Related elements, colours and crystals.',
          'Ways to explore their significance through spiritual practices.',
        ],
        isArchangelModule: true,
      },
      {
        number: 'Module 07',
        title: 'Guardian Angels',
        summary: 'Traditional perspectives and reflective practices for personal Guardian Angel connection.',
        points: [
          'Understanding Guardian Angels.',
          'Exploring traditional beliefs about Guardian Angels.',
          "Learning practices for connecting with one's Guardian Angel.",
        ],
      },
      {
        number: 'Module 08',
        title: 'Angel Numbers, Switchwords & Mantras',
        summary: 'Introduction to repeating numerical patterns, switchwords, and sacred angelic mantras.',
        points: [
          'Introduction to repeating Angel Numbers.',
          'Understanding 111, 222, 333, 444 and 555.',
          'Introduction to Angel Switchwords.',
          'Exploring sacred Angel Mantras.',
        ],
      },
    ],
    platformPillars: [
      {
        id: 'recordings',
        title: 'Recording Access',
        description:
          'Revisit key teachings, invocations, and guided practices after the live sessions. Official recording access details are shared upon enrollment confirmation.',
      },
      {
        id: 'certification',
        title: 'Certificate of Completion',
        description:
          'Learners who complete the 3-day live online Angel Reiki Healing Program receive an official certificate of completion from DivyaShakti Occult Sciences.',
      },
      {
        id: 'support',
        title: 'Dedicated Team Support',
        description:
          'Receive timely session reminders, joining instructions, and responsive assistance from the DivyaShakti team before, during, and after the program.',
      },
    ],
    whoShouldJoin: [
      {
        title: 'Complete Beginners',
        description:
          'Individuals interested in Angels, spiritual learning and exploring Angel Reiki for the first time.',
      },
      {
        title: 'Existing Healers & Practitioners',
        description:
          'Reiki practitioners, Tarot readers, Astrologers and spiritual practitioners looking to explore an additional modality.',
      },
      {
        title: 'Spiritual Seekers',
        description:
          'People interested in meditation, angelic traditions, spiritual awareness and personal learning.',
      },
      {
        title: 'Aspiring Healers',
        description:
          'Individuals interested in learning structured Angel Reiki practices and exploring how to incorporate them into their spiritual practice.',
      },
    ],
    bonuses: [
      {
        title: 'Archangel Michael Cord-Cutting Meditation',
        description:
          'A guided meditation designed around the traditional spiritual practice of releasing perceived negative energetic attachments and cultivating emotional clarity.',
        highlights: [
          'Introduction to energetic cord-cutting concepts.',
          'Guided Archangel Michael meditation.',
          'Spiritual reflection and intention-setting.',
          'A guided practice for personal use.',
        ],
        image: SITE_CONFIG.assets.archangelMichaelArt,
      },
    ],
    earlyOffer: {
      kicker: 'Exclusive Early Enrollment Offer',
      title: 'Join Angel Reiki and Receive an Exclusive Masterclass as a Gift!',
      subtitle:
        'Take action during qualifying early enrollment to receive complimentary access to the Angel Nitika Masterclass.',
      marketPrice: 3555,
      regularPrice: 2555,
      earlyPrice: 1555,
      bonusTitle: 'Angel Nitika Masterclass',
      bonusValue: 888,
      bonusDescription:
        'Available strictly for qualifying early enrollments completed under the current cohort offer. Confirm cohort eligibility with the DivyaShakti team upon enquiry.',
      ctaLabel: 'Claim Early Enrollment Benefits',
    },
    includedChecklist: [
      { text: '3-Day Angel Reiki Live Group Learning Program.' },
      { text: 'Complete 8-Module Angel Reiki Curriculum.' },
      { text: 'Introduction to all 15 Archangels.' },
      { text: 'Self-healing & distance-healing frameworks.' },
      { text: 'Guided live Angel Reiki Attunement.' },
      { text: 'Archangel Michael Cord-Cutting Meditation Bonus.' },
      {
        text: 'Complimentary Angel Nitika Masterclass for qualifying early enrollments.',
        isBonus: true,
        note: 'Standalone value ₹888 · Confirm eligibility for the active cohort upon enquiry.',
      },
    ],
    valueBreakdown: {
      items: [
        {
          num: '01',
          name: 'Angel Reiki Healing Program (3 Days Live)',
          sub: 'Complete live online guided training & attunement',
          amount: 3555,
          tag: 'Included',
        },
        {
          num: '02',
          name: 'Archangels Healing (15 Archangels)',
          sub: 'Guided study of all 15 Archangels & healing associations',
          amount: 2555,
          tag: 'Included',
        },
        {
          num: '03',
          name: 'Archangel Michael Cord-Cutting Meditation',
          sub: 'Guided meditation for releasing energetic attachments',
          amount: 1555,
          tag: 'Included',
        },
        {
          num: '+',
          name: 'Angel Nitika Masterclass',
          sub: 'Complimentary bonus for qualifying early enrollments',
          amount: 888,
          tag: 'FREE',
          isBonus: true,
        },
      ],
      coreTotal: 7665,
      grandTotal: 8553,
      finalPrice: 1555,
      finalLabel: "Today's Early Enrollment Price",
      summaryNote:
        'Includes the 3-Day Live Group Learning Program, Archangel Michael Cord-Cutting Meditation, and the complimentary Angel Nitika Masterclass for qualifying early enrollments.',
    },
    faqs: [
      {
        question: 'What is Angel Reiki?',
        answer:
          'Within spiritual healing traditions, Angel Reiki is a contemplative learning modality bringing together Reiki principles, angelic prayers, invocations, meditation and healing intentions. It is taught strictly as spiritual education and personal practice.',
      },
      {
        question: 'What will I learn during the three-day program?',
        answer:
          'Across 3 live online days, the curriculum covers eight structured modules: Introduction to Angel Reiki, Angel Prayers & Invocations, Sacred Angel Reiki Symbols, the Complete Angel Reiki Healing Process (self, distance, and in-person fundamentals), Angel Reiki Attunement, a guided introduction to 15 Archangels, Guardian Angels, and Angel Numbers (111–555), Switchwords & Mantras.',
      },
      {
        question: 'Can complete beginners join?',
        answer:
          'Yes. The Angel Reiki Healing Program is structured for complete beginners as well as existing Reiki practitioners, Tarot readers, Astrologers and spiritual seekers exploring an additional modality.',
      },
      {
        question: 'Will I receive Angel Reiki attunement?',
        answer:
          'Yes. Module 05 includes an introduction to Angel Reiki attunement, an explanation of the attunement process, and a guided live attunement session during the program.',
      },
      {
        question: 'What is the early enrollment offer?',
        answer:
          'The special early enrollment fee is ₹1,555 for a combined value of ₹8,553 (Angel Reiki Healing Program ₹3,555 + Archangels Healing ₹2,555 + Archangel Michael Cord-Cutting Meditation ₹1,555 + complimentary Angel Nitika Masterclass ₹888 for qualifying early enrollments).',
      },
      {
        question: 'How are the live sessions scheduled?',
        answer:
          'The program runs as a 3-Day Live Online Group Learning Program. Available batch dates, timings (morning, afternoon or evening depending on cohort) and joining details are shared upon enquiry and enrollment confirmation.',
      },
      {
        question: 'Will I get the certificate after completion?',
        answer:
          'Yes. Learners who complete the 3-Day Live Online Angel Reiki Healing Program receive a certificate of completion from DivyaShakti Occult Sciences.',
      },
    ],
    batchNote:
      'Upcoming 3-day batch timings are confirmed per cohort. Connect with DivyaShakti to receive the latest schedule and joining details.',
    audienceHeading: 'Is This Program Right for You?',
    finalCtaTitle: 'Your Journey Into the World of Angels Begins Here.',
    finalCtaSubtitle:
      'Explore Angel Reiki, discover the 15 Archangels and learn structured spiritual healing practices with DivyaShakti Occult Sciences.',
    finalCtaMeta: ['EARLY OFFER ₹1,555', '3-Day Live Online', 'Certificate Included'],
    seoTitle: 'Angel Reiki Healing Program | DivyaShakti Occult Sciences',
    seoDescription:
      'Join the 3-day live online Angel Reiki Healing Program at DivyaShakti Occult Sciences. Learn Angel Reiki, 15 Archangels, symbols, prayers, attunement, and self/distance healing.',
  },
  {
    slug: 'money-reiki',
    number: '03',
    title: 'Money Reiki',
    shortTitle: 'Money Reiki',
    subtitle: 'Specialised Spiritual Learning Modality — Launching Soon',
    category: 'Abundance & Prosperity Modalities',
    modality: 'Reiki & Healing',
    durationTier: 'unconfirmed',
    durationLabel: 'Duration to be confirmed',
    format: 'Live Online Learning (format details pending confirmation)',
    price: null,
    priceNote: 'Pricing to be announced upon launch confirmation',
    availability: 'Coming Soon',
    featured: true,
    ctaLabel: 'Explore Money Reiki',
    image: SITE_CONFIG.assets.moneyReikiArt,
    imageAlt: 'Interlocking golden sacred geometry representing the Money Reiki modality',
    shortDescription:
      'A dedicated spiritual learning modality within the DivyaShakti learning ecosystem prepared for learners wishing to explore the spiritual practices and concepts associated with Money Reiki.',
    heroHeadlinePrefix: 'Explore Spiritual Abundance Perspectives With',
    heroHeadlineAccent: 'Money Reiki',
    heroSubheadline:
      'A Specialised Learning Experience Being Prepared Within the DivyaShakti Occult Sciences Ecosystem.',
    heroChecklist: [
      'Part of the Specialised DivyaShakti Ecosystem',
      'Curriculum Details Finalised Prior to Launch',
      'Duration & Live Batch Schedule Coming Soon',
      'Official Pricing Announced Upon Opening',
      'Priority Notification via Interest Registration',
    ],
    heroCtaNote: 'Register your interest to be notified when official batch details go live.',
    heroHighlightTitle: 'Official Launch: Coming Soon',
    heroHighlightSub: 'Register Interest · DivyaShakti Occult Sciences',
    introHeading: 'About the Money Reiki Learning Track',
    introLead: 'Transparently Prepared Ahead of Official Curriculum & Schedule Release.',
    introImage: SITE_CONFIG.assets.offerCelestialArt,
    introImageAlt: 'Golden celestial feathers illuminated softly on deep obsidian background',
    introCaption:
      'No unconfirmed curriculum, dates, or pricing are published until officially finalised by DivyaShakti Occult Sciences.',
    introPillars: [
      { num: '01', text: 'Dedicated modality within DivyaShakti Occult Sciences' },
      { num: '02', text: 'Framed strictly for spiritual education & reflection' },
      { num: '03', text: 'Curriculum & duration announced upon confirmation' },
      { num: '04', text: 'Fee structure shared prior to registration opening' },
      { num: '05', text: 'Priority updates sent to registered learners' },
    ],
    whyLearnKicker: 'Program Snapshot',
    whyLearnHeading: 'What to Expect as Money Reiki Launches',
    whyLearnLead: 'Key details prepared for confirmation ahead of the inaugural cohort.',
    whyLearnCards: [
      {
        num: '01',
        title: 'Dedicated Modality',
        description: 'Hosted inside DivyaShakti’s curated ecosystem of rare and specialised occult sciences.',
        icon: 'feather',
      },
      {
        num: '02',
        title: 'Educational Framing',
        description: 'Presented thoughtfully for spiritual reflection and study without financial promises.',
        icon: 'heart',
      },
      {
        num: '03',
        title: 'Confirmed Syllabus',
        description: 'Full module breakdown will be published here once officially finalised.',
        icon: 'book',
      },
      {
        num: '04',
        title: 'Clear Schedule',
        description: 'Cohort dates, timings and session duration are announced together before enrollment opens.',
        icon: 'compass',
      },
      {
        num: '05',
        title: 'Reflective Focus',
        description: 'Designed to invite calm awareness and mindful contemplation around abundance concepts.',
        icon: 'eye',
      },
      {
        num: '06',
        title: 'Priority Notification',
        description: 'Register your interest now so our team can share confirmed details first.',
        icon: 'layers',
      },
    ],
    whyLearnTransition: 'Register your interest to receive official Money Reiki launch updates first.',
    timeline: [
      {
        step: '01',
        title: 'Stage 1: Interest Registration',
        desc: 'Submit your interest on this page to join the priority notification list.',
      },
      {
        step: '02',
        title: 'Stage 2: Curriculum Confirmation',
        desc: 'Official module outline, duration, and session structure are published transparently.',
      },
      {
        step: '03',
        title: 'Stage 3: Schedule & Fee Announcement',
        desc: 'Confirmed cohort dates, timings, and enrollment pricing are shared before doors open.',
      },
      {
        step: '04',
        title: 'Stage 4: Live Enrollment Opens',
        desc: 'Registered learners receive priority enrollment access and joining instructions.',
      },
    ],
    overview: [
      'Money Reiki is presented as a specialised learning modality within the DivyaShakti Occult Sciences ecosystem.',
      'This dedicated landing page mirrors our complete workshop format while keeping unconfirmed curriculum, duration, session schedule and pricing fields intentionally open until officially finalised by DivyaShakti.',
    ],
    highlights: [
      'Part of the specialised DivyaShakti learning ecosystem',
      'Curriculum details: To be updated upon confirmation',
      'Duration & batch schedule: To be updated upon confirmation',
      'Fee & enrollment details: To be updated upon confirmation',
    ],
    whatYouWillLearn: [],
    curriculum: [],
    platformPillars: [
      {
        id: 'recordings',
        title: 'Live & Cohort Details',
        description:
          'Confirmed session delivery format, duration, and recording policy will be published ahead of enrollment opening.',
      },
      {
        id: 'certification',
        title: 'Quality Standards',
        description:
          'Backed by DivyaShakti Occult Sciences (MSME Registered & ISO 9001:2015 Certified) with clear, honest presentation.',
      },
      {
        id: 'support',
        title: 'Priority Updates',
        description:
          'Our team notifies learners on the interest list once official Money Reiki dates, curriculum and fees are finalised.',
      },
    ],
    whoShouldJoin: [
      {
        title: 'Learners Exploring Money Reiki',
        description:
          'Spiritual seekers who wish to be notified as soon as official curriculum and enrollment details go live.',
      },
      {
        title: 'Existing Reiki Learners',
        description:
          'Practitioners interested in expanding their awareness of specialised Reiki-inspired traditions.',
      },
      {
        title: 'Spiritual Seekers',
        description:
          'Individuals seeking calm, respectful educational study around abundance concepts without hype.',
      },
      {
        title: 'DivyaShakti Community',
        description:
          'Returning learners who want early access updates whenever new specialised programs launch.',
      },
    ],
    includedChecklist: [
      { text: 'Priority notification when official Money Reiki batch dates are announced.' },
      { text: 'First access to the confirmed syllabus and session format.' },
      { text: 'Transparent enrollment fee details before registration opens.' },
      { text: 'Direct support from the DivyaShakti Occult Sciences team.' },
    ],
    bonuses: [],
    faqs: [
      {
        question: 'When will Money Reiki curriculum and pricing be announced?',
        answer:
          'Program curriculum, duration, benefits and pricing fields are intentionally kept open until officially confirmed by DivyaShakti. Register your interest to be notified when details are published.',
      },
      {
        question: 'Can I enquire about upcoming Money Reiki batches?',
        answer:
          'Yes. Use the Register Interest button on this page to let our team know you are interested in Money Reiki, and we will follow up once official batch information is available.',
      },
      {
        question: 'Are any financial outcomes promised?',
        answer:
          'No. All programs at DivyaShakti Occult Sciences are presented strictly for spiritual education, contemplation and personal reflection without financial, medical or legal guarantees.',
      },
    ],
    batchNote:
      'Official curriculum, duration, benefits and fee details for Money Reiki will be published once confirmed by DivyaShakti.',
    audienceHeading: 'Who This Upcoming Track Is For',
    finalCtaTitle: 'Be First to Know When Money Reiki Launches.',
    finalCtaSubtitle:
      'Register your interest today to receive confirmed curriculum, schedule and fee announcements from DivyaShakti Occult Sciences.',
    finalCtaMeta: ['COMING SOON', 'Priority Updates', 'DivyaShakti Occult Sciences'],
    seoTitle: 'Money Reiki | DivyaShakti Occult Sciences',
    seoDescription:
      'Explore Money Reiki, a dedicated spiritual learning modality within the DivyaShakti Occult Sciences ecosystem. Enquire to receive official updates when announced.',
  },
];

export const MODALITY_CATEGORIES: ModalityCategory[] = [
  {
    id: 'angelic-modalities',
    index: '01',
    title: 'Angelic Modalities',
    description:
      'Traditional learning paths centered on angelic connection, prayers, invocations and Archangel studies.',
    image: SITE_CONFIG.assets.heroSecondaryArt,
  },
  {
    id: 'reiki-and-healing',
    index: '02',
    title: 'Reiki & Healing',
    description:
      'Structured energy-healing modalities introducing self-healing, distance concepts and guided attunements.',
    image: SITE_CONFIG.assets.heroMainArt,
  },
  {
    id: 'abundance-and-prosperity',
    index: '03',
    title: 'Abundance & Prosperity Modalities',
    description:
      'Specialised spiritual practices oriented around intention-setting, mindfulness and abundance traditions.',
    image: SITE_CONFIG.assets.angelNitikaArt,
  },
  {
    id: 'spiritual-development',
    index: '04',
    title: 'Spiritual Development',
    description:
      'Reflective disciplines supporting intuition, meditation, inner awareness and disciplined personal study.',
    image: SITE_CONFIG.assets.introAngelicArt,
  },
  {
    id: 'sacred-symbols-and-practices',
    index: '05',
    title: 'Sacred Symbols & Practices',
    description:
      'Exploration of traditional sacred geometry, symbolic systems, prayers, switchwords and mantras.',
    image: SITE_CONFIG.assets.moneyReikiArt,
  },
  {
    id: 'ancient-occult-traditions',
    index: '06',
    title: 'Ancient Occult Traditions',
    description:
      'Classical streams of esoteric knowledge curated for thoughtful study by contemporary learners.',
    image: SITE_CONFIG.assets.longTermWisdomArt,
  },
  {
    id: 'specialised-energy-practices',
    index: '07',
    title: 'Specialised Energy Practices',
    description:
      'Focused meditative and energetic practices offered through dedicated workshops and guided cohorts.',
    image: SITE_CONFIG.assets.archangelMichaelArt,
  },
  {
    id: 'advanced-occult-learning',
    index: '08',
    title: 'Advanced Occult Learning',
    description:
      'Extended structured learning tracks designed for dedicated students and practicing occult learners.',
    image: SITE_CONFIG.assets.finalCtaSanctuaryArt,
  },
];

/**
 * Scalable modality directory.
 * Only confirmed, non-fabricated entries are populated here.
 * Additional verified modalities can be appended as they are officially documented.
 */
export const MODALITIES_DIRECTORY: ModalityEntry[] = [
  {
    id: 'angel-reiki-healing',
    name: 'Angel Reiki Healing',
    categoryId: 'reiki-and-healing',
    categoryName: 'Reiki & Healing',
    shortIntro: 'Structured healing modality combining Reiki principles with angelic traditions.',
    learningDescription:
      'Covered in the 3-day live group program including prayers, invocations, sacred symbols, self & distance healing, attunement and 15 Archangels.',
    associatedProgramSlug: 'angel-reiki-healing',
    associatedProgramTitle: 'Angel Reiki Healing Program',
    statusNote: 'Program Available',
  },
  {
    id: 'angel-nitika-activation',
    name: 'Angel Nitika Activation',
    categoryId: 'abundance-and-prosperity',
    categoryName: 'Abundance & Prosperity Modalities',
    shortIntro: 'Angelic modality focused on abundance traditions and intention-setting.',
    learningDescription:
      'Introduced through the dedicated one-day live Angel Nitika Activation Masterclass.',
    associatedProgramSlug: 'angel-nitika-activation',
    associatedProgramTitle: 'Angel Nitika Activation Masterclass',
    statusNote: 'Masterclass Available',
  },
  {
    id: 'money-reiki',
    name: 'Money Reiki',
    categoryId: 'abundance-and-prosperity',
    categoryName: 'Abundance & Prosperity Modalities',
    shortIntro: 'Specialised spiritual learning modality within the DivyaShakti ecosystem.',
    learningDescription:
      'Dedicated curriculum description and program structure will be added once officially confirmed.',
    associatedProgramSlug: 'money-reiki',
    associatedProgramTitle: 'Money Reiki',
    statusNote: 'Coming Soon',
  },
  {
    id: 'archangel-studies',
    name: '15 Archangels Study',
    categoryId: 'angelic-modalities',
    categoryName: 'Angelic Modalities',
    shortIntro: 'Guided introduction to the traditional roles and associations of 15 Archangels.',
    learningDescription:
      'Studied within Module 06 of the Angel Reiki Healing Program, covering elements, colours, crystals and spiritual symbolism.',
    associatedProgramSlug: 'angel-reiki-healing',
    associatedProgramTitle: 'Angel Reiki Healing Program',
    statusNote: 'Part of Angel Reiki Program',
  },
  {
    id: 'angelic-prayers-invocations',
    name: 'Angelic Prayers & Invocations',
    categoryId: 'angelic-modalities',
    categoryName: 'Angelic Modalities',
    shortIntro: 'Traditional prayers, invocation etiquette and contemplative angelic routines.',
    learningDescription:
      'Explored as part of structured Angel Reiki learning for daily personal spiritual reflection.',
    associatedProgramSlug: 'angel-reiki-healing',
    associatedProgramTitle: 'Angel Reiki Healing Program',
    statusNote: 'Part of Angel Reiki Program',
  },
  {
    id: 'archangel-michael-cord-cutting',
    name: 'Archangel Michael Cord-Cutting Meditation',
    categoryId: 'specialised-energy-practices',
    categoryName: 'Specialised Energy Practices',
    shortIntro: 'Guided meditative practice centered on energetic cord-cutting concepts.',
    learningDescription:
      'Offered as a special bonus guided session alongside the Angel Reiki Healing Program.',
    associatedProgramSlug: 'angel-reiki-healing',
    associatedProgramTitle: 'Angel Reiki Healing Program',
    statusNote: 'Bonus Session',
  },
  {
    id: 'angel-numbers-switchwords-mantras',
    name: 'Angel Numbers, Switchwords & Mantras',
    categoryId: 'sacred-symbols-and-practices',
    categoryName: 'Sacred Symbols & Practices',
    shortIntro: 'Study of repeating numerical patterns (111–555), switchwords and sacred mantras.',
    learningDescription:
      'Introduced in Module 08 of the Angel Reiki Healing Program as reflective spiritual literacy.',
    associatedProgramSlug: 'angel-reiki-healing',
    associatedProgramTitle: 'Angel Reiki Healing Program',
    statusNote: 'Part of Angel Reiki Program',
  },
  {
    id: 'guardian-angels-reflection',
    name: 'Guardian Angels Connection',
    categoryId: 'spiritual-development',
    categoryName: 'Spiritual Development',
    shortIntro: 'Traditional perspectives and reflective practices centered on Guardian Angels.',
    learningDescription:
      'Covered in Module 07 of the Angel Reiki Healing Program.',
    associatedProgramSlug: 'angel-reiki-healing',
    associatedProgramTitle: 'Angel Reiki Healing Program',
    statusNote: 'Part of Angel Reiki Program',
  },
];

export const LIVE_WORKSHOPS: WorkshopEvent[] = [
  {
    id: 'ws-angel-nitika',
    title: 'Angel Nitika Activation Masterclass',
    category: 'One-Day Masterclass',
    dateLabel: 'Next batch date to be announced',
    timeLabel: 'Schedule shared upon confirmation',
    batchPreference: 'Flexible batch availability depends on cohort',
    format: 'Live Online Masterclass',
    status: 'Registration Open',
    programSlug: 'angel-nitika-activation',
    description:
      'One-day live masterclass introducing Angel Nitika and traditional spiritual practices associated with angelic abundance, intention-setting and activation.',
    ctaLabel: 'View Landing Page',
  },
  {
    id: 'ws-angel-reiki',
    title: 'Angel Reiki Healing Program',
    category: 'Live Group Program',
    dateLabel: 'Next 3-day batch date to be announced',
    timeLabel: 'Morning / Afternoon / Evening batches vary by cohort',
    batchPreference: '3-Day Live Group Program',
    format: 'Live Online Group Learning',
    status: 'Registration Open',
    programSlug: 'angel-reiki-healing',
    description:
      'Structured three-day live group program covering Angel Reiki foundations, 15 Archangels, attunement, prayers, invocations, symbols, and self & distance healing.',
    ctaLabel: 'View Landing Page',
  },
  {
    id: 'ws-money-reiki',
    title: 'Money Reiki',
    category: 'Special Learning Event',
    dateLabel: 'Date to be announced',
    timeLabel: 'Timing to be announced',
    batchPreference: 'Pending official program confirmation',
    format: 'Online Learning (TBA)',
    status: 'Coming Soon',
    programSlug: 'money-reiki',
    description:
      'Specialised spiritual learning modality within the DivyaShakti ecosystem. Register your interest to be notified when schedule and curriculum details are published.',
    ctaLabel: 'View Landing Page',
  },
];

export const WHY_DIVYASHAKTI_ITEMS = [
  {
    num: '01',
    title: 'Specialised Modalities',
    description: 'Explore rare and differentiated Occult learning experiences.',
    icon: 'compass' as const,
  },
  {
    num: '02',
    title: '100+ Learning Modalities',
    description: 'Discover a diverse ecosystem of specialised practices.',
    icon: 'layers' as const,
  },
  {
    num: '03',
    title: 'Live Online Learning',
    description: 'Participate in mentor-led online sessions.',
    icon: 'video' as const,
  },
  {
    num: '04',
    title: 'Flexible Batches',
    description: 'Explore available morning, afternoon and evening sessions.',
    icon: 'clock' as const,
  },
  {
    num: '05',
    title: 'Structured Learning',
    description: 'Learn through short-term, mid-term and long-term programs.',
    icon: 'book' as const,
  },
  {
    num: '06',
    title: 'Dedicated Learning Platform',
    description: 'Discover multiple learning opportunities under one brand.',
    icon: 'shield' as const,
  },
];

export const LIVE_BATCH_SLOTS = [
  {
    label: 'Morning Batches',
    detail: 'Structured early-day live sessions when scheduled for a program cohort.',
  },
  {
    label: 'Afternoon Batches',
    detail: 'Mid-day live learning options subject to individual program availability.',
  },
  {
    label: 'Evening Batches',
    detail: 'After-work live sessions announced per workshop and mentor schedule.',
  },
  {
    label: 'Scheduled Live Masterclasses',
    detail: 'Focused single-day online experiences introducing specific modalities.',
  },
  {
    label: 'Specialised Group Learning',
    detail: 'Collaborative multi-day cohorts designed for guided progression.',
  },
  {
    label: 'Mentor-Led Workshops',
    detail: 'Interactive live guidance directly from experienced occult practitioners.',
  },
];

export const ABOUT_SECTIONS = {
  introduction:
    'DivyaShakti Occult Sciences is a dedicated Occult Sciences learning platform based in Delhi, India, bringing together rare, specialised and authentic Occult Modalities from different traditions.',
  vision:
    'To establish DivyaShakti as a recognised destination for specialised Occult Sciences learning, bringing together ancient wisdom, rare modalities and modern educational experiences.',
  mission:
    'To make specialised Occult Sciences knowledge accessible through structured learning programs, live workshops and mentor-led educational experiences.',
  philosophy:
    'We believe that learning should go beyond conventional boundaries and encourage people to explore diverse traditions, knowledge systems and spiritual practices with curiosity and an open mind.',
  approach: [
    {
      title: 'Structured Progression',
      description:
        'Programs are organised into short-term masterclasses, mid-term workshops and long-term learning tracks so learners can choose the depth that fits their journey.',
    },
    {
      title: 'Live Mentor-Led Guidance',
      description:
        'Sessions are conducted live online, encouraging direct learning, attentive explanation of traditional concepts and respectful spiritual study.',
    },
    {
      title: 'Clarity Over Hype',
      description:
        'We present every modality honestly—distinguishing confirmed program details from upcoming offerings and framing spiritual learning educationally.',
    },
  ],
  whyExists: [
    'Many rare and specialised Occult Modalities remain scattered, poorly documented or difficult for sincere learners to approach in a structured way.',
    'DivyaShakti Occult Sciences exists to create one coherent, respectful and modern learning platform where curious beginners, spiritual seekers and practitioners can explore authentic traditions with clarity.',
  ],
};

export interface SelfPacedCourse {
  slug: string;
  number: string;
  title: string;
  category: string;
  modality: string;
  level: 'Beginner Friendly' | 'All Levels';
  format: string;
  availability: 'Coming Soon';
  releaseNote: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  topics: string[];
}

export const SELF_PACED_COURSES: SelfPacedCourse[] = [
  {
    slug: 'angel-reiki-self-paced',
    number: '01',
    title: 'Angel Reiki Foundations (Self-Paced)',
    category: 'Angelic Modalities',
    modality: 'Angel Reiki',
    level: 'Beginner Friendly',
    format: 'Self-Paced Recorded Learning',
    availability: 'Coming Soon',
    releaseNote: 'Pricing, lesson count & access details to be announced upon release',
    image: SITE_CONFIG.assets.heroMainArt,
    imageAlt: 'Three classical angels illuminated in warm golden light representing Angel Reiki self-paced study',
    shortDescription:
      'A structured self-paced study track introducing core Angel Reiki principles, foundational prayers, invocations and contemplative self-practice concepts.',
    topics: [
      'Foundations of Angel Reiki & angelic energy awareness',
      'Introduction to angelic prayers, invocations and intention setting',
      'Module duration, access window & enrollment fee announced at launch',
    ],
  },
  {
    slug: 'archangel-studies-self-paced',
    number: '02',
    title: 'Understanding the 15 Archangels (Self-Paced)',
    category: 'Angelic Modalities',
    modality: 'Angelic Studies',
    level: 'All Levels',
    format: 'Self-Paced Recorded Learning',
    availability: 'Coming Soon',
    releaseNote: 'Pricing, lesson count & access details to be announced upon release',
    image: SITE_CONFIG.assets.archangelMichaelArt,
    imageAlt: 'Classical artwork of Archangel Michael representing the self-paced Archangel study course',
    shortDescription:
      'An independent study course exploring the traditional attributes, symbolism and reflective invocations associated with the 15 Archangels.',
    topics: [
      'Traditional roles and symbolism of the 15 Archangels',
      'Structured journaling and contemplative study prompts',
      'Curriculum release dates & fee confirmed upon official launch',
    ],
  },
  {
    slug: 'angel-nitika-self-paced',
    number: '03',
    title: 'Angel Nitika: Abundance & Invocation Study',
    category: 'Abundance & Prosperity Modalities',
    modality: 'Angelic Modalities',
    level: 'Beginner Friendly',
    format: 'Self-Paced Recorded Learning',
    availability: 'Coming Soon',
    releaseNote: 'Pricing, lesson count & access details to be announced upon release',
    image: SITE_CONFIG.assets.angelNitikaArt,
    imageAlt: 'Sacred golden candlelight composition representing Angel Nitika self-paced study',
    shortDescription:
      'A recorded companion track exploring Angel Nitika, traditional abundance-oriented spiritual practices and mindful intention-setting at your own pace.',
    topics: [
      'Traditional context of Angel Nitika in angelic studies',
      'Guided reflection on clarity, gratitude and spiritual intention',
      'Exact module breakdown & fee shared ahead of release',
    ],
  },
  {
    slug: 'money-reiki-self-paced',
    number: '04',
    title: 'Money Reiki Concepts & Reflection',
    category: 'Abundance & Prosperity Modalities',
    modality: 'Reiki & Healing',
    level: 'All Levels',
    format: 'Self-Paced Recorded Learning',
    availability: 'Coming Soon',
    releaseNote: 'Pricing, lesson count & access details to be announced upon release',
    image: SITE_CONFIG.assets.moneyReikiArt,
    imageAlt: 'Interlocking golden sacred geometry representing the Money Reiki self-paced track',
    shortDescription:
      'A self-guided spiritual education track introducing concepts and reflective practices associated with Money Reiki within the DivyaShakti ecosystem.',
    topics: [
      'Core concepts of Money Reiki framed for spiritual education',
      'Self-reflection exercises for personal mindset and awareness',
      'Release schedule & enrollment fee confirmed prior to opening',
    ],
  },
];

export type DigitalProductCategory =
  | 'Kitchen & Spice Remedies'
  | 'Energy & Ritual Remedies'
  | 'Switch Words & Codes';

export interface DigitalProduct {
  slug: string;
  title: string;
  question: string;
  category: DigitalProductCategory;
  price: number;
  icon: 'leaf' | 'sparkles' | 'wand' | 'flame' | 'sprout' | 'sun';
  image: string;
  imageAlt: string;
  cropInset?: boolean;
  formatLabel: string;
  summary: string;
  highlights: string[];
}

export const DIGITAL_PRODUCT_CATEGORIES: ('All' | DigitalProductCategory)[] = [
  'All',
  'Kitchen & Spice Remedies',
  'Energy & Ritual Remedies',
  'Switch Words & Codes',
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    slug: 'cumin-seeds-remedies',
    title: 'Cumin Seeds Remedies',
    question: 'Cumin Seeds Remedies — Simple Sacred Practices for Everyday Life',
    category: 'Kitchen & Spice Remedies',
    price: 99,
    icon: 'leaf',
    image: SITE_CONFIG.assets.remedyCuminSeeds,
    imageAlt: 'Cumin Seeds Remedies digital guide cover featuring a hammered brass bowl of cumin seeds and glowing diyas',
    formatLabel: 'Digital PDF Remedy Guide',
    summary:
      'Discover simple, traditional spiritual remedies using everyday cumin seeds (jeera) curated for mindfulness, clearing stagnation, and inviting balanced energy at home.',
    highlights: [
      'Easy step-by-step cumin seed practices using household items',
      'Traditional intentions for harmony, focus, and positivity',
      'Clear guidance on timing, mindful preparation, and respectful disposal',
      'Instant-reading digital PDF format you can revisit anytime',
    ],
  },
  {
    slug: 'new-year-remedies',
    title: 'New Year Remedies',
    question: 'New Year Remedies — Reset Your Energy & Set Fresh Intentions',
    category: 'Energy & Ritual Remedies',
    price: 99,
    icon: 'sparkles',
    image: SITE_CONFIG.assets.remedyNewYear,
    imageAlt: 'New Year Remedies digital guide cover featuring glowing golden lanterns, brass diyas, and a crimson-tied scroll',
    formatLabel: 'Digital PDF Remedy Guide',
    summary:
      'Begin a new chapter with grounded spiritual rituals, cleansing practices, and intention-setting remedies curated to welcome clarity, gratitude, and fresh momentum.',
    highlights: [
      'Practical year-start cleansing and space-refresh rituals',
      'Intention-setting prompts and symbolic practices for a strong beginning',
      'Simple daily affirmations and mindfulness reminders',
      'Easy-to-follow digital PDF guide for individuals and families',
    ],
  },
  {
    slug: 'magical-switch-words-codes-for-success',
    title: 'Magical Switch Words & Codes for Success',
    question: 'Magical Switch Words & Codes for Success',
    category: 'Switch Words & Codes',
    price: 99,
    icon: 'wand',
    image: SITE_CONFIG.assets.remedySwitchWords,
    imageAlt: 'Magical Switch Words and Codes for Success digital guide cover with an illuminated open journal and golden pen',
    formatLabel: 'Digital PDF Guide',
    summary:
      'A focused collection of empowering switch words, healing codes, and mindful chanting techniques designed to support confidence, motivation, clarity, and goal alignment.',
    highlights: [
      'Curated switch words and codes organized by everyday success goals',
      'How to chant, write, and integrate codes into your daily routine',
      'Practical mindset pairings for focus, opportunities, and calm action',
      'Compact, easy-reference digital PDF format',
    ],
  },
  {
    slug: 'camphor-remedies',
    title: 'Camphor Remedies',
    question: 'Camphor Remedies — Purify Your Space & Refresh Your Energy',
    category: 'Energy & Ritual Remedies',
    price: 99,
    icon: 'flame',
    image: SITE_CONFIG.assets.remedyCamphor,
    imageAlt: 'Camphor Remedies digital guide cover featuring a brass camphor burner with a golden flame and white jasmine',
    formatLabel: 'Digital PDF Remedy Guide',
    summary:
      'Learn traditional camphor (kapoor) remedies cherished across spiritual households for uplifting room atmosphere, peaceful evenings, and releasing heavy lingering energy.',
    highlights: [
      'Step-by-step camphor rituals for home peace and energetic freshness',
      'Safe handling tips and mindful evening routines',
      'Simple pairings with salt, cloves, and sacred intention-setting',
      'Delivered in a clear, printable digital PDF format',
    ],
  },
  {
    slug: 'coriander-remedies',
    title: 'Coriander Remedies',
    question: 'Coriander Remedies — Practical Traditions for Balance & Harmony',
    category: 'Kitchen & Spice Remedies',
    price: 99,
    icon: 'sprout',
    image: SITE_CONFIG.assets.remedyCoriander,
    imageAlt: 'Coriander Remedies digital guide cover featuring a golden bowl of coriander seeds, fresh green leaves, and a diya',
    cropInset: true,
    formatLabel: 'Digital PDF Remedy Guide',
    summary:
      'Explore approachable household remedies featuring whole coriander seeds (dhania) rooted in traditional spiritual practices for calm flow, renewal, and positive home energy.',
    highlights: [
      'Simple household practices using whole coriander seeds',
      'Traditional perspectives on abundance mindset and peaceful flow',
      'Easy instructions requiring minimal time and everyday ingredients',
      'Structured digital PDF guide for convenient reference',
    ],
  },
  {
    slug: 'cinnamon-wonders-remedies',
    title: 'Cinnamon Wonders Remedies',
    question: 'Cinnamon Wonders Remedies — Rituals for Warmth & Prosperity',
    category: 'Kitchen & Spice Remedies',
    price: 99,
    icon: 'sun',
    image: SITE_CONFIG.assets.remedyCinnamon,
    imageAlt: 'Cinnamon Wonders Remedies digital guide cover featuring rolled cinnamon sticks tied in gold twine and brass lamps',
    cropInset: true,
    formatLabel: 'Digital PDF Remedy Guide',
    summary:
      'A warm, inspiring guide to classic cinnamon (dalchini) spiritual remedies—covering simple doorway rituals, intention practices, and aromatic routines to uplift your environment.',
    highlights: [
      'Popular cinnamon stick and powder practices explained clearly',
      'Mindful home-refresh rituals for warmth, optimism, and vitality',
      'Clear notes on safe everyday use and consistency',
      'Delivered in a refined digital PDF format',
    ],
  },
];



