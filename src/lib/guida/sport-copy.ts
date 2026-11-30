import type { VenueSport } from "@/data/guida/venues";
import type { Locale } from "@/lib/i18n/locale";

type SportCopy = {
  sports: Record<VenueSport, string>;
} & Record<
  | "title"
  | "where"
  | "all"
  | "pick"
  | "empty"
  | "organizeQ"
  | "organize"
  | "check"
  | "signupAt"
  | "organizeTitle"
  | "choose"
  | "toMap"
  | "name"
  | "contact"
  | "zone"
  | "when"
  | "submit"
  | "publish"
  | "saved"
  | "missing"
  | "listTitle"
  | "remove"
  | "note",
  string
>;

export const SPORT_COPY: Record<Locale, SportCopy> = {
  it: {
    title: "Sport",
    where: "Dove giocare",
    all: "Tutti",
    pick: "Scegli un posto per iscriverti.",
    empty: "Non ci sono ancora posti per questo sport.",
    organizeQ: "Non trovi quello che cerchi?",
    organize: "Organizza tu",
    check: "Esempi reali: chiedi al centro orari, prezzi e disponibilità.",
    signupAt: "Ti stai iscrivendo a",
    organizeTitle: "Organizza una partita di",
    choose: "Scegli prima un posto sulla mappa.",
    toMap: "Vai alla mappa dello sport",
    name: "Nome",
    contact: "Telefono o email",
    zone: "Dove vuoi giocare",
    when: "Quando",
    submit: "Iscrivimi",
    publish: "Salva la proposta",
    saved: "Salvato!",
    missing: "Scrivi il tuo nome e un contatto.",
    listTitle: "Salvati su questo dispositivo",
    remove: "Elimina",
    note: "Prova dimostrativa: i dati restano solo su questo dispositivo e non arrivano al centro sportivo.",
    sports: { calcio: "Calcio", pallavolo: "Pallavolo", padel: "Padel", altro: "Altro sport" },
  },
  es: {
    title: "Deporte",
    where: "Dónde jugar",
    all: "Todos",
    pick: "Elegí un lugar para anotarte.",
    empty: "Todavía no hay lugares para este deporte.",
    organizeQ: "¿No encontrás lo que buscás?",
    organize: "Organizá vos",
    check: "Ejemplos reales: consultá al centro horarios, precios y disponibilidad.",
    signupAt: "Te estás anotando en",
    organizeTitle: "Organizá un partido de",
    choose: "Primero elegí un lugar en el mapa.",
    toMap: "Ir al mapa de deportes",
    name: "Nombre",
    contact: "Teléfono o correo",
    zone: "Dónde querés jugar",
    when: "Cuándo",
    submit: "Anotarme",
    publish: "Guardar la propuesta",
    saved: "¡Guardado!",
    missing: "Escribí tu nombre y un contacto.",
    listTitle: "Guardados en este dispositivo",
    remove: "Eliminar",
    note: "Prueba demostrativa: los datos quedan solo en este dispositivo y no llegan al centro deportivo.",
    sports: { calcio: "Fútbol", pallavolo: "Vóley", padel: "Pádel", altro: "Otro deporte" },
  },
  en: {
    title: "Sport",
    where: "Where to play",
    all: "All",
    pick: "Choose a place to sign up.",
    empty: "There are no places for this sport yet.",
    organizeQ: "Can't find what you are looking for?",
    organize: "Organise it yourself",
    check: "Real examples: ask the centre about times, prices and availability.",
    signupAt: "You are signing up at",
    organizeTitle: "Organise a match:",
    choose: "First choose a place on the map.",
    toMap: "Go to the sports map",
    name: "Name",
    contact: "Phone or email",
    zone: "Where you want to play",
    when: "When",
    submit: "Sign me up",
    publish: "Save the proposal",
    saved: "Saved!",
    missing: "Write your name and a contact.",
    listTitle: "Saved on this device",
    remove: "Delete",
    note: "Demo: data stays only on this device and is not sent to the sports centre.",
    sports: { calcio: "Football", pallavolo: "Volleyball", padel: "Padel", altro: "Other sport" },
  },
  fr: {
    title: "Sport",
    where: "Où jouer",
    all: "Tous",
    pick: "Choisissez un lieu pour vous inscrire.",
    empty: "Il n'y a pas encore de lieu pour ce sport.",
    organizeQ: "Vous ne trouvez pas ce que vous cherchez ?",
    organize: "Organisez vous-même",
    check: "Exemples réels : demandez au centre les horaires, les prix et les disponibilités.",
    signupAt: "Vous vous inscrivez à",
    organizeTitle: "Organiser un match de",
    choose: "Choisissez d'abord un lieu sur la carte.",
    toMap: "Aller à la carte des sports",
    name: "Nom",
    contact: "Téléphone ou e-mail",
    zone: "Où voulez-vous jouer",
    when: "Quand",
    submit: "M'inscrire",
    publish: "Enregistrer la proposition",
    saved: "Enregistré !",
    missing: "Écrivez votre nom et un contact.",
    listTitle: "Enregistrés sur cet appareil",
    remove: "Supprimer",
    note: "Démonstration : les données restent sur cet appareil et ne sont pas envoyées au centre sportif.",
    sports: { calcio: "Football", pallavolo: "Volley", padel: "Padel", altro: "Autre sport" },
  },
  ar: {
    title: "الرياضة",
    where: "أين تلعب",
    all: "الكل",
    pick: "اختر مكانًا للتسجيل.",
    empty: "لا توجد أماكن لهذه الرياضة بعد.",
    organizeQ: "لم تجد ما تبحث عنه؟",
    organize: "نظّم بنفسك",
    check: "أمثلة حقيقية: اسأل المركز عن المواعيد والأسعار وتوفر الأماكن.",
    signupAt: "أنت تسجّل في",
    organizeTitle: "نظّم مباراة:",
    choose: "اختر أولًا مكانًا على الخريطة.",
    toMap: "اذهب إلى خريطة الرياضة",
    name: "الاسم",
    contact: "الهاتف أو البريد الإلكتروني",
    zone: "أين تريد أن تلعب",
    when: "متى",
    submit: "سجّلني",
    publish: "احفظ الاقتراح",
    saved: "تم الحفظ!",
    missing: "اكتب اسمك ووسيلة اتصال.",
    listTitle: "المحفوظة على هذا الجهاز",
    remove: "حذف",
    note: "نسخة تجريبية: تبقى البيانات على هذا الجهاز فقط ولا تُرسل إلى المركز الرياضي.",
    sports: { calcio: "كرة القدم", pallavolo: "الكرة الطائرة", padel: "البادل", altro: "رياضة أخرى" },
  },
  ro: {
    title: "Sport",
    where: "Unde să joci",
    all: "Toate",
    pick: "Alege un loc ca să te înscrii.",
    empty: "Încă nu există locuri pentru acest sport.",
    organizeQ: "Nu găsești ce cauți?",
    organize: "Organizează tu",
    check: "Exemple reale: întreabă centrul despre program, prețuri și locuri libere.",
    signupAt: "Te înscrii la",
    organizeTitle: "Organizează un meci de",
    choose: "Mai întâi alege un loc pe hartă.",
    toMap: "Mergi la harta sporturilor",
    name: "Nume",
    contact: "Telefon sau e-mail",
    zone: "Unde vrei să joci",
    when: "Când",
    submit: "Înscrie-mă",
    publish: "Salvează propunerea",
    saved: "Salvat!",
    missing: "Scrie numele tău și un contact.",
    listTitle: "Salvate pe acest dispozitiv",
    remove: "Șterge",
    note: "Versiune demonstrativă: datele rămân doar pe acest dispozitiv și nu ajung la centrul sportiv.",
    sports: { calcio: "Fotbal", pallavolo: "Volei", padel: "Padel", altro: "Alt sport" },
  },
};
