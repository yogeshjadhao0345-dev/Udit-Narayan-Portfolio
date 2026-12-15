export type PortfolioPage = 'home' | 'biography' | 'discography' | 'craft' | 'awards';

export interface ArchivalPhoto {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  objectPosition?: string;
}

export const PORTFOLIO_IMAGES: Record<
  'heroStage' | 'bioPortrait' | 'musicHeritage' | 'padmaBhushan' | 'padmaShri' | 'nationalAward',
  ArchivalPhoto
> = {
  heroStage: {
    src: `${import.meta.env.BASE_URL}src/assets/images/udit_portrait_2024.jpg`,
    alt: 'Playback singer Udit Narayan holding a microphone and saluting the audience on stage in 2024',
    caption: 'Udit Narayan greeting listeners on stage — celebrating more than four decades of playback singing.',
    credit: 'Wikimedia Commons (CC BY 3.0) · 148 KB',
    objectPosition: 'object-[center_18%]',
  },
  bioPortrait: {
    src: `${import.meta.env.BASE_URL}src/assets/images/udit_portrait_stage.jpg`,
    alt: 'Close-up portrait photograph of Indian playback singer Udit Narayan',
    caption: 'Udit Narayan Jha — honored as the “Prince of Playback Singing” by Lata Mangeshkar.',
    credit: 'Wikimedia Commons (CC BY-SA 4.0) · 162 KB',
    objectPosition: 'object-[center_18%]',
  },
  musicHeritage: {
    src: `${import.meta.env.BASE_URL}src/assets/images/craft_music_heritage_1797302942419.jpg`,
    alt: 'Still life of a handcrafted tanpura, vintage harmonium, reel-to-reel tape recorder, and vinyl record sleeve',
    caption: 'From Hindustani classical riyaaz at Bharatiya Vidya Bhavan to analog studio reels.',
    credit: 'Studio Heritage Still Life · 169 KB',
    objectPosition: 'object-center',
  },
  padmaBhushan: {
    src: `${import.meta.env.BASE_URL}src/assets/images/udit_padma_bhushan_2016.jpg`,
    alt: 'President Pranab Mukherjee presenting the Padma Bhushan Award to Udit Narayan Jha at Rashtrapati Bhavan on April 12, 2016',
    caption: 'President Pranab Mukherjee conferring the Padma Bhushan upon Udit Narayan Jha at Rashtrapati Bhavan, New Delhi (April 12, 2016).',
    credit: 'Press Information Bureau / GODL-India · 160 KB',
    objectPosition: 'object-[center_15%]',
  },
  padmaShri: {
    src: `${import.meta.env.BASE_URL}src/assets/images/udit_padma_shri_2009.jpg`,
    alt: 'President Pratibha Devisingh Patil presenting the Padma Shri Award to Udit Narayan at Rashtrapati Bhavan on April 14, 2009',
    caption: 'President Pratibha Devisingh Patil presenting the Padma Shri to Udit Narayan at Rashtrapati Bhavan, New Delhi (April 14, 2009).',
    credit: 'Press Information Bureau / GODL-India · 166 KB',
    objectPosition: 'object-[center_15%]',
  },
  nationalAward: {
    src: `${import.meta.env.BASE_URL}src/assets/images/udit_national_award_kalam.jpg`,
    alt: 'President Dr. A.P.J. Abdul Kalam presenting the 50th National Film Award for Best Male Playback Singer to Udit Narayan',
    caption: 'President Dr. A.P.J. Abdul Kalam presenting the 50th National Film Award for Best Male Playback Singer for “Chhote Chhote Sapne” (Zindagi Khoobsoorat Hai).',
    credit: 'Press Information Bureau / GODL-India · 153 KB',
    objectPosition: 'object-[center_18%]',
  },
};

export interface CareerStat {
  value: string;
  label: string;
  sublabel: string;
}

export const CAREER_STATS: CareerStat[] = [
  {
    value: '1980',
    label: 'Hindi Film Debut',
    sublabel: '“Mil Gaya” in Unees-Bees with Mohammed Rafi',
  },
  {
    value: '4',
    label: 'National Film Awards',
    sublabel: '3 Best Male Playback Singer + 1 Producer',
  },
  {
    value: '5',
    label: 'Filmfare Awards',
    sublabel: '20 nominations · Only male winner in 3 decades',
  },
  {
    value: '2016',
    label: 'Padma Bhushan',
    sublabel: 'Following the Padma Shri conferred in 2009',
  },
];

