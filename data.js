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

const UZ_REGIONS_RU = {
  "Toshkent shahri": "г. Ташкент",
  "Toshkent viloyati": "Ташкентская обл.",
  "Samarqand viloyati": "Самаркандская обл.",
  "Farg'ona viloyati": "Ферганская обл.",
  "Andijon viloyati": "Андижанская обл.",
  "Namangan viloyati": "Наманганская обл.",
  "Buxoro viloyati": "Бухарская обл.",
  "Qashqadaryo viloyati": "Кашкадарьинская обл.",
  "Surxondaryo viloyati": "Сурхандарьинская обл.",
  "Xorazm viloyati": "Хорезмская обл.",
  "Navoiy viloyati": "Навоийская обл.",
  "Jizzax viloyati": "Джизакская обл.",
  "Sirdaryo viloyati": "Сырдарьинская обл.",
  "Qoraqalpog'iston": "Каракалпакстан"
};

function getRegionLabel(regionKey) {
  if (APP_STATE.lang === 'ru' && UZ_REGIONS_RU[regionKey]) {
    return UZ_REGIONS_RU[regionKey];
  }
  return regionKey;
}

const I18N = {
  uz: {
    loading: "Yuklanmoqda...",
    blockedTitle: "Akkauntingiz bloklangan",
    blockedSub: "Administrator bilan bog'laning.",
    discoverBanner: "💍 Oila qurish uchun jiddiy anketalar",
    allRegions: "Viloyat / hudud: Barchasi",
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
    familyShort: "Valiy / oila orqali",
    familyBadge: "👨‍👩‍👧 Oila/Valiy orqali",
    verifiedShort: "Tasdiqlangan",
    verifiedBadge: "Tasdiqlangan",
    formTitle: "Anketa to'ldirish",
    btnBack: "← Ortga",
    marriageOnlyNotice: "Maqsad: Oila qurish (jiddiy munosabat)",
    lblFirstName: "Ism *",
    lblLastName: "Familiya",
    lblAge: "Yosh (18+) *",
    lblGender: "Jins *",
    genderMale: "Erkak",
    genderFemale: "Ayol",
    lblMarital: "Oilaviy holati",
    maritalSingle: "Bo'ydoq / Turmush qurmagan",
    maritalDivorced: "Ajrashgan",
    maritalWidowed: "Beva",
    lblPrevMarried: "Oldin oila qurganmi?",
    optNo: "Yo'q",
    optYes: "Ha",
    lblNationality: "Millati",
    phNationality: "O'zbek",
    lblEducation: "Ma'lumoti",
    phEducation: "Oliy / O'rta",
    lblWorkplace: "Ish joyi",
    phWorkplace: "Kompaniya yoki kasb",
    lblBirthPlace: "Tug'ilgan joyi (O'zbekiston) *",
    lblCurrentLoc: "Hozir qayerda yashaydi *",
    phCurrentLoc: "Masalan: Toshkent, Chilonzor yoki chet el",
    lblHeight: "Bo'yi (sm)",
    lblWeight: "Vazni (kg)",
    lblInterests: "Qiziqishlari (vergul bilan)",
    phInterests: "Sayohat, sport, kitob, kino",
    lblBio: "O'zingiz haqingizda qisqa ma'lumot",
    phBio: "O'zingiz haqingizda qisqacha yozing...",
    lblLookingFor: "Kimni qidiryapsiz?",
    phLookingFor: "Masalan: Jiddiy, oilaga mas'uliyatli inson...",
    lookingForTitle: "Kimni qidiryapti",
    lblPhotos: "Rasmlar (6 tagacha) *",
    lblVideo: "👑 Video (20 soniyagacha, faqat Premium)",
    btnSaveProfile: "Saqlash va davom etish",
    chatInputPh: "Xabar yozing...",
    lightboxHint: "Chapga yoki o'ngga suring · Yopish uchun ✕ bosing",
    matchTitle: "🎉 O'zaro rozilik!",
    matchSub: "Siz va bu foydalanuvchi bir-biringizga taklif yubordingiz!",
    matchStartChat: "Chatni boshlash",
    matchContinue: "Davom etish",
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
    yes: "Ha",
    no: "Yo'q",
  },
  ru: {
    loading: "Загрузка...",
    blockedTitle: "Ваш аккаунт заблокирован",
    blockedSub: "Свяжитесь с администратором.",
    discoverBanner: "💍 Серьёзные анкеты для брака",
    allRegions: "Регион: Все",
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
    familyShort: "Через семью / вали",
    familyBadge: "👨‍👩‍👧 Через семью",
    verifiedShort: "Подтверждённые",
    verifiedBadge: "Подтверждён",
    formTitle: "Заполнение анкеты",
    btnBack: "← Назад",
    marriageOnlyNotice: "Цель: Создание семьи (серьёзные отношения)",
    lblFirstName: "Имя *",
    lblLastName: "Фамилия",
    lblAge: "Возраст (18+) *",
    lblGender: "Пол *",
    genderMale: "Мужчина",
    genderFemale: "Женщина",
    lblMarital: "Семейное положение",
    maritalSingle: "Холост / Не замужем",
    maritalDivorced: "В разводе",
    maritalWidowed: "Вдовец / Вдова",
    lblPrevMarried: "Был(а) ли в браке?",
    optNo: "Нет",
    optYes: "Да",
    lblNationality: "Национальность",
    phNationality: "Узбек / Узбечка",
    lblEducation: "Образование",
    phEducation: "Высшее / Среднее",
    lblWorkplace: "Место работы",
    phWorkplace: "Компания или профессия",
    lblBirthPlace: "Место рождения (Узбекистан) *",
    lblCurrentLoc: "Где сейчас живёт *",
    phCurrentLoc: "Например: Ташкент, Чиланзар или за рубежом",
    lblHeight: "Рост (см)",
    lblWeight: "Вес (кг)",
    lblInterests: "Интересы (через запятую)",
    phInterests: "Путешествия, спорт, книги, кино",
    lblBio: "Коротко о себе",
    phBio: "Расскажите немного о себе...",
    lblLookingFor: "Кого вы ищете?",
    phLookingFor: "Например: Серьёзного, ответственного человека...",
    lookingForTitle: "Кого ищет",
    lblPhotos: "Фотографии (до 6 шт.) *",
    lblVideo: "👑 Видео (до 20 секунд, только Premium)",
    btnSaveProfile: "Сохранить и продолжить",
    chatInputPh: "Напишите сообщение...",
    lightboxHint: "Листайте влево или вправо · ✕ чтобы закрыть",
    matchTitle: "🎉 Взаимное согласие!",
    matchSub: "Вы и этот пользователь отправили друг другу предложение!",
    matchStartChat: "Начать чат",
    matchContinue: "Продолжить",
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
