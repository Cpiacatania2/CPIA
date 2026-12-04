import type { Locale } from "@/lib/i18n/locale";

/** Enlaces oficiales de "Info utili". `phraseGroup` apunta a las frases útiles de esa oficina. */
export const INFO_LINKS = [
  { id: "questura", url: "https://questure.poliziadistato.it/it/Catania", phraseGroup: "questura" },
  { id: "asp", url: "https://www.aspct.it", phraseGroup: "asp" },
  { id: "entrate", url: "https://www.agenziaentrate.gov.it", phraseGroup: "entrate" },
] as const;

export const SCHOOL_URL = "https://www.cpiacatania2.edu.it";

/** Ente di formazione che supporta il CPIA: dopo la licenza media si prosegue con SE.F.O.R. */
export const SEFOR_URL = "https://sefor.org";

export type NeedId = "docs" | "phrases" | "sport" | "art" | "wellbeing" | "school";
export const NEED_ORDER: Record<number, NeedId[]> = {
  0: ["school", "phrases", "docs", "sport", "wellbeing", "art"],
  1: ["docs", "phrases", "school", "sport", "wellbeing", "art"],
  2: ["art", "wellbeing", "sport", "phrases", "docs", "school"],
};

type Three<T> = [T, T, T];

export type HomeCopy = {
  welcome: string;
  lead: string;
  back: string;
  openMap: string;
  assistant: {
    title: string;
    q1: string;
    profiles: Three<string>;
    greetings: Three<string>;
    q2: string;
    needs: Record<NeedId, string>;
    restart: string;
  };
  presentation: { title: string; text: string };
  wheel: { title: string; info: string; sport: string; art: string };
  school: { title: string; text: string; provisional: string; site: string; next: { question: string; text: string; partner: string; cta: string } };
  info: {
    title: string;
    intro: string;
    open: string;
    phrases: string;
    cards: Three<{ name: string; desc: string }>;
  };
};