export interface EditorialQuote {
  id: string;
  text: string;
  attribution: string;
  context: string;
}

export const QUOTES: EditorialQuote[] = [
  {
    id: 'q1',
    text: 'I was fortunate to sing my debut song with my idol Shri Mohammed Rafi saab in Unees-Bees, composed by Rajesh Roshan ji.',
    attribution: 'Udit Narayan',
    context: 'Reflecting on his 1980 Hindi film playback debut (Indian Express / Bollywood Hungama)',
  },
  {
    id: 'q2',
    text: 'I started my career with a Mohammed Rafi song. I was a farmer’s son. There was no name, no fame. It was all a struggle. We had to keep moving forward.',
    attribution: 'Udit Narayan',
    context: 'Interview on his early years in Mumbai (Times of India)',
  },
  {
    id: 'q3',
    text: 'She would say, “Udit, tumhari awaaz original hai.” Lata Mangeshkar ji saying something like that was like Goddess Saraswati blessing me.',
    attribution: 'Udit Narayan',
    context: 'Recalling his bond and 200+ duets with Lata Mangeshkar (Hindustan Times)',
  },
  {
    id: 'q4',
    text: 'The songs of the past, which were sung by Mohammed Rafi, Kishore Kumar, Lata Mangeshkar, Manna Dey and Mahendra Kapoor, are evergreen, and are enjoyed even today.',
    attribution: 'Udit Narayan',
    context: 'On the enduring legacy of classic Hindi film melodies (Hindustan Times)',
  },
  {
    id: 'q5',
    text: 'Lata Mangeshkar famously bestowed upon Udit Narayan the title “Prince of Playback Singing” in recognition of his contribution to Indian film music.',
    attribution: 'Biographical Record',
    context: 'Documented tribute to his vocal legacy',
  },
];

export interface BioChapter {
  id: 'roots' | 'breakthrough' | 'golden';
  tabLabel: string;
  span: string;
  location: string;
  title: string;
  paragraphs: string[];
}

export const BIO_CHAPTERS: BioChapter[] = [
  {
    id: 'roots',
    tabLabel: 'Early Life & Radio Nepal',
    span: '1955 – 1977',
    location: 'Baisi, Bihar & Kathmandu',
    title: 'Maithil Heritage & Radio Nepal',
    paragraphs: [
      'Udit Narayan Jha was born on December 1, 1955, in Baisi village in Bihar’s Supaul district into a Maithil Brahmin family, to Nepalese national Harekrishna Jha and Indian national Bhuvaneshwari Jha (a folk singer who nurtured his early love for melody).',
      'During his teenage years, he worked as a staff singer for Radio Nepal in Kathmandu, performing Maithili and Nepali folk songs while also singing in local venues. Despite his father’s hopes that he would become a doctor or engineer, Udit remained devoted to music.',
    ],
  },
  {
    id: 'breakthrough',
    tabLabel: 'Mumbai & Breakthrough',
    span: '1978 – 1989',
    location: 'Bharatiya Vidya Bhavan, Mumbai',
    title: 'Classical Study, Unees-Bees & QSQT',
    paragraphs: [
      'In 1978, he received a music scholarship through a cultural-exchange programme to study Hindustani classical music at Bharatiya Vidya Bhavan in Mumbai. In 1980, music director Rajesh Roshan gave him his Hindi playback debut in Unees-Bees with the song “Mil Gaya”, sung alongside his idol Mohammed Rafi and Usha Mangeshkar.',
      'In 1985, he also acted in the lead role and sang in the landmark Nepali film Kusume Rumal, directed by Tulsi Ghimire. After eight years of perseverance in Mumbai, his nationwide breakthrough arrived in 1988 with Qayamat Se Qayamat Tak—whose anthem “Papa Kehte Hain” earned him his first Filmfare Award in 1989.',
    ],
  },
  {
    id: 'golden',
    tabLabel: 'Golden Era & Honors',
    span: '1990 – Present',
    location: 'Indian & International Cinema',
    title: 'Three Decades of Accolades',
    paragraphs: [
      'Throughout the 1990s and 2000s, Udit Narayan became one of Indian cinema’s most celebrated romantic voices across Hindi, Nepali, Bhojpuri, Maithili, Tamil, Telugu, Kannada, Bengali, and dozens of regional languages—recording over 200 duets with Lata Mangeshkar alone.',
      'He is the only male singer in Filmfare Awards history to win Best Male Playback Singer across three different decades (1980s, 1990s, and 2000s). He holds four National Film Awards, Nepal’s Order of Gorkha Dakshina Bahu (2001), Madhya Pradesh’s Lata Mangeshkar Award (2015), the Padma Shri (2009), and the Padma Bhushan (2016).',
    ],
  },
];

