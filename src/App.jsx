import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Building2,
  Eye,
  FileCheck2,
  Fingerprint,
  Gavel,
  Globe2,
  HandCoins,
  HeartPulse,
  Landmark,
  Languages,
  Menu,
  Moon,
  Quote,
  Scale,
  ShieldCheck,
  Sun,
  Users,
  WalletCards,
  X,
} from 'lucide-react'
import './App.css'

const imageSet = {
  hero: '/images/justice-hero.jpg',
  civic: '/images/public-records.jpg',
  publicService: '/images/law-library.jpg',
  transparency: '/images/transparency-docs.jpg',
}

const languageLabels = {
  en: 'ENG',
  ru: 'RUS',
  uz: "O'ZB",
}

const sourceLinks = [
  {
    label: 'Transparency International CPI 2025',
    href: 'https://www.transparency.org/en/cpi/2025',
  },
  {
    label: 'UNODC on corruption and society',
    href: 'https://www.unodc.org/southeasterneurope/en/Corruption.html',
  },
  {
    label: 'World Bank: Combating Corruption',
    href: 'https://www.worldbank.org/en/topic/governance/brief/combating-corruption',
  },
  {
    label: 'Uzbekistan Anti-Corruption Law',
    href: 'https://www.saylov.uz/storage/corruption-files/korrupsiya/O%25E2%2580%2598RQ-419%252003.01.2017.pdf',
  },
  {
    label: 'Uzbekistan Criminal Code, Articles 210-212',
    href: 'https://lex.uz/docs/-111453',
  },
  {
    label: 'Pope Francis, Naples address',
    href: 'https://press.vatican.va/content/francesco/en/speeches/2015/march/documents/papa-francesco_20150321_napoli-pompei-popolazione-scampia.pdf',
  },
]