export const HOME_COPY: Record<Locale, HomeCopy> = {
  it: {
    welcome: "Benvenuti alle pendici dell’Etna:",
    lead: "Qui trovi tutte le informazioni utili per chi arriva in Sicilia. Senza dimenticare sport e benessere, arte e natura, con parole semplici, audio e traduzioni nella tua lingua.",
    back: "Torna alla home",
    openMap: "Apri la mappa dei luoghi",
    assistant: {
      title: "Ti aiuto io!",
      q1: "Chi sei?",
      profiles: ["Sono uno studente del CPIA", "Sono nuovo in città", "Sono un visitatore"],
      greetings: ["Benvenuto! Studiare insieme è più bello.", "Benvenuto! Ti aiuto a orientarti.", "Benvenuto! Scopri il territorio."],
      q2: "Di cosa hai bisogno?",
      needs: {
        docs: "Documenti e uffici",
        phrases: "Frasi utili con audio",
        sport: "Sport e squadre",
        art: "Arte e natura",
        wellbeing: "Benessere",
        school: "La mia scuola",
      },
      restart: "Ricomincia",
    },
    presentation: { title: "Il nostro progetto", text: "Guarda in meno di due minuti a cosa serve la guida e come si usa." },
    wheel: { title: "Scegli una categoria", info: "Info utili", sport: "Sport e benessere", art: "Arte e natura" },
    school: {
      title: "Il nostro CPIA",
      text: "Il CPIA Catania 2 è la scuola pubblica per gli adulti della provincia di Catania: si impara l'italiano, si prende il diploma e si incontrano persone da tutto il mondo.",
      provisional: "Testo provvisorio: lo scriveranno i docenti.",
      site: "Sito della scuola",
      next: { question: "E una volta conseguita la licenza media?", text: "Prosegui la tua formazione con SE.F.O.R.", partner: "Il nostro partner SE.F.O.R., ente accreditato dalla Regione Siciliana, collabora con imprese e stakeholder locali per offrire tirocini e corsi gratuiti (Repertorio delle Qualificazioni), rilasciando qualifiche e competenze spendibili nel mondo del lavoro.", cta: "Vai al sito di SE.F.O.R." },
    },
    info: {
      title: "Info utili",
      intro: "I siti ufficiali degli uffici che servono di più. Per ogni ufficio trovi anche le frasi utili con audio.",
      open: "Vai al sito ufficiale",
      phrases: "Frasi utili per questo ufficio",
      cards: [
        { name: "Questura di Catania", desc: "Permesso di soggiorno e documenti per gli stranieri." },
        { name: "ASP di Catania", desc: "Salute: tessera sanitaria, medico di base, vaccinazioni." },
        { name: "Agenzia delle Entrate", desc: "Codice fiscale, tasse e documenti fiscali." },
      ],
    },
  },
  es: {
    welcome: "Bienvenidos a las laderas del Etna:",
    lead: "Acá encontrás toda la información útil para quien llega a Sicilia. Sin olvidar el deporte y el bienestar, el arte y la naturaleza, con palabras simples, audio y traducciones a tu idioma.",
    back: "Volver al inicio",
    openMap: "Abrir el mapa de lugares",
    assistant: {
      title: "¡Te ayudo yo!",
      q1: "¿Quién sos?",
      profiles: ["Soy estudiante del CPIA", "Soy nuevo en la ciudad", "Soy visitante"],
      greetings: ["¡Bienvenido! Estudiar juntos es más lindo.", "¡Bienvenido! Te ayudo a orientarte.", "¡Bienvenido! Descubrí el territorio."],
      q2: "¿Qué necesitás?",
      needs: {
        docs: "Documentos y oficinas",
        phrases: "Frases útiles con audio",
        sport: "Deporte y equipos",
        art: "Arte y naturaleza",
        wellbeing: "Bienestar",
        school: "Mi escuela",
      },
      restart: "Empezar de nuevo",
    },
    presentation: { title: "Nuestro proyecto", text: "Mirá en menos de dos minutos para qué sirve la guía y cómo se usa. El video está en italiano." },
    wheel: { title: "Elegí una categoría", info: "Info útil", sport: "Deporte y bienestar", art: "Arte y naturaleza" },
    school: {
      title: "Nuestro CPIA",
      text: "El CPIA Catania 2 es la escuela pública para adultos de la provincia de Catania: se aprende italiano, se obtiene el diploma y se conoce gente de todo el mundo.",
      provisional: "Texto provisorio: lo escribirán los docentes.",
      site: "Sitio de la escuela",
      next: { question: "¿Y una vez que obtengas la licenza media?", text: "Seguí tu formación con SE.F.O.R.", partner: "Nuestro socio SE.F.O.R., entidad acreditada por la Región Siciliana, colabora con empresas y actores locales para ofrecer pasantías y cursos gratuitos (Repertorio delle Qualificazioni), que otorgan certificaciones y competencias útiles en el mundo del trabajo.", cta: "Ir al sitio de SE.F.O.R." },
    },
    info: {
      title: "Info útil",
      intro: "Los sitios oficiales de las oficinas que más se necesitan. Para cada una también hay frases útiles con audio.",
      open: "Ir al sitio oficial",
      phrases: "Frases útiles para esta oficina",
      cards: [
        { name: "Questura de Catania", desc: "Permiso de residencia y documentos para extranjeros." },
        { name: "ASP de Catania", desc: "Salud: tarjeta sanitaria, médico de cabecera, vacunas." },
        { name: "Agenzia delle Entrate", desc: "Código fiscal, impuestos y documentos fiscales." },
      ],
    },
  },
  en: {
    welcome: "Welcome to the slopes of Mount Etna:",
    lead: "Here you will find all the useful information for those arriving in Sicily. Without forgetting sport and wellbeing, art and nature, with simple words, audio and translations in your language.",
    back: "Back to home",
    openMap: "Open the map of places",
    assistant: {
      title: "I can help!",
      q1: "Who are you?",
      profiles: ["I am a CPIA student", "I am new in town", "I am a visitor"],
      greetings: ["Welcome! Studying together is better.", "Welcome! I will help you find your way.", "Welcome! Discover the area."],
      q2: "What do you need?",
      needs: {
        docs: "Documents and offices",
        phrases: "Useful phrases with audio",
        sport: "Sport and teams",
        art: "Art and nature",
        wellbeing: "Wellbeing",
        school: "My school",
      },
      restart: "Start again",
    },
    presentation: { title: "Our project", text: "See in under two minutes what the guide is for and how to use it. The video is in Italian." },
    wheel: { title: "Choose a category", info: "Useful info", sport: "Sport and wellbeing", art: "Art and nature" },
    school: {
      title: "Our CPIA",
      text: "CPIA Catania 2 is the public school for adults in the province of Catania: you learn Italian, get your diploma and meet people from all over the world.",
      provisional: "Provisional text: the teachers will write it.",
      site: "School website",
      next: { question: "And once you have your middle school diploma (licenza media)?", text: "Continue your training with SE.F.O.R.", partner: "Our partner SE.F.O.R., a body accredited by the Sicilian Region, works with businesses and local stakeholders to offer internships and free courses (Repertorio delle Qualificazioni), awarding qualifications and skills that count in the world of work.", cta: "Go to the SE.F.O.R. website" },
    },
    info: {
      title: "Useful info",
      intro: "The official websites of the offices you need most. For each office you also find useful phrases with audio.",
      open: "Go to the official website",
      phrases: "Useful phrases for this office",
      cards: [
        { name: "Questura di Catania (police headquarters)", desc: "Residence permit and documents for foreigners." },
        { name: "ASP di Catania (health authority)", desc: "Health: health card, family doctor, vaccinations." },
        { name: "Agenzia delle Entrate (tax office)", desc: "Tax code, taxes and tax documents." },
      ],
    },
  },
  fr: {
    welcome: "Bienvenue sur les pentes de l'Etna :",
    lead: "Tu trouves ici toutes les informations utiles pour ceux qui arrivent en Sicile. Sans oublier le sport et le bien-être, l'art et la nature, avec des mots simples, de l'audio et des traductions dans ta langue.",
    back: "Retour à l'accueil",
    openMap: "Ouvrir la carte des lieux",
    assistant: {
      title: "Je t'aide !",
      q1: "Qui es-tu ?",
      profiles: ["Je suis élève du CPIA", "Je suis nouveau en ville", "Je suis visiteur"],
      greetings: ["Bienvenue ! Étudier ensemble, c'est mieux.", "Bienvenue ! Je t'aide à t'orienter.", "Bienvenue ! Découvre le territoire."],
      q2: "De quoi as-tu besoin ?",
      needs: {
        docs: "Documents et bureaux",
        phrases: "Phrases utiles avec audio",
        sport: "Sport et équipes",
        art: "Art et nature",
        wellbeing: "Bien-être",
        school: "Mon école",
      },
      restart: "Recommencer",
    },
    presentation: { title: "Notre projet", text: "Découvrez en moins de deux minutes à quoi sert le guide et comment l’utiliser. La vidéo est en italien." },
    wheel: { title: "Choisis une catégorie", info: "Infos utiles", sport: "Sport et bien-être", art: "Art et nature" },
    school: {
      title: "Notre CPIA",
      text: "Le CPIA Catania 2 est l'école publique pour adultes de la province de Catane : on apprend l'italien, on passe le diplôme et on rencontre des personnes du monde entier.",
      provisional: "Texte provisoire : les enseignants l'écriront.",
      site: "Site de l'école",
      next: { question: "Et une fois la licenza media obtenue ?", text: "Poursuivez votre formation avec SE.F.O.R.", partner: "Notre partenaire SE.F.O.R., organisme accrédité par la Région sicilienne, collabore avec des entreprises et des acteurs locaux pour proposer des stages et des formations gratuites (Repertorio delle Qualificazioni), qui délivrent des qualifications et des compétences utiles dans le monde du travail.", cta: "Aller sur le site de SE.F.O.R." },
    },
    info: {
      title: "Infos utiles",
      intro: "Les sites officiels des bureaux les plus utiles. Pour chaque bureau, tu trouves aussi des phrases utiles avec audio.",
      open: "Aller au site officiel",
      phrases: "Phrases utiles pour ce bureau",
      cards: [
        { name: "Questura de Catane (préfecture de police)", desc: "Titre de séjour et documents pour les étrangers." },
        { name: "ASP de Catane (santé)", desc: "Santé : carte vitale, médecin traitant, vaccins." },
        { name: "Agenzia delle Entrate (impôts)", desc: "Code fiscal, impôts et documents fiscaux." },
      ],
    },
  },
  ar: {
    welcome: "أهلًا بكم على سفوح جبل إتنا:",
    lead: "تجد هنا كل المعلومات المفيدة لمن يصل إلى صقلية. دون أن ننسى الرياضة والعافية، والفن والطبيعة، بكلمات بسيطة وصوت وترجمات بلغتك.",
    back: "العودة إلى الرئيسية",
    openMap: "افتح خريطة الأماكن",
    assistant: {
      title: "أنا أساعدك!",
      q1: "من أنت؟",
      profiles: ["أنا طالب في CPIA", "أنا جديد في المدينة", "أنا زائر"],
      greetings: ["أهلاً بك! الدراسة معًا أجمل.", "أهلاً بك! سأساعدك على التعرف على المكان.", "أهلاً بك! اكتشف المنطقة."],
      q2: "ماذا تحتاج؟",
      needs: {
        docs: "الوثائق والمكاتب",
        phrases: "عبارات مفيدة بالصوت",
        sport: "الرياضة والفرق",
        art: "الفن والطبيعة",
        wellbeing: "العافية",
        school: "مدرستي",
      },
      restart: "ابدأ من جديد",
    },
    presentation: { title: "مشروعنا", text: "شاهد في أقل من دقيقتين فائدة الدليل وطريقة استخدامه. الفيديو باللغة الإيطالية." },
    wheel: { title: "اختر فئة", info: "معلومات مفيدة", sport: "الرياضة والعافية", art: "الفن والطبيعة" },
    school: {
      title: "مدرستنا CPIA",
      text: "CPIA Catania 2 هي المدرسة العامة للكبار في مقاطعة كاتانيا: نتعلم الإيطالية ونحصل على الشهادة ونلتقي بأشخاص من كل العالم.",
      provisional: "نص مؤقت: سيكتبه المعلمون.",
      site: "موقع المدرسة",
      next: { question: "وبعد الحصول على شهادة الإعدادية (licenza media)؟", text: "تابع تكوينك مع SE.F.O.R.", partner: "شريكنا SE.F.O.R.، وهو مؤسسة معتمدة من إقليم صقلية، يتعاون مع الشركات والجهات المحلية لتقديم تدريبات ميدانية ودورات مجانية (Repertorio delle Qualificazioni)، تمنح مؤهلات وكفاءات مفيدة في سوق العمل.", cta: "اذهب إلى موقع SE.F.O.R." },
    },
    info: {
      title: "معلومات مفيدة",
      intro: "المواقع الرسمية للمكاتب الأكثر احتياجًا. لكل مكتب ستجد أيضًا عبارات مفيدة بالصوت.",
      open: "اذهب إلى الموقع الرسمي",
      phrases: "عبارات مفيدة لهذا المكتب",
      cards: [
        { name: "Questura di Catania (مديرية الشرطة)", desc: "تصريح الإقامة ووثائق الأجانب." },
        { name: "ASP di Catania (الصحة)", desc: "الصحة: البطاقة الصحية والطبيب والتطعيمات." },
        { name: "Agenzia delle Entrate (الضرائب)", desc: "الرقم الضريبي والضرائب والوثائق الضريبية." },
      ],
    },
  },
  ro: {
    welcome: "Bun venit pe versanții Etnei:",
    lead: "Aici găsești toate informațiile utile pentru cei care ajung în Sicilia. Fără să uităm sportul și bunăstarea, arta și natura, cu cuvinte simple, audio și traduceri în limba ta.",
    back: "Înapoi la pagina principală",
    openMap: "Deschide harta locurilor",
    assistant: {
      title: "Te ajut eu!",
      q1: "Cine ești?",
      profiles: ["Sunt elev la CPIA", "Sunt nou în oraș", "Sunt vizitator"],
      greetings: ["Bine ai venit! Să învățăm împreună e mai frumos.", "Bine ai venit! Te ajut să te orientezi.", "Bine ai venit! Descoperă zona."],
      q2: "De ce ai nevoie?",
      needs: {
        docs: "Documente și birouri",
        phrases: "Fraze utile cu audio",
        sport: "Sport și echipe",
        art: "Artă și natură",
        wellbeing: "Bunăstare",
        school: "Școala mea",
      },
      restart: "De la început",
    },
    presentation: { title: "Proiectul nostru", text: "Vezi în mai puțin de două minute la ce folosește ghidul și cum se folosește. Videoclipul este în italiană." },
    wheel: { title: "Alege o categorie", info: "Info utile", sport: "Sport și bunăstare", art: "Artă și natură" },
    school: {
      title: "CPIA-ul nostru",
      text: "CPIA Catania 2 este școala publică pentru adulți din provincia Catania: înveți italiana, iei diploma și cunoști oameni din toată lumea.",
      provisional: "Text provizoriu: îl vor scrie profesorii.",
      site: "Site-ul școlii",
      next: { question: "Și după ce obții diploma de gimnaziu (licenza media)?", text: "Continuă-ți formarea cu SE.F.O.R.", partner: "Partenerul nostru SE.F.O.R., organism acreditat de Regiunea Siciliană, colaborează cu întreprinderi și actori locali pentru a oferi stagii și cursuri gratuite (Repertorio delle Qualificazioni), care acordă calificări și competențe utile pe piața muncii.", cta: "Mergi la site-ul SE.F.O.R." },
    },
    info: {
      title: "Info utile",
      intro: "Site-urile oficiale ale birourilor de care ai cel mai des nevoie. Pentru fiecare birou găsești și fraze utile cu audio.",
      open: "Mergi la site-ul oficial",
      phrases: "Fraze utile pentru acest birou",
      cards: [
        { name: "Questura di Catania (poliția)", desc: "Permis de ședere și documente pentru străini." },
        { name: "ASP di Catania (sănătate)", desc: "Sănătate: card de sănătate, medic de familie, vaccinuri." },
        { name: "Agenzia delle Entrate (fisc)", desc: "Cod fiscal, taxe și documente fiscale." },
      ],
    },
  },
  ru: {
    welcome: "Добро пожаловать к подножию Этны:",
    lead: "Здесь ты найдёшь всю полезную информацию для тех, кто приезжает на Сицилию. Не забывая о спорте и благополучии, искусстве и природе — простыми словами, с аудио и переводом на твой язык.",
    back: "На главную",
    openMap: "Открыть карту мест",
    assistant: {
      title: "Я помогу!",
      q1: "Кто ты?",
      profiles: ["Я учусь в CPIA", "Я недавно в городе", "Я турист"],
      greetings: ["Добро пожаловать! Учиться вместе лучше.", "Добро пожаловать! Я помогу тебе сориентироваться.", "Добро пожаловать! Открой для себя этот край."],
      q2: "Что тебе нужно?",
      needs: {
        docs: "Документы и учреждения",
        phrases: "Полезные фразы с аудио",
        sport: "Спорт и команды",
        art: "Искусство и природа",
        wellbeing: "Благополучие",
        school: "Моя школа",
      },
      restart: "Начать сначала",
    },
    presentation: { title: "Наш проект", text: "Меньше чем за две минуты узнай, для чего нужен гид и как им пользоваться. Видео на итальянском." },
    wheel: { title: "Выбери категорию", info: "Полезная информация", sport: "Спорт и благополучие", art: "Искусство и природа" },
    school: {
      title: "Наш CPIA",
      text: "CPIA Catania 2 — государственная школа для взрослых в провинции Катания: здесь учат итальянский, получают аттестат и знакомятся с людьми со всего мира.",
      provisional: "Временный текст: его напишут учителя.",
      site: "Сайт школы",
      next: { question: "А после аттестата средней школы (licenza media)?", text: "Продолжи обучение с SE.F.O.R.", partner: "Наш партнёр SE.F.O.R., организация, аккредитованная Регионом Сицилия, вместе с предприятиями и местными участниками предлагает стажировки и бесплатные курсы (Repertorio delle Qualificazioni) и выдаёт квалификации и подтверждение навыков, которые ценятся на рынке труда.", cta: "Перейти на сайт SE.F.O.R." },
    },
    info: {
      title: "Полезная информация",
      intro: "Официальные сайты учреждений, которые нужны чаще всего. Для каждого есть полезные фразы с аудио.",
      open: "Перейти на официальный сайт",
      phrases: "Полезные фразы для этого учреждения",
      cards: [
        { name: "Questura di Catania (полиция)", desc: "Вид на жительство и документы для иностранцев." },
        { name: "ASP di Catania (здравоохранение)", desc: "Здоровье: медицинская карта, семейный врач, прививки." },
        { name: "Agenzia delle Entrate (налоговая служба)", desc: "Налоговый код, налоги и налоговые документы." },
      ],
    },
  },
  uk: {
    welcome: "Ласкаво просимо до підніжжя Етни:",
    lead: "Тут ти знайдеш усю корисну інформацію для тих, хто приїжджає на Сицилію. Не забуваючи про спорт і добробут, мистецтво й природу — простими словами, з аудіо та перекладом твоєю мовою.",
    back: "На головну",
    openMap: "Відкрити карту місць",
    assistant: {
      title: "Я допоможу!",
      q1: "Хто ти?",
      profiles: ["Я навчаюся в CPIA", "Я нещодавно в місті", "Я турист"],
      greetings: ["Ласкаво просимо! Навчатися разом краще.", "Ласкаво просимо! Я допоможу тобі зорієнтуватися.", "Ласкаво просимо! Відкрий для себе цей край."],
      q2: "Що тобі потрібно?",
      needs: {
        docs: "Документи та установи",
        phrases: "Корисні фрази з аудіо",
        sport: "Спорт і команди",
        art: "Мистецтво та природа",
        wellbeing: "Добробут",
        school: "Моя школа",
      },
      restart: "Почати спочатку",
    },
    presentation: { title: "Наш проєкт", text: "Менш ніж за дві хвилини дізнайся, навіщо потрібен гід і як ним користуватися. Відео італійською." },
    wheel: { title: "Обери категорію", info: "Корисна інформація", sport: "Спорт і добробут", art: "Мистецтво та природа" },
    school: {
      title: "Наш CPIA",
      text: "CPIA Catania 2 — державна школа для дорослих у провінції Катанія: тут вивчають італійську, здобувають атестат і знайомляться з людьми з усього світу.",
      provisional: "Тимчасовий текст: його напишуть учителі.",
      site: "Сайт школи",
      next: { question: "А після атестата середньої школи (licenza media)?", text: "Продовж навчання з SE.F.O.R.", partner: "Наш партнер SE.F.O.R., організація, акредитована Регіоном Сицилія, разом із підприємствами та місцевими учасниками пропонує стажування й безкоштовні курси (Repertorio delle Qualificazioni) та видає кваліфікації й підтвердження навичок, які цінуються на ринку праці.", cta: "Перейти на сайт SE.F.O.R." },
    },
    info: {
      title: "Корисна інформація",
      intro: "Офіційні сайти установ, які потрібні найчастіше. Для кожної є корисні фрази з аудіо.",
      open: "Перейти на офіційний сайт",
      phrases: "Корисні фрази для цієї установи",
      cards: [
        { name: "Questura di Catania (поліція)", desc: "Посвідка на проживання та документи для іноземців." },
        { name: "ASP di Catania (охорона здоров’я)", desc: "Здоров’я: медична картка, сімейний лікар, щеплення." },
        { name: "Agenzia delle Entrate (податкова служба)", desc: "Податковий код, податки й податкові документи." },
      ],
    },
  },
};