export interface TimelineMilestone {
  year: string;
  heading: string;
  location: string;
  summary: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '1955',
    heading: 'Born on 1 December 1955',
    location: 'Baisi, Supaul District, Bihar',
    summary: 'Born Udit Narayan Jha to Harekrishna Jha and Bhuvaneshwari Jha in an ethnic Maithil Brahmin family with roots spanning Bihar and Nepal.',
  },
  {
    year: '1970s',
    heading: 'Staff Singer at Radio Nepal',
    location: 'Kathmandu, Nepal',
    summary: 'Begins his professional vocal career at Radio Nepal singing Maithili and Nepali folk songs while performing in Kathmandu.',
  },
  {
    year: '1978',
    heading: 'Scholarship to Bharatiya Vidya Bhavan',
    location: 'Mumbai, India',
    summary: 'Moves to Mumbai on a cultural-exchange music scholarship to formally study Indian classical music.',
  },
  {
    year: '1980',
    heading: 'Hindi Film Debut in Unees-Bees',
    location: 'Mumbai',
    summary: 'Records his debut Hindi film song “Mil Gaya” composed by Rajesh Roshan with lyrics by Amit Khanna, singing alongside Mohammed Rafi and Usha Mangeshkar.',
  },
  {
    year: '1985',
    heading: 'Lead Role & Songs in Kusume Rumal',
    location: 'Nepali Cinema',
    summary: 'Stars as the lead actor and sings in Tulsi Ghimire’s blockbuster Nepali film Kusume Rumal, composed by Ranjeet Gazmer.',
  },
  {
    year: '1988–1989',
    heading: 'Breakthrough with Qayamat Se Qayamat Tak',
    location: '34th Filmfare Awards',
    summary: '“Papa Kehte Hain” and “Ae Mere Humsafar” become nationwide hits, earning him his first Filmfare Award for Best Male Playback Singer in 1989.',
  },
  {
    year: '1995–1999',
    heading: 'Defining Voice of 1990s Bollywood',
    location: 'Filmfare Hat-Trick Era',
    summary: 'Wins Filmfare Awards for “Mehndi Laga Ke Rakhna” (DDLJ), “Pardesi Pardesi” (Raja Hindustani), and “Chand Chhupa Badal Mein” (Hum Dil De Chuke Sanam).',
  },
  {
    year: '2001',
    heading: 'Order of Gorkha Dakshina Bahu & 1st National Award',
    location: 'Nepal & 49th National Film Awards',
    summary: 'Conferred Nepal’s Order of Gorkha Dakshina Bahu (Fourth Class) by King Birendra, and wins Best Male Playback Singer at the 49th National Film Awards for “Mitwa” (Lagaan) and “Jaane Kyon Log” (Dil Chahta Hai).',
  },
  {
    year: '2002–2005',
    heading: 'Three More National Film Awards',
    location: '50th, 52nd & 53rd National Film Awards',
    summary: 'Wins Best Male Playback Singer for “Chhote Chhote Sapne” (2002) and “Yeh Taara Woh Taara” (2004), plus Best Bhojpuri Feature Film as producer of Kab Hoi Gawna Hamar (2005).',
  },
  {
    year: '2009–2016',
    heading: 'Padma Shri, Lata Mangeshkar Award & Padma Bhushan',
    location: 'Rashtrapati Bhavan, New Delhi',
    summary: 'Honored with the Padma Shri (April 14, 2009), the Government of Madhya Pradesh’s Lata Mangeshkar Award (2015), and the Padma Bhushan (April 12, 2016).',
  },
];

