
export type NakshatraSegment = {
  name: string;
  pada: string;
};

export type Rashi = {
  slug: string;
  name: string;
  nepali: string;
  sanskrit: string;
  symbol: string;
  element: string;
  modality: string;
  ruler: string;
  nature: string;
  description: string;
  strengths: string[];
  challenges: string[];
  career: string;
  relationships: string;
  finance: string;
  wellbeing: string;
  nakshatras: NakshatraSegment[];
  mantra: string;
};

export const rashis: Rashi[] = [
  {
    slug: "aries",
    name: "Aries",
    nepali: "मेष",
    sanskrit: "Mesha",
    symbol: "♈",
    element: "Fire",
    modality: "Movable",
    ruler: "Mars",
    nature: "Energetic, courageous and independent",
    description:
      "Mesha is the first sign of the zodiac. Ruled by Mars, it represents initiative, courage, ambition and the desire to take action.",
    strengths: [
      "Courageous and confident",
      "Natural leadership",
      "Independent and determined",
      "Energetic and enthusiastic",
      "Quick to take initiative",
    ],
    challenges: [
      "Impatience",
      "Impulsive decisions",
      "Short temper",
      "Difficulty accepting limitations",
    ],
    career:
      "Traditionally associated with leadership, engineering, entrepreneurship, military service, sports and fields requiring initiative.",
    relationships:
      "Values honesty, enthusiasm and independence. Benefits from patience, emotional awareness and thoughtful communication.",
    finance:
      "Can be ambitious about financial growth. Careful planning and avoiding impulsive spending are useful themes.",
    wellbeing:
      "Traditional interpretations emphasize managing excess energy, maintaining physical activity and developing patience.",
    nakshatras: [
      { name: "Ashwini", pada: "All four padas" },
      { name: "Bharani", pada: "All four padas" },
      { name: "Krittika", pada: "First pada" },
    ],
    mantra: "ॐ अं अंगारकाय नमः",
  },
  {
    slug: "taurus",
    name: "Taurus",
    nepali: "वृषभ",
    sanskrit: "Vrishabha",
    symbol: "♉",
    element: "Earth",
    modality: "Fixed",
    ruler: "Venus",
    nature: "Stable, practical and artistic",
    description:
      "Vrishabha is an earth sign ruled by Venus. It symbolizes stability, material resources, beauty, comfort and perseverance.",
    strengths: [
      "Patient and dependable",
      "Practical and grounded",
      "Appreciation of beauty",
      "Loyal and consistent",
      "Strong perseverance",
    ],
    challenges: [
      "Stubbornness",
      "Resistance to change",
      "Possessiveness",
      "Attachment to comfort",
    ],
    career:
      "Traditionally associated with finance, banking, agriculture, design, music, luxury goods, food and resource management.",
    relationships:
      "Values loyalty, affection, stability and trust. May need flexibility when circumstances change.",
    finance:
      "Associated with savings, possessions and material security. Consistency and long-term planning are emphasized.",
    wellbeing:
      "Traditional symbolism emphasizes balance, comfort, moderation and consistent daily routines.",
    nakshatras: [
      { name: "Krittika", pada: "Last three padas" },
      { name: "Rohini", pada: "All four padas" },
      { name: "Mrigashira", pada: "First two padas" },
    ],
    mantra: "ॐ शुं शुक्राय नमः",
  },
  {
    slug: "gemini",
    name: "Gemini",
    nepali: "मिथुन",
    sanskrit: "Mithuna",
    symbol: "♊",
    element: "Air",
    modality: "Dual",
    ruler: "Mercury",
    nature: "Curious, communicative and adaptable",
    description:
      "Mithuna is ruled by Mercury and represents communication, learning, intelligence, curiosity and the exchange of ideas.",
    strengths: [
      "Intellectually curious",
      "Adaptable and flexible",
      "Excellent communication",
      "Quick learner",
      "Versatile thinking",
    ],
    challenges: [
      "Restlessness",
      "Inconsistency",
      "Scattered attention",
      "Overthinking",
    ],
    career:
      "Traditionally associated with writing, teaching, media, technology, commerce, marketing, research and communication.",
    relationships:
      "Values conversation, intellectual connection and variety. Honest communication supports lasting understanding.",
    finance:
      "May be interested in multiple sources of income. A structured financial plan can help maintain consistency.",
    wellbeing:
      "Traditional interpretations emphasize mental balance, regular routines and avoiding excessive stimulation.",
    nakshatras: [
      { name: "Mrigashira", pada: "Last two padas" },
      { name: "Ardra", pada: "All four padas" },
      { name: "Punarvasu", pada: "First three padas" },
    ],
    mantra: "ॐ बुं बुधाय नमः",
  },
  {
    slug: "cancer",
    name: "Cancer",
    nepali: "कर्कट",
    sanskrit: "Karka",
    symbol: "♋",
    element: "Water",
    modality: "Movable",
    ruler: "Moon",
    nature: "Nurturing, intuitive and protective",
    description:
      "Karka is ruled by the Moon. It represents emotional awareness, home, family, nourishment, memory and protection.",
    strengths: [
      "Compassionate and caring",
      "Strong intuition",
      "Protective nature",
      "Emotional sensitivity",
      "Deep attachment to home",
    ],
    challenges: [
      "Mood fluctuations",
      "Over-sensitivity",
      "Holding on to the past",
      "Difficulty expressing hurt",
    ],
    career:
      "Traditionally associated with hospitality, education, caregiving, food, property, psychology and community-oriented work.",
    relationships:
      "Values emotional security, affection and family bonds. Healthy boundaries and open communication are important.",
    finance:
      "Associated with home, property and security. Long-term stability is often an important financial theme.",
    wellbeing:
      "Traditional symbolism emphasizes emotional balance, rest, nourishment and a supportive home environment.",
    nakshatras: [
      { name: "Punarvasu", pada: "Fourth pada" },
      { name: "Pushya", pada: "All four padas" },
      { name: "Ashlesha", pada: "All four padas" },
    ],
    mantra: "ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः",
  },
  {
    slug: "leo",
    name: "Leo",
    nepali: "सिंह",
    sanskrit: "Simha",
    symbol: "♌",
    element: "Fire",
    modality: "Fixed",
    ruler: "Sun",
    nature: "Confident, expressive and authoritative",
    description:
      "Simha is ruled by the Sun and symbolizes authority, vitality, leadership, self-expression, dignity and creativity.",
    strengths: [
      "Natural leadership",
      "Generosity",
      "Confidence",
      "Creativity",
      "Strong sense of purpose",
    ],
    challenges: [
      "Pride",
      "Need for recognition",
      "Stubbornness",
      "Difficulty accepting criticism",
    ],
    career:
      "Traditionally associated with administration, government, management, entertainment, entrepreneurship and leadership.",
    relationships:
      "Values loyalty, respect, warmth and appreciation. Mutual respect helps relationships flourish.",
    finance:
      "May be drawn to ambitious financial goals and visible achievements. Moderation and planning are useful.",
    wellbeing:
      "Traditional symbolism emphasizes vitality, confidence, creative expression and balanced activity.",
    nakshatras: [
      { name: "Magha", pada: "All four padas" },
      { name: "Purva Phalguni", pada: "All four padas" },
      { name: "Uttara Phalguni", pada: "First pada" },
    ],
    mantra: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः",
  },
  {
    slug: "virgo",
    name: "Virgo",
    nepali: "कन्या",
    sanskrit: "Kanya",
    symbol: "♍",
    element: "Earth",
    modality: "Dual",
    ruler: "Mercury",
    nature: "Analytical, organized and detail-oriented",
    description:
      "Kanya is ruled by Mercury and represents analysis, service, organization, practical intelligence and attention to detail.",
    strengths: [
      "Analytical thinking",
      "Attention to detail",
      "Practical intelligence",
      "Reliability",
      "Problem-solving ability",
    ],
    challenges: [
      "Perfectionism",
      "Excessive criticism",
      "Overthinking",
      "Difficulty relaxing",
    ],
    career:
      "Traditionally associated with analytics, medicine, research, accounting, writing, technology, administration and service.",
    relationships:
      "Often expresses care through practical support and reliability. Emotional openness can strengthen relationships.",
    finance:
      "Associated with careful planning, budgeting, analysis and attention to financial details.",
    wellbeing:
      "Traditional symbolism emphasizes routine, moderation, balance and avoiding excessive worry.",
    nakshatras: [
      { name: "Uttara Phalguni", pada: "Last three padas" },
      { name: "Hasta", pada: "All four padas" },
      { name: "Chitra", pada: "First two padas" },
    ],
    mantra: "ॐ बुं बुधाय नमः",
  },
  {
    slug: "libra",
    name: "Libra",
    nepali: "तुला",
    sanskrit: "Tula",
    symbol: "♎",
    element: "Air",
    modality: "Movable",
    ruler: "Venus",
    nature: "Diplomatic, balanced and relationship-oriented",
    description:
      "Tula is ruled by Venus and symbolizes balance, fairness, relationships, negotiation, aesthetics and harmony.",
    strengths: [
      "Diplomatic",
      "Fair-minded",
      "Socially aware",
      "Appreciation of beauty",
      "Cooperative",
    ],
    challenges: [
      "Indecisiveness",
      "Avoiding confrontation",
      "Dependence on approval",
      "Difficulty setting boundaries",
    ],
    career:
      "Traditionally associated with law, diplomacy, design, business, negotiation, public relations, arts and partnerships.",
    relationships:
      "Values cooperation, equality, affection and mutual respect. Clear boundaries help maintain harmony.",
    finance:
      "Associated with partnerships, negotiation, design and commercial activities. Balanced decision-making is emphasized.",
    wellbeing:
      "Traditional symbolism emphasizes balance, social connection, moderation and a peaceful environment.",
    nakshatras: [
      { name: "Chitra", pada: "Last two padas" },
      { name: "Swati", pada: "All four padas" },
      { name: "Vishakha", pada: "First three padas" },
    ],
    mantra: "ॐ शुं शुक्राय नमः",
  },
  {
    slug: "scorpio",
    name: "Scorpio",
    nepali: "वृश्चिक",
    sanskrit: "Vrishchika",
    symbol: "♏",
    element: "Water",
    modality: "Fixed",
    ruler: "Mars",
    nature: "Intense, determined and investigative",
    description:
      "Vrishchika is traditionally ruled by Mars in Vedic astrology. It symbolizes depth, transformation, research, courage and hidden matters.",
    strengths: [
      "Determination",
      "Emotional depth",
      "Research ability",
      "Loyalty",
      "Resilience",
    ],
    challenges: [
      "Suspicion",
      "Possessiveness",
      "Emotional intensity",
      "Difficulty letting go",
    ],
    career:
      "Traditionally associated with research, investigation, medicine, psychology, engineering, security and transformative work.",
    relationships:
      "Values trust, loyalty and emotional depth. Honest communication and healthy boundaries are important.",
    finance:
      "Associated with shared resources, research, inheritance and financial transformation. Careful planning is useful.",
    wellbeing:
      "Traditional symbolism emphasizes emotional processing, resilience, moderation and constructive transformation.",
    nakshatras: [
      { name: "Vishakha", pada: "Fourth pada" },
      { name: "Anuradha", pada: "All four padas" },
      { name: "Jyeshtha", pada: "All four padas" },
    ],
    mantra: "ॐ अं अंगारकाय नमः",
  },
  {
    slug: "sagittarius",
    name: "Sagittarius",
    nepali: "धनु",
    sanskrit: "Dhanu",
    symbol: "♐",
    element: "Fire",
    modality: "Dual",
    ruler: "Jupiter",
    nature: "Optimistic, philosophical and adventurous",
    description:
      "Dhanu is ruled by Jupiter and represents wisdom, philosophy, higher learning, ethics, spirituality and exploration.",
    strengths: [
      "Optimistic outlook",
      "Love of learning",
      "Generosity",
      "Philosophical thinking",
      "Adventurous spirit",
    ],
    challenges: [
      "Overconfidence",
      "Restlessness",
      "Impatience with details",
      "Overpromising",
    ],
    career:
      "Traditionally associated with education, law, publishing, philosophy, travel, research, spirituality and advisory roles.",
    relationships:
      "Values honesty, freedom, shared beliefs and intellectual growth. Respect for independence is important.",
    finance:
      "Associated with education, expansion and long-term opportunities. Careful evaluation helps avoid overconfidence.",
    wellbeing:
      "Traditional symbolism emphasizes moderation, purposeful activity, learning and maintaining balance.",
    nakshatras: [
      { name: "Mula", pada: "All four padas" },
      { name: "Purva Ashadha", pada: "All four padas" },
      { name: "Uttara Ashadha", pada: "First pada" },
    ],
    mantra: "ॐ बृं बृहस्पतये नमः",
  },
  {
    slug: "capricorn",
    name: "Capricorn",
    nepali: "मकर",
    sanskrit: "Makara",
    symbol: "♑",
    element: "Earth",
    modality: "Movable",
    ruler: "Saturn",
    nature: "Disciplined, ambitious and responsible",
    description:
      "Makara is ruled by Saturn and represents discipline, responsibility, perseverance, structure and gradual achievement.",
    strengths: [
      "Discipline",
      "Patience",
      "Responsibility",
      "Strategic thinking",
      "Persistence",
    ],
    challenges: [
      "Excessive seriousness",
      "Pessimism",
      "Work-related stress",
      "Difficulty expressing emotions",
    ],
    career:
      "Traditionally associated with administration, engineering, management, government, construction, finance and long-term projects.",
    relationships:
      "Values loyalty, responsibility and reliability. Expressing affection openly can deepen emotional connection.",
    finance:
      "Associated with structured financial planning, savings, responsibility and long-term asset building.",
    wellbeing:
      "Traditional symbolism emphasizes consistency, rest, moderation and balancing responsibility with personal life.",
    nakshatras: [
      { name: "Uttara Ashadha", pada: "Last three padas" },
      { name: "Shravana", pada: "All four padas" },
      { name: "Dhanishtha", pada: "First two padas" },
    ],
    mantra: "ॐ शं शनैश्चराय नमः",
  },
  {
    slug: "aquarius",
    name: "Aquarius",
    nepali: "कुम्भ",
    sanskrit: "Kumbha",
    symbol: "♒",
    element: "Air",
    modality: "Fixed",
    ruler: "Saturn",
    nature: "Independent, thoughtful and humanitarian",
    description:
      "Kumbha is traditionally ruled by Saturn in Vedic astrology. It represents systems, social responsibility, innovation and collective progress.",
    strengths: [
      "Independent thinking",
      "Social awareness",
      "Original ideas",
      "Persistence",
      "Analytical ability",
    ],
    challenges: [
      "Emotional detachment",
      "Stubborn opinions",
      "Unconventional decisions",
      "Difficulty accepting restrictions",
    ],
    career:
      "Traditionally associated with technology, science, engineering, social development, research, systems and humanitarian work.",
    relationships:
      "Values friendship, intellectual connection and independence. Emotional availability and communication support closeness.",
    finance:
      "Associated with networks, technology and collective ventures. Consistency and practical planning are useful.",
    wellbeing:
      "Traditional symbolism emphasizes community, mental balance, purposeful activity and sustainable routines.",
    nakshatras: [
      { name: "Dhanishtha", pada: "Last two padas" },
      { name: "Shatabhisha", pada: "All four padas" },
      { name: "Purva Bhadrapada", pada: "First three padas" },
    ],
    mantra: "ॐ शं शनैश्चराय नमः",
  },
  {
    slug: "pisces",
    name: "Pisces",
    nepali: "मीन",
    sanskrit: "Meena",
    symbol: "♓",
    element: "Water",
    modality: "Dual",
    ruler: "Jupiter",
    nature: "Compassionate, imaginative and spiritual",
    description:
      "Meena is ruled by Jupiter and represents compassion, imagination, spiritual understanding, wisdom and sensitivity.",
    strengths: [
      "Compassion",
      "Imagination",
      "Intuition",
      "Generosity",
      "Spiritual curiosity",
    ],
    challenges: [
      "Escapism",
      "Over-sensitivity",
      "Difficulty maintaining boundaries",
      "Indecisiveness",
    ],
    career:
      "Traditionally associated with education, healing professions, arts, music, counseling, research and spiritual studies.",
    relationships:
      "Values compassion, emotional understanding and meaningful connection. Clear boundaries help maintain healthy relationships.",
    finance:
      "Associated with generosity and idealism. Practical financial structures can support long-term stability.",
    wellbeing:
      "Traditional symbolism emphasizes rest, creativity, reflection, emotional balance and supportive routines.",
    nakshatras: [
      { name: "Purva Bhadrapada", pada: "Fourth pada" },
      { name: "Uttara Bhadrapada", pada: "All four padas" },
      { name: "Revati", pada: "All four padas" },
    ],
    mantra: "ॐ बृं बृहस्पतये नमः",
  },
];

export function getRashi(slug: string): Rashi | undefined {
  return rashis.find((rashi) => rashi.slug === slug.toLowerCase());
}
