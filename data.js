const SUPABASE_URL = 'https://qhytoyziwgtylcyqotqy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_few84aewIJFHeLBp5zkyaQ_B2HEyNQV';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const APP_STATE = {
  lang: localStorage.getItem('baxt_lang') || localStorage.getItem('flirt_lang') || '',
  tgUser: null,
  profile: null,
  settings: {
    premium_price_uzs: 45000,
    free_daily_swipes: 3,
    free_daily_superlikes: 1,
    premium_daily_superlikes: 3,
    premium_monthly_edits: 5,
    is_everything_free: false,
    admin_telegram: '@megabazzar_admin',
    admin_phone: '+998943955060',
  },
  activeTab: 'discover',
  discoverList: [],
  discoverIndex: 0,
  photoIndex: 0,
  activeCategory: '',
  quickFilters: {
    family_intro: false,
    is_verified: false,
  },
  selectedGoals: ['marriage'],
  uploadedPhotos: [],
  uploadedVideo: '',
  isEditingProfile: false,
  todaySwipes: 0,
  todaySuperlikes: 0,
  lightboxPhotos: [],
  lightboxIndex: 0,
  activeChatPartner: null,
  lastMatchUser: null,
};

const UZ_REGIONS = {
  "Toshkent shahri": ["Bektemir", "Chilonzor", "Mirzo Ulug'bek", "Mirobod", "Olmazor", "Sergeli", "Shayxontohur", "Uchtepa", "Yakkasaroy", "Yashnobod", "Yunusobod", "Yangihayot"],
  "Toshkent viloyati": ["Angren", "Bekobod", "Bo'ka", "Bo'stonliq", "Chinoz", "Chirchiq", "Nurafshon", "Olmaliq", "Ohangaron", "Parkent", "Piskent", "Qibray", "Yangiyo'l", "Zangiota"],
  "Samarqand viloyati": ["Samarqand shahri", "Bulung'ur", "Ishtixon", "Jomboy", "Kattaqo'rg'on", "Narpay", "Nurobod", "Oqdaryo", "Pastdarg'om", "Paxtachi", "Payariq", "Tayloq", "Urgut"],
  "Farg'ona viloyati": ["Farg'ona shahri", "Beshariq", "Bog'dod", "Buvayda", "Dang'ara", "Furqat", "Marg'ilon", "Oltiariq", "Qo'qon", "Quva", "Rishton", "Toshloq", "Uchko'prik", "Yozyovon"],
  "Andijon viloyati": ["Andijon shahri", "Asaka", "Baliqchi", "Bo'ston", "Buloqboshi", "Izboskan", "Jalaquduq", "Marxamat", "Oltinko'l", "Paxtaobod", "Shahrixon", "Xo'jaobod", "Xonobod"],
  "Namangan viloyati": ["Namangan shahri", "Chortoq", "Chust", "Kosonsoy", "Mingbuloq", "Norin", "Pop", "To'raqo'rg'on", "Uchqo'rg'on", "Uychi", "Yangiqo'rg'on"],
  "Buxoro viloyati": ["Buxoro shahri", "G'ijduvon", "Jondor", "Kogon", "Olot", "Peshku", "Qorako'l", "Qorovulbozor", "Romitan", "Shofirkon", "Vobkent"],
  "Qashqadaryo viloyati": ["Qarshi shahri", "Chiroqchi", "Dehqonobod", "G'uzor", "Kasbi", "Kitob", "Koson", "Mirishkor", "Muborak", "Nishon", "Qamashi", "Shahrisabz", "Yakkabog'"],
  "Surxondaryo viloyati": ["Termiz shahri", "Angor", "Bandixon", "Boysun", "Denov", "Jarqo'rg'on", "Muzrabot", "Oltinsoy", "Qiziriq", "Qumqo'rg'on", "Sariosiyo", "Sherobod", "Sho'rchi", "Uzun"],
  "Xorazm viloyati": ["Urganch shahri", "Bog'ot", "Gurlan", "Hazorasp", "Xiva", "Xonqa", "Qo'shko'pir", "Shovot", "Tuproqqal'a", "Yangiariq", "Yangibozor"],
  "Navoiy viloyati": ["Navoiy shahri", "Karmana", "Konimex", "Navbahor", "Nurota", "Qiziltepa", "Tomdi", "Uchquduq", "Xatirchi", "Zarafshon"],
  "Jizzax viloyati": ["Jizzax shahri", "Arnasoy", "Baxmal", "Do'stlik", "Forish", "G'allaorol", "Mirzacho'l", "Paxtakor", "Sharof Rashidov", "Yangiobod", "Zafarobod", "Zarbdor", "Zomin"],
  "Sirdaryo viloyati": ["Guliston shahri", "Boyovut", "Mirzaobod", "Oqoltin", "Sardoba", "Sayxunobod", "Shirin", "Sirdaryo tumani", "Xovos", "Yangiyer"],
  "Qoraqalpog'iston": ["Nukus shahri", "Amudaryo", "Beruniy", "Bo'zatov", "Chimboy", "Ellikqal'a", "Kegeyli", "Mo'ynoq", "Qanliko'l", "Qo'ng'irot", "Qorao'zak", "Shumanay", "Taxiatosh", "Taxtako'pir", "To'rtko'l", "Xo'jayli"]
};