export type SongCategory = 'all' | '1980s' | '1990s' | '2000s' | 'national' | 'regional';

export interface SongRecord {
  id: string;
  title: string;
  film: string;
  year: number;
  composer: string;
  lyricist: string;
  coSinger: string;
  language: string;
  era: '1980s' | '1990s' | '2000s';
  isNationalAward?: boolean;
  isRegional?: boolean;
  awardNote?: string;
  story: string;
}

export const DISCOGRAPHY: SongRecord[] = [
  {
    id: 'mil-gaya',
    title: 'Mil Gaya',
    film: 'Unees-Bees',
    year: 1980,
    composer: 'Rajesh Roshan',
    lyricist: 'Amit Khanna',
    coSinger: 'Mohammed Rafi, Usha Mangeshkar',
    language: 'Hindi',
    era: '1980s',
    story: 'Udit Narayan’s debut Hindi film song—giving the young newcomer from Bihar and Nepal the rare honor of recording beside his idol Mohammed Rafi.',
  },
  {
    id: 'kusume-rumal',
    title: 'Kusume Rumal (Title Track)',
    film: 'Kusume Rumal',
    year: 1985,
    composer: 'Ranjeet Gazmer',
    lyricist: 'Ranjeet Gazmer',
    coSinger: 'Deepa Jha',
    language: 'Nepali',
    era: '1980s',
    isRegional: true,
    story: 'Title song of Tulsi Ghimire’s historic Nepali musical drama in which Udit Narayan also played the lead acting role.',
  },
  {
    id: 'papa-kehte-hain',
    title: 'Papa Kehte Hain',
    film: 'Qayamat Se Qayamat Tak',
    year: 1988,
    composer: 'Anand-Milind',
    lyricist: 'Majrooh Sultanpuri',
    coSinger: 'Solo',
    language: 'Hindi',
    era: '1980s',
    awardNote: '34th Filmfare Award — Best Male Playback Singer (1989)',
    story: 'His career-defining breakthrough hit, marking a fresh acoustic melody era in Hindi cinema and winning his first Filmfare trophy.',
  },
  {
    id: 'ae-mere-humsafar',
    title: 'Ae Mere Humsafar',
    film: 'Qayamat Se Qayamat Tak',
    year: 1988,
    composer: 'Anand-Milind',
    lyricist: 'Majrooh Sultanpuri',
    coSinger: 'Alka Yagnik',
    language: 'Hindi',
    era: '1980s',
    story: 'Launched one of Indian cinema’s most celebrated duet partnerships with Alka Yagnik, admired for its understated warmth.',
  },
  {
    id: 'pehla-nasha',
    title: 'Pehla Nasha',
    film: 'Jo Jeeta Wohi Sikandar',
    year: 1992,
    composer: 'Jatin-Lalit',
    lyricist: 'Majrooh Sultanpuri',
    coSinger: 'Sadhana Sargam',
    language: 'Hindi',
    era: '1990s',
    story: 'Celebrated as one of Bollywood’s most enduring portraits of first love, pairing a lyrical piano prelude with Udit Narayan’s effortless vocal lightness.',
  },
  {
    id: 'jaadu-teri-nazar',
    title: 'Jaadu Teri Nazar',
    film: 'Darr',
    year: 1993,
    composer: 'Shiv-Hari',
    lyricist: 'Anand Bakshi',
    coSinger: 'Solo',
    language: 'Hindi',
    era: '1990s',
    story: 'Composed by classical legends Pandit Shivkumar Sharma and Pandit Hariprasad Chaurasia, showcasing his poised romantic phrasing.',
  },
  {
    id: 'tip-tip-barsa-paani',
    title: 'Tip Tip Barsa Paani',
    film: 'Mohra',
    year: 1994,
    composer: 'Viju Shah',
    lyricist: 'Anand Bakshi',
    coSinger: 'Alka Yagnik',
    language: 'Hindi',
    era: '1990s',
    story: 'A high-energy monsoon duet that showcased his rhythmic playfulness alongside Alka Yagnik in one of 1994’s biggest albums.',
  },
  {
    id: 'mehndi-laga-ke-rakhna',
    title: 'Mehndi Laga Ke Rakhna',
    film: 'Dilwale Dulhania Le Jayenge',
    year: 1995,
    composer: 'Jatin-Lalit',
    lyricist: 'Anand Bakshi',
    coSinger: 'Lata Mangeshkar',
    language: 'Hindi',
    era: '1990s',
    awardNote: '41st Filmfare Award — Best Male Playback Singer (1996)',
    story: 'A joyous duet with Lata Mangeshkar that became an evergreen Indian wedding staple and won Udit his second Filmfare Award.',
  },
  {
    id: 'pardesi-pardesi',
    title: 'Pardesi Pardesi',
    film: 'Raja Hindustani',
    year: 1996,
    composer: 'Nadeem-Shravan',
    lyricist: 'Sameer',
    coSinger: 'Alka Yagnik, Sapna Awasthi',
    language: 'Hindi',
    era: '1990s',
    awardNote: '42nd Filmfare Award — Best Male Playback Singer (1997)',
    story: 'A deeply expressive folk-tinged ballad of devotion that anchored one of the best-selling soundtracks of the 1990s.',
  },
  {
    id: 'dil-to-pagal-hai',
    title: 'Dil To Pagal Hai',
    film: 'Dil To Pagal Hai',
    year: 1997,
    composer: 'Uttam Singh',
    lyricist: 'Anand Bakshi',
    coSinger: 'Lata Mangeshkar',
    language: 'Hindi',
    era: '1990s',
    story: 'A sweeping orchestral title duet with Lata Mangeshkar highlighting his buoyant optimism and seamless vocal blend.',
  },
  {
    id: 'kuch-kuch-hota-hai',
    title: 'Kuch Kuch Hota Hai',
    film: 'Kuch Kuch Hota Hai',
    year: 1998,
    composer: 'Jatin-Lalit',
    lyricist: 'Sameer',
    coSinger: 'Alka Yagnik',
    language: 'Hindi',
    era: '1990s',
    story: 'An iconic cross-generational romantic melody that became a global cultural phenomenon across South Asia and the diaspora.',
  },
  {
    id: 'chand-chhupa-badal-mein',
    title: 'Chand Chhupa Badal Mein',
    film: 'Hum Dil De Chuke Sanam',
    year: 1999,
    composer: 'Ismail Darbar',
    lyricist: 'Mehboob',
    coSinger: 'Alka Yagnik',
    language: 'Hindi',
    era: '1990s',
    awardNote: '45th Filmfare Award — Best Male Playback Singer (2000)',
    story: 'A serene, classically shaded serenade whose delicate upper-register control earned him his fourth Filmfare Award.',
  },
  {
    id: 'kaho-naa-pyaar-hai',
    title: 'Kaho Naa... Pyaar Hai',
    film: 'Kaho Naa... Pyaar Hai',
    year: 2000,
    composer: 'Rajesh Roshan',
    lyricist: 'Ibrahim Ashk',
    coSinger: 'Alka Yagnik',
    language: 'Hindi',
    era: '2000s',
    story: 'Reunited him with his debut composer Rajesh Roshan for the defining romantic chartbuster of the year 2000.',
  },
  {
    id: 'mitwa',
    title: 'Mitwa',
    film: 'Lagaan',
    year: 2001,
    composer: 'A.R. Rahman',
    lyricist: 'Javed Akhtar',
    coSinger: 'Alka Yagnik, Sukhwinder Singh, Srinivas',
    language: 'Hindi',
    era: '2000s',
    isNationalAward: true,
    awardNote: '49th National Film Award & 47th Filmfare Award (2002)',
    story: 'A stirring anthem of rural solidarity that brought him both a National Film Award and his historic fifth Filmfare Award across a third decade.',
  },
  {
    id: 'jaane-kyon',
    title: 'Jaane Kyon Log Pyaar Karte Hain',
    film: 'Dil Chahta Hai',
    year: 2001,
    composer: 'Shankar-Ehsaan-Loy',
    lyricist: 'Javed Akhtar',
    coSinger: 'Alka Yagnik',
    language: 'Hindi',
    era: '2000s',
    isNationalAward: true,
    awardNote: '49th National Film Award — Joint Citation (2002)',
    story: 'Demonstrated his effortless transition into modern urban Hindi cinema, jointly cited with “Mitwa” at the 49th National Film Awards.',
  },
  {
    id: 'chhote-chhote-sapne',
    title: 'Chhote Chhote Sapne',
    film: 'Zindagi Khoobsoorat Hai',
    year: 2002,
    composer: 'Anand Raj Anand',
    lyricist: 'Anand Raj Anand',
    coSinger: 'Solo',
    language: 'Hindi',
    era: '2000s',
    isNationalAward: true,
    awardNote: '50th National Film Award — Best Male Playback Singer (2003)',
    story: 'A gentle, heartfelt reflection on life’s everyday hopes for which President Dr. A.P.J. Abdul Kalam presented him his second consecutive National Film Award.',
  },
  {
    id: 'yeh-taara-woh-taara',
    title: 'Yeh Taara Woh Taara',
    film: 'Swades',
    year: 2004,
    composer: 'A.R. Rahman',
    lyricist: 'Javed Akhtar',
    coSinger: 'Master Vignesh, Baby Pooja',
    language: 'Hindi',
    era: '2000s',
    isNationalAward: true,
    awardNote: '52nd National Film Award — Best Male Playback Singer (2005)',
    story: 'Warm, sunlit, and deeply humane—his joyous duet with children’s chorus voices won him his third National Film Award for Best Male Playback Singer.',
  },
  {
    id: 'main-yahaan-hoon',
    title: 'Main Yahaan Hoon',
    film: 'Veer-Zaara',
    year: 2004,
    composer: 'Madan Mohan (recreated by Sanjeev Kohli)',
    lyricist: 'Javed Akhtar',
    coSinger: 'Solo',
    language: 'Hindi',
    era: '2000s',
    story: 'Built on an archival composition by late maestro Madan Mohan, showcasing Udit Narayan’s poetic restraint and classical grace.',
  },
  {
    id: 'kaadhal-pisase',
    title: 'Kaadhal Pisase',
    film: 'Run',
    year: 2002,
    composer: 'Vidyasagar',
    lyricist: 'Pa. Vijay',
    coSinger: 'Sujatha Mohan',
    language: 'Tamil',
    era: '2000s',
    isRegional: true,
    story: 'A popular highlight from his extensive South Indian playback repertoire across Tamil, Telugu, and Kannada cinema.',
  },
  {
    id: 'kab-hoi-gawna-hamar',
    title: 'Kab Hoi Gawna Hamar (Producer & Vocals)',
    film: 'Kab Hoi Gawna Hamar',
    year: 2005,
    composer: 'Nikhil-Vinay',
    lyricist: 'Vinay Bihari',
    coSinger: 'Alka Yagnik & Ensemble',
    language: 'Bhojpuri',
    era: '2000s',
    isRegional: true,
    awardNote: '53rd National Film Award — Best Feature Film in Bhojpuri (Producer)',
    story: 'Honored his cultural roots in Bihar and Purvanchal by winning the National Film Award for Best Feature Film in Bhojpuri as producer.',
  },
];