const content = {
  en: {
    metaTitle: 'Anti-Corruption Knowledge Hub',
    brand: 'Integrity Lab',
    nav: ['Overview', 'Impact', 'Ethics', 'Solutions', 'Law'],
    hero: {
      kicker: 'Integrity / Ethics / Justice',
      title: 'Anti-Corruption Knowledge Hub',
      subtitle:
        'A modern three-language guide to corruption, its damage to society, ethical culture, public beauty, and the practical systems that can stop it.',
      primary: 'Explore solutions',
      secondary: 'See legal penalties',
      created: 'Created by Burxonova Shukrona',
      visualTitle: 'Integrity Index',
      visualText: 'Transparent systems make corruption harder to hide.',
      imageAlt: 'A law desk with scales and books representing justice',
    },
    stats: [
      {
        value: '182',
        label: 'countries and territories',
        text: 'CPI 2025 ranks perceived public-sector corruption on a 0-100 scale.',
      },
      {
        value: '42',
        label: 'global average score',
        text: 'Transparency International says the 2025 global average fell to a new low.',
      },
      {
        value: '2/3+',
        label: 'score below 50',
        text: 'More than two-thirds of countries score under the midpoint.',
      },
      {
        value: '210-212',
        label: 'Uzbekistan Criminal Code',
        text: 'Core bribery offences cover taking, giving, and mediation.',
      },
    ],
    overview: {
      eyebrow: 'What it is',
      title: 'Corruption is power used for private gain.',
      text: "It may be a bribe, a hidden conflict of interest, favoritism, abuse of office, embezzlement, influence trading, or a public decision quietly sold to the highest private benefit. Uzbekistan's anti-corruption law defines it as unlawful use of official or service position for material or non-material benefit, or unlawful provision of that benefit.",
      cards: [
        {
          icon: HandCoins,
          title: 'Bribery',
          text: 'Money, gifts, services, or favors exchanged for a decision that should be lawful and impartial.',
        },
        {
          icon: Users,
          title: 'Nepotism',
          text: 'Jobs, contracts, or opportunities given by personal ties instead of merit.',
        },
        {
          icon: WalletCards,
          title: 'Embezzlement',
          text: 'Public or organizational resources diverted from their real purpose.',
        },
        {
          icon: Fingerprint,
          title: 'Conflict of interest',
          text: 'A private interest influences, or appears to influence, an official duty.',
        },
      ],
    },
    impact: {
      eyebrow: 'Society',
      title: 'The impact is not abstract. People pay for it.',
      intro:
        'UNODC and the World Bank describe corruption as a direct threat to development, trust, justice, and public services. The cost is visible in underfunded hospitals, weak schools, bad roads, unfair courts, and lost investment.',
      imageAlt: 'Documents and public records representing transparent administration',
      cards: [
        {
          icon: HeartPulse,
          title: 'Health and education',
          text: 'Budgets leak away, medicines cost more, schools lose resources, and quality falls where citizens need it most.',
        },
        {
          icon: Building2,
          title: 'Economy and jobs',
          text: 'Investors hesitate, honest businesses lose tenders, and growth slows when deals depend on connections.',
        },
        {
          icon: Landmark,
          title: 'Democracy and courts',
          text: 'Votes, rules, courts, and public procurement lose legitimacy when power can be bought.',
        },
        {
          icon: ShieldCheck,
          title: 'Trust and safety',
          text: 'People stop believing in institutions, while organized crime and impunity gain space.',
        },
      ],
    },
    ethics: {
      eyebrow: 'Ethics and aesthetics',
      title: 'Corruption damages both conscience and the look of public life.',
      text: 'Ethically, it teaches that honesty is naive and that rules are only for the weak. Aesthetically, it shows up as unfinished buildings, unsafe roads, careless public spaces, fake quality, and a culture where appearance is polished while responsibility is hollow.',
      points: [
        'Ethics weakens when fairness is replaced by access, gifts, and fear.',
        'Public beauty weakens when money for design, maintenance, parks, schools, and hospitals is stolen or wasted.',
        'Culture weakens when young people see success as influence instead of competence.',
      ],
      quoteTitle: 'Famous voices',
      quotes: [
        {
          quote: 'Corruption hurts the poor disproportionately.',
          person: 'Kofi Annan',
          role: 'Former UN Secretary-General',
        },
        {
          quote: 'Corruption stinks.',
          person: 'Pope Francis',
          role: 'Naples address, 2015',
        },
        {
          quote: 'The world needs accountable leaders.',
          person: 'Maira Martini',
          role: 'Transparency International CEO',
        },
      ],
    },
    solutions: {
      eyebrow: 'Prevention',
      title: 'How corruption can be reduced and removed',
      intro:
        'No country removes corruption with slogans alone. Progress comes from transparent systems, independent oversight, active citizens, fair courts, and a culture that treats integrity as normal.',
      steps: [
        {
          icon: Eye,
          title: 'Open budgets and procurement',
          text: 'Publish tenders, contracts, spending, beneficial ownership, and delivery progress in formats people can inspect.',
        },
        {
          icon: FileCheck2,
          title: 'Independent audit and courts',
          text: 'Protect judges, investigators, auditors, and journalists from political or private pressure.',
        },
        {
          icon: BadgeCheck,
          title: 'Merit-based public service',
          text: 'Hire and promote by competence, clear exams, transparent criteria, and performance.',
        },
        {
          icon: Globe2,
          title: 'Digital public services',
          text: 'Reduce face-to-face discretion with online queues, traceable payments, and automatic status tracking.',
        },
        {
          icon: ShieldCheck,
          title: 'Whistleblower protection',
          text: 'Give people safe channels to report corruption and protect them from retaliation.',
        },
        {
          icon: BookOpenCheck,
          title: 'Ethics education',
          text: 'Teach integrity, civic courage, and the real social cost of bribery from school to workplace.',
        },
      ],
    },
    law: {
      eyebrow: 'Responsibility',
      title: 'What penalties can exist against corruption?',
      intro:
        'Legal consequences differ by country, but anti-corruption systems commonly use fines, imprisonment, loss of public office, bans from certain work, confiscation, asset recovery, and sanctions for companies.',
      uzbekistanTitle: 'Uzbekistan examples',
      note:
        'The summaries below are educational, not legal advice. The official current text should be checked on LexUZ for exact application.',
      penalties: [
        {
          article: 'Article 210',
          title: 'Bribe-taking',
          text: 'Basic liability includes a fine, restriction of liberty, or imprisonment up to 5 years; aggravating circumstances can reach 5-10 years or 10-15 years.',
        },
        {
          article: 'Article 211',
          title: 'Bribe-giving',
          text: 'Basic liability includes a fine, restriction of liberty, or imprisonment up to 5 years; repeated, large, very large, or organized cases can reach 5-15 years.',
        },
        {
          article: 'Article 212',
          title: 'Mediation in bribery',
          text: 'Basic liability includes a fine, restriction of liberty, or imprisonment up to 5 years; serious cases can reach 5-10 or 10-15 years.',
        },
      ],
    },
    sourcesTitle: 'Sources used for facts',
    footer:
      'Integrity is not only a law topic. It is a daily design choice for a fair society.',
  },
  ru: {
    metaTitle: 'Антикоррупционный информационный сайт',
    brand: 'Integrity Lab',
    nav: ['Обзор', 'Влияние', 'Этика', 'Решения', 'Закон'],
    hero: {
      kicker: 'Честность / Этика / Справедливость',
      title: 'Антикоррупционный информационный сайт',
      subtitle:
        'Современный сайт на трех языках о коррупции, ее вреде для общества, этики, общественной эстетики и о системах, которые помогают ее остановить.',
      primary: 'Изучить решения',
      secondary: 'Посмотреть наказания',
      created: 'Created by Burxonova Shukrona',
      visualTitle: 'Индекс честности',
      visualText: 'Прозрачные системы усложняют сокрытие коррупции.',
      imageAlt: 'Юридический стол с весами и книгами как символ правосудия',
    },
    stats: [
      {
        value: '182',
        label: 'страны и территории',
        text: 'CPI 2025 оценивает восприятие коррупции в публичном секторе по шкале 0-100.',
      },
      {
        value: '42',
        label: 'средний мировой балл',
        text: 'Transparency International сообщает, что в 2025 году средний балл снизился до нового минимума.',
      },
      {
        value: '2/3+',
        label: 'ниже 50 баллов',
        text: 'Более двух третей стран находятся ниже середины шкалы.',
      },
      {
        value: '210-212',
        label: 'Уголовный кодекс Узбекистана',
        text: 'Ключевые составы связаны с получением, дачей взятки и посредничеством.',
      },
    ],
    overview: {
      eyebrow: 'Что это такое',
      title: 'Коррупция - это использование власти ради личной выгоды.',
      text: 'Это может быть взятка, скрытый конфликт интересов, кумовство, злоупотребление должностью, хищение, торговля влиянием или государственное решение, тайно проданное частной выгоде. Закон Узбекистана определяет коррупцию как незаконное использование должностного или служебного положения ради материальной либо нематериальной выгоды, а также незаконное предоставление такой выгоды.',
      cards: [
        {
          icon: HandCoins,
          title: 'Взяточничество',
          text: 'Деньги, подарки, услуги или привилегии за решение, которое должно быть законным и беспристрастным.',
        },
        {
          icon: Users,
          title: 'Непотизм',
          text: 'Работа, контракты или возможности выдаются по связям, а не по заслугам.',
        },
        {
          icon: WalletCards,
          title: 'Хищение',
          text: 'Общественные или организационные ресурсы уходят не по назначению.',
        },
        {
          icon: Fingerprint,
          title: 'Конфликт интересов',
          text: 'Личный интерес влияет или может повлиять на исполнение должностных обязанностей.',
        },
      ],
    },
    impact: {
      eyebrow: 'Общество',
      title: 'Вред коррупции реален. За него платят люди.',
      intro:
        'UNODC и Всемирный банк описывают коррупцию как угрозу развитию, доверию, правосудию и публичным услугам. Ее цена видна в слабых больницах, школах, дорогах, судах и в потере инвестиций.',
      imageAlt: 'Документы и публичные записи как образ прозрачного управления',
      cards: [
        {
          icon: HeartPulse,
          title: 'Здравоохранение и образование',
          text: 'Бюджеты исчезают, лекарства дорожают, школы теряют ресурсы, а качество падает там, где оно особенно нужно.',
        },
        {
          icon: Building2,
          title: 'Экономика и рабочие места',
          text: 'Инвесторы сомневаются, честный бизнес проигрывает тендеры, рост замедляется.',
        },
        {
          icon: Landmark,
          title: 'Демократия и суды',
          text: 'Выборы, правила, суды и закупки теряют легитимность, когда решения можно купить.',
        },
        {
          icon: ShieldCheck,
          title: 'Доверие и безопасность',
          text: 'Люди перестают верить институтам, а организованная преступность и безнаказанность получают пространство.',
        },
      ],
    },
    ethics: {
      eyebrow: 'Этика и эстетика',
      title: 'Коррупция разрушает и совесть, и облик общественной жизни.',
      text: 'С этической стороны она внушает мысль, что честность наивна, а правила существуют только для слабых. С эстетической стороны она проявляется в недостроях, опасных дорогах, небрежных общественных пространствах, фиктивном качестве и культуре, где внешность полируется, а ответственность пуста.',
      points: [
        'Этика слабеет, когда справедливость заменяют доступ, подарки и страх.',
        'Общественная красота исчезает, когда деньги на дизайн, ремонт, парки, школы и больницы крадутся или тратятся впустую.',
        'Культура слабеет, когда молодежь видит путь к успеху через влияние, а не компетентность.',
      ],
      quoteTitle: 'Известные высказывания',
      quotes: [
        {
          quote: 'Corruption hurts the poor disproportionately.',
          person: 'Kofi Annan',
          role: 'бывший Генеральный секретарь ООН',
        },
        {
          quote: 'Corruption stinks.',
          person: 'Pope Francis',
          role: 'выступление в Неаполе, 2015',
        },
        {
          quote: 'The world needs accountable leaders.',
          person: 'Maira Martini',
          role: 'CEO Transparency International',
        },
      ],
    },
    solutions: {
      eyebrow: 'Профилактика',
      title: 'Как уменьшить и искоренять коррупцию',
      intro:
        'Коррупцию нельзя победить одними лозунгами. Нужны прозрачные системы, независимый контроль, активные граждане, справедливые суды и культура, где честность является нормой.',
      steps: [
        {
          icon: Eye,
          title: 'Открытые бюджеты и закупки',
          text: 'Публиковать тендеры, договоры, расходы, владельцев компаний и ход работ в понятном формате.',
        },
        {
          icon: FileCheck2,
          title: 'Независимый аудит и суды',
          text: 'Защищать судей, следователей, аудиторов и журналистов от политического и частного давления.',
        },
        {
          icon: BadgeCheck,
          title: 'Госслужба по заслугам',
          text: 'Нанимать и продвигать по компетентности, прозрачным экзаменам, критериям и результатам.',
        },
        {
          icon: Globe2,
          title: 'Цифровые госуслуги',
          text: 'Снижать личное усмотрение через онлайн-очереди, отслеживаемые платежи и статус заявок.',
        },
        {
          icon: ShieldCheck,
          title: 'Защита информаторов',
          text: 'Дать людям безопасные каналы сообщения о коррупции и защиту от мести.',
        },
        {
          icon: BookOpenCheck,
          title: 'Этическое образование',
          text: 'Учить честности, гражданской смелости и реальной цене взятки с школы до работы.',
        },
      ],
    },
    law: {
      eyebrow: 'Ответственность',
      title: 'Какие наказания бывают за коррупцию?',
      intro:
        'Наказания различаются по странам, но обычно применяются штрафы, лишение свободы, запрет занимать должности, конфискация, возврат активов и санкции для компаний.',
      uzbekistanTitle: 'Примеры Узбекистана',
      note:
        'Это краткое учебное описание, не юридическая консультация. Для точного применения нужно смотреть действующий текст на LexUZ.',
      penalties: [
        {
          article: 'Статья 210',
          title: 'Получение взятки',
          text: 'Базовая ответственность включает штраф, ограничение свободы или лишение свободы до 5 лет; отягчающие обстоятельства могут привести к 5-10 или 10-15 годам.',
        },
        {
          article: 'Статья 211',
          title: 'Дача взятки',
          text: 'Базовая ответственность включает штраф, ограничение свободы или лишение свободы до 5 лет; повторные, крупные, особо крупные или организованные случаи могут достигать 5-15 лет.',
        },
        {
          article: 'Статья 212',
          title: 'Посредничество во взяточничестве',
          text: 'Базовая ответственность включает штраф, ограничение свободы или лишение свободы до 5 лет; тяжелые случаи могут достигать 5-10 или 10-15 лет.',
        },
      ],
    },
    sourcesTitle: 'Источники фактов',
    footer:
      'Честность - это не только тема закона. Это ежедневный выбор дизайна справедливого общества.',
  },
  uz: {
    metaTitle: "Korrupsiyaga qarshi bilim sayti",
    brand: 'Integrity Lab',
    nav: ['Umumiy', 'Taʼsir', 'Etika', 'Yechimlar', 'Qonun'],
    hero: {
      kicker: 'Halollik / Etika / Adolat',
      title: 'Korrupsiyaga qarshi bilim sayti',
      subtitle:
        'Korrupsiya, uning jamiyatga zarari, etika va estetikaga taʼsiri hamda uni toʻxtatishga yordam beradigan amaliy tizimlar haqida zamonaviy uch tilli qoʻllanma.',
      primary: 'Yechimlarni ko‘rish',
      secondary: 'Jazolarni ko‘rish',
      created: 'Created by Burxonova Shukrona',
      visualTitle: 'Halollik indeksi',
      visualText: 'Shaffof tizimlarda korrupsiyani yashirish qiyinlashadi.',
      imageAlt: 'Adolat ramzi sifatida tarozi va huquq kitoblari',
    },
    stats: [
      {
        value: '182',
        label: 'mamlakat va hudud',
        text: 'CPI 2025 davlat sektoridagi korrupsiya idrokini 0-100 shkalada baholaydi.',
      },
      {
        value: '42',
        label: 'global oʻrtacha ball',
        text: 'Transparency International maʼlumotiga ko‘ra, 2025-yilda global o‘rtacha ko‘rsatkich yangi past darajaga tushgan.',
      },
      {
        value: '2/3+',
        label: '50 balldan past',
        text: 'Mamlakatlarning uchdan ikki qismidan ortig‘i shkalaning o‘rtasidan past.',
      },
      {
        value: '210-212',
        label: 'O‘zbekiston JK',
        text: 'Asosiy poraxo‘rlik jinoyatlari pora olish, berish va vositachilikni qamrab oladi.',
      },
    ],
    overview: {
      eyebrow: 'Bu nima?',
      title: 'Korrupsiya - hokimiyatdan shaxsiy manfaat uchun foydalanish.',
      text: 'U pora, yashirin manfaatlar to‘qnashuvi, qarindosh-urug‘chilik, mansabni suiisteʼmol qilish, o‘zlashtirish, taʼsir savdosi yoki davlat qarorini xususiy manfaatga sotish ko‘rinishida bo‘lishi mumkin. O‘zbekiston qonunida korrupsiya mansab yoki xizmat mavqeyidan moddiy yoki nomoddiy naf olish uchun qonunga xilof foydalanish, shuningdek bunday nafni qonunga xilof taqdim etish sifatida taʼriflanadi.',
      cards: [
        {
          icon: HandCoins,
          title: 'Pora',
          text: 'Qonuniy va xolis bo‘lishi kerak bo‘lgan qaror evaziga pul, sovg‘a, xizmat yoki imtiyoz berish.',
        },
        {
          icon: Users,
          title: 'Nepotizm',
          text: 'Ish, tender yoki imkoniyatni bilim va mehnatga emas, tanish-bilishchilikka qarab berish.',
        },
        {
          icon: WalletCards,
          title: 'O‘zlashtirish',
          text: 'Jamoat yoki tashkilot mablag‘larini asl maqsadidan boshqa tomonga burish.',
        },
        {
          icon: Fingerprint,
          title: 'Manfaatlar to‘qnashuvi',
          text: 'Shaxsiy manfaat xizmat vazifasiga taʼsir qilishi yoki shunday ko‘rinishi.',
        },
      ],
    },
    impact: {
      eyebrow: 'Jamiyat',
      title: 'Korrupsiyaning zarari mavhum emas. Uning narxini odamlar to‘laydi.',
      intro:
        'UNODC va Jahon banki korrupsiyani rivojlanish, ishonch, adolat va davlat xizmatlariga tahdid deb taʼriflaydi. Uning izi zaif shifoxonalar, sifatsiz maktablar, yomon yo‘llar, adolatsiz sudlar va kamaygan investitsiyalarda ko‘rinadi.',
      imageAlt: 'Shaffof boshqaruvni anglatuvchi hujjatlar va ommaviy yozuvlar',
      cards: [
        {
          icon: HeartPulse,
          title: 'Sog‘liq va taʼlim',
          text: 'Byudjet yo‘qoladi, dori qimmatlashadi, maktab resurslari kamayadi va sifat eng zarur joyda tushadi.',
        },
        {
          icon: Building2,
          title: 'Iqtisodiyot va ish o‘rinlari',
          text: 'Investor ikkilanadi, halol biznes tenderda yutqazadi, o‘sish tanish-bilishchilik sabab sekinlashadi.',
        },
        {
          icon: Landmark,
          title: 'Demokratiya va sud',
          text: 'Ovoz, qoida, sud va davlat xaridlari sotib olinadigan narsaga aylansa, legitimlik yo‘qoladi.',
        },
        {
          icon: ShieldCheck,
          title: 'Ishonch va xavfsizlik',
          text: 'Odamlar institutlarga ishonmay qo‘yadi, uyushgan jinoyatchilik va jazosizlik kuchayadi.',
        },
      ],
    },
    ethics: {
      eyebrow: 'Etika va estetika',
      title: 'Korrupsiya vijdonni ham, jamoat hayotining ko‘rinishini ham buzadi.',
      text: 'Etik jihatdan u halollikni sodda, qoidalarni esa faqat kuchsizlar uchun degan fikrni tarqatadi. Estetik jihatdan esa bitmagan binolar, xavfli yo‘llar, qarovsiz jamoat joylari, soxta sifat va tashqi ko‘rinishi chiroyli, masʼuliyati bo‘sh madaniyat sifatida namoyon bo‘ladi.',
      points: [
        'Adolat o‘rnini tanish, sovg‘a va qo‘rquv egallasa, etika zaiflashadi.',
        'Dizayn, taʼmir, bog‘, maktab va shifoxona uchun pul o‘g‘irlansa yoki isrof qilinsa, jamoat go‘zalligi yo‘qoladi.',
        'Yoshlar muvaffaqiyatni bilimda emas, taʼsir va aloqada ko‘rsa, madaniyat zaiflashadi.',
      ],
      quoteTitle: 'Mashhur gaplar',
      quotes: [
        {
          quote: 'Corruption hurts the poor disproportionately.',
          person: 'Kofi Annan',
          role: 'BMT sobiq Bosh kotibi',
        },
        {
          quote: 'Corruption stinks.',
          person: 'Pope Francis',
          role: 'Neapol nutqi, 2015',
        },
        {
          quote: 'The world needs accountable leaders.',
          person: 'Maira Martini',
          role: 'Transparency International CEO',
        },
      ],
    },
    solutions: {
      eyebrow: 'Oldini olish',
      title: 'Korrupsiyani qanday kamaytirish va yo‘qotish mumkin?',
      intro:
        'Korrupsiya shior bilan yo‘qolmaydi. Buning uchun shaffof tizimlar, mustaqil nazorat, faol fuqarolar, adolatli sudlar va halollikni oddiy meʼyor deb biladigan madaniyat kerak.',
      steps: [
        {
          icon: Eye,
          title: 'Ochiq byudjet va xaridlar',
          text: 'Tender, shartnoma, xarajat, kompaniya egalari va ish borishini hammaga tushunarli formatda eʼlon qilish.',
        },
        {
          icon: FileCheck2,
          title: 'Mustaqil audit va sud',
          text: 'Sudya, tergovchi, auditor va jurnalistlarni siyosiy yoki xususiy bosimdan himoya qilish.',
        },
        {
          icon: BadgeCheck,
          title: 'Merit asosidagi davlat xizmati',
          text: 'Ishga olish va ko‘tarishni bilim, ochiq imtihon, aniq mezon va natijaga bog‘lash.',
        },
        {
          icon: Globe2,
          title: 'Raqamli davlat xizmatlari',
          text: 'Onlayn navbat, kuzatiladigan to‘lov va ariza statusi orqali yuzma-yuz subyektivlikni kamaytirish.',
        },
        {
          icon: ShieldCheck,
          title: 'Xabar beruvchilarni himoya qilish',
          text: 'Korrupsiya haqida xavfsiz xabar berish kanallari va qasosdan himoyani taʼminlash.',
        },
        {
          icon: BookOpenCheck,
          title: 'Etik taʼlim',
          text: 'Maktabdan ish joyigacha halollik, fuqarolik jasorati va poraning haqiqiy narxini o‘rgatish.',
        },
      ],
    },
    law: {
      eyebrow: 'Javobgarlik',
      title: 'Korrupsiyaga qarshi qanday jazolar mavjud?',
      intro:
        'Jazolar davlatlarga qarab farq qiladi, lekin odatda jarima, ozodlikdan mahrum qilish, lavozim egallash huquqidan mahrum qilish, mol-mulkni musodara qilish, aktivlarni qaytarish va kompaniyalarga sanksiyalar qo‘llanadi.',
      uzbekistanTitle: 'O‘zbekiston misollari',
      note:
        'Quyidagi mazmun o‘quv maqsadida berilgan, yuridik maslahat emas. Aniq qo‘llash uchun LexUZ’dagi amaldagi rasmiy matn tekshirilishi kerak.',
      penalties: [
        {
          article: '210-modda',
          title: 'Pora olish',
          text: 'Asosiy javobgarlik jarima, ozodlikni cheklash yoki 5 yilgacha ozodlikdan mahrum qilishni qamrab oladi; og‘ir holatlarda 5-10 yoki 10-15 yilgacha yetishi mumkin.',
        },
        {
          article: '211-modda',
          title: 'Pora berish',
          text: 'Asosiy javobgarlik jarima, ozodlikni cheklash yoki 5 yilgacha ozodlikdan mahrum qilishni qamrab oladi; takroriy, ko‘p, juda ko‘p yoki uyushgan holatlar 5-15 yilgacha yetishi mumkin.',
        },
        {
          article: '212-modda',
          title: 'Pora olish-berishda vositachilik',
          text: 'Asosiy javobgarlik jarima, ozodlikni cheklash yoki 5 yilgacha ozodlikdan mahrum qilishni qamrab oladi; og‘ir holatlar 5-10 yoki 10-15 yilgacha yetishi mumkin.',
        },
      ],
    },
    sourcesTitle: 'Faktlar uchun foydalanilgan manbalar',
    footer:
      'Halollik faqat qonun mavzusi emas. U adolatli jamiyat uchun har kunlik tanlovdir.',
  },
}