const I18N = {
  uz: {
    loading: "Yuklanmoqda...",
    blockedTitle: "Akkauntingiz bloklangan",
    blockedSub: "Administrator bilan bog'laning.",
    discoverBanner: "💍 Oila qurish uchun jiddiy anketalar",
    allRegions: "Tug'ilgan viloyat: Barchasi",
    allCities: "Tuman / shahar: Barchasi",
    allGenders: "Jinsi: Barchasi",
    currentLocPlaceholder: "Hozirgi shahar / davlat",
    filterChildrenAll: "Farzand: Barchasi",
    filterLivingAll: "Yashash: Barchasi",
    lblChildren: "Farzandlari",
    childrenNone: "Farzandi yo'q",
    childrenHas: "Farzandi bor",
    lblLiving: "Yashash sharoiti",
    livingSeparate: "Alohida yashaydi",
    livingParents: "Ota-onasi bilan",
    selectPlaceholder: "Tanlang",
    lblFamilyIntro: "👨‍👩‍👧 Valiy / oila orqali tanishishga tayyorman",
    familyShort: "Valiy",
    familyBadge: "👨‍👩‍👧 Oila/Valiy orqali",
    verifiedShort: "Tasdiq",
    verifiedBadge: "Tasdiqlangan",
    formTitle: "Anketa to'ldirish",
    marriageOnlyNotice: "Maqsad: Oila qurish (jiddiy munosabat)",
    male: "Erkak",
    female: "Ayol",
    goal_marriage: "Oila qurish",
    nav_discover: "Tanishuv",
    nav_likes: "Taklif",
    nav_chat: "Chat",
    nav_profile: "Profil",
    nav_premium: "Obuna",
    likesTitle: "Sizga taklif yuborganlar",
    chatTitle: "Chatlar",
    blockBtn: "Bloklash",
    sendPhoto: "Rasm",
    sendVideo: "20s Video",
    sendVoice: "Ovoz",
    online: "Onlayn",
    lastSeen: "Oxirgi kirish",
    compatibility: "O'zaro moslik",
    skip: "O'tkazish",
    superlike: "Muhim",
    message: "Xabar",
    like: "Taklif",
    sendProposal: "Taklif yuborish",
    viewProfile: "Profilni ko'rish",
    reportBlock: "Shikoyat / Blok",
    noMoreCards: "Bu filtr bo'yicha boshqa anketalar topilmadi.",
    limitReached: "24 soatlik bepul taklif limiti (3 ta) tugadi! Premium oling.",
    superLimitReached: "24 soatlik muhim taklif limiti tugadi!",
    closedProfileNote: "Avval taklif yuboring yoki Premium oling.",
    single: "Bo'ydoq",
    divorced: "Ajrashgan",
    widowed: "Beva",
    married: "Oilali",
    yes: "Ha",
    no: "Yo'q",
  },
  ru: {
    loading: "Загрузка...",
    blockedTitle: "Ваш аккаунт заблокирован",
    blockedSub: "Свяжитесь с администратором.",
    discoverBanner: "💍 Серьёзные анкеты для брака",
    allRegions: "Регион рождения: Все",
    allCities: "Город / район: Все",
    allGenders: "Пол: Все",
    currentLocPlaceholder: "Текущий город / страна",
    filterChildrenAll: "Дети: Все",
    filterLivingAll: "Жильё: Все",
    lblChildren: "Дети",
    childrenNone: "Детей нет",
    childrenHas: "Есть дети",
    lblLiving: "Проживание",
    livingSeparate: "Живёт отдельно",
    livingParents: "С родителями",
    selectPlaceholder: "Выберите",
    lblFamilyIntro: "👨‍👩‍👧 Готов(а) знакомиться через семью / вали",
    familyShort: "Семья",
    familyBadge: "👨‍👩‍👧 Через семью",
    verifiedShort: "Подтв.",
    verifiedBadge: "Подтверждён",
    formTitle: "Заполнение анкеты",
    marriageOnlyNotice: "Цель: Создание семьи (серьёзные отношения)",
    male: "Мужчина",
    female: "Женщина",
    goal_marriage: "Создание семьи",
    nav_discover: "Знакомства",
    nav_likes: "Запросы",
    nav_chat: "Чаты",
    nav_profile: "Профиль",
    nav_premium: "Подписка",
    likesTitle: "Вам отправили предложение",
    chatTitle: "Чаты",
    blockBtn: "Заблокировать",
    sendPhoto: "Фото",
    sendVideo: "Видео 20с",
    sendVoice: "Голос",
    online: "Онлайн",
    lastSeen: "Был(а)",
    compatibility: "Совместимость",
    skip: "Пропустить",
    superlike: "Важное",
    message: "Написать",
    like: "Предложение",
    sendProposal: "Отправить предложение",
    viewProfile: "Смотреть профиль",
    reportBlock: "Жалоба / Блок",
    noMoreCards: "По этому фильтру анкет больше нет.",
    limitReached: "Бесплатный лимит предложений (3 за 24ч) исчерпан! Купите Premium.",
    superLimitReached: "Лимит важных предложений на 24ч исчерпан!",
    closedProfileNote: "Сначала отправьте предложение или оформите Premium.",
    single: "Холост / Не замужем",
    divorced: "В разводе",
    widowed: "Вдовец / Вдова",
    married: "В браке",
    yes: "Да",
    no: "Нет",
  }
};