export interface CraftPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    index: '01.',
    title: 'Original Vocal Identity',
    subtitle: 'Praised by Lata Mangeshkar',
    description:
      'Lata Mangeshkar famously remarked on the originality of his voice and called him the “Prince of Playback Singing.” With bright, unadorned phrasing and warm emotional clarity, he shaped youthful Hindi film romance across generations.',
  },
  {
    index: '02.',
    title: 'Folk Sincerity & Classical Study',
    subtitle: 'Radio Nepal to Bharatiya Vidya Bhavan',
    description:
      'Years of performing Maithili and Nepali folk songs at Radio Nepal gave him rhythmic spontaneity, while his 1978 scholarship at Mumbai’s Bharatiya Vidya Bhavan anchored his breath control and pitch precision.',
  },
  {
    index: '03.',
    title: 'Historic Duet Partnerships',
    subtitle: 'Over 200 Duets with Lata Mangeshkar',
    description:
      'From his debut beside Mohammed Rafi to more than 200 celebrated duets with Lata Mangeshkar and hundreds of iconic tracks with Alka Yagnik and Sadhana Sargam, his voice elevated the cinema duet into intimate dialogue.',
  },
  {
    index: '04.',
    title: 'Cross-Linguistic Legacy',
    subtitle: '30+ Languages Recorded',
    description:
      'Across Hindi, Nepali, Maithili, Bhojpuri, Tamil, Telugu, Kannada, Malayalam, Bengali, Odia, and Marathi cinema, his natural diction and warmth made him a household voice across India and Nepal.',
  },
];