function App() {
  const [lang, setLang] = useState('en')
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  const t = content[lang]
  const navTargets = useMemo(
    () => ['overview', 'impact', 'ethics', 'solutions', 'law'],
    [],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = lang
    document.title = t.metaTitle
  }, [lang, theme, t.metaTitle])

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={t.brand}>
          <span className="brand-mark">
            <Scale size={18} />
          </span>
          <span>{t.brand}</span>
        </a>

        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          {t.nav.map((item, index) => (
            <a
              href={`#${navTargets[index]}`}
              key={item}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label="Language selector">
            <Languages size={15} />
            {Object.entries(languageLabels).map(([key, label]) => (
              <button
                aria-pressed={lang === key}
                className={lang === key ? 'is-active' : ''}
                key={key}
                onClick={() => setLang(key)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <button
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="icon-button"
            onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
            type="button"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="icon-button mobile-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-bg">
          <img alt={t.hero.imageAlt} src={imageSet.hero} />
        </div>
        <div className="hero-content">
          <p className="eyebrow">{t.hero.kicker}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#solutions">
              {t.hero.primary}
              <ArrowRight size={18} />
            </a>
            <a className="secondary-action" href="#law">
              {t.hero.secondary}
            </a>
          </div>
          <p className="creator">{t.hero.created}</p>
        </div>

        <div className="hero-visual" aria-label={t.hero.visualTitle}>
          <div className="glass-panel">
            <div>
              <p>{t.hero.visualTitle}</p>
              <strong>94%</strong>
            </div>
            <div className="signal-stack">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <small>{t.hero.visualText}</small>
          </div>
          <div className="floating-cube cube-one"></div>
          <div className="floating-cube cube-two"></div>
          <div className="floating-cube cube-three"></div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Key facts">
        {t.stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
            <p>{stat.text}</p>
          </article>
        ))}
      </section>

      <section className="section-block overview-section" id="overview">
        <div className="section-heading">
          <p className="eyebrow">{t.overview.eyebrow}</p>
          <h2>{t.overview.title}</h2>
          <p>{t.overview.text}</p>
        </div>
        <div className="definition-grid">
          {t.overview.cards.map((card) => {
            const Icon = card.icon
            return (
              <article className="info-card" key={card.title}>
                <Icon size={24} />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section-block media-section" id="impact">
        <div className="section-heading compact">
          <p className="eyebrow">{t.impact.eyebrow}</p>
          <h2>{t.impact.title}</h2>
          <p>{t.impact.intro}</p>
        </div>
        <div className="impact-layout">
          <div className="image-frame">
            <img alt={t.impact.imageAlt} src={imageSet.civic} />
          </div>
          <div className="impact-grid">
            {t.impact.cards.map((card) => {
              const Icon = card.icon
              return (
                <article className="impact-card" key={card.title}>
                  <Icon size={22} />
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-block ethics-section" id="ethics">
        <div className="ethics-copy">
          <p className="eyebrow">{t.ethics.eyebrow}</p>
          <h2>{t.ethics.title}</h2>
          <p>{t.ethics.text}</p>
          <ul className="clean-list">
            {t.ethics.points.map((point) => (
              <li key={point}>
                <BadgeCheck size={18} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="quote-panel">
          <p className="quote-heading">{t.ethics.quoteTitle}</p>
          {t.ethics.quotes.map((item) => (
            <blockquote key={item.person}>
              <Quote size={20} />
              <p>{item.quote}</p>
              <cite>
                {item.person}
                <span>{item.role}</span>
              </cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="image-band" aria-label="Anti-corruption images">
        <img alt="" src={imageSet.publicService} />
        <img alt="" src={imageSet.transparency} />
        <div className="band-copy">
          <Gavel size={30} />
          <p>{t.footer}</p>
        </div>
      </section>

      <section className="section-block solutions-section" id="solutions">
        <div className="section-heading">
          <p className="eyebrow">{t.solutions.eyebrow}</p>
          <h2>{t.solutions.title}</h2>
          <p>{t.solutions.intro}</p>
        </div>
        <div className="solution-grid">
          {t.solutions.steps.map((step, index) => {
            const Icon = step.icon
            return (
              <article className="solution-card" key={step.title}>
                <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                <Icon size={24} />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section-block law-section" id="law">
        <div className="section-heading compact">
          <p className="eyebrow">{t.law.eyebrow}</p>
          <h2>{t.law.title}</h2>
          <p>{t.law.intro}</p>
        </div>

        <div className="law-layout">
          <aside className="law-note">
            <Scale size={32} />
            <h3>{t.law.uzbekistanTitle}</h3>
            <p>{t.law.note}</p>
          </aside>
          <div className="penalty-grid">
            {t.law.penalties.map((penalty) => (
              <article className="penalty-card" key={penalty.article}>
                <span>{penalty.article}</span>
                <h3>{penalty.title}</h3>
                <p>{penalty.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sources-section" aria-labelledby="sources-title">
        <h2 id="sources-title">{t.sourcesTitle}</h2>
        <div className="sources-list">
          {sourceLinks.map((source) => (
            <a href={source.href} key={source.href} rel="noreferrer" target="_blank">
              {source.label}
              <ArrowRight size={16} />
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p>{t.hero.created}</p>
        <span>{t.footer}</span>
      </footer>
    </main>
  )
}

export default App