function t(key) {
  const l = APP_STATE.lang || 'uz';
  return (I18N[l] && I18N[l][key]) || I18N.uz[key] || key;
}

function isUserPremium(p) {
  if (APP_STATE.settings?.is_everything_free) return true;
  if (!p || !p.is_premium) return false;
  if (!p.premium_until) return true;
  return new Date(p.premium_until) > new Date();
}

function formatMaritalStatus(status) {
  if (status === 'divorced') return t('divorced');
  if (status === 'widowed') return t('widowed');
  if (status === 'married') return t('married');
  return t('single');
}

function formatChildrenStatus(val) {
  return val === 'has' ? t('childrenHas') : t('childrenNone');
}

function formatLivingSituation(val) {
  if (val === 'separate') return t('livingSeparate');
  if (val === 'with_parents') return t('livingParents');
  return '-';
}

function calcCompatibility(me, other) {
  if (!me || !other) return 75;
  let score = 68;
  const myInt = (me.interests || []).map(x => x.toLowerCase().trim());
  const otherInt = (other.interests || []).map(x => x.toLowerCase().trim());
  const commonInt = myInt.filter(i => i && otherInt.includes(i));
  score += Math.min(commonInt.length * 6, 12);
  if (me.birth_region === other.birth_region) score += 6;
  if (me.family_intro && other.family_intro) score += 6;
  if (me.has_children && other.has_children && me.has_children === other.has_children) score += 4;
  return Math.min(score, 99);
}

function formatTimeAgo(iso) {
  if (!iso) return '';
  const diffMin = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diffMin < 5) return t('online');
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