export interface ComposerCollab {
  composer: string;
  era: string;
  signatureTracks: string;
  note: string;
}

export const COMPOSER_COLLABS: ComposerCollab[] = [
  {
    composer: 'Jatin-Lalit',
    era: '1992 – 2006',
    signatureTracks: 'Pehla Nasha · Mehndi Laga Ke Rakhna · Kuch Kuch Hota Hai',
    note: 'A signature romantic partnership defining 1990s Hindi cinema.',
  },
  {
    composer: 'Anand-Milind',
    era: '1988 – 1999',
    signatureTracks: 'Papa Kehte Hain · Ae Mere Humsafar · Dhak Dhak Karne Laga',
    note: 'Delivered his 1988 breakthrough in Qayamat Se Qayamat Tak and dozens of hits.',
  },
  {
    composer: 'A.R. Rahman',
    era: '1995 – 2008',
    signatureTracks: 'Mitwa · Yeh Taara Woh Taara · Radha Kaise Na Jale · Taal Se Taal',
    note: 'Produced two of his National Film Award-winning songs in Lagaan and Swades.',
  },
  {
    composer: 'Nadeem-Shravan',
    era: '1991 – 2004',
    signatureTracks: 'Pardesi Pardesi · Aaye Ho Meri Zindagi Mein · Kitna Pyaara Tujhe',
    note: 'Blended folk cadence with sweeping 1990s melodrama.',
  },
  {
    composer: 'Rajesh Roshan',
    era: '1980 – 2006',
    signatureTracks: 'Mil Gaya · Kaho Naa... Pyaar Hai · Koi Mil Gaya',
    note: 'Offered Udit his 1980 debut in Unees-Bees and reunited for major blockbusters.',
  },
  {
    composer: 'Uttam Singh & Madan Mohan',
    era: '1997 – 2004',
    signatureTracks: 'Dil To Pagal Hai · Bholi Si Surat · Main Yahaan Hoon · Tere Liye',
    note: 'Showcased lush orchestral lyricism in Yash Chopra’s romantic epics.',
  },
];

export interface LanguageMilestone {
  language: string;
  region: string;
  highlight: string;
}

export const MULTILINGUAL_REACH: LanguageMilestone[] = [
  { language: 'Hindi', region: 'Bollywood & Pan-India', highlight: 'Cornerstone of his playback discography across four decades' },
  { language: 'Nepali', region: 'Nepal & Himalayan Cinema', highlight: 'Radio Nepal broadcasts plus film classics including Kusume Rumal (1985)' },
  { language: 'Bhojpuri & Maithili', region: 'Bihar & Purvanchal', highlight: 'Folk recordings and National Film Award-winning producer of Kab Hoi Gawna Hamar (2005)' },
  { language: 'Tamil & Telugu', region: 'South Indian Cinema', highlight: 'Popular tracks with A.R. Rahman, Ilaiyaraaja, Vidyasagar & Mani Sharma' },
  { language: 'Kannada & Malayalam', region: 'Karnataka & Kerala', highlight: 'Melodic playback hits across regional soundtracks' },
  { language: 'Bengali, Odia & Marathi', region: 'East & West India', highlight: 'Wide-ranging regional film songs and devotional recordings' },
];

export type AwardFilter = 'all' | 'civilian' | 'national' | 'filmfare';

export interface AwardEntry {
  year: string;
  honor: string;
  category: 'civilian' | 'national' | 'filmfare';
  body: string;
  citation: string;
}

export const DISTINCTIONS_ARCHIVE: AwardEntry[] = [
  {
    year: '2016',
    honor: 'Padma Bhushan',
    category: 'civilian',
    body: 'Government of India',
    citation: 'Conferred on April 12, 2016, by President Pranab Mukherjee for distinguished service in Art and Music.',
  },
  {
    year: '2015',
    honor: 'National Lata Mangeshkar Award',
    category: 'civilian',
    body: 'Government of Madhya Pradesh',
    citation: 'State honor recognizing his lifetime contribution to Indian playback singing.',
  },
  {
    year: '2009',
    honor: 'Padma Shri',
    category: 'civilian',
    body: 'Government of India',
    citation: 'Conferred on April 14, 2009, by President Pratibha Devisingh Patil for his contribution to arts and culture.',
  },
  {
    year: '2005',
    honor: '53rd National Film Award (Producer)',
    category: 'national',
    body: 'Directorate of Film Festivals',
    citation: 'Best Feature Film in Bhojpuri as producer of Kab Hoi Gawna Hamar.',
  },
  {
    year: '2004',
    honor: '52nd National Film Award',
    category: 'national',
    body: 'Directorate of Film Festivals',
    citation: 'Best Male Playback Singer for “Yeh Taara Woh Taara” from Swades.',
  },
  {
    year: '2002',
    honor: '50th National Film Award',
    category: 'national',
    body: 'Directorate of Film Festivals',
    citation: 'Best Male Playback Singer for “Chhote Chhote Sapne” from Zindagi Khoobsoorat Hai (presented by President Dr. A.P.J. Abdul Kalam).',
  },
  {
    year: '2001',
    honor: '49th National Film Award',
    category: 'national',
    body: 'Directorate of Film Festivals',
    citation: 'Best Male Playback Singer jointly cited for “Mitwa” (Lagaan) and “Jaane Kyon Log” (Dil Chahta Hai).',
  },
  {
    year: '2001',
    honor: 'Order of Gorkha Dakshina Bahu (Fourth Class)',
    category: 'civilian',
    body: 'Kingdom of Nepal',
    citation: 'Conferred by King Birendra Bir Bikram Shah Dev in recognition of his contribution to Nepalese music.',
  },
  {
    year: '2002',
    honor: '47th Filmfare Award (2000s)',
    category: 'filmfare',
    body: 'Filmfare Awards',
    citation: 'Best Male Playback Singer for “Mitwa” (Lagaan) — his fifth Filmfare win across a third consecutive decade.',
  },
  {
    year: '2000',
    honor: '45th Filmfare Award (1990s)',
    category: 'filmfare',
    body: 'Filmfare Awards',
    citation: 'Best Male Playback Singer for “Chand Chhupa Badal Mein” (Hum Dil De Chuke Sanam).',
  },
  {
    year: '1997',
    honor: '42nd Filmfare Award (1990s)',
    category: 'filmfare',
    body: 'Filmfare Awards',
    citation: 'Best Male Playback Singer for “Pardesi Pardesi” (Raja Hindustani).',
  },
  {
    year: '1996',
    honor: '41st Filmfare Award (1990s)',
    category: 'filmfare',
    body: 'Filmfare Awards',
    citation: 'Best Male Playback Singer for “Mehndi Laga Ke Rakhna” (Dilwale Dulhania Le Jayenge).',
  },
  {
    year: '1989',
    honor: '34th Filmfare Award (1980s)',
    category: 'filmfare',
    body: 'Filmfare Awards',
    citation: 'Best Male Playback Singer for “Papa Kehte Hain” (Qayamat Se Qayamat Tak).',
  },
];

export const ARCHIVAL_SOURCES = [
  {
    title: 'Padma Awards Archive & Press Information Bureau (Government of India)',
    detail: 'Official investiture records and GODL-India archival photographs for the Padma Shri (April 14, 2009), Padma Bhushan (April 12, 2016), and 50th National Film Awards.',
  },
  {
    title: 'Directorate of Film Festivals — National Film Awards Citations',
    detail: 'Official jury citations for the 49th, 50th, 52nd, and 53rd National Film Awards (Lagaan, Dil Chahta Hai, Zindagi Khoobsoorat Hai, Swades, and Kab Hoi Gawna Hamar).',
  },
  {
    title: 'Filmfare Awards Records & Media Interviews',
    detail: 'Historical Filmfare records (5 wins, 20 nominations across three decades) and published interviews in Hindustan Times, The Indian Express, and Times of India.',
  },
  {
    title: 'Wikimedia Commons Open-Licensed Photography',
    detail: 'Real portraits of Udit Narayan licensed under CC BY 3.0, CC BY-SA 4.0, and Government Open Data License - India (GODL-India), optimized locally between 148 KB and 169 KB.',
  },
];
