const STORAGE_KEY = "lanceflow-data-v2";

function readAppData() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return stored && typeof stored === "object" ? stored : {};
  } catch (error) {
    console.error("Could not read LanceFlow data:", error);
    return {};
  }
}

const savedData = readAppData();
const categories = [
  "Все рубрики",
  "Дизайн и графика",
  "Разработка и IT",
  "3D и моделирование",
  "Тексты и переводы",
  "Маркетинг и SEO"
];
const paymentSchemes = ["Предоплата 50/50", "Поэтапная оплата", "100% предоплата"];

const services = [
  { id: "brand", category: "Дизайн и графика", label: "Брендинг", title: "Создам современный логотип и фирменный стиль для вашего бренда", seller: "Алина Ветрова", initials: "А", color: "#d97762", level: "Pro", rating: "5.0", reviews: 128, price: 3500, time: "2 дня", gradient: "linear-gradient(135deg,#fdba74,#ec4899)", style: "brand", description: "Разработаю узнаваемый визуальный образ: от идеи и логотипа до готовых файлов для веба и печати. Перед началом обсудим настроение бренда и вашу аудиторию." },
  { id: "web", category: "Разработка и IT", label: "Разработка", title: "Разработаю адаптивный сайт на React или Next.js", seller: "Дмитрий Орлов", initials: "Д", color: "#3b82f6", level: "Top", rating: "4.9", reviews: 86, price: 12000, time: "5 дней", gradient: "linear-gradient(135deg,#2563eb,#22d3ee)", style: "web", description: "Чистый, быстрый и адаптивный интерфейс с продуманной структурой. В стоимость базового пакета входит одна страница, адаптация под мобильные устройства и публикация." },
  { id: "3d", category: "3D и моделирование", label: "3D-графика", title: "Сделаю 3D-визуализацию вашего продукта для каталога", seller: "Максим Беляев", initials: "М", color: "#8b5cf6", level: "Pro", rating: "5.0", reviews: 54, price: 4800, time: "3 дня", gradient: "linear-gradient(135deg,#6366f1,#a855f7)", style: "cube", description: "Создам выразительный продуктовый рендер с аккуратными материалами, светом и композицией. Подготовлю изображение в высоком разрешении для сайта и маркетплейсов." },
  { id: "copy", category: "Тексты и переводы", label: "Копирайтинг", title: "Напишу продающий текст для сайта или лендинга", seller: "София Миронова", initials: "С", color: "#10b981", level: "Pro", rating: "4.9", reviews: 203, price: 2200, time: "1 день", gradient: "linear-gradient(135deg,#14b8a6,#84cc16)", style: "copy", description: "Погружусь в продукт, аудиторию и тон коммуникации. Подготовлю структурированный текст с ясной ценностью, сильными заголовками и призывом к действию." },
  { id: "seo", category: "Маркетинг и SEO", label: "SEO", title: "Проведу SEO-аудит сайта и составлю план роста", seller: "Илья Ковалёв", initials: "И", color: "#f59e0b", level: "Top", rating: "4.8", reviews: 97, price: 5900, time: "3 дня", gradient: "linear-gradient(135deg,#f97316,#facc15)", style: "seo", description: "Проверю техническое состояние, индексацию, структуру и базовую оптимизацию страниц. Вы получите понятный отчёт с приоритетами и рекомендациями для команды." },
  { id: "social", category: "Дизайн и графика", label: "Соцсети", title: "Оформлю соцсети: обложки, шаблоны и визуальная система", seller: "Ева Лебедева", initials: "Е", color: "#ec4899", level: "Pro", rating: "5.0", reviews: 71, price: 3100, time: "2 дня", gradient: "linear-gradient(135deg,#f472b6,#8b5cf6)", style: "social", description: "Соберу цельный визуальный набор для ваших соцсетей: аватар, обложки и редактируемые шаблоны публикаций в едином стиле." },
  { id: "bot", category: "Разработка и IT", label: "Автоматизация", title: "Создам Telegram-бота для заявок и ответов клиентам", seller: "Артур Нестеров", initials: "А", color: "#0ea5e9", level: "Top", rating: "4.9", reviews: 62, price: 8500, time: "4 дня", gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)", style: "bot", description: "Автоматизирую приём заявок, ответы на частые вопросы или запись. Согласуем сценарий, подключу необходимые интеграции и передам инструкции." },
  { id: "translate", category: "Тексты и переводы", label: "Перевод", title: "Переведу презентацию или сайт на английский язык", seller: "Мария Соколова", initials: "М", color: "#6366f1", level: "Pro", rating: "5.0", reviews: 145, price: 1800, time: "1 день", gradient: "linear-gradient(135deg,#818cf8,#38bdf8)", style: "translate", description: "Адаптирую перевод под контекст и живую речь, сохраню структуру и тон оригинала. Работаю с презентациями, страницами сайтов и материалами для бизнеса." }
];

const demoReviews = {
  brand: [["Александр", 5, "Точно уловила характер бренда и быстро подготовила несколько сильных направлений."], ["Наталья", 5, "Понравилась аккуратная работа с правками и готовые файлы для печати."]],
  web: [["Игорь", 5, "Сайт получился быстрым и отлично выглядит на телефоне. Все договорённости соблюдены."], ["Валерия", 4, "Хорошая коммуникация и чистая реализация. Спасибо за помощь с запуском."]],
  "3d": [["Екатерина", 5, "Рендеры выглядят профессионально, материалы и свет подобраны очень точно."], ["Роман", 5, "Получили готовые изображения для каталога раньше срока."]],
  copy: [["Ольга", 5, "Текст стал понятнее и убедительнее. София быстро разобралась в продукте."], ["Денис", 4, "Сильная структура и комфортное взаимодействие на всех этапах."]],
  seo: [["Марина", 5, "Аудит подробный, рекомендации приоритизированы и понятны команде."], ["Павел", 4, "Получили конкретный план работ вместо общих советов."]],
  social: [["Алина", 5, "Шаблоны легко редактировать, оформление получилось цельным и узнаваемым."], ["Кирилл", 5, "Ева очень внимательно отнеслась к брендбуку и срокам."]],
  bot: [["Тимур", 5, "Бот принимает заявки без сбоев, инструкции по управлению тоже пригодились."], ["Лена", 4, "Удобно согласовали сценарий и быстро подключили нужные интеграции."]],
  translate: [["Светлана", 5, "Перевод звучит естественно и сохраняет тон исходного материала."], ["Михаил", 5, "Работа выполнена внимательно, включая форматирование презентации."]]
};
services.forEach(service => {
  service.reviewsList = demoReviews[service.id].map(([author, rating, text], index) => ({
    id: `sample-${service.id}-${index + 1}`,
    author,
    rating,
    text,
    createdAt: new Date(Date.now() - (index + 2) * 86400000).toISOString(),
    source: "sample"
  }));
});

const orders = [
  { id: "o1", category: "Дизайн и графика", title: "Дизайн лендинга для сервиса онлайн-записи", description: "Нужен современный UI-дизайн главной страницы и мобильной версии. Есть брендбук и готовая структура.", budget: "25 000–40 000 ₽", deadline: "до 18 июня", responses: 8, average: "31 500 ₽", viewed: true, badge: "Новый проект" },
  { id: "o2", category: "Разработка и IT", title: "Интеграция оплаты и личного кабинета на сайт", description: "Ищем разработчика для подключения платёжного шлюза и базового кабинета пользователя.", budget: "от 55 000 ₽", deadline: "10–14 дней", responses: 12, average: "61 200 ₽", viewed: true, badge: "Ищет исполнителя" },
  { id: "o3", category: "3D и моделирование", title: "3D-модель линейки косметики для каталога", description: "Потребуется подготовить 5 моделей упаковок и 3 чистых предметных рендера на белом фоне.", budget: "18 000–28 000 ₽", deadline: "до 24 июня", responses: 5, average: "22 400 ₽", viewed: false, badge: "Горящий заказ" },
  { id: "o4", category: "Тексты и переводы", title: "Тексты для сайта загородного отеля", description: "Нужны тексты для 6 страниц: главная, номера, ресторан, услуги и два сезонных спецпредложения.", budget: "12 000–18 000 ₽", deadline: "7 дней", responses: 16, average: "14 800 ₽", viewed: true, badge: "Новый проект" },
  { id: "o5", category: "Маркетинг и SEO", title: "Настроить контекстную рекламу для онлайн-школы", description: "Собрать семантику, подготовить кампании и запустить рекламу с аналитикой конверсий.", budget: "30 000–45 000 ₽", deadline: "до 20 июня", responses: 9, average: "34 700 ₽", viewed: false, badge: "Ищет исполнителя" },
  { id: "o6", category: "Дизайн и графика", title: "Иллюстрации для серии детских карточек", description: "Создать 10 ярких иллюстраций в едином стиле, исходники в векторе обязательны.", budget: "20 000–32 000 ₽", deadline: "2 недели", responses: 7, average: "26 100 ₽", viewed: true, badge: "Новый проект" }
];

const categoryIcons = {
  "Дизайн и графика": "✳",
  "Разработка и IT": "⌘",
  "3D и моделирование": "◈",
  "Тексты и переводы": "Aa",
  "Маркетинг и SEO": "↗"
};
const defaultServices = JSON.parse(JSON.stringify(services));
const defaultOrders = JSON.parse(JSON.stringify(orders));

function mergeStoredItems(defaults, stored) {
  if (!Array.isArray(stored)) return defaults;
  const savedById = new Map(stored.map(item => [item.id, item]));
  const merged = defaults.map(item => ({ ...item, ...(savedById.get(item.id) || {}) }));
  const knownIds = new Set(defaults.map(item => item.id));
  stored.filter(item => !knownIds.has(item.id)).forEach(item => merged.push(item));
  return merged;
}

function normalizeListings() {
  services.forEach(service => {
    service.reviewsList = Array.isArray(service.reviewsList) ? service.reviewsList : [];
    if (service.ratingBaseCount === undefined) service.ratingBaseCount = Number(service.reviews) || 0;
    if (service.ratingBaseTotal === undefined) service.ratingBaseTotal = (Number(service.rating) || 5) * service.ratingBaseCount;
    service.reviewsList.forEach(review => {
      if (!review.status) review.status = "published";
    });
    recalculateServiceRating(service);
  });
  orders.forEach(order => {
    order.proposals = Array.isArray(order.proposals) ? order.proposals : [];
    order.proposalPrices = Array.isArray(order.proposalPrices) ? order.proposalPrices : [];
    if (order.baseResponses === undefined) order.baseResponses = Number(order.responses) || 0;
    if (order.baseAverage === undefined) order.baseAverage = Number(String(order.average || "").replace(/[^\d]/g, "")) || 0;
  });
}

services.splice(0, services.length, ...mergeStoredItems(services, savedData.services));
orders.splice(0, orders.length, ...mergeStoredItems(orders, savedData.orders));
normalizeListings();
const guestProfileDefaults = {
  name: "",
  city: "",
  specialization: "",
  about: "",
  portfolioUrl: "",
  contact: "",
  avatarUrl: "",
  avatarColor: "#e98275",
  sellerExp: 0,
  buyerExp: 0,
  monthlyProposalsUsed: 0,
  proposalUsageMonth: "",
  isPioneer: false,
  role: "user",
  id: "",
  email: "",
  loggedIn: false
};
const state = {
  view: "services",
  category: "Все рубрики",
  query: "",
  level2Only: false,
  selected: new Set(),
  activeService: null,
  activePublicProfile: null,
  reviewReturnView: null,
  activeDeal: null,
  sort: "popular",
  session: null,
  authBusy: false,
  remoteListingsLoaded: false,
  profile: {
    ...guestProfileDefaults,
    id: "",
    email: "",
    loggedIn: false,
    isPioneer: false
  },
  experienceAwards: new Set(Array.isArray(savedData.experienceAwards) ? savedData.experienceAwards : []),
  favoriteServices: new Set(Array.isArray(savedData.favoriteServices) ? savedData.favoriteServices : []),
  favoriteOrders: new Set(Array.isArray(savedData.favoriteOrders) ? savedData.favoriteOrders : []),
  notifications: Array.isArray(savedData.notifications) ? savedData.notifications : [],
  deals: Array.isArray(savedData.deals) ? savedData.deals : [],
  messages: savedData.messages && typeof savedData.messages === "object" ? savedData.messages : {},
  role: savedData.role === "freelancer" ? "freelancer" : "customer",
  achievements: new Set(Array.isArray(savedData.achievements) ? savedData.achievements : [])
};
let cachedAccountId = String(savedData.profile?.id || "");
let hasCachedAuthenticatedState = Boolean(savedData.profile?.loggedIn);
let pioneerRemaining = null;
let pioneerRemainingRequestId = 0;
let pioneerClaimPending = false;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = amount => `${new Intl.NumberFormat("ru-RU").format(amount)} ₽`;
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const makeId = prefix => `${prefix}-${typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`}`;

function isAuthenticated() {
  return Boolean(state.session?.user);
}

if (!isAuthenticated()) {
  localStorage.removeItem("lanceflow-reserved");
  localStorage.removeItem("lanceflow-spots-left");
}

function requireAuthentication(prompt = "Войдите или зарегистрируйтесь, чтобы продолжить.") {
  if (isAuthenticated()) return true;
  openAuthModal("signin", prompt);
  return false;
}

function clearAccountScopedState() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("lanceflow-reserved");
  localStorage.removeItem("lanceflow-spots-left");
  cachedAccountId = "";
  hasCachedAuthenticatedState = false;
  state.session = null;
  state.profile = { ...guestProfileDefaults };
  state.role = "customer";
  state.view = "services";
  state.category = "Все рубрики";
  state.query = "";
  state.level2Only = false;
  state.sort = "popular";
  state.selected.clear();
  state.activeService = null;
  state.activePublicProfile = null;
  state.reviewReturnView = null;
  state.activeDeal = null;
  state.authBusy = false;
  state.deals = [];
  state.messages = {};
  state.notifications = [];
  state.favoriteServices.clear();
  state.favoriteOrders.clear();
  state.achievements.clear();
  state.experienceAwards.clear();
  state.remoteListingsLoaded = false;
  services.splice(0, services.length, ...JSON.parse(JSON.stringify(defaultServices)));
  orders.splice(0, orders.length, ...JSON.parse(JSON.stringify(defaultOrders)));
  normalizeListings();
  if ($("#headerSearch")) $("#headerSearch").value = "";
  if ($("#heroSearch")) $("#heroSearch").value = "";
  if ($("#notificationPopover")) $("#notificationPopover").hidden = true;
  if ($("#notificationToggle")) $("#notificationToggle").setAttribute("aria-expanded", "false");
  closeModal();
  closeDrawer();
  closeCompare();
  updateAuthControls();
  $$(".role-button").forEach(button => button.classList.toggle("is-active", button.dataset.role === state.role));
  renderMarket();
  renderNotifications();
  updateCompareCount();
  renderProfileAvatar($(".avatar"));
  initReservation();
}

function getSupabaseClient() {
  return window.sb && typeof window.sb.from === "function" && window.sb.auth ? window.sb : null;
}

function isPioneer() {
  return isAuthenticated() && state.profile.loggedIn && Boolean(state.profile.isPioneer);
}

function reportSupabaseError(action, error, fallbackMessage) {
  console.error(`Supabase ${action} failed:`, error);
  notify(fallbackMessage);
}

function mapSupabaseProfile(user, row) {
  const email = row.email || user.email || "";
  state.profile = {
    ...state.profile,
    id: user.id,
    email,
    loggedIn: true,
    name: row.name || email.split("@")[0] || state.profile.name,
    city: row.city ?? state.profile.city,
    specialization: row.specialization ?? state.profile.specialization,
    about: row.about ?? state.profile.about,
    portfolioUrl: row.portfolio_url ?? state.profile.portfolioUrl,
    contact: row.contact ?? state.profile.contact,
    avatarUrl: row.avatar_url ?? state.profile.avatarUrl,
    avatarColor: row.avatar_bg ?? row.avatarBg ?? state.profile.avatarColor,
    sellerExp: Number(row.seller_exp) || 0,
    buyerExp: Number(row.buyer_exp) || 0,
    monthlyProposalsUsed: Number(row.monthly_proposals_used) || 0,
    isPioneer: Boolean(row.is_pioneer),
    role: row.role || "user"
  };
  saveData();
  updateAuthControls();
  initReservation();
  updateCommissionDisplays();
  renderMarket();
  if ($("#appModal").classList.contains("is-open") && $(".profile-tab")) {
    const activeTab = $(".profile-tab.is-active")?.dataset.profileTab || "deals";
    openProfile(activeTab);
  }
}

function supabaseProfilePayload(user, overrides = {}) {
  return {
    id: user.id,
    email: user.email || state.profile.email,
    name: state.profile.name || user.email?.split("@")[0] || "Пользователь",
    city: state.profile.city || "",
    specialization: state.profile.specialization || "",
    about: state.profile.about || "",
    portfolio_url: state.profile.portfolioUrl || "",
    contact: state.profile.contact || "",
    avatar_url: state.profile.avatarUrl || "",
    avatar_bg: safeAvatarColor(),
    seller_exp: Number(state.profile.sellerExp) || 0,
    buyer_exp: Number(state.profile.buyerExp) || 0,
    monthly_proposals_used: Number(state.profile.monthlyProposalsUsed) || 0,
    is_pioneer: Boolean(state.profile.isPioneer),
    role: state.profile.role || "user",
    ...overrides
  };
}

async function loadSupabaseProfile(user) {
  const sb = getSupabaseClient();
  if (!sb || !user) return;
  try {
    const { data, error } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (error) throw error;
    if (data) {
      mapSupabaseProfile(user, data);
      return;
    }
    const defaults = {
      id: user.id,
      email: user.email || "",
      name: user.email?.split("@")[0] || "Пользователь",
      seller_exp: 0,
      buyer_exp: 0,
      monthly_proposals_used: 0,
      is_pioneer: false,
      role: "user"
    };
    const { data: created, error: createError } = await sb.from("profiles").upsert(defaults, { onConflict: "id" }).select("*").single();
    if (createError) throw createError;
    mapSupabaseProfile(user, created || defaults);
  } catch (error) {
    reportSupabaseError("profile load", error, "Не удалось загрузить профиль из облака. Локальные данные сохранены.");
  }
}

async function upsertSupabaseProfile(overrides = {}) {
  const sb = getSupabaseClient();
  const user = state.session?.user;
  if (!sb || !user) return true;
  try {
    const { error } = await sb.from("profiles").upsert(supabaseProfilePayload(user, overrides), { onConflict: "id" });
    if (error) throw error;
    return true;
  } catch (error) {
    reportSupabaseError("profile save", error, "Профиль сохранён на устройстве, но не синхронизирован с облаком.");
    return false;
  }
}

function mapSupabaseService(row) {
  const userId = String(row.user_id || "");
  const own = userId && userId === state.profile.id;
  return {
    ...row,
    id: String(row.id),
    userId,
    isDb: true,
    custom: Boolean(own),
    category: row.category || "Дизайн и графика",
    label: row.label || row.category || "Услуга",
    title: row.title || "Услуга специалиста",
    seller: row.seller_name || row.seller || (own ? state.profile.name : "Специалист"),
    initials: String(row.seller_name || row.seller || (own ? state.profile.name : "С")).slice(0, 1).toUpperCase(),
    color: row.color || "#4f46e5",
    level: row.level || "Новый специалист",
    rating: String(row.rating ?? "5.0"),
    reviews: Number(row.reviews_count ?? row.reviews) || 0,
    price: Number(row.price) || 0,
    time: row.time || row.deadline || "Срок согласуется",
    gradient: row.gradient || "linear-gradient(135deg,#6366f1,#22d3ee)",
    style: row.style || "brand",
    description: row.description || "",
    options: Array.isArray(row.options) ? row.options : [],
    reviewsList: Array.isArray(row.reviews_list) ? row.reviews_list : [],
    ratingBaseCount: Number(row.reviews_count ?? row.reviews) || 0,
    ratingBaseTotal: (Number(row.rating) || 5) * (Number(row.reviews_count ?? row.reviews) || 0)
  };
}

function mapSupabaseOrder(row) {
  const userId = String(row.user_id || "");
  const proposals = Array.isArray(row.proposals) ? row.proposals : [];
  const budget = typeof row.budget === "number" ? money(row.budget) : String(row.budget || "Бюджет обсуждается");
  const baseResponses = Number(row.base_responses) || Number(row.responses) || 0;
  const baseAverage = Number(row.base_average) || Number(String(row.average || "").replace(/[^\d]/g, "")) || 0;
  return {
    ...row,
    id: String(row.id),
    userId,
    isDb: true,
    custom: Boolean(userId && userId === state.profile.id),
    category: row.category || "Дизайн и графика",
    title: row.title || "Заказ",
    description: row.description || "",
    budget,
    deadline: row.deadline || "Срок согласуется",
    paymentScheme: row.payment_scheme || "Предоплата 50/50",
    buyerExp: Number(row.buyer_exp) || 0,
    buyerName: row.buyer_name || row.buyerName || "Заказчик",
    buyerRating: String(row.buyer_rating || row.buyerRating || "5.0"),
    proposals,
    proposalPrices: proposals.map(proposal => Number(proposal.price) || 0),
    responses: Math.max(Number(row.responses) || 0, baseResponses + proposals.length),
    baseResponses,
    baseAverage,
    average: row.average || (proposals.length ? money(Math.round(proposals.reduce((sum, proposal) => sum + (Number(proposal.price) || 0), 0) / proposals.length)) : "—"),
    viewed: Boolean(row.viewed),
    badge: row.badge || "Новый проект"
  };
}

function replaceDbItems(collection, records) {
  collection.splice(0, collection.length, ...collection.filter(item => !item.isDb), ...records);
}

async function loadSupabaseListings() {
  const sb = getSupabaseClient();
  if (!sb) return;
  const failures = [];
  for (const [table, collection, mapper] of [
    ["services", services, mapSupabaseService],
    ["orders", orders, mapSupabaseOrder]
  ]) {
    try {
      const { data, error } = await sb.from(table).select("*").order("created_at", { ascending: false });
      if (error) throw error;
      replaceDbItems(collection, (data || []).map(mapper));
    } catch (error) {
      console.error(`Supabase ${table} load failed:`, error);
      failures.push(table === "services" ? "услуги" : "заказы");
    }
  }
  saveData();
  renderMarket();
  state.remoteListingsLoaded = !failures.includes("услуги");
  const linkedServiceId = new URLSearchParams(location.search).get("service");
  const linkedService = linkedServiceId && services.find(service => service.id === linkedServiceId);
  if (state.remoteListingsLoaded && linkedService && !state.activeService) openService(linkedService);
  if (failures.length) notify(`Нет доступа к облачным данным (${failures.join(" и ")}). Проверьте RLS SELECT-политики; локальный каталог доступен.`);
}

async function insertSupabaseListing(table, payload, mapper) {
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user) return null;
  try {
    const { data, error } = await sb.from(table).insert(payload).select("*").single();
    if (error) throw error;
    return mapper(data);
  } catch (error) {
    reportSupabaseError(`${table} insert`, error, "Облако недоступно: публикация останется сохранённой на этом устройстве.");
    return null;
  }
}

async function deleteSupabaseListing(table, id) {
  const sb = getSupabaseClient();
  const user = state.session?.user;
  if (!sb || !user) return false;
  try {
    const { data, error } = await sb.from(table).delete().eq("id", id).eq("user_id", user.id).select("id");
    if (error) throw error;
    if (!data?.length) throw new Error("No owned row was deleted.");
    return true;
  } catch (error) {
    reportSupabaseError(`${table} delete`, error, "Не удалось удалить публикацию из облака. Она оставлена в списке.");
    return false;
  }
}

async function updateSupabaseOrderProposals(order) {
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user || !order.isDb) return true;
  try {
    const { error } = await sb.from("orders").update({ proposals: order.proposals }).eq("id", order.id);
    if (error) throw error;
    return true;
  } catch (error) {
    reportSupabaseError("proposal update", error, "Отклик сохранён локально, но не удалось синхронизировать его с заказом.");
    return false;
  }
}

async function updateSupabaseServiceReviews(service) {
  if (!service.isDb) return true;
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user) return false;
  try {
    const { error } = await sb.from("services").update({
      reviews_list: service.reviewsList,
      rating: Number(service.rating) || 5,
      reviews_count: service.reviews
    }).eq("id", service.id);
    if (error) throw error;
    return true;
  } catch (error) {
    reportSupabaseError("service review moderation", error, "Решение сохранено локально, но не синхронизировано с облаком.");
    return false;
  }
}

async function insertSupabaseDeal(deal, buyerId, sellerId) {
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user || !buyerId || !sellerId) return;
  try {
    const { data, error } = await sb.from("deals").insert({
      buyer_id: buyerId,
      seller_id: sellerId,
      title: deal.title,
      amount: deal.amount,
      deadline: deal.deadline,
      payment_scheme: deal.paymentScheme,
      stage: 0
    }).select("*").single();
    if (error) throw error;
    deal.dbId = String(data.id);
    deal.isDb = true;
    deal.buyerId = buyerId;
    deal.sellerId = sellerId;
  } catch (error) {
    reportSupabaseError("deal insert", error, "Сделка сохранена локально, но не удалось создать её в облаке.");
  }
}

async function updateSupabaseDeal(deal) {
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user || !deal?.isDb) return true;
  try {
    const { error } = await sb.from("deals").update({
      stage: deal.stage,
      result_url: deal.resultUrl || null,
      payment_scheme: deal.paymentScheme
    }).eq("id", deal.dbId || deal.id);
    if (error) throw error;
    return true;
  } catch (error) {
    reportSupabaseError("deal update", error, "Изменения сделки сохранены локально, но не синхронизированы с облаком.");
    return false;
  }
}

async function updateSupabaseDealReview(deal) {
  if (!deal?.isDb) return true;
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user) return false;
  try {
    const { error } = await sb.from("deals").update({ review: deal.review }).eq("id", deal.dbId || deal.id);
    if (error) throw error;
    return true;
  } catch (error) {
    reportSupabaseError("deal review update", error, "Отзыв сохранён локально, но не удалось синхронизировать его со сделкой.");
    return false;
  }
}

async function loadSupabaseDealMessages(deal) {
  const sb = getSupabaseClient();
  if (!sb || !state.session?.user || !deal?.isDb) return;
  try {
    const { data, error } = await sb.from("messages").select("*").eq("deal_id", deal.dbId || deal.id).order("created_at", { ascending: true });
    if (error) throw error;
    const systemMessages = (state.messages[deal.id] || []).filter(message => message.author === "system");
    const remoteMessages = (data || []).map(row => ({
      id: String(row.id),
      author: row.sender_id === state.profile.id ? "me" : row.sender_name || "Участник",
      text: row.text || "",
      createdAt: row.created_at || new Date().toISOString()
    }));
    state.messages[deal.id] = [...systemMessages, ...remoteMessages]
      .sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt));
    saveData();
    if (state.activeDeal?.id === deal.id) openDealChat(deal.id, false);
  } catch (error) {
    reportSupabaseError("messages load", error, "Не удалось загрузить сообщения из облака. Показана локальная переписка.");
  }
}

async function insertSupabaseMessage(deal, message) {
  const sb = getSupabaseClient();
  const user = state.session?.user;
  if (!sb || !deal?.isDb || !user) return true;
  try {
    const { error } = await sb.from("messages").insert({
      deal_id: deal.dbId || deal.id,
      sender_id: user.id,
      sender_name: state.profile.name,
      text: message.text
    });
    if (error) throw error;
    return true;
  } catch (error) {
    reportSupabaseError("message insert", error, "Сообщение сохранено локально, но не отправлено в облако.");
    return false;
  }
}

async function loadSupabaseDeals(user) {
  const sb = getSupabaseClient();
  if (!sb || !user) return;
  try {
    const { data, error } = await sb.from("deals").select("*")
      .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
      .order("created_at", { ascending: false });
    if (error) throw error;
    const remoteDeals = (data || []).map(row => ({
      ...row,
      id: String(row.id),
      dbId: String(row.id),
      isDb: true,
      buyerId: row.buyer_id,
      sellerId: row.seller_id,
      role: row.seller_id === user.id ? "seller" : "buyer",
      type: "order",
      title: row.title || "Сделка",
      amount: Number(row.amount) || 0,
      deadline: row.deadline || "Срок согласуется",
      paymentScheme: row.payment_scheme || "Предоплата 50/50",
      stage: Math.max(0, Math.min(3, Number(row.stage) || 0)),
      resultUrl: row.result_url || "",
      partner: row.buyer_id === user.id ? row.seller_name || "Исполнитель" : row.buyer_name || "Заказчик",
      createdAt: row.created_at || new Date().toISOString(),
      review: row.review || null,
      dispute: row.dispute || null
    }));
    state.deals.splice(0, state.deals.length, ...state.deals.filter(deal => !deal.isDb), ...remoteDeals);
    saveData();
    if ($("#appModal").classList.contains("is-open") && $(".profile-tab.is-active")?.dataset.profileTab === "deals") renderProfileTab("deals");
  } catch (error) {
    reportSupabaseError("deals load", error, "Не удалось загрузить сделки из облака. Локальные сделки сохранены.");
  }
}

function updateAuthControls() {
  const button = $(".header-login");
  if (button) {
    button.textContent = isAuthenticated() ? "Аккаунт" : "Войти";
    button.setAttribute("aria-label", isAuthenticated() ? "Открыть аккаунт" : "Войти");
  }
}

async function signOutSupabase() {
  const sb = getSupabaseClient();
  if (!sb) return notify("Supabase не настроен. Локальные данные останутся на этом устройстве.");
  try {
    const { error } = await sb.auth.signOut();
    if (error) throw error;
    clearAccountScopedState();
    closeModal();
    notify("Вы вышли из аккаунта. Локальный аккаунтный кэш очищен.", true);
  } catch (error) {
    reportSupabaseError("sign out", error, "Не удалось выйти из аккаунта. Попробуйте ещё раз.");
  }
}

async function handleSupabaseSession(session) {
  const previousUserId = state.profile.id || cachedAccountId;
  const nextUserId = session?.user?.id || "";
  if (previousUserId !== nextUserId && (previousUserId || nextUserId || hasCachedAuthenticatedState)) clearAccountScopedState();
  cachedAccountId = nextUserId;
  hasCachedAuthenticatedState = Boolean(nextUserId);
  state.session = session;
  state.profile.loggedIn = Boolean(session?.user);
  state.profile.id = session?.user?.id || "";
  state.profile.email = session?.user?.email || "";
  updateAuthControls();
  if (!session?.user) {
    state.profile.loggedIn = false;
    state.profile.id = "";
    state.profile.email = "";
    return;
  }
  await loadSupabaseProfile(session.user);
  initReservation();
  await Promise.all([loadSupabaseListings(), loadSupabaseDeals(session.user)]);
  renderExperiencePanel();
  renderAchievements();
}

async function initializeSupabase() {
  const sb = getSupabaseClient();
  if (!sb) {
    if (window.sbLoadPending) return;
    if (window.sbConfigError) {
      console.warn(window.sbConfigError);
      notify(`${window.sbConfigError} Работа продолжится локально.`);
    }
    return;
  }
  void refreshPioneerRemaining();
  try {
    sb.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => { void handleSupabaseSession(session); }, 0);
    });
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;
    if (data?.session) await handleSupabaseSession(data.session);
    else void loadSupabaseListings();
  } catch (error) {
    reportSupabaseError("auth initialization", error, "Не удалось подключиться к Supabase. Доступен локальный режим.");
  }
}

function getExperienceLevel(exp) {
  const value = Math.max(0, Number(exp) || 0);
  const levels = [
    { level: 1, title: "Новичок", min: 0, next: 300, proposalLimit: 15 },
    { level: 2, title: "Практик", min: 300, next: 1000, proposalLimit: 30 },
    { level: 3, title: "Специалист", min: 1000, next: 2500, proposalLimit: 50 },
    { level: 4, title: "Профи", min: 2500, next: 5000, proposalLimit: 80 },
    { level: 5, title: "Мастер", min: 5000, next: null, proposalLimit: Infinity }
  ];
  return levels.find(item => item.next === null || value < item.next) || levels[levels.length - 1];
}

function recalculateServiceRating(service) {
  let total = Number(service.ratingBaseTotal) || 0;
  let count = Number(service.ratingBaseCount) || 0;
  (service.reviewsList || []).forEach(review => {
    if (review.source === "sample" && (review.status === "appealed" || review.status === "hidden")) {
      total -= Number(review.rating) || 0;
      count -= 1;
    } else if (review.source === "deal" && review.status !== "appealed" && review.status !== "hidden") {
      total += Number(review.rating) || 0;
      count += 1;
    }
  });
  service.reviews = Math.max(0, count);
  service.rating = count > 0
    ? Math.max(0, total / count).toFixed(1)
    : Number(service.ratingBaseCount) > 0 || (service.reviewsList || []).some(review => review.source === "deal") ? "—" : (Number(service.rating) || 5).toFixed(1);
}

function safeHttpUrl(value) {
  const url = String(value || "").trim();
  return /^https?:\/\/[^\s]+$/i.test(url) ? url : "";
}

function safeAvatarColor() {
  const color = state.profile.avatarColor || state.profile.avatarBg;
  return /^#[\da-f]{6}$/i.test(color || "") ? color : "#e98275";
}

function safeAvatarData(value) {
  const avatar = String(value || "");
  return avatar.length <= 100000 && /^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(avatar) ? avatar : "";
}

function renderProfileAvatar(element) {
  if (!element) return;
  const avatarUrl = safeAvatarData(state.profile.avatarUrl);
  element.replaceChildren();
  element.style.backgroundColor = safeAvatarColor();
  if (avatarUrl) {
    const image = document.createElement("img");
    image.className = "avatar-image";
    image.src = avatarUrl;
    image.alt = "";
    element.append(image);
  } else {
    element.textContent = (state.profile.name || "?").slice(0, 1).toUpperCase();
  }
}

async function uploadProfileAvatar(file) {
  const previous = state.profile.avatarUrl;
  try {
    state.profile.avatarUrl = safeAvatarData(await compressAvatar(file));
    if (!state.profile.avatarUrl) throw new Error("Сжатое изображение имеет неверный формат.");
    if (!saveData()) {
      state.profile.avatarUrl = previous;
      return;
    }
    const profileSynced = await upsertSupabaseProfile({ avatar_url: state.profile.avatarUrl });
    renderProfileAvatar($(".avatar"));
    renderProfileAvatar($("#profileLargeAvatar"));
    if (profileSynced) notify("Фото профиля обновлено.", true);
  } catch (error) {
    state.profile.avatarUrl = previous;
    console.error("Could not process LanceFlow profile avatar:", error);
    notify("Не удалось загрузить фото. Выберите другое изображение.");
  }
}

function compressAvatar(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new TypeError("Выберите файл изображения."));
      return;
    }
    const sourceUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const side = Math.min(image.naturalWidth, image.naturalHeight);
      if (!side) {
        URL.revokeObjectURL(sourceUrl);
        reject(new Error("Не удалось прочитать размеры изображения."));
        return;
      }
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 128;
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(sourceUrl);
        reject(new Error("Canvas недоступен."));
        return;
      }
      context.fillStyle = safeAvatarColor();
      context.fillRect(0, 0, 128, 128);
      context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, 128, 128);
      URL.revokeObjectURL(sourceUrl);
      canvas.toBlob(blob => {
        if (!blob) {
          reject(new Error("Не удалось сжать изображение."));
          return;
        }
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error || new Error("Не удалось прочитать сжатое изображение."));
        reader.readAsDataURL(blob);
      }, "image/jpeg", 0.82);
    };
    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      reject(new Error("Не удалось открыть выбранное изображение."));
    };
    image.src = sourceUrl;
  });
}

function getProposalQuota() {
  const level = getExperienceLevel(state.profile.sellerExp);
  const used = Math.max(0, Number(state.profile.monthlyProposalsUsed) || 0);
  return {
    level,
    used,
    remaining: level.proposalLimit === Infinity ? Infinity : Math.max(0, level.proposalLimit - used)
  };
}

function getPlatformCommission() {
  if (isPioneer()) return 0;
  const level = getExperienceLevel(state.profile.sellerExp).level;
  return level === 1 ? 7 : level < 4 ? 6 : 4;
}

function updateCommissionDisplays() {
  $$(".commission-summary").forEach(summary => {
    const value = $("strong", summary);
    const note = $("small", summary);
    if (value) value.textContent = `${getPlatformCommission()}%`;
    if (note) note.textContent = `Ниже рыночных 15–20%${isPioneer() ? " · Первопроходец навсегда" : ""}`;
  });
}

function awardExperience(role, amount, awardKey) {
  if (state.experienceAwards.has(awardKey)) return false;
  const field = role === "seller" ? "sellerExp" : "buyerExp";
  state.profile[field] = Math.max(0, Number(state.profile[field]) || 0) + amount;
  state.experienceAwards.add(awardKey);
  saveData();
  void upsertSupabaseProfile();
  return true;
}

function renderExperiencePanel() {
  const panel = $("#experiencePanel");
  if (!panel) return;
  const tracks = [
    ["seller", "sellerExp", "Исполнитель"],
    ["buyer", "buyerExp", "Заказчик"]
  ];
  const quota = getProposalQuota();
  panel.innerHTML = `${tracks.map(([, field, label]) => {
    const exp = Math.max(0, Number(state.profile[field]) || 0);
    const level = getExperienceLevel(exp);
    const progress = level.next ? Math.min(100, ((exp - level.min) / (level.next - level.min)) * 100) : 100;
    const progressText = level.next ? `${exp} / ${level.next} EXP` : `${exp} EXP · максимальный уровень`;
    return `<section class="experience-track"><div class="experience-track-heading"><b>${label}</b><strong>Ур. ${level.level} · ${level.title}</strong></div><div class="experience-track-meta"><span>${progressText}</span>${level.next ? `<span>до Ур. ${level.level + 1}</span>` : ""}</div><div class="experience-progress" role="progressbar" aria-label="${label}: ${exp} EXP" aria-valuenow="${exp}" aria-valuemin="${level.min}" ${level.next ? `aria-valuemax="${level.next}"` : 'aria-valuemax="5000"'}><span style="width:${progress}%"></span></div></section>`;
  }).join("")}<div class="proposal-quota"><span>Бесплатные отклики в месяц</span><strong>${quota.remaining === Infinity ? "Безлимит" : `${quota.remaining} из ${quota.level.proposalLimit} осталось`}</strong><small>Использовано: ${quota.used} · уровень исполнителя: Ур. ${quota.level.level} ${quota.level.title}</small></div><div class="commission-summary"><span>Ваша комиссия площадки</span><strong>${getPlatformCommission()}%</strong><small>Ниже рыночных 15–20%${isPioneer() ? " · Первопроходец навсегда" : ""}</small></div>`;
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      services,
      orders,
      profile: isAuthenticated() ? state.profile : undefined,
      experienceAwards: [...state.experienceAwards],
      favoriteServices: [...state.favoriteServices],
      favoriteOrders: [...state.favoriteOrders],
      notifications: state.notifications,
      deals: state.deals,
      messages: state.messages,
      role: state.role,
      achievements: [...state.achievements]
    }));
    return true;
  } catch (error) {
    console.error("Could not save LanceFlow data:", error);
    notify("Не удалось сохранить данные. Проверьте свободное место в браузере.");
    return false;
  }
}

function resetMonthlyQuotaIfNeeded() {
  const month = new Date().toISOString().slice(0, 7);
  if (state.profile.proposalUsageMonth !== month) {
    state.profile.proposalUsageMonth = month;
    state.profile.monthlyProposalsUsed = 0;
    saveData();
    void upsertSupabaseProfile({ monthly_proposals_used: 0 });
  }
}

function addNotification(title, text, relatedType = "", relatedId = "") {
  state.notifications.unshift({ id: makeId("notification"), title, text, relatedType, relatedId, createdAt: new Date().toISOString(), read: false });
  state.notifications = state.notifications.slice(0, 60);
  saveData();
  renderNotifications();
}

function artMarkup(style) {
  const art = {
    brand: '<svg viewBox="0 0 160 120"><rect x="27" y="17" width="106" height="82" rx="18" fill="#fff" opacity=".92"/><circle cx="79" cy="58" r="24" fill="#fb7185"/><path d="m79 37 6.5 14.5L101 58l-15.5 6.5L79 80l-6.5-15.5L57 58l15.5-6.5L79 37Z" fill="#fff"/><path d="M48 91h62" stroke="#f1b6c1" stroke-width="4" stroke-linecap="round"/></svg>',
    web: '<svg viewBox="0 0 160 120"><rect x="23" y="20" width="114" height="75" rx="9" fill="#fff" opacity=".95"/><path d="M23 33h114" stroke="#dbeafe" stroke-width="2"/><circle cx="33" cy="27" r="2" fill="#fb7185"/><circle cx="41" cy="27" r="2" fill="#fbbf24"/><circle cx="49" cy="27" r="2" fill="#34d399"/><rect x="35" y="43" width="35" height="39" rx="5" fill="#c7d2fe"/><rect x="78" y="45" width="44" height="5" rx="2.5" fill="#6366f1"/><rect x="78" y="56" width="32" height="4" rx="2" fill="#cbd5e1"/><rect x="78" y="65" width="38" height="4" rx="2" fill="#cbd5e1"/><rect x="78" y="77" width="23" height="9" rx="4" fill="#38bdf8"/></svg>',
    cube: '<svg viewBox="0 0 160 120"><path d="m80 18 42 23v42l-42 23-42-23V41l42-23Z" fill="#fff" opacity=".92"/><path d="m80 18 42 23-42 24-42-24 42-23Z" fill="#ddd6fe"/><path d="M38 41v42l42 23V65L38 41Z" fill="#a5b4fc"/><path d="M122 41v42l-42 23V65l42-24Z" fill="#818cf8"/><path d="M80 65v41" stroke="#fff" stroke-opacity=".65" stroke-width="2"/></svg>',
    copy: '<svg viewBox="0 0 160 120"><rect x="43" y="17" width="75" height="91" rx="10" fill="#fff" opacity=".95" transform="rotate(5 43 17)"/><path d="m62 44 38 3M61 56l42 4M60 68l29 3" stroke="#a7f3d0" stroke-width="5" stroke-linecap="round"/><path d="m49 83 11 12 23-29" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    seo: '<svg viewBox="0 0 160 120"><rect x="28" y="23" width="104" height="74" rx="12" fill="#fff" opacity=".92"/><path d="M46 81V66h12v15M70 81V53h12v28M94 81V42h12v39" fill="#fb923c"/><path d="m45 55 23-12 17 6 23-18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="m100 31 9 0-1 9" fill="none" stroke="#fff" stroke-width="3"/></svg>',
    social: '<svg viewBox="0 0 160 120"><rect x="40" y="16" width="56" height="88" rx="12" fill="#fff" opacity=".95" transform="rotate(-8 40 16)"/><rect x="72" y="21" width="52" height="78" rx="11" fill="#fff" opacity=".75" transform="rotate(8 72 21)"/><circle cx="71" cy="51" r="13" fill="#f9a8d4"/><path d="M55 84c4-11 11-16 21-16s18 5 21 16" fill="#c4b5fd"/><circle cx="104" cy="48" r="9" fill="#fdba74"/></svg>',
    bot: '<svg viewBox="0 0 160 120"><rect x="39" y="28" width="82" height="66" rx="19" fill="#fff" opacity=".95"/><path d="M80 17v11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="14" r="5" fill="#bae6fd"/><circle cx="64" cy="56" r="6" fill="#38bdf8"/><circle cx="96" cy="56" r="6" fill="#38bdf8"/><path d="M63 74c10 9 24 9 34 0" fill="none" stroke="#818cf8" stroke-width="4" stroke-linecap="round"/><path d="M28 52v19M132 52v19" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>',
    translate: '<svg viewBox="0 0 160 120"><rect x="29" y="23" width="65" height="69" rx="11" fill="#fff" opacity=".9" transform="rotate(-7 29 23)"/><rect x="68" y="29" width="65" height="69" rx="11" fill="#fff" opacity=".96" transform="rotate(7 68 29)"/><text x="44" y="66" fill="#818cf8" font-size="27" font-family="Arial" font-weight="700">A</text><text x="88" y="68" fill="#38bdf8" font-size="22" font-family="Arial" font-weight="700">Я</text><path d="m70 71 16 5" stroke="#a5b4fc" stroke-width="3" stroke-linecap="round"/></svg>'
  };
  return art[style] || art.brand;
}

function renderCategories() {
  $("#categories").innerHTML = categories.map(category =>
    `<button class="category-chip ${category === state.category ? "is-active" : ""}" data-category="${category}">${category}</button>`
  ).join("");
  $("#headerCategoryOptions").innerHTML = categories.map((category, index) => {
    const label = index === 0 ? "Все категории" : category;
    return `<button type="button" class="category-quick-option ${category === state.category ? "is-active" : ""}" data-quick-category="${escapeHtml(category)}" aria-pressed="${category === state.category}">${escapeHtml(label)}</button>`;
  }).join("");
}

function isDemoService(service) {
  return !service.isDb && !service.custom;
}

function isDemoOrder(order) {
  return !order.isDb && !order.custom;
}

function serviceCard(service) {
  const checked = state.selected.has(`service:${service.id}`);
  const saved = state.favoriteServices.has(service.id);
  const isDemo = isDemoService(service);
  return `<article class="service-card" data-service="${service.id}" tabindex="0" aria-label="${service.title}">
    <div class="service-cover" style="background:${escapeHtml(service.gradient)}">
      <span class="cover-orb orb-large"></span><span class="cover-orb orb-small"></span>
      <span class="cover-label">${escapeHtml(service.label)}</span><button class="save-service ${saved ? "is-saved" : ""}" aria-label="Сохранить услугу" data-save="${escapeHtml(service.id)}">${saved ? "♥" : "♡"}</button>
      <div class="cover-art">${artMarkup(service.style)}</div>
    </div>
    <div class="service-info">
      <div class="seller-line"><button class="seller-profile" data-public-profile="${escapeHtml(service.seller)}"><span class="seller-avatar ${isDemo ? "is-demo" : ""}" style="background:${escapeHtml(service.color)}">${isDemo ? "🤖" : escapeHtml(service.initials)}</span><span class="seller-name">${escapeHtml(service.seller)}</span></button>${isDemo ? "" : '<span class="verified" aria-label="Проверенный специалист">✓</span>'}<span class="seller-level ${isDemo ? "is-demo-level" : ""}">${isDemo ? '<span class="demo-badge">Пример</span>' : escapeHtml(service.level || "Pro")}</span></div>
      <h3 class="service-title">${escapeHtml(service.title)}</h3>
      <div class="service-meta"><span class="rating"><span>★</span>${escapeHtml(service.rating || "5.0")} <small>(${Number(service.reviews) || 0})</small></span><span>◷ ${escapeHtml(service.time)}</span></div>
      <div class="service-price"><span>Стартовая цена</span><strong>${money(service.price)}</strong></div>
    </div>
    <input class="select-compare" type="checkbox" aria-label="Добавить ${escapeHtml(service.title)} в сравнение" data-compare="service:${escapeHtml(service.id)}" ${checked ? "checked" : ""}>
  </article>`;
}

function orderCard(order) {
  const checked = state.selected.has(`order:${order.id}`);
  const saved = state.favoriteOrders.has(order.id);
  const buyerLevel = getExperienceLevel(order.buyerExp);
  const isDemo = isDemoOrder(order);
  const isOrderAuthor = Boolean(order.userId && order.userId === state.profile.id) || Boolean(order.custom && !order.isDb);
  const alreadyApplied = order.proposals?.some(proposal => proposal.userId && proposal.userId === state.profile.id);
  const primaryAction = isOrderAuthor
    ? `<button class="primary-button" data-order-details="${escapeHtml(order.id)}">Просмотр откликов (${order.proposals?.length || 0})</button>`
    : alreadyApplied
      ? '<button class="applied-badge" type="button" disabled>Вы уже откликнулись</button>'
      : `<button class="primary-button" data-apply="${escapeHtml(order.id)}">Откликнуться <span>→</span></button>`;
  return `<article class="order-card" data-order="${escapeHtml(order.id)}" tabindex="0" aria-label="Подробнее о заказе: ${escapeHtml(order.title)}">
    <div class="order-main"><input class="select-compare" type="checkbox" aria-label="Добавить заказ в сравнение" data-compare="order:${order.id}" ${checked ? "checked" : ""}>
      <div class="order-category">${categoryIcons[order.category] || "◈"} &nbsp;${escapeHtml(order.category)} <span>· ${escapeHtml(order.badge || "Новый проект")}</span></div>
      <span class="buyer-level-badge">Заказчик · Ур. ${buyerLevel.level} ${buyerLevel.title}</span>${isDemo ? '<span class="demo-badge">🤖 Пример</span>' : ""}
      <h3 class="order-title">${escapeHtml(order.title)}</h3><p class="order-description">${escapeHtml(order.description)}</p>
    </div>
    <div class="order-stat"><small>Бюджет</small><strong>${escapeHtml(order.budget)}</strong><span>Срок: ${escapeHtml(order.deadline)}</span></div>
    <div class="order-stat"><small>Отклики</small><strong>${Number(order.responses) || 0} специалистов</strong><span>Средняя цена: ${escapeHtml(order.average || "—")}</span></div>
    <div class="order-stat"><small>Просмотр заказчиком</small><span class="order-status ${order.viewed ? "" : "status-new"}">${order.viewed ? "Просмотрено" : "Ещё не просмотрено"}</span><span>Опубликовано сегодня</span></div>
    <div class="order-action">${primaryAction}<button class="compare-mini" data-compare-open="${escapeHtml(order.id)}">Сравнить отклики</button></div>
    <button class="save-order ${saved ? "is-saved" : ""}" data-save-order="${escapeHtml(order.id)}" aria-label="${saved ? "Убрать заказ из избранного" : "Сохранить заказ"}">${saved ? "♥" : "♡"}</button>
  </article>`;
}

function getVisibleItems() {
  const query = state.query.trim().toLocaleLowerCase("ru");
  if (state.view === "services") {
    const dbServiceCount = services.filter(service => service.isDb).length;
    return services.filter(service =>
      !(isDemoService(service) && dbServiceCount >= 6) &&
        (!state.level2Only || isLevelTwoPlus(service)) &&
        (state.category === "Все рубрики" || service.category === state.category) &&
        (!query || `${service.title} ${service.description} ${service.seller} ${service.category} ${service.label}`.toLocaleLowerCase("ru").includes(query))
    ).sort((left, right) => Number(Boolean(right.isDb)) - Number(Boolean(left.isDb)));
  }
  const dbOrderCount = orders.filter(order => order.isDb).length;
  return orders.filter(order =>
    !(isDemoOrder(order) && dbOrderCount >= 6) &&
    (state.category === "Все рубрики" || order.category === state.category) &&
    (!query || `${order.title} ${order.description} ${order.category} ${order.budget}`.toLocaleLowerCase("ru").includes(query))
  ).sort((left, right) => Number(Boolean(right.isDb)) - Number(Boolean(left.isDb)));
}

function isLevelTwoPlus(service) {
  if (service.custom && service.seller === state.profile.name) {
    return getExperienceLevel(state.profile.sellerExp).level >= 2;
  }
  if (service.sellerExp !== undefined && service.sellerExp !== null) {
    return getExperienceLevel(service.sellerExp).level >= 2;
  }
  return /^(pro|top|практик|специалист|профи|мастер|ур\.\s*[2-5])/i.test(String(service.level || "").trim());
}

function renderMarket() {
  renderCategories();
  const items = getVisibleItems();
  $("#level2Filter").checked = state.level2Only;
  $("#level2Filter").closest(".level-filter").hidden = state.view !== "services";
  $("#serviceGrid").hidden = state.view !== "services" || items.length === 0;
  $("#ordersList").hidden = state.view !== "orders" || items.length === 0;
  $("#emptyState").hidden = items.length > 0;
  $("#serviceGrid").innerHTML = state.view === "services" ? items.map(serviceCard).join("") : "";
  $("#ordersList").innerHTML = state.view === "orders" ? items.map(orderCard).join("") : "";
  $("#resultCount").textContent = `${items.length} ${state.view === "services" ? "услуг" : "заказов"}`;
  $("#marketTitle").textContent = state.view === "services" ? "Услуги, которые решают задачи" : "Проекты для сильных специалистов";
  $("#marketSubtitle").textContent = state.view === "services" ? "Готовые предложения от независимых специалистов" : "Свежие заказы с прозрачными бюджетами и сроками";
  $("#browseMore").innerHTML = state.view === "services" ? 'Показать больше <span>↓</span>' : 'Загрузить ещё заказы <span>↓</span>';
}

function notify(message, success = false) {
  const toast = document.createElement("div");
  toast.className = `toast${success ? " success" : ""}`;
  toast.textContent = message;
  $("#toastRegion").append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function copyTextFallback(text) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
  }
}

async function copyTextToClipboard(text, successMessage) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!copyTextFallback(text)) {
      throw new Error("Clipboard API and document.execCommand are unavailable.");
    }
    notify(successMessage, true);
  } catch (error) {
    try {
      if (navigator.clipboard?.writeText && copyTextFallback(text)) {
        notify(successMessage, true);
        return;
      }
    } catch (fallbackError) {
      console.error("Could not copy LanceFlow text to clipboard:", fallbackError);
      notify("Не удалось скопировать текст. Проверьте разрешение на буфер обмена.");
      return;
    }
    console.error("Could not copy LanceFlow text to clipboard:", error);
    notify("Не удалось скопировать текст. Проверьте разрешение на буфер обмена.");
  }
}

function completeOnboarding() {
  try {
    localStorage.setItem("lanceflow-onboarded", "true");
  } catch (error) {
    console.error("Could not save LanceFlow onboarding state:", error);
    notify("Не удалось сохранить отметку об онбординге.");
  }
  closeModal();
}

function showModal(content, wide = false) {
  $("#appModalContent").innerHTML = content;
  $("#appModal").classList.toggle("modal-wide", wide);
  $("#appModal").classList.add("is-open");
  $("#appModal").setAttribute("aria-hidden", "false");
  $("#appModalBackdrop").classList.add("is-open");
  document.body.classList.add("has-overlay");
}

function openWelcomeTour() {
  const steps = [
    ["01", "Услуги с калькулятором и заказы за 3 клика", "Настройте параметры услуги или соберите техническое задание по шагам."],
    ["02", "Честный рост через EXP — без платного продвижения", "Получайте опыт за реальные действия и повышайте свой уровень."],
    ["03", "0% комиссии навсегда для первых 100 Первопроходцев (эскроу скоро)", "Забронируйте место, чтобы закрепить статус Первопроходца."]
  ];
  showModal(`<div class="modal-eyebrow">LanceFlow Beta · welcome-тур</div><h2 class="modal-title">Добро пожаловать в LanceFlow Beta</h2><p class="modal-lead">Коротко о том, как начать и что уже доступно в бета-версии.</p><div class="welcome-steps">${steps.map(([number, title, description]) => `<article class="welcome-step"><span>${number}</span><div><h3>${title}</h3><p>${description}</p></div></article>`).join("")}</div><div class="welcome-actions"><button type="button" class="primary-button" data-onboarding-start>Начать работу</button><button type="button" class="welcome-reserve" data-pioneer-claim data-onboarding-reserve>Забронировать место Первопроходца</button></div>`, true);
  initReservation();
}

function openBetaModal() {
  showModal(`<div class="modal-eyebrow">LanceFlow · открытая бета</div><h2 class="modal-title">О бета-версии LanceFlow</h2><p class="modal-lead">Ключевые возможности и важные условия на время тестирования.</p><div class="beta-info-grid"><article class="beta-info-card"><span>01 · Уже работает</span><h3>От публикации до сделки</h3><p>Регистрация, профили с двойной шкалой EXP, каталог услуг, биржа заказов с приватными откликами и чат сделки.</p></article><article class="beta-info-card"><span>02 · Оплата и безопасность</span><h3>Расчёты напрямую</h3><p>Во время беты участники рассчитываются напрямую по схеме 50/50 или поэтапно. Банковское эскроу («Безопасная сделка») и вывод средств находятся в разработке.</p></article><article class="beta-info-card"><span>03 · Бонус участникам</span><h3>0% комиссии Первопроходцам</h3><p>Первые 100 участников закрепляют комиссию площадки 0% навсегда. Базовая ставка после релиза составит от 4% до 7%.</p></article></div><div class="beta-modal-actions"><button type="button" class="primary-button" data-pioneer-claim>Забронировать место Первопроходца</button><button type="button" class="text-button" data-open-feedback>Сообщить об ошибке / Идея</button></div>`, true);
  initReservation();
}

function openFaqModal() {
  showModal(`<div class="modal-eyebrow">LanceFlow Beta · правила</div><h2 class="modal-title">Правила и FAQ</h2><div class="faq-list"><details class="faq-item" open><summary>Как работает статус Первопроходца?</summary><p>Первые 100 пользователей с аккаунтом могут забронировать статус с комиссией площадки 0% навсегда. Наличие мест и статус брони проверяются через Supabase.</p></details><details class="faq-item"><summary>За что начисляется EXP?</summary><p>Опыт начисляется за заполнение профиля, первую публикацию, завершённую сделку и отзыв. Уровень отражает активность и влияет на бесплатный лимит откликов.</p></details><details class="faq-item"><summary>Как защищены условия сделки?</summary><p>Участники фиксируют ТЗ, этапы, сумму и схему оплаты в чате. Во время бета-теста расчёты проводятся напрямую: эскроу пока не работает. Не передавайте исходники до подтверждения оплаты.</p></details></div>`, true);
}

function openFeedbackModal() {
  showModal(`<div class="modal-eyebrow">LanceFlow Beta · обратная связь</div><h2 class="modal-title">Идея или баг</h2><p class="modal-lead">Помогите улучшить продукт — опишите предложение или проблему.</p><form id="feedbackForm" class="modal-form"><label class="form-field"><span>Тип сообщения</span><select name="type" required><option value="idea">Идея</option><option value="bug">Сообщить об ошибке</option><option value="other">Другое</option></select></label><label class="form-field"><span>Описание</span><textarea name="message" rows="5" required maxlength="2000" placeholder="Что произошло или что хотелось бы улучшить?"></textarea></label><label class="form-field"><span>Email для ответа · необязательно</span><input name="email" type="email" maxlength="120" placeholder="you@example.com"></label><button class="primary-button modal-submit" type="submit">Сохранить отзыв</button></form><p class="feedback-notice">Если база доступна, отзыв попадёт в общую очередь. Без подключения он сохранится на этом устройстве.</p>`, true);
}

function closeModal() {
  $("#appModal").classList.remove("is-open");
  $("#appModal").setAttribute("aria-hidden", "true");
  $("#appModalBackdrop").classList.remove("is-open");
  if (!$("#serviceDrawer").classList.contains("is-open") && !$("#comparePanel").classList.contains("is-open")) {
    document.body.classList.remove("has-overlay");
  }
}

function unreadCount() {
  return state.notifications.filter(item => !item.read).length;
}

function renderNotifications() {
  const count = unreadCount();
  $("#notificationCount").hidden = count === 0;
  $("#notificationCount").textContent = count > 9 ? "9+" : String(count);
  $("#notificationSummary").textContent = count ? `${count} непрочитанных` : "Всё самое важное здесь";
  const notifications = state.notifications.slice(0, 12);
  $("#notificationList").innerHTML = notifications.length
    ? notifications.map(item => `<button class="notification-item ${item.read ? "" : "is-unread"}" data-notification="${escapeHtml(item.id)}"><span class="notification-dot"></span><span class="notification-copy"><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.text)}</small><time>${new Date(item.createdAt).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time></span><span class="notification-arrow">→</span></button>`).join("")
    : '<div class="notification-empty">Пока тихо — важные события появятся здесь.</div>';
}

function checkAchievements() {
  const next = [];
  if (isPioneer() && !state.achievements.has("pioneer")) next.push(["pioneer", "Ачивка получена", "Первопроходец — 0% комиссии"]);
  const profileFilled = state.profile.name && state.profile.city && state.profile.specialization && state.profile.about;
  if (profileFilled) {
    awardExperience("seller", 150, "profile-filled-seller");
    awardExperience("buyer", 150, "profile-filled-buyer");
  }
  if (profileFilled && !state.achievements.has("profile")) next.push(["profile", "Ачивка получена", "Профиль заполнен"]);
  if (state.deals.length > 0 && !state.achievements.has("deal") && state.deals.some(deal => deal.stage === 3)) next.push(["deal", "Ачивка получена", "Первая сделка"]);
  if (next.length) {
    next.forEach(([key, title, text]) => {
      state.achievements.add(key);
      state.notifications.unshift({ id: makeId("notification"), title, text, relatedType: "", relatedId: "", createdAt: new Date().toISOString(), read: false });
    });
    saveData();
    renderNotifications();
  }
}

function toggleFavorite(type, id) {
  const favorites = type === "service" ? state.favoriteServices : state.favoriteOrders;
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  saveData();
  renderMarket();
  if ($("#appModal").classList.contains("is-open") && $(".profile-tab.is-active")?.dataset.profileTab === "favorites") renderProfileTab("favorites");
  notify(favorites.has(id) ? "Добавлено в избранное." : "Удалено из избранного.", true);
}

function openCreateChooser() {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы размещать заказы и услуги.")) return;
  showModal(`<div class="modal-eyebrow">LanceFlow · начать</div><h2 class="modal-title">Что создаём?</h2><p class="modal-lead">Выберите формат — поможем быстро оформить публикацию.</p><div class="create-choices"><button class="create-choice" data-create-type="order"><span class="choice-icon">⌑</span><b>Разместить заказ</b><small>Опишите задачу и найдите исполнителя</small><span class="choice-arrow">→</span></button><button class="create-choice" data-create-type="service"><span class="choice-icon">✳</span><b>Создать услугу</b><small>Расскажите о предложении и получайте заказы</small><span class="choice-arrow">→</span></button></div>`);
}

const orderDraft = { step: 1, category: "", requirements: [], title: "", budget: "", deadline: "", description: "", paymentScheme: paymentSchemes[0] };
const requirementOptions = [
  ["Есть референсы", "Опишите или приложите примеры желаемого результата."],
  ["Нужны исходники", "Передать редактируемые исходные файлы."],
  ["Адаптив под мобильные", "Проверить и подготовить результат для смартфонов."],
  ["Подготовка под 3D-печать", "Учесть формат модели, геометрию и требования печати."],
  ["Срочный запуск", "Нужен приоритетный старт и короткий срок."]
];

function generatedBrief() {
  const requirements = orderDraft.requirements.length
    ? orderDraft.requirements.map(text => {
      const option = requirementOptions.find(item => item[0] === text);
      return `- ${text}: ${option ? option[1] : ""}`;
    }).join("\n")
    : "- Дополнительные требования не указаны.";
  return `Задача: ${orderDraft.title || "Новый проект"}\nРубрика: ${orderDraft.category || "Не выбрана"}\n\nЧто нужно сделать:\n${requirements}\n\nКритерии готовности и дополнительные детали:\nОпишите ожидаемый результат, материалы и важные ограничения.`;
}

function renderOrderWizard() {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы разместить заказ.")) return;
  const step = orderDraft.step;
  const progress = `<div class="wizard-progress">${[1, 2, 3].map(item => `<span class="${item <= step ? "is-done" : ""}">${item}</span>`).join("")}</div>`;
  let body = "";
  if (step === 1) {
    body = `<label class="form-field"><span>1. Выберите рубрику</span><select name="orderCategory" required><option value="">Выберите рубрику</option>${categories.slice(1).map(item => `<option ${orderDraft.category === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></label><div class="wizard-actions"><span>Шаг 1 из 3</span><button class="primary-button" type="button" data-wizard-next>Дальше →</button></div>`;
  } else if (step === 2) {
    body = `<p class="form-field-label">2. Отметьте требования к проекту</p><div class="requirement-grid">${requirementOptions.map(([title, detail], index) => `<label class="requirement-option"><input type="checkbox" name="requirement" value="${escapeHtml(title)}" ${orderDraft.requirements.includes(title) ? "checked" : ""}><span><b>${escapeHtml(title)}</b><small>${escapeHtml(detail)}</small></span></label>`).join("")}</div><div class="wizard-actions"><button class="text-button" type="button" data-wizard-back>← Назад</button><span>Шаг 2 из 3</span><button class="primary-button" type="button" data-wizard-next>Собрать ТЗ →</button></div>`;
  } else {
    body = `<form id="orderPublishForm" class="modal-form"><div class="form-row"><label class="form-field"><span>Название заказа</span><input name="title" required maxlength="90" value="${escapeHtml(orderDraft.title)}" placeholder="Например, дизайн лендинга"></label><label class="form-field"><span>Бюджет</span><input name="budget" required maxlength="50" value="${escapeHtml(orderDraft.budget)}" placeholder="Например, 15 000 ₽"></label></div><label class="form-field"><span>Срок</span><input name="deadline" required maxlength="50" value="${escapeHtml(orderDraft.deadline)}" placeholder="Например, 7 дней"></label><label class="form-field"><span>Схема оплаты</span><select name="paymentScheme" required>${paymentSchemes.map(scheme => `<option ${orderDraft.paymentScheme === scheme ? "selected" : ""}>${scheme}</option>`).join("")}</select></label><label class="form-field"><span>Техническое задание — можно отредактировать</span><textarea name="description" rows="7" required>${escapeHtml(orderDraft.description || generatedBrief())}</textarea></label><div class="wizard-actions"><button class="text-button" type="button" data-wizard-back>← Назад</button><span>Шаг 3 из 3 · ТЗ собрано</span><button class="primary-button" type="submit">Опубликовать заказ</button></div></form>`;
  }
  showModal(`<div class="modal-eyebrow">Конструктор ТЗ в 3 клика</div><h2 class="modal-title">Разместить заказ</h2>${progress}${body}`, true);
}

function openServiceForm() {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы разместить услугу.")) return;
  showModal(`<div class="modal-eyebrow">LanceFlow · предложение</div><h2 class="modal-title">Создать услугу</h2><p class="modal-lead">Заполните карточку. Ваше предложение сразу появится в каталоге.</p><form id="servicePublishForm" class="modal-form"><label class="form-field"><span>Название услуги</span><input name="title" required maxlength="100" placeholder="Например, разработаю фирменный стиль"></label><div class="form-row"><label class="form-field"><span>Рубрика</span><select name="category" required><option value="">Выберите рубрику</option>${categories.slice(1).map(item => `<option>${escapeHtml(item)}</option>`).join("")}</select></label><label class="form-field"><span>Стартовая цена, ₽</span><input name="price" type="number" min="1" step="1" required placeholder="3500"></label></div><div class="form-row"><label class="form-field"><span>Срок выполнения</span><input name="time" required maxlength="40" placeholder="Например, 3 дня"></label><label class="form-field"><span>Короткое описание</span><input name="description" required maxlength="180" placeholder="Что получит заказчик?"></label></div><div class="form-field"><span>Опции калькулятора (до 3)</span><div class="option-editor">${[1, 2, 3].map(i => `<div class="form-row option-editor-row"><input name="optionTitle${i}" maxlength="45" placeholder="Название опции ${i}"><input name="optionPrice${i}" type="number" min="0" step="1" placeholder="Доплата, ₽"></div>`).join("")}</div></div><button class="primary-button modal-submit" type="submit">Опубликовать услугу →</button></form>`, true);
}

function openPublicProfile(name) {
  state.activePublicProfile = name;
  const sellerServices = services.filter(service => service.seller === name);
  const serviceList = sellerServices.length ? sellerServices.map(service => `<button class="public-service" data-public-service="${escapeHtml(service.id)}"><span>${escapeHtml(service.title)}</span><b>${money(service.price)} →</b></button>`).join("") : "<p>У специалиста пока нет опубликованных услуг.</p>";
  const sample = sellerServices[0];
  const isOwnProfile = name === state.profile.name;
  const avatarUrl = isOwnProfile ? safeAvatarData(state.profile.avatarUrl) : "";
  const isDemoSeller = sample && isDemoService(sample);
  const avatarMarkup = isDemoSeller
    ? `<span class="public-avatar is-demo" style="background:${escapeHtml(sample.color || "#4f46e5")}">🤖</span>`
    : avatarUrl
    ? `<span class="public-avatar" style="background:${safeAvatarColor()}"><img class="avatar-image" src="${escapeHtml(avatarUrl)}" alt=""></span>`
    : `<span class="public-avatar" style="background:${escapeHtml(sample?.color || "#4f46e5")}">${escapeHtml(sample?.initials || name.slice(0, 1))}</span>`;
  const portfolioUrl = isOwnProfile ? safeHttpUrl(state.profile.portfolioUrl) : "";
  const contact = isOwnProfile ? String(state.profile.contact || "").trim() : "";
  const profileDetails = isOwnProfile ? `${state.profile.specialization ? `<p class="public-profile-copy">${escapeHtml(state.profile.specialization)}${state.profile.city ? ` · ${escapeHtml(state.profile.city)}` : ""}</p>` : ""}${state.profile.about ? `<p class="public-profile-copy">${escapeHtml(state.profile.about)}</p>` : ""}${portfolioUrl ? `<a class="portfolio-link" href="${escapeHtml(portfolioUrl)}" target="_blank" rel="noopener noreferrer">Портфолио ↗</a>` : ""}${contact ? `<p class="public-profile-copy">Контакт: ${escapeHtml(contact)}</p>` : ""}` : "";
  const reviewSections = sellerServices.map(service => `<h3 class="subsection-title">${escapeHtml(service.title)} · отзывы</h3>${renderServiceReviews(service)}`).join("");
  showModal(`<div class="public-profile-head">${avatarMarkup}<div><div class="modal-eyebrow">Публичный профиль специалиста</div><h2 class="modal-title">${escapeHtml(name)}</h2><p class="modal-lead">${escapeHtml(sample?.category || "Независимый специалист")} · ★ ${escapeHtml(sample?.rating || "5.0")}</p></div></div>${profileDetails}<h3 class="subsection-title">Услуги специалиста</h3><div class="public-services">${serviceList}</div><h3 class="subsection-title">Награды</h3><div class="achievement-shelf"><span class="achievement-badge">✦ Проверенный специалист</span><span class="achievement-badge">★ ${sample?.reviews || 0}+ отзывов</span>${state.deals.some(deal => deal.partner === name && deal.stage === 3) ? '<span class="achievement-badge">✓ Завершённые сделки</span>' : ""}</div>${reviewSections}`, true);
}

const profileTabs = [["deals", "Активные сделки и чаты"], ["listings", "Мои услуги и заказы"], ["favorites", "Избранное"], ["backup", "Бэкап данных (JSON)"], ["balance", "Баланс и вывод · Скоро"]];

function openProfile(tab = "deals") {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы открыть профиль.")) return;
  state.activePublicProfile = null;
  const visibleProfileTabs = state.profile.role === "admin" ? [...profileTabs, ["admin", "Модерация · Admin"]] : profileTabs;
  if (tab === "admin" && state.profile.role !== "admin") tab = "deals";
  const signOutButton = '<button class="text-button profile-sign-out" id="signOutButton" type="button">Выйти из аккаунта</button>';
  showModal(`<div id="profileModal"><div class="modal-eyebrow">Аккаунт LanceFlow</div><div class="profile-modal-heading"><div><h2 class="modal-title">Мой профиль</h2><p class="modal-lead">Вход выполнен: ${escapeHtml(state.profile.email)}</p>${signOutButton}</div><div class="profile-avatar-control"><button class="profile-avatar-button" id="profileAvatarButton" type="button" aria-label="Загрузить фотографию"><span class="profile-large-avatar" id="profileLargeAvatar"></span><small>Изменить фото</small></button><label class="avatar-color-control">Фон <input id="profileAvatarColor" type="color" value="${escapeHtml(safeAvatarColor())}" aria-label="Цвет фона аватара"></label><input id="profileAvatarFile" type="file" accept="image/*" hidden></div></div><div class="experience-panel" id="experiencePanel"></div><form id="profileForm" class="profile-edit-form"><label class="form-field"><span>Имя</span><input name="name" required maxlength="50" value="${escapeHtml(state.profile.name)}"></label><div class="form-row"><label class="form-field"><span>Город</span><input name="city" maxlength="60" value="${escapeHtml(state.profile.city)}" placeholder="Например, Казань"></label><label class="form-field"><span>Специализация</span><input name="specialization" maxlength="80" value="${escapeHtml(state.profile.specialization)}" placeholder="Например, веб-дизайн"></label></div><label class="form-field"><span>О себе</span><textarea name="about" rows="2" maxlength="300" placeholder="Коротко расскажите о себе">${escapeHtml(state.profile.about)}</textarea></label><div class="form-row"><label class="form-field"><span>Ссылка на портфолио</span><input name="portfolioUrl" type="url" maxlength="300" value="${escapeHtml(state.profile.portfolioUrl || "")}" placeholder="https://example.com"></label><label class="form-field"><span>Telegram / Контакт</span><input name="contact" maxlength="100" value="${escapeHtml(state.profile.contact || "")}" placeholder="@username или телефон"></label></div><button class="text-button profile-save" type="submit">Сохранить профиль</button></form><div class="achievements-block"><h3 class="subsection-title">Полка ачивок</h3><div class="achievement-shelf" id="achievementShelf"></div></div><div class="profile-tabs">${visibleProfileTabs.map(([key, label]) => `<button class="profile-tab ${key === tab ? "is-active" : ""}" data-profile-tab="${key}">${label}</button>`).join("")}</div><div class="profile-tab-content" id="profileTabContent"></div></div>`, true);
  renderProfileAvatar($(".avatar"));
  renderProfileAvatar($("#profileLargeAvatar"));
  renderExperiencePanel();
  renderAchievements();
  renderProfileTab(tab);
}

function renderAchievements() {
  const shelf = $("#achievementShelf");
  if (!shelf) return;
  const complete = !!(state.profile.name && state.profile.city && state.profile.specialization && state.profile.about);
  const completedDeals = state.deals.some(deal => deal.stage === 3);
  const badges = [
    ["pioneer", "✦", "Первопроходец — 0% комиссии", isPioneer()],
    ["profile", "✓", "Профиль заполнен", complete],
    ["deal", "★", "Первая сделка", completedDeals]
  ];
  shelf.innerHTML = badges.map(([, icon, label, active]) => `<span class="achievement-badge ${active ? "is-earned" : "is-locked"}">${icon} ${label}</span>`).join("");
}

function renderProfileTab(tab) {
  const panel = $("#profileTabContent");
  if (!panel) return;
  if (tab === "admin" && state.profile.role !== "admin") return renderProfileTab("deals");
  $$(".profile-tab").forEach(button => button.classList.toggle("is-active", button.dataset.profileTab === tab));
  if (tab === "deals") {
    panel.innerHTML = state.deals.length ? state.deals.map(deal => `<div class="profile-list-row"><div><b>${escapeHtml(deal.title)}</b><small>${escapeHtml(deal.partner)} · ${deal.stage === 3 ? "Завершена" : "Этап " + (deal.stage + 1)} · ${money(deal.amount)}</small></div><button class="primary-button" data-open-deal="${escapeHtml(deal.id)}">Открыть чат</button></div>`).join("") : '<div class="profile-empty">Активные сделки и чаты появятся здесь.</div>';
  } else if (tab === "listings") {
    const ownServices = services.filter(service => service.custom);
    const ownOrders = orders.filter(order => order.custom);
    const myOrders = ownOrders.map(order => `<div class="profile-list-row listing-row"><div><b>${escapeHtml(order.title)}</b><small>Заказ · ${escapeHtml(order.category)} · ${order.proposals?.length || 0} откликов</small>${(order.proposals || []).filter(proposal => !proposal.accepted).map(proposal => `<div class="proposal-row"><span>${escapeHtml(proposal.freelancer)} · ${money(proposal.price)} · ${escapeHtml(proposal.deadline)}</span><button class="primary-button" data-accept-proposal="${escapeHtml(order.id)}:${escapeHtml(proposal.id)}">Принять отклик</button></div>`).join("")}</div><button class="delete-listing" type="button" data-delete-order="${escapeHtml(order.id)}">Удалить</button></div>`).join("");
    const myOffers = orders.flatMap(order => (order.proposals || [])
      .filter(proposal => proposal.userId && proposal.userId === state.profile.id)
      .map(proposal => ({ order, proposal })));
    const offerRows = myOffers.map(({ order, proposal }) => `<div class="profile-list-row listing-row"><div><b>${escapeHtml(order.title)}</b><small>Ваш отклик · ${escapeHtml(order.category)} · ${proposal.isPrivate ? "текст скрыт от других исполнителей" : "открытый отклик"}</small><div class="proposal-row"><span>${money(proposal.price)} · ${escapeHtml(proposal.deadline)}</span><button class="text-button" data-open-order="${escapeHtml(order.id)}">Открыть заказ</button></div></div></div>`).join("");
    panel.innerHTML = ownServices.length + ownOrders.length + myOffers.length ? `${ownServices.map(service => `<div class="profile-list-row"><div><b>${escapeHtml(service.title)}</b><small>Услуга · ${money(service.price)}</small></div><div class="listing-actions"><button class="text-button" data-edit-service="${escapeHtml(service.id)}">Открыть</button><button class="delete-listing" type="button" data-delete-service="${escapeHtml(service.id)}">Удалить</button></div></div>`).join("")}${myOrders}${offerRows}` : '<div class="profile-empty">Вы ещё не публиковали услуги или заказы.</div>';
  } else if (tab === "favorites") {
    const favoriteServices = services.filter(service => state.favoriteServices.has(service.id));
    const favoriteOrders = orders.filter(order => state.favoriteOrders.has(order.id));
    panel.innerHTML = favoriteServices.length + favoriteOrders.length ? `${favoriteServices.map(service => `<div class="profile-list-row"><div><b>${escapeHtml(service.title)}</b><small>Услуга · ${escapeHtml(service.seller)} · ${money(service.price)}</small></div><button class="text-button" data-open-service="${escapeHtml(service.id)}">Открыть</button></div>`).join("")}${favoriteOrders.map(order => `<div class="profile-list-row"><div><b>${escapeHtml(order.title)}</b><small>Заказ · ${escapeHtml(order.category)}</small></div><button class="text-button" data-open-order="${escapeHtml(order.id)}">К заказу</button></div>`).join("")}` : '<div class="profile-empty">Сохраняйте сердечком интересные услуги и заказы — они появятся здесь.</div>';
  } else if (tab === "balance") {
    const completedTurnover = state.deals
      .filter(deal => deal.stage === 3)
      .reduce((total, deal) => total + (Number(deal.amount) || 0), 0);
    panel.innerHTML = `<div class="balance-grid"><article class="balance-card"><div><span>На балансе (Эскроу):</span><b class="development-badge">В разработке</b></div><strong>0 ₽</strong><small>Доступный баланс</small></article><article class="balance-card turnover-card"><div><span>Оборот завершённых сделок</span><b class="turnover-badge">По истории сделок</b></div><strong>${money(completedTurnover)}</strong><small>Сумма по завершённым сделкам</small></article></div><div class="balance-notice">Внутренний кошелёк, банковское эскроу и вывод средств по СБП / на карты РФ появятся после выхода из бета-версии. Сейчас расчёты проводятся напрямую между участниками.</div><div class="balance-actions"><button type="button" disabled>Пополнить</button><button type="button" disabled>Вывести средства</button></div>`;
  } else if (tab === "admin") {
    const appealedReviews = services.flatMap(service => (service.reviewsList || [])
      .filter(review => review.status === "appealed")
      .map(review => ({ service, review })));
    const dealModerationItems = state.deals.filter(deal => deal.review || deal.dispute);
    const arbitrationNotifications = state.notifications.filter(item => /арбитраж|проверки|проверку/i.test(`${item.title} ${item.text}`));
    const reviewRows = appealedReviews.map(({ service, review }) => `<article class="admin-review"><div class="review-heading"><div><b>${escapeHtml(service.title)}</b><small>${escapeHtml(review.author || "Заказчик")} · ${new Date(review.createdAt).toLocaleDateString("ru-RU")}</small></div><span class="review-rating">${"★".repeat(Math.max(1, Math.min(5, Number(review.rating) || 0)))}</span></div><p class="review-text">${escapeHtml(review.text)}</p><p class="admin-appeal-reason">Причина: ${escapeHtml(review.appealReason || "не указана")}</p><div class="admin-review-actions"><button type="button" class="primary-button" data-moderate-review="${escapeHtml(service.id)}:${escapeHtml(review.id)}" data-moderation-decision="hide">Скрыть отзыв (Удовлетворить)</button><button type="button" class="text-button" data-moderate-review="${escapeHtml(service.id)}:${escapeHtml(review.id)}" data-moderation-decision="reject">Отклонить жалобу</button></div></article>`).join("");
    const dealRows = dealModerationItems.map(deal => {
      const review = deal.review && typeof deal.review === "object" ? deal.review : null;
      const dispute = deal.dispute && typeof deal.dispute === "object" ? deal.dispute : null;
      const reviewText = review ? `Отзыв: ${Number(review.rating) || 0}★ · ${review.text || "Текст не указан"}` : "";
      const disputeText = deal.dispute
        ? `Спор: ${typeof deal.dispute === "string" ? deal.dispute : dispute?.reason || dispute?.message || dispute?.status || "на рассмотрении"}`
        : "";
      return `<article class="admin-review"><div class="review-heading"><div><b>${escapeHtml(deal.title)}</b><small>${escapeHtml(deal.partner || "Участник")} · ${deal.stage === 3 ? "Завершена" : "Этап " + (deal.stage + 1)}</small></div></div>${reviewText ? `<p class="review-text">${escapeHtml(reviewText)}</p>` : ""}${disputeText ? `<p class="admin-appeal-reason">${escapeHtml(disputeText)}</p>` : ""}</article>`;
    }).join("");
    const notifications = arbitrationNotifications.length
      ? arbitrationNotifications.map(item => `<button type="button" class="admin-notification ${item.read ? "" : "is-unread"}" data-notification="${escapeHtml(item.id)}"><b>${escapeHtml(item.title)}</b><span>${escapeHtml(item.text)}</span><time>${new Date(item.createdAt).toLocaleString("ru-RU")}</time></button>`).join("")
      : '<p class="profile-empty">Уведомлений арбитража пока нет.</p>';
    panel.innerHTML = `<h3 class="subsection-title">Жалобы на отзывы (${appealedReviews.length})</h3>${reviewRows || '<p class="profile-empty">Отзывы на проверке отсутствуют.</p>'}<h3 class="subsection-title">Отзывы и споры по сделкам (${dealModerationItems.length})</h3>${dealRows || '<p class="profile-empty">Отзывов и споров по сделкам пока нет.</p>'}<h3 class="subsection-title">Идеи и баги от пользователей</h3><div class="admin-feedback-list" id="adminFeedbackList"><p class="profile-empty">Загружаем обращения...</p></div><h3 class="subsection-title">Уведомления арбитража</h3><div class="admin-notifications">${notifications}</div>`;
    void loadAdminFeedback();
  } else {
    panel.innerHTML = `<div class="backup-box"><div><b>Переносите данные между устройствами</b><small>Экспортируйте профиль, публикации, избранное, сделки и сообщения в JSON.</small></div><button class="primary-button" id="exportBackup">Скачать JSON</button></div><div class="backup-box"><div><b>Восстановить резервную копию</b><small>Импорт заменит локальные данные LanceFlow на этом устройстве.</small></div><label class="backup-file-button">Выбрать JSON<input id="importBackup" type="file" accept="application/json,.json" hidden></label></div>`;
  }
}

async function loadAdminFeedback() {
  const feedbackList = $("#adminFeedbackList");
  if (!feedbackList) return;
  const sb = getSupabaseClient();
  if (!sb) {
    feedbackList.innerHTML = '<p class="profile-empty">Supabase не подключён. Обращения доступны только на устройстве, где их отправили.</p>';
    return;
  }
  try {
    const { data, error } = await window.sb.from("feedback")
      .select("id, user_id, user_email, type, message, created_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    if (!feedbackList.isConnected || $(".profile-tab.is-active")?.dataset.profileTab !== "admin") return;
    const feedbackRows = Array.isArray(data) ? data : [];
    const typeLabels = { idea: "Идея", bug: "Ошибка", other: "Другое" };
    feedbackList.innerHTML = feedbackRows.length
      ? feedbackRows.map(item => {
        const createdAt = item.created_at ? new Date(item.created_at).toLocaleString("ru-RU") : "Дата не указана";
        return `<article class="admin-review"><div class="review-heading"><div><b>${escapeHtml(typeLabels[item.type] || item.type || "Обращение")}</b><small>${escapeHtml(item.user_email || "Гость")} · ${escapeHtml(createdAt)}</small></div></div><p class="review-text">${escapeHtml(item.message || "")}</p></article>`;
      }).join("")
      : '<p class="profile-empty">Обращений пока нет.</p>';
  } catch (error) {
    reportSupabaseError("feedback loading", error, "Не удалось загрузить идеи и баги пользователей.");
    if (feedbackList.isConnected) feedbackList.innerHTML = '<p class="profile-empty">Не удалось загрузить обращения. Проверьте подключение и права доступа.</p>';
  }
}

function openAuthModal(mode = "signin", prompt = "") {
  state.authMode = mode;
  const title = mode === "signup" ? "Создать аккаунт" : "Войти в LanceFlow";
  const submitLabel = mode === "signup" ? "Зарегистрироваться" : "Войти";
  const notice = window.sb
    ? "Email-вход доступен через Supabase. Для регистрации может потребоваться подтверждение почты."
    : `${window.sbConfigError || "Supabase пока не подключён."} Можно продолжить пользоваться LanceFlow в локальном режиме.`;
  showModal(`<div class="modal-eyebrow">LanceFlow · аккаунт</div><h2 class="modal-title">${title}</h2>${prompt ? `<p class="modal-lead">${escapeHtml(prompt)}</p>` : ""}<div class="auth-mode-switch"><button type="button" data-auth-mode="signin" class="${mode === "signin" ? "is-active" : ""}">Войти</button><button type="button" data-auth-mode="signup" class="${mode === "signup" ? "is-active" : ""}">Создать аккаунт</button></div><form id="authForm" class="modal-form auth-form" data-auth-mode="${mode}"><label class="form-field"><span>Email</span><input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><label class="form-field"><span>Пароль</span><input name="password" type="password" autocomplete="${mode === "signup" ? "new-password" : "current-password"}" required minlength="8" placeholder="Не менее 8 символов"></label><button class="primary-button modal-submit" type="submit">${submitLabel}</button></form><div class="auth-divider"><span>или</span></div><button class="google-auth-button" type="button" id="googleSignIn"><span class="google-mark">G</span>Продолжить через Google</button><p class="auth-notice">${escapeHtml(notice)}</p>`);
}

async function deleteCustomListing(type, id) {
  const collection = type === "service" ? services : orders;
  const itemIndex = collection.findIndex(item => item.id === id && item.custom === true);
  if (itemIndex < 0) return notify("Не удалось найти вашу публикацию.");
  if (!confirm(`Удалить публикацию «${collection[itemIndex].title}»?`)) return;
  const item = collection[itemIndex];
  if (item.isDb) {
    if (!state.session?.user || item.userId !== state.profile.id) return notify("Войдите в аккаунт владельца публикации, чтобы удалить её.");
    const deleted = await deleteSupabaseListing(type === "service" ? "services" : "orders", id);
    if (!deleted) return;
  }
  collection.splice(itemIndex, 1);
  state.favoriteServices.delete(id);
  state.favoriteOrders.delete(id);
  state.selected.delete(`${type}:${id}`);
  saveData();
  updateCompareCount();
  renderMarket();
  renderProfileTab("listings");
  notify(`Публикация «${item.title}» удалена.`, true);
}

function exportBackup() {
  const payload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    profile: state.profile,
    experienceAwards: [...state.experienceAwards],
    services,
    orders,
    favoriteServices: [...state.favoriteServices],
    favoriteOrders: [...state.favoriteOrders],
    notifications: state.notifications,
    deals: state.deals,
    messages: state.messages,
    role: state.role,
    achievements: [...state.achievements]
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "lanceflow-backup.json";
  link.click();
  URL.revokeObjectURL(url);
}

function importBackup(file) {
  if (!file) return;
  file.text().then(text => {
    const data = JSON.parse(text);
    if (!data || data.version !== 2 || !data.profile || !Array.isArray(data.services) || !Array.isArray(data.orders)) throw new Error("Unsupported backup format");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    location.reload();
  }).catch(error => {
    console.error("Could not import LanceFlow backup:", error);
    notify("Не удалось импортировать JSON. Проверьте формат файла.");
  });
}

function openProposal(order) {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы откликнуться на заказ.")) return;
  const isOrderAuthor = Boolean(order.userId && order.userId === state.profile.id) || Boolean(order.custom && !order.isDb);
  if (isOrderAuthor) {
    notify("Нельзя откликнуться на собственный заказ.");
    openOrderDetails(order);
    return;
  }
  if (state.role !== "freelancer") {
    $("#drawerContent").innerHTML = `<div class="modal-eyebrow">Отклик на заказ</div><h2 class="drawer-title">Переключитесь в режим Исполнителя</h2><p class="drawer-description">Чтобы отправить предложение, выберите роль исполнителя. После переключения откроется форма отклика.</p><button class="primary-button modal-submit" type="button" data-switch-role-proposal="${escapeHtml(order.id)}">Переключиться в режим Исполнителя</button>`;
    $("#serviceDrawer").classList.add("is-open");
    $("#serviceDrawer").setAttribute("aria-label", "Переключение роли перед откликом");
    $("#serviceDrawer").setAttribute("aria-hidden", "false");
    $("#drawerBackdrop").classList.add("is-open");
    document.body.classList.add("has-overlay");
    return;
  }
  resetMonthlyQuotaIfNeeded();
  const quota = getProposalQuota();
  if (quota.remaining === 0) {
    notify(`Месячный лимит откликов исчерпан (${quota.level.proposalLimit}). Повышайте уровень исполнителя, чтобы получить больше.`, false);
    return;
  }
  const demoNotice = isDemoOrder(order) ? '<p class="demo-notice">Демонстрационный пример ТЗ. Опубликуйте свой заказ или откликнитесь на реальные задачи пользователей</p>' : "";
  $("#drawerContent").innerHTML = `<div class="modal-eyebrow">Отклик на заказ · ${escapeHtml(order.category)}</div><h2 class="drawer-title">${escapeHtml(order.title)}</h2><p class="drawer-description">Бюджет заказчика: ${escapeHtml(order.budget)} · срок: ${escapeHtml(order.deadline)}</p>${demoNotice}<p class="proposal-quota-hint">Осталось откликов в этом месяце: <b>${quota.remaining === Infinity ? "Безлимит" : quota.remaining}</b></p><form id="proposalForm" class="modal-form" data-order-id="${escapeHtml(order.id)}"><label class="form-field"><span>Ваша цена, ₽</span><input name="price" type="number" min="1" required placeholder="25000"></label><label class="form-field"><span>Срок выполнения</span><input name="deadline" required maxlength="50" placeholder="Например, 5 дней"></label><label class="form-field"><span>Сообщение заказчику</span><textarea name="message" rows="7" required maxlength="600" placeholder="Расскажите о вашем плане работы"></textarea></label><label class="proposal-private"><input type="checkbox" name="isPrivate" checked><span>Скрыть текст отклика от других исполнителей</span></label><button class="text-button template-button" type="button" id="proposalTemplate">Шаблон отклика</button><button class="primary-button modal-submit" type="submit">Отправить предложение →</button></form>`;
  $("#serviceDrawer").classList.add("is-open");
  $("#serviceDrawer").setAttribute("aria-label", "Отклик на заказ");
  $("#serviceDrawer").setAttribute("aria-hidden", "false");
  $("#drawerBackdrop").classList.add("is-open");
  document.body.classList.add("has-overlay");
}

function openOrderDetails(order) {
  if (!order) return;
  const isOrderAuthor = Boolean(order.userId && order.userId === state.profile.id) || Boolean(order.custom && !order.isDb);
  const buyerLevel = getExperienceLevel(order.buyerExp);
  const demoNotice = isDemoOrder(order) ? '<p class="demo-notice">Демонстрационный пример ТЗ. Опубликуйте свой заказ или откликнитесь на реальные задачи пользователей</p>' : "";
  const proposals = Array.isArray(order.proposals) ? order.proposals : [];
  const proposalRows = proposals.length ? proposals.map(proposal => {
    const isProposalAuthor = Boolean(proposal.userId && proposal.userId === state.profile.id);
    const canReadMessage = !proposal.isPrivate || isOrderAuthor || isProposalAuthor;
    const message = proposal.message
      ? `<p class="proposal-message">${canReadMessage ? escapeHtml(proposal.message) : "🔒 Текст отклика скрыт исполнителем (виден только заказчику)"}</p>`
      : "";
    return `<article class="order-proposal"><div class="proposal-heading"><b>${escapeHtml(proposal.freelancer || "Исполнитель")}</b>${proposal.accepted ? '<span class="proposal-accepted">Исполнитель выбран</span>' : ""}</div><div class="proposal-meta"><span>Цена: <b>${money(proposal.price)}</b></span><span>Срок: <b>${escapeHtml(proposal.deadline || "не указан")}</b></span></div>${message}${isOrderAuthor && !proposal.accepted ? `<button type="button" class="primary-button" data-accept-proposal="${escapeHtml(order.id)}:${escapeHtml(proposal.id)}">Выбрать исполнителем</button>` : ""}</article>`;
  }).join("") : '<p class="profile-empty">На этот заказ пока нет откликов.</p>';
  $("#drawerContent").innerHTML = `<div class="modal-eyebrow">${escapeHtml(order.category)} · ${escapeHtml(order.badge || "Заказ")}</div><h2 class="drawer-title">${escapeHtml(order.title)}</h2><p class="drawer-description order-full-description">${escapeHtml(order.description || "Заказчик не добавил описание.")}</p><div class="order-detail-facts"><div><small>Бюджет</small><b>${escapeHtml(order.budget || "Бюджет обсуждается")}</b></div><div><small>Срок выполнения</small><b>${escapeHtml(order.deadline || "Срок согласуется")}</b></div><div><small>Схема оплаты</small><b>${escapeHtml(order.paymentScheme || paymentSchemes[0])}</b></div></div><section class="buyer-info-card"><span class="buyer-info-avatar">${escapeHtml(String(order.buyerName || "Заказчик").slice(0, 1).toUpperCase())}</span><div><b>${escapeHtml(order.buyerName || "Заказчик")}</b><span>★ ${escapeHtml(order.buyerRating || "5.0")}</span><small>Заказчик · Ур. ${buyerLevel.level} ${escapeHtml(buyerLevel.title)}</small></div></section>${demoNotice}<section class="order-proposals"><h3 class="subsection-title">Отклики исполнителей <span>(${proposals.length})</span></h3>${proposalRows}</section>`;
  $("#serviceDrawer").classList.add("is-open");
  $("#serviceDrawer").setAttribute("aria-label", "Детали заказа и отклики");
  $("#serviceDrawer").setAttribute("aria-hidden", "false");
  $("#drawerBackdrop").classList.add("is-open");
  document.body.classList.add("has-overlay");
}

function createDeal(details) {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы начать сделку.")) return;
  const userId = state.session?.user?.id || "";
  const dealRole = details.role || (state.role === "freelancer" ? "seller" : "buyer");
  const buyerId = details.buyerId || (dealRole === "buyer" ? userId : "");
  const sellerId = details.sellerId || (dealRole === "seller" ? userId : "");
  const deal = {
    id: makeId("deal"),
    type: details.type,
    targetId: details.targetId,
    title: details.title,
    amount: Number(details.amount) || 0,
    deadline: details.deadline || "Срок согласуется",
    partner: details.partner || "Исполнитель",
    role: dealRole,
    buyerId,
    sellerId,
    paymentScheme: details.paymentScheme || paymentSchemes[0],
    stage: 0,
    resultUrl: "",
    review: null,
    createdAt: new Date().toISOString()
  };
  state.deals.unshift(deal);
  state.messages[deal.id] = [{ id: makeId("message"), author: "system", text: "Сделка создана. Согласуйте техническое задание перед началом работы.", createdAt: new Date().toISOString() }];
  saveData();
  if (state.session?.user && getSupabaseClient()) {
    if (buyerId && sellerId) void insertSupabaseDeal(deal, buyerId, sellerId);
    else notify("Сделка сохранена локально: у второго участника пока нет аккаунта LanceFlow.");
  }
  addNotification("Новая сделка", `«${deal.title}» — согласуйте условия в чате.`, "deal", deal.id);
  checkAchievements();
  openDealChat(deal.id);
}

const dealStages = ["Согласование ТЗ", "В работе", "На проверке", "Завершено и отзыв"];

function openDealChat(dealId, fetchRemote = true) {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы открыть чат сделки.")) return;
  const deal = state.deals.find(item => item.id === dealId);
  if (!deal) return;
  state.activeDeal = deal;
  const messages = state.messages[deal.id] || [];
  showModal(`
    <div class="chat-top"><div><div class="modal-eyebrow">Защита условий сделки · ${money(deal.amount)}</div><h2 class="modal-title">${escapeHtml(deal.title)}</h2><p class="modal-lead">Собеседник: ${escapeHtml(deal.partner)} · срок: ${escapeHtml(deal.deadline)}</p></div></div>
    <div class="deal-timeline">${dealStages.map((label, index) => `<div class="deal-step ${index < deal.stage ? "is-complete" : ""} ${index === deal.stage ? "is-current" : ""}"><span>${index < deal.stage ? "✓" : index + 1}</span><small>${label}</small></div>`).join("")}</div>
    <form id="dealPaymentForm" class="deal-payment-form"><label class="form-field"><span>Схема оплаты</span><select name="paymentScheme">${paymentSchemes.map(scheme => `<option ${((deal.paymentScheme || paymentSchemes[0]) === scheme) ? "selected" : ""}>${scheme}</option>`).join("")}</select></label><button class="text-button" type="submit">Сохранить схему</button></form>
    <p class="escrow-beta-note">На этапе бета-теста расчёты проходят напрямую между участниками. Полноценная «Безопасная сделка» (эскроу) появится в будущем.</p>
    ${deal.stage === 2 ? '<p class="payment-safety-note">Не передавайте исходники до подтверждения поступления оплаты</p>' : ""}
    <div class="chat-messages" id="chatMessages">${messages.map(message => {
      const messageClass = message.author === "system" ? "is-system" : message.author === "me" ? "is-mine" : "is-peer";
      const sender = message.author !== "me" && message.author !== "system" ? `<b class="chat-sender">${escapeHtml(message.author)}</b>` : "";
      return `<div class="chat-message ${messageClass}">${sender}<span>${escapeHtml(message.text)}</span><time>${new Date(message.createdAt).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</time></div>`;
    }).join("")}</div>
    ${deal.stage === 1 ? `<form id="resultLinkForm" class="result-link-form"><label class="form-field"><span>Ссылка на результат для проверки</span><input name="resultUrl" type="url" required placeholder="https://..."></label><button class="primary-button" type="submit">Передать на проверку</button></form>` : ""}
    ${deal.stage === 3 && !deal.review ? `<form id="reviewForm" class="review-form"><label class="form-field"><span>Ваша оценка</span><select name="rating" required><option value="">Выберите оценку</option><option value="5">★★★★★ — Отлично</option><option value="4">★★★★ — Хорошо</option><option value="3">★★★ — Нормально</option><option value="2">★★ — Плохо</option><option value="1">★ — Очень плохо</option></select></label><label class="form-field"><span>Отзыв</span><textarea name="text" rows="2" required maxlength="400" placeholder="Поделитесь впечатлением о работе"></textarea></label><button class="primary-button" type="submit">Опубликовать отзыв</button></form>` : deal.review ? `<div class="review-done">Спасибо за отзыв — ★ ${deal.review.rating}</div>` : ""}
    <div class="chat-templates" aria-label="Быстрые шаблоны сообщений">${[
      "Уточнить детали ТЗ",
      "Отправить реквизиты для предоплаты",
      "Работа готова, прикрепляю превью"
    ].map(text => `<button type="button" class="chat-template" data-chat-template="${escapeHtml(text)}">${escapeHtml(text)}</button>`).join("")}</div>
    <form id="chatMessageForm" class="chat-composer"><input name="message" maxlength="500" required placeholder="Напишите сообщение..."><button class="primary-button" type="submit" aria-label="Отправить сообщение">Отправить</button></form>
    <div class="chat-actions">${deal.stage === 0 || deal.stage === 2 ? `<button class="primary-button" id="advanceDeal">${deal.stage === 0 ? "Подтвердить ТЗ и начать" : "Подтвердить результат и завершить"}</button>` : ""}<div class="chat-secondary-actions"><button type="button" class="copy-terms-button" id="copyDealTerms">Скопировать условия</button><button type="button" class="arbitration-button" id="requestArbitration">Вызвать арбитраж</button></div></div>`, true);
  const messageBox = $("#chatMessages");
  messageBox.scrollTop = messageBox.scrollHeight;
  if (fetchRemote) void loadSupabaseDealMessages(deal);
}

function advanceDeal(deal) {
  if (deal.stage === 0) {
    deal.stage = 1;
    state.messages[deal.id].push({ id: makeId("message"), author: "system", text: "Техническое задание согласовано. Сделка перешла в работу.", createdAt: new Date().toISOString() });
  } else if (deal.stage === 1) {
    notify("Сначала прикрепите ссылку на результат для проверки.");
    return;
  } else if (deal.stage === 2) {
    deal.stage = 3;
    state.messages[deal.id].push({ id: makeId("message"), author: "system", text: "Сделка завершена. Оставьте отзыв о сотрудничестве.", createdAt: new Date().toISOString() });
    awardExperience(deal.role || "buyer", 250, `deal-completed:${deal.id}`);
  }
  saveData();
  void updateSupabaseDeal(deal);
  addNotification("Этап сделки изменён", `«${deal.title}» · ${dealStages[deal.stage]}.`, "deal", deal.id);
  checkAchievements();
  openDealChat(deal.id);
}

async function saveReview(deal, rating, text) {
  const createdAt = new Date().toISOString();
  deal.review = { rating: Number(rating), text, createdAt };
  awardExperience(deal.role || "buyer", 100, `deal-review:${deal.id}`);
  const service = deal.type === "service" ? services.find(item => item.id === deal.targetId) : null;
  if (service) {
    service.reviewsList = Array.isArray(service.reviewsList) ? service.reviewsList : [];
    service.reviewsList.unshift({
      id: makeId("review"),
      dealId: deal.id,
      author: state.profile.name || "Заказчик",
      rating: Number(rating),
      text,
      createdAt,
      source: "deal",
      status: "published"
    });
    recalculateServiceRating(service);
  }
  state.messages[deal.id].push({ id: makeId("message"), author: "system", text: `Отзыв опубликован: ${"★".repeat(Number(rating))} ${text}`, createdAt: new Date().toISOString() });
  saveData();
  const [dealReviewSynced, serviceReviewSynced] = await Promise.all([
    updateSupabaseDealReview(deal),
    service ? updateSupabaseServiceReviews(service) : true
  ]);
  addNotification("Новый отзыв", `Вы оставили отзыв по сделке «${deal.title}».`, "deal", deal.id);
  checkAchievements();
  renderMarket();
  openDealChat(deal.id);
  if (!dealReviewSynced || !serviceReviewSynced) notify("Отзыв сохранён локально; облачная синхронизация не выполнена.");
}

function setView(view) {
  if (view !== "services" && view !== "orders") return;
  state.view = view;
  state.category = "Все рубрики";
  $$(".nav-tab").forEach(button => button.classList.toggle("is-active", button.dataset.view === view));
  $$(".mobile-nav-item[data-mobile]").forEach(button => button.classList.toggle("is-active", button.dataset.mobile === view));
  renderMarket();
  $("#market").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateQuery(value) {
  state.query = value;
  $("#headerSearch").value = value;
  $("#heroSearch").value = value;
  renderMarket();
}

const defaultServiceOptions = [
  { id: "rush", label: "Срочность за 24 часа", detail: "Приоритетное выполнение · +30%", kind: "percent", value: 30, deadline: "24 часа" },
  { id: "source", label: "Исходники в комплекте", detail: "Все рабочие файлы проекта · +500 ₽", kind: "fixed", value: 500 },
  { id: "variant", label: "Дополнительный вариант", detail: "Ещё одна версия на выбор · +700 ₽", kind: "fixed", value: 700 }
];

function openService(service) {
  state.activeService = service;
  state.activePublicProfile = null;
  const isDemo = isDemoService(service);
  const sellerAvatarClass = isDemo ? "seller-avatar is-demo" : "seller-avatar";
  const sellerAvatarContent = isDemo ? "🤖" : escapeHtml(service.initials);
  const demoNotice = isDemo ? '<p class="demo-notice">Демонстрационный пример оформления услуги. Разместите свою услугу или выберите реального исполнителя</p>' : "";
  const options = Array.isArray(service.options) ? service.options.slice(0, 3) : defaultServiceOptions;
  $("#drawerContent").innerHTML = `
    <div class="drawer-cover" style="background:${escapeHtml(service.gradient)}"><span class="cover-orb orb-large"></span><span class="cover-orb orb-small"></span><div class="cover-art">${artMarkup(service.style)}</div></div>
    <div class="drawer-category">${escapeHtml(service.category)} · ${escapeHtml(service.label)}</div><h2 class="drawer-title">${escapeHtml(service.title)}</h2>
    <button type="button" class="copy-service-link" data-copy-service-link>Скопировать ссылку <span>↗</span></button>
    <div class="drawer-seller"><button class="seller-profile" data-public-profile="${escapeHtml(service.seller)}"><span class="${sellerAvatarClass}" style="background:${escapeHtml(service.color)};width:28px;height:28px">${sellerAvatarContent}</span><strong style="color:var(--text)">${escapeHtml(service.seller)}</strong></button>${isDemo ? "" : '<span class="verified">✓ Проверен</span>'}<span class="rating" style="margin-left:auto">★ ${escapeHtml(service.rating || "5.0")} <small>(${Number(service.reviews) || 0})</small></span></div>
    <p class="drawer-description">${escapeHtml(service.description)}</p>
    <div class="drawer-facts"><span>Базовый срок<b>${escapeHtml(service.time)}</b></span><span>Выполнено проектов<b>${Number(service.reviews) || 0}+</b></span><span>Рейтинг<b>★ ${escapeHtml(service.rating || "5.0")}</b></span></div>
    <div class="calculator"><h3>Настройте свой заказ</h3>
      ${options.map(option => `<label class="option-row"><input type="checkbox" data-option="${escapeHtml(option.id)}"><span>${escapeHtml(option.label)} <small>${escapeHtml(option.detail || (option.kind === "percent" ? `+${option.value}%` : `+${money(option.value)}`))}</small></span></label>`).join("") || '<p class="calculator-empty">У услуги нет платных опций.</p>'}
      <div class="calc-summary"><span>Итого · срок <b id="calcTime">${service.time}</b></span><strong id="calcPrice">${money(service.price)}</strong></div>
      <div class="commission-summary"><span>Ваша комиссия площадки</span><strong>${getPlatformCommission()}%</strong><small>Ниже рыночных 15–20%${isPioneer() ? " · Первопроходец навсегда" : ""}</small></div>
    </div>
      ${renderServiceReviews(service)}
    ${demoNotice}
    <button class="primary-button drawer-buy" id="orderService">Заказать за ${money(service.price)} <span>→</span></button>`;
  $("#serviceDrawer").classList.add("is-open");
  $("#serviceDrawer").setAttribute("aria-label", "Детали услуги");
  $("#serviceDrawer").setAttribute("aria-hidden", "false");
  $("#drawerBackdrop").classList.add("is-open");
  document.body.classList.add("has-overlay");
}

function isServiceOwner(service) {
  return Boolean(state.profile.loggedIn && service.userId && service.userId === state.profile.id);
}

function renderServiceReviews(service) {
  const reviews = Array.isArray(service.reviewsList) ? service.reviewsList.filter(review => review.status !== "hidden").sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) : [];
  const entries = reviews.length ? reviews.map(review => {
    const isAuthor = isServiceOwner(service);
    const response = review.response ? `<div class="review-response"><b>Ответ специалиста${review.response.author ? ` · ${escapeHtml(review.response.author)}` : ""}</b><p>${escapeHtml(review.response.text)}</p></div>` : "";
    const reviewBadge = isDemoService(service) || !review.isReal ? '<span class="demo-badge review-demo-badge">Пример отзыва</span>' : "";
    const appealed = review.status === "appealed";
    const reviewActions = isAuthor ? `<div class="review-actions"><button type="button" class="text-button" data-respond-review="${escapeHtml(service.id)}:${escapeHtml(review.id)}">${review.response ? "Изменить ответ" : "Ответить"}</button><button type="button" class="text-button review-appeal" data-appeal-review="${escapeHtml(service.id)}:${escapeHtml(review.id)}" ${appealed ? "disabled" : ""}>${appealed ? "Жалоба отправлена" : "Обжаловать отзыв"}</button></div>` : "";
    return `<article class="service-review"><div class="review-heading"><div><div class="review-author-line"><b>${escapeHtml(review.author || "Заказчик")}</b>${reviewBadge}</div><small>${new Date(review.createdAt).toLocaleDateString("ru-RU")}</small></div><span class="review-rating" aria-label="Оценка ${Number(review.rating)} из 5">${"★".repeat(Math.max(1, Math.min(5, Number(review.rating) || 0)))}</span></div><p class="review-text">${escapeHtml(review.text)}</p>${appealed ? `<span class="review-status">На проверке арбитража · ${escapeHtml(review.appealReason || "ожидает проверки")}</span>` : ""}${response}${reviewActions}</article>`;
  }).join("") : '<p class="reviews-empty">Отзывов пока нет — они появятся после завершения сделок.</p>';
  return `<section class="service-reviews"><h3 class="subsection-title">Отзывы заказчиков <span>(${Number(service.reviews) || 0})</span></h3>${entries}</section>`;
}

function findReviewTarget(value) {
  const separator = value.indexOf(":");
  if (separator < 0) return null;
  const service = services.find(item => item.id === value.slice(0, separator));
  const review = service?.reviewsList?.find(item => item.id === value.slice(separator + 1));
  return service && review ? { service, review } : null;
}

function openReviewResponseForm(service, review) {
  if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы ответить на отзыв.")) return;
  state.reviewReturnView = state.activePublicProfile === service.seller && $("#appModal").classList.contains("is-open")
    ? { type: "profile", name: service.seller }
    : $("#serviceDrawer").classList.contains("is-open") ? { type: "drawer" } : null;
  showModal(`<div class="modal-eyebrow">Публичный ответ</div><h2 class="modal-title">Ответить на отзыв</h2><p class="modal-lead">Ответ будет виден всем посетителям профиля и карточки услуги.</p><form id="reviewResponseForm" class="modal-form" data-review-target="${escapeHtml(service.id)}:${escapeHtml(review.id)}"><label class="form-field"><span>Ваш ответ</span><textarea name="response" rows="4" required maxlength="600" placeholder="Напишите ответ заказчику">${escapeHtml(review.response?.text || "")}</textarea></label><button class="primary-button modal-submit" type="submit">Опубликовать ответ</button></form>`, true);
}

function openReviewAppealForm(service, review) {
  state.reviewReturnView = state.activePublicProfile === service.seller && $("#appModal").classList.contains("is-open")
    ? { type: "profile", name: service.seller }
    : $("#serviceDrawer").classList.contains("is-open") ? { type: "drawer" } : null;
  showModal(`<div class="modal-eyebrow">Проверка отзыва</div><h2 class="modal-title">Обжаловать отзыв</h2><p class="modal-lead">Отзыв временно не будет влиять на рейтинг до проверки арбитражем.</p><form id="reviewAppealForm" class="modal-form" data-review-target="${escapeHtml(service.id)}:${escapeHtml(review.id)}"><label class="form-field"><span>Причина жалобы</span><select name="reason" required><option value="">Выберите причину</option><option>Выход за рамки ТЗ</option><option>Спам/оскорбления</option><option>Отказ без аргументов</option></select></label><button class="primary-button modal-submit" type="submit">Отправить на проверку</button></form>`, true);
}

function refreshReviewViews(service, returnView) {
  renderMarket();
  if (returnView?.type === "drawer" && $("#serviceDrawer").classList.contains("is-open") && state.activeService?.id === service.id) openService(service);
  else if (returnView?.type === "profile" && returnView.name === service.seller) openPublicProfile(service.seller);
}

function closeDrawer() {
  $("#serviceDrawer").classList.remove("is-open");
  $("#serviceDrawer").setAttribute("aria-label", "Детали услуги");
  $("#serviceDrawer").setAttribute("aria-hidden", "true");
  $("#drawerBackdrop").classList.remove("is-open");
  if (!$("#comparePanel").classList.contains("is-open") && !$("#appModal").classList.contains("is-open")) document.body.classList.remove("has-overlay");
}

function updateCalculator() {
  const service = state.activeService;
  if (!service) return;
  const options = Array.isArray(service.options) ? service.options : defaultServiceOptions;
  const selected = options.filter(option => $(`[data-option="${CSS.escape(option.id)}"]`)?.checked);
  const percentage = selected.filter(option => option.kind === "percent").reduce((total, option) => total + Number(option.value), 0);
  const fixed = selected.filter(option => option.kind !== "percent").reduce((total, option) => total + Number(option.value), 0);
  const price = Math.round(Number(service.price) * (1 + percentage / 100)) + fixed;
  const deadlineOption = selected.find(option => option.deadline);
  $("#calcPrice").textContent = money(price);
  $("#calcTime").textContent = deadlineOption?.deadline || service.time;
  $("#orderService").innerHTML = `Заказать за ${money(price)} <span>→</span>`;
}

function updateCompareCount() {
  const count = state.selected.size;
  $("#compareCount").hidden = count === 0;
  $("#compareCount").textContent = count;
  $("#compareSelection").hidden = count < 2;
  $("#selectionCount").textContent = count;
}

function setCompare(id, checked) {
  if (checked && !state.selected.has(id) && state.selected.size >= 3) {
    notify("Для сравнения можно выбрать не больше 3 предложений.");
    renderMarket();
    return;
  }
  const type = id.split(":")[0];
  if (checked && state.selected.size && [...state.selected].some(item => item.split(":")[0] !== type)) {
    notify("Сравнивайте услуги или заказы одного типа.");
    renderMarket();
    return;
  }
  if (checked) state.selected.add(id); else state.selected.delete(id);
  updateCompareCount();
}

function openCompare() {
  if (state.selected.size < 2) {
    notify("Выберите галочками 2–3 предложения для сравнения.");
    return;
  }
  const ids = [...state.selected];
  const isService = ids[0].startsWith("service:");
  const items = ids.map(id => {
    const rawId = id.split(":")[1];
    return isService ? services.find(service => service.id === rawId) : orders.find(order => order.id === rawId);
  }).filter(Boolean);
  const rows = isService
    ? [["Специалист", item => item.seller], ["Рейтинг", item => `★ ${item.rating} · ${item.reviews} отзывов`], ["Стоимость от", item => money(item.price)], ["Срок", item => item.time], ["Рубрика", item => item.category], ["Описание", item => item.description]]
    : [["Рубрика", item => item.category], ["Бюджет", item => item.budget], ["Срок", item => item.deadline], ["Отклики", item => `${item.responses} специалистов`], ["Средняя цена", item => item.average], ["Просмотр заказчиком", item => item.viewed ? "Просмотрено" : "Ещё не просмотрено"]];
  $("#compareTotal").textContent = `· ${items.length}`;
  $("#compareTable").innerHTML = `<table class="compare-table"><thead><tr><th>Параметр</th>${items.map(item => `<th>${escapeHtml(item.title)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label, value]) => `<tr><th>${escapeHtml(label)}</th>${items.map(item => `<td>${escapeHtml(value(item))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  $("#comparePanel").classList.add("is-open");
  $("#comparePanel").setAttribute("aria-hidden", "false");
  $("#compareBackdrop").classList.add("is-open");
  document.body.classList.add("has-overlay");
}

function closeCompare() {
  $("#comparePanel").classList.remove("is-open");
  $("#comparePanel").setAttribute("aria-hidden", "true");
  $("#compareBackdrop").classList.remove("is-open");
  if (!$("#serviceDrawer").classList.contains("is-open") && !$("#appModal").classList.contains("is-open")) document.body.classList.remove("has-overlay");
}

function initTheme() {
  const savedTheme = localStorage.getItem("lanceflow-theme");
  if (savedTheme === "dark" || (!savedTheme && matchMedia("(prefers-color-scheme: dark)").matches)) document.documentElement.dataset.theme = "dark";
  $(".theme-toggle").setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
}

function readPioneerRemaining(value) {
  const result = Array.isArray(value) ? value[0] : value;
  const count = result && typeof result === "object"
    ? result.remaining ?? result.pioneer_remaining
    : result;
  if (count === null || count === undefined || count === "") return null;
  const remaining = Number(count);
  return Number.isInteger(remaining) && remaining >= 0 && remaining <= 100 ? remaining : null;
}

function setPioneerRemaining(remaining) {
  pioneerRemainingRequestId += 1;
  pioneerRemaining = remaining;
  $("#pioneer-remaining-count").textContent = String(remaining);
  $("#pioneer-remaining-label").hidden = remaining === 0;
  $("#pioneer-full-message").hidden = remaining !== 0;
  const claimed = 100 - remaining;
  const progress = $(".pioneer-progress span");
  progress.style.width = `${claimed}%`;
  $(".pioneer-progress").setAttribute("aria-label", `Занято ${claimed} из 100 мест`);
  initReservation();
}

async function refreshPioneerRemaining() {
  const sb = getSupabaseClient();
  if (!sb) return null;
  const requestId = ++pioneerRemainingRequestId;
  try {
    const { data, error } = await sb.rpc("get_pioneer_remaining");
    if (error) throw error;
    if (requestId !== pioneerRemainingRequestId) return pioneerRemaining;
    const remaining = readPioneerRemaining(data);
    if (remaining === null) throw new Error("Supabase returned an invalid Pioneer remaining count.");
    setPioneerRemaining(remaining);
    return remaining;
  } catch (error) {
    if (requestId === pioneerRemainingRequestId) {
      reportSupabaseError("Pioneer count load", error, "Не удалось обновить число мест Первопроходца.");
    }
    return null;
  }
}

function initReservation() {
  const claimed = isPioneer();
  const full = pioneerRemaining === 0;
  $$("[data-pioneer-claim]").forEach(button => {
    if (!button.dataset.pioneerDefaultLabel) button.dataset.pioneerDefaultLabel = button.textContent.trim();
    button.disabled = pioneerClaimPending || claimed || full;
    button.textContent = pioneerClaimPending
      ? "Бронируем место…"
      : claimed
      ? "✓ Статус Первопроходца активен"
      : full
      ? "Все 100 мест заняты"
      : button.dataset.pioneerDefaultLabel;
  });
}

async function handleClaimPioneer() {
  closeModal();
  if (!isAuthenticated()) {
    openAuthModal("signin", "Войдите или зарегистрируйтесь, чтобы забронировать место Первопроходца (0% комиссии навсегда)");
    return;
  }
  if (isPioneer()) {
    initReservation();
    return;
  }
  if (pioneerRemaining === 0) {
    initReservation();
    notify("Все 100 мест Первопроходца уже заняты.");
    return;
  }
  const sb = getSupabaseClient();
  if (!sb) {
    notify("Бронирование статуса Первопроходца временно недоступно: нет подключения к Supabase.");
    return;
  }
  if (pioneerClaimPending) return;

  pioneerClaimPending = true;
  initReservation();
  try {
    const { data, error } = await sb.rpc("claim_pioneer_status");
    if (error) throw error;
    const result = Array.isArray(data) ? data[0] : data;
    const remaining = readPioneerRemaining(result);
    if (result?.ok !== true) {
      if (remaining !== null) setPioneerRemaining(remaining);
      else await refreshPioneerRemaining();
      notify(result?.message || (pioneerRemaining === 0
        ? "Все 100 мест Первопроходца уже заняты."
        : "Не удалось забронировать место Первопроходца. Попробуйте ещё раз."));
      return;
    }

    state.profile.isPioneer = true;
    saveData();
    if (remaining !== null) setPioneerRemaining(remaining);
    else await refreshPioneerRemaining();
    updateCommissionDisplays();
    renderAchievements();
    checkAchievements();
    notify("Поздравляем! Статус Первопроходца активирован — комиссия 0% навсегда.", true);
  } catch (error) {
    reportSupabaseError("Pioneer claim", error, "Не удалось забронировать место Первопроходца. Попробуйте ещё раз.");
  } finally {
    pioneerClaimPending = false;
    initReservation();
  }
}

function initializeExperienceAwards() {
  if (services.some(service => service.custom)) awardExperience("seller", 100, "first-service");
  if (orders.some(order => order.custom)) awardExperience("buyer", 100, "first-order");
  state.deals.forEach(deal => {
    if (deal.stage === 3) awardExperience(deal.role || "buyer", 250, `deal-completed:${deal.id}`);
    if (deal.review) awardExperience(deal.role || "buyer", 100, `deal-review:${deal.id}`);
  });
}

resetMonthlyQuotaIfNeeded();
initializeExperienceAwards();
renderMarket();
initTheme();
initReservation();
renderProfileAvatar($(".avatar"));
renderNotifications();
$$(".role-button").forEach(button => button.classList.toggle("is-active", button.dataset.role === state.role));
checkAchievements();

document.addEventListener("click", event => {
  const quickCategoryToggle = event.target.closest("#categoryQuickButton");
  if (quickCategoryToggle) {
    const menu = $("#headerCategoryOptions");
    menu.hidden = !menu.hidden;
    quickCategoryToggle.setAttribute("aria-expanded", String(!menu.hidden));
    return;
  }
  const quickCategoryOption = event.target.closest("[data-quick-category]");
  if (quickCategoryOption) {
    state.category = quickCategoryOption.dataset.quickCategory;
    $("#headerCategoryOptions").hidden = true;
    $("#categoryQuickButton").setAttribute("aria-expanded", "false");
    renderMarket();
    return;
  }
  if (!event.target.closest(".category-quick-filter")) {
    $("#headerCategoryOptions").hidden = true;
    $("#categoryQuickButton").setAttribute("aria-expanded", "false");
  }
  const pioneerClaimButton = event.target.closest("[data-pioneer-claim]");
  if (pioneerClaimButton) {
    if (pioneerClaimButton.matches("[data-onboarding-reserve]")) completeOnboarding();
    void handleClaimPioneer();
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) return setView(viewButton.dataset.view);
  const mobileButton = event.target.closest("[data-mobile]");
  if (mobileButton) {
    if (mobileButton.dataset.mobile === "services" || mobileButton.dataset.mobile === "orders") return setView(mobileButton.dataset.mobile);
    if (mobileButton.dataset.mobile === "profile") return openProfile();
    if (mobileButton.dataset.mobile === "create") return openCreateChooser();
  }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    state.category = categoryButton.dataset.category;
    renderMarket();
  }
  const serviceCardElement = event.target.closest("[data-service]");
  if (serviceCardElement && !event.target.closest("button, input")) {
    const service = services.find(item => item.id === serviceCardElement.dataset.service);
    if (service) openService(service);
  }
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) toggleFavorite("service", saveButton.dataset.save);
  const saveOrderButton = event.target.closest("[data-save-order]");
  if (saveOrderButton) toggleFavorite("order", saveOrderButton.dataset.saveOrder);
  const publicProfileButton = event.target.closest("[data-public-profile]");
  if (publicProfileButton) openPublicProfile(publicProfileButton.dataset.publicProfile);
  const respondReviewButton = event.target.closest("[data-respond-review]");
  if (respondReviewButton) {
    const target = findReviewTarget(respondReviewButton.dataset.respondReview);
    if (target && isServiceOwner(target.service)) openReviewResponseForm(target.service, target.review);
  }
  const appealReviewButton = event.target.closest("[data-appeal-review]");
  if (appealReviewButton && !appealReviewButton.disabled) {
    const target = findReviewTarget(appealReviewButton.dataset.appealReview);
    if (target && isServiceOwner(target.service)) openReviewAppealForm(target.service, target.review);
  }
  if (event.target.closest("#profileAvatarButton")) $("#profileAvatarFile").click();
  const compareInput = event.target.closest("[data-compare]");
  if (compareInput) setCompare(compareInput.dataset.compare, compareInput.checked);
  const applyButton = event.target.closest("[data-apply]");
  if (applyButton) {
    const order = orders.find(item => item.id === applyButton.dataset.apply);
    if (order) openProposal(order);
  }
  const orderDetailsButton = event.target.closest("[data-order-details]");
  if (orderDetailsButton) {
    const order = orders.find(item => item.id === orderDetailsButton.dataset.orderDetails);
    if (order) openOrderDetails(order);
  }
  const clickedOrderCard = event.target.closest(".order-card");
  if (clickedOrderCard && !event.target.closest("button, input, select, textarea, a, label")) {
    const order = orders.find(item => item.id === clickedOrderCard.dataset.order);
    if (order) openOrderDetails(order);
  }
  const switchRoleForProposal = event.target.closest("[data-switch-role-proposal]");
  if (switchRoleForProposal) {
    if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы откликнуться на заказ.")) return;
    const order = orders.find(item => item.id === switchRoleForProposal.dataset.switchRoleProposal);
    state.role = "freelancer";
    $$(".role-button").forEach(button => button.classList.toggle("is-active", button.dataset.role === "freelancer"));
    saveData();
    if (order) openProposal(order);
  }
  const createType = event.target.closest("[data-create-type]");
  if (createType) {
    if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы размещать заказы и услуги.")) return;
    if (createType.dataset.createType === "order") {
      Object.assign(orderDraft, { step: 1, category: "", requirements: [], title: "", budget: "", deadline: "", description: "", paymentScheme: paymentSchemes[0] });
      renderOrderWizard();
    } else openServiceForm();
  }
  if (event.target.closest("[data-open-welcome]")) openWelcomeTour();
  if (event.target.closest("[data-open-beta]")) return openBetaModal();
  if (event.target.closest("[data-open-faq]")) openFaqModal();
  if (event.target.closest("[data-open-feedback]")) openFeedbackModal();
  if (event.target.closest("[data-onboarding-start]")) completeOnboarding();
  if (event.target.closest("[data-open-auth]")) {
    if (isAuthenticated()) openProfile();
    else openAuthModal();
  }
  const authModeButton = event.target.closest("[data-auth-mode]");
  if (authModeButton && authModeButton.closest(".auth-mode-switch")) openAuthModal(authModeButton.dataset.authMode);
  if (event.target.closest("#signOutButton")) void signOutSupabase();
  if (event.target.closest("#googleSignIn")) notify("Вход через Google пока не настроен. Используйте email и пароль.");
  const chatTemplate = event.target.closest("[data-chat-template]");
  if (chatTemplate) {
    const messageInput = $('#chatMessageForm input[name="message"]');
    if (messageInput) {
      messageInput.value = [messageInput.value.trim(), chatTemplate.dataset.chatTemplate].filter(Boolean).join(" ");
      messageInput.focus();
    }
  }
  if (event.target.closest("#copyDealTerms") && state.activeDeal) {
    const deal = state.activeDeal;
    const terms = [
      `Сделка: ${deal.title}`,
      `Сумма: ${money(deal.amount)}`,
      `Срок: ${deal.deadline}`,
      `Схема оплаты: ${deal.paymentScheme || paymentSchemes[0]}`
    ].join("\n");
    copyTextToClipboard(terms, "Условия сделки скопированы");
  }
  if (event.target.closest("[data-copy-service-link]") && state.activeService) {
    const serviceUrl = new URL(location.href);
    serviceUrl.hash = "";
    serviceUrl.searchParams.set("service", state.activeService.id);
    copyTextToClipboard(serviceUrl.toString(), "Ссылка на услугу скопирована");
  }
  const deleteServiceButton = event.target.closest("[data-delete-service]");
  if (deleteServiceButton) deleteCustomListing("service", deleteServiceButton.dataset.deleteService);
  const deleteOrderButton = event.target.closest("[data-delete-order]");
  if (deleteOrderButton) deleteCustomListing("order", deleteOrderButton.dataset.deleteOrder);
  if (event.target.closest("[data-wizard-back]")) {
    orderDraft.step = Math.max(1, orderDraft.step - 1);
    renderOrderWizard();
  }
  if (event.target.closest("[data-wizard-next]")) {
    if (orderDraft.step === 1) {
      orderDraft.category = $('select[name="orderCategory"]')?.value || "";
      if (!orderDraft.category) return notify("Сначала выберите рубрику.");
      orderDraft.step = 2;
    } else if (orderDraft.step === 2) {
      orderDraft.requirements = $$('input[name="requirement"]:checked').map(input => input.value);
      orderDraft.step = 3;
      orderDraft.description = generatedBrief();
    }
    renderOrderWizard();
  }
  if (event.target.closest("#profileButton")) openProfile();
  const profileTab = event.target.closest("[data-profile-tab]");
  if (profileTab) renderProfileTab(profileTab.dataset.profileTab);
  const notificationButton = event.target.closest("#notificationToggle");
  if (notificationButton) {
    const popover = $("#notificationPopover");
    popover.hidden = !popover.hidden;
    notificationButton.setAttribute("aria-expanded", String(!popover.hidden));
    if (!popover.hidden) renderNotifications();
  }
  const notificationItem = event.target.closest("[data-notification]");
  if (notificationItem) {
    const notification = state.notifications.find(item => item.id === notificationItem.dataset.notification);
    if (notification) {
      notification.read = true;
      saveData();
      renderNotifications();
      $("#notificationPopover").hidden = true;
      $("#notificationToggle").setAttribute("aria-expanded", "false");
      if (notification.relatedType === "deal") openDealChat(notification.relatedId);
      if (notification.relatedType === "order") {
        closeModal();
        setView("orders");
        const order = orders.find(item => item.id === notification.relatedId);
        if (order) openOrderDetails(order);
      }
      if (notification.relatedType === "service") {
        closeModal();
        const service = services.find(item => item.id === notification.relatedId);
        if (service) openService(service);
      }
    }
  }
  if (event.target.closest("#readAllNotifications")) {
    state.notifications.forEach(item => { item.read = true; });
    saveData();
    renderNotifications();
  }
  if (event.target.closest("#headerCreate")) openCreateChooser();
  if (event.target.closest("[data-compare-open]")) openCompare();
  if (event.target.closest("#heroSearchButton")) updateQuery($("#heroSearch").value);
  const quickTag = event.target.closest("[data-query]");
  if (quickTag) {
    updateQuery(quickTag.dataset.query);
    $("#market").scrollIntoView({ behavior: "smooth" });
  }
  if (event.target.closest(".theme-toggle")) {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("lanceflow-theme", dark ? "dark" : "light");
    $(".theme-toggle").setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
  }
  if (event.target.closest(".role-button")) {
    const button = event.target.closest(".role-button");
    state.role = button.dataset.role;
    $$(".role-button").forEach(item => item.classList.toggle("is-active", item === button));
    saveData();
    notify(button.dataset.role === "customer" ? "Режим заказчика выбран." : "Режим исполнителя выбран.", true);
  }
  if (event.target.closest(".profile-button")) openProfile();
  if (event.target.closest("#closeAppModal") || event.target.id === "appModalBackdrop") closeModal();
  if (event.target.closest("#closeDrawer") || event.target.id === "drawerBackdrop") closeDrawer();
  if (event.target.closest("#closeCompare") || event.target.id === "compareBackdrop") closeCompare();
  if (event.target.closest("#mobileCompare")) openCompare();
  if (event.target.closest("#openSelectionCompare")) openCompare();
  if (event.target.closest("#clearSelection")) {
    state.selected.clear();
    updateCompareCount();
    renderMarket();
  }
  if (event.target.closest("#clearCompare")) {
    state.selected.clear();
    updateCompareCount();
    closeCompare();
    renderMarket();
  }
  if (event.target.closest("#resetFilters")) {
    state.category = "Все рубрики";
    updateQuery("");
  }
  if (event.target.closest("#browseMore")) notify("Вы посмотрели все актуальные предложения.");
  if (event.target.closest("#orderService") && state.activeService) {
    if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы заказать услугу.")) return;
    const selectedOptions = (state.activeService.options || defaultServiceOptions).filter(option => $(`[data-option="${CSS.escape(option.id)}"]`)?.checked);
    const percent = selectedOptions.filter(option => option.kind === "percent").reduce((total, option) => total + Number(option.value), 0);
    const fixed = selectedOptions.filter(option => option.kind !== "percent").reduce((total, option) => total + Number(option.value), 0);
    const amount = Math.round(Number(state.activeService.price) * (1 + percent / 100)) + fixed;
    const service = state.activeService;
    closeDrawer();
    createDeal({
      type: "service",
      targetId: service.id,
      title: service.title,
      amount,
      deadline: $("#calcTime")?.textContent || service.time,
      partner: service.seller,
      role: state.role === "freelancer" ? "seller" : "buyer",
      buyerId: state.role === "customer" ? state.profile.id : "",
      sellerId: state.role === "freelancer" ? state.profile.id : service.userId || ""
    });
  }
  const openDealButton = event.target.closest("[data-open-deal]");
  if (openDealButton) openDealChat(openDealButton.dataset.openDeal);
  const acceptButton = event.target.closest("[data-accept-proposal]");
  if (acceptButton) {
    if (!requireAuthentication("Войдите или зарегистрируйтесь, чтобы начать сделку.")) return;
    const [orderId, proposalId] = acceptButton.dataset.acceptProposal.split(":");
    const order = orders.find(item => item.id === orderId);
    const proposal = order?.proposals?.find(item => item.id === proposalId);
    if (order && proposal && !proposal.accepted) {
      const isOrderAuthor = Boolean(order.userId && order.userId === state.profile.id) || Boolean(order.custom && !order.isDb);
      if (!isOrderAuthor) return notify("Только автор заказа может выбрать исполнителя.");
      proposal.accepted = true;
      const partner = proposal.freelancer || state.profile.name;
      closeDrawer();
      createDeal({
        type: "order",
        targetId: order.id,
        title: order.title,
        amount: proposal.price,
        deadline: proposal.deadline,
        partner,
        role: "buyer",
        paymentScheme: order.paymentScheme,
        buyerId: order.userId || state.profile.id,
        sellerId: proposal.userId || ""
      });
      void updateSupabaseOrderProposals(order);
      saveData();
      if ($("#appModal").classList.contains("is-open")) renderProfileTab("listings");
    }
  }
  const openServiceButton = event.target.closest("[data-open-service], [data-public-service]");
  if (openServiceButton) {
    const id = openServiceButton.dataset.openService || openServiceButton.dataset.publicService;
    const service = services.find(item => item.id === id);
    if (service) {
      closeModal();
      openService(service);
    }
  }
  const openOrderButton = event.target.closest("[data-open-order]");
  if (openOrderButton) {
    const order = orders.find(item => item.id === openOrderButton.dataset.openOrder);
    if (order) {
      closeModal();
      state.query = "";
      $("#headerSearch").value = "";
      $("#heroSearch").value = "";
      setView("orders");
      openOrderDetails(order);
    }
  }
  const moderationButton = event.target.closest("[data-moderate-review]");
  if (moderationButton) {
    if (state.profile.role !== "admin") return notify("Недостаточно прав для модерации отзывов.");
    const target = findReviewTarget(moderationButton.dataset.moderateReview);
    if (!target || target.review.status !== "appealed") return notify("Этот отзыв уже обработан.");
    const decision = moderationButton.dataset.moderationDecision;
    if (decision !== "hide" && decision !== "reject") return notify("Неизвестное решение модерации.");
    target.review.status = decision === "hide" ? "hidden" : "published";
    target.review.moderationDecision = decision;
    target.review.moderatedAt = new Date().toISOString();
    if (decision === "reject") {
      delete target.review.appealReason;
      delete target.review.appealedAt;
    }
    recalculateServiceRating(target.service);
    saveData();
    void updateSupabaseServiceReviews(target.service).then(synced => {
      addNotification(
        "Решение арбитража",
        `Жалоба на отзыв об услуге «${target.service.title}» ${decision === "hide" ? "удовлетворена" : "отклонена"}.`,
        "service",
        target.service.id
      );
      renderMarket();
      renderProfileTab("admin");
      notify(synced ? "Решение модерации сохранено." : "Решение сохранено локально; облачная синхронизация не выполнена.", synced);
    });
  }
  if (event.target.closest("#exportBackup")) exportBackup();
  if (event.target.closest("#proposalTemplate")) {
    const textarea = $('#proposalForm textarea[name="message"]');
    textarea.value = `Здравствуйте! Ознакомился с задачей «${orders.find(item => item.id === $("#proposalForm").dataset.orderId)?.title || ""}». Предлагаю такой план работы: уточнить детали, согласовать этапы и подготовить результат в срок. Готов ответить на вопросы и показать релевантные примеры.`;
  }
  if (event.target.closest("#advanceDeal") && state.activeDeal) advanceDeal(state.activeDeal);
  if (event.target.closest("#requestArbitration") && state.activeDeal) {
    const deal = state.activeDeal;
    state.messages[deal.id].push({ id: makeId("message"), author: "system", text: "Запрошен арбитраж. Служба поддержки рассмотрит переписку и условия сделки.", createdAt: new Date().toISOString() });
    saveData();
    addNotification("Запрос арбитража", `По сделке «${deal.title}» запрошена помощь поддержки.`, "deal", deal.id);
    notify("Запрос арбитража зарегистрирован.", true);
    openDealChat(deal.id);
  }
});

document.addEventListener("submit", async event => {
  const form = event.target;
  if (["servicePublishForm", "orderPublishForm", "proposalForm", "chatMessageForm", "reviewResponseForm", "profileForm", "dealPaymentForm", "resultLinkForm", "reviewForm"].includes(form.id) &&
      !requireAuthentication("Войдите или зарегистрируйтесь, чтобы выполнить это действие.")) {
    event.preventDefault();
    return;
  }
  if (form.id === "servicePublishForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const options = [1, 2, 3].map(index => ({
      id: makeId("option"),
      label: String(formData.get(`optionTitle${index}`) || "").trim(),
      value: Math.max(0, Number(formData.get(`optionPrice${index}`)) || 0),
      kind: "fixed"
    })).filter(option => option.label).slice(0, 3);
    const title = String(formData.get("title")).trim();
    const category = String(formData.get("category"));
    const service = {
      id: makeId("service"),
      custom: true,
      category,
      label: category,
      title,
      seller: state.profile.name || "Мой профиль",
      initials: (state.profile.name || "М").slice(0, 1).toUpperCase(),
      color: "#4f46e5",
      level: "Новый специалист",
      rating: "5.0",
      reviews: 0,
      price: Math.max(1, Number(formData.get("price"))),
      time: String(formData.get("time")).trim(),
      gradient: "linear-gradient(135deg,#6366f1,#22d3ee)",
      style: "brand",
      description: String(formData.get("description")).trim(),
      options
    };
    const cloudService = await insertSupabaseListing("services", {
      user_id: state.profile.id,
      seller_name: state.profile.name || "Специалист",
      category: service.category,
      title: service.title,
      price: service.price,
      time: service.time,
      description: service.description,
      options: service.options
    }, mapSupabaseService);
    if (cloudService) {
      cloudService.custom = true;
      services.unshift(cloudService);
      await loadSupabaseListings();
    } else {
      service.userId = state.profile.id || "";
      services.unshift(service);
    }
    if (services.filter(item => item.custom).length === 1) awardExperience("seller", 100, "first-service");
    saveData();
    closeModal();
    state.view = "services";
    state.category = "Все рубрики";
    state.query = "";
    $("#headerSearch").value = "";
    $("#heroSearch").value = "";
    $$(".nav-tab").forEach(button => button.classList.toggle("is-active", button.dataset.view === "services"));
    renderMarket();
    addNotification("Услуга опубликована", `«${service.title}» появилась в каталоге.`);
    $("#market").scrollIntoView({ behavior: "smooth" });
    if (cloudService) notify("Услуга опубликована и синхронизирована с облаком.", true);
    else if (!state.session?.user) notify("Услуга опубликована и сохранена на этом устройстве.", true);
  } else if (form.id === "orderPublishForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const enteredBudget = String(formData.get("budget")).trim();
    const numericBudget = enteredBudget.replace(/\s+/g, "").replace(",", ".");
    const order = {
      id: makeId("order"),
      custom: true,
      category: orderDraft.category,
      title: String(formData.get("title")).trim(),
      description: String(formData.get("description")).trim(),
      budget: /^\d+(?:\.\d+)?$/.test(numericBudget) ? money(Number(numericBudget)) : enteredBudget,
      deadline: String(formData.get("deadline")).trim(),
      paymentScheme: String(formData.get("paymentScheme") || paymentSchemes[0]),
      buyerExp: Number(state.profile.buyerExp) || 0,
      buyerName: state.profile.name || "Заказчик",
      buyerRating: "5.0",
      responses: 0,
      average: "—",
      baseResponses: 0,
      baseAverage: 0,
      proposalPrices: [],
      proposals: [],
      viewed: false,
      badge: "Новый проект"
    };
    const cloudOrder = await insertSupabaseListing("orders", {
      user_id: state.profile.id,
      buyer_name: order.buyerName,
      buyer_rating: order.buyerRating,
      category: order.category,
      title: order.title,
      description: order.description,
      budget: order.budget,
      deadline: order.deadline,
      payment_scheme: order.paymentScheme,
      buyer_exp: order.buyerExp,
      proposals: order.proposals
    }, mapSupabaseOrder);
    if (cloudOrder) {
      cloudOrder.custom = true;
      orders.unshift(cloudOrder);
      await loadSupabaseListings();
    } else {
      order.userId = state.profile.id || "";
      orders.unshift(order);
    }
    if (orders.filter(item => item.custom).length === 1) awardExperience("buyer", 100, "first-order");
    saveData();
    closeModal();
    state.view = "orders";
    state.category = "Все рубрики";
    state.query = "";
    $("#headerSearch").value = "";
    $("#heroSearch").value = "";
    $$(".nav-tab").forEach(button => button.classList.toggle("is-active", button.dataset.view === "orders"));
    renderMarket();
    addNotification("Заказ опубликован", `«${order.title}» опубликован и доступен исполнителям.`, "order", order.id);
    $("#market").scrollIntoView({ behavior: "smooth" });
    if (cloudOrder) notify("Заказ опубликован и синхронизирован с облаком.", true);
    else if (!state.session?.user) notify("Заказ опубликован и сохранён на этом устройстве.", true);
  } else if (form.id === "profileForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const portfolioInput = String(formData.get("portfolioUrl") || "").trim();
    const portfolioUrl = portfolioInput ? safeHttpUrl(portfolioInput) : "";
    if (portfolioInput && !portfolioUrl) return notify("Ссылка на портфолио должна начинаться с http:// или https://.");
    const previousName = state.profile.name;
    const nextName = String(formData.get("name")).trim();
    state.profile = {
      ...state.profile,
      name: nextName,
      avatarColor: safeAvatarColor(),
      city: String(formData.get("city")).trim(),
      specialization: String(formData.get("specialization")).trim(),
      about: String(formData.get("about")).trim(),
      portfolioUrl,
      contact: String(formData.get("contact") || "").trim()
    };
    if (previousName !== nextName) {
      services.filter(service => service.custom && service.seller === previousName).forEach(service => {
        service.seller = nextName;
        service.initials = nextName.slice(0, 1).toUpperCase();
      });
    }
    saveData();
    renderProfileAvatar($(".avatar"));
    renderProfileAvatar($("#profileLargeAvatar"));
    checkAchievements();
    renderExperiencePanel();
    renderAchievements();
    renderMarket();
    const profileSynced = await upsertSupabaseProfile();
    if (profileSynced) notify(state.session?.user ? "Профиль сохранён и синхронизирован." : "Профиль сохранён на этом устройстве.", true);
  } else if (form.id === "reviewResponseForm") {
    event.preventDefault();
    const target = findReviewTarget(form.dataset.reviewTarget);
    if (!target || target.service.seller !== state.profile.name) return notify("Не удалось найти ваш отзыв для ответа.");
    target.review.response = {
      author: state.profile.name,
      text: String(new FormData(form).get("response")).trim(),
      createdAt: new Date().toISOString()
    };
    saveData();
    const reviewSynced = await updateSupabaseServiceReviews(target.service);
    const returnView = state.reviewReturnView;
    state.reviewReturnView = null;
    closeModal();
    refreshReviewViews(target.service, returnView);
    notify(reviewSynced ? "Ответ опубликован." : "Ответ сохранён локально; облачная синхронизация не выполнена.", reviewSynced);
  } else if (form.id === "reviewAppealForm") {
    event.preventDefault();
    const target = findReviewTarget(form.dataset.reviewTarget);
    if (!target || target.review.status === "appealed") return notify("Эта жалоба уже находится на проверке.");
    const reason = String(new FormData(form).get("reason") || "");
    if (!["Выход за рамки ТЗ", "Спам/оскорбления", "Отказ без аргументов"].includes(reason)) return notify("Выберите причину жалобы.");
    target.review.status = "appealed";
    target.review.appealReason = reason;
    target.review.appealedAt = new Date().toISOString();
    recalculateServiceRating(target.service);
    saveData();
    const reviewSynced = await updateSupabaseServiceReviews(target.service);
    addNotification("Отзыв передан на проверку", `Отзыв об услуге «${target.service.title}» временно исключён из рейтинга.`, "service", target.service.id);
    const returnView = state.reviewReturnView;
    state.reviewReturnView = null;
    closeModal();
    refreshReviewViews(target.service, returnView);
    notify(reviewSynced ? "Жалоба отправлена. Отзыв не влияет на рейтинг до проверки." : "Жалоба сохранена локально; облачная синхронизация не выполнена.", reviewSynced);
  } else if (form.id === "authForm") {
    event.preventDefault();
    const sb = getSupabaseClient();
    if (!sb) return notify(`${window.sbConfigError || "Supabase пока не подключён."} Данные приложения остаются локальными.`);
    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const isSignup = form.dataset.authMode === "signup";
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    state.authBusy = true;
    try {
      const { data, error } = isSignup
        ? await sb.auth.signUp({ email, password })
        : await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      closeModal();
      if (isSignup && !data.session) notify("Аккаунт создан. Проверьте почту и подтвердите адрес для входа.", true);
      else notify(isSignup ? "Аккаунт создан и выполнен вход." : "Вход выполнен.", true);
    } catch (error) {
      console.error("Supabase authentication failed:", error);
      const message = String(error.message || "").toLowerCase();
      if (message.includes("invalid login credentials")) notify("Неверный email или пароль.");
      else if (message.includes("already registered") || message.includes("user already registered")) notify("Этот email уже зарегистрирован. Выберите «Войти».");
      else if (message.includes("password") && message.includes("least")) notify("Пароль должен содержать не менее 8 символов.");
      else notify("Не удалось выполнить вход. Проверьте email, пароль и настройки Supabase.");
    } finally {
      state.authBusy = false;
      if (submitButton?.isConnected) submitButton.disabled = false;
    }
  } else if (form.id === "feedbackForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const feedbackRow = {
      user_id: state.profile.id || null,
      user_email: String(formData.get("email") || state.profile.email || "Гость").trim(),
      type: String(formData.get("type")),
      message: String(formData.get("message")).trim()
    };
    try {
      const savedFeedback = JSON.parse(localStorage.getItem("lanceflow-feedback") || "[]");
      if (!Array.isArray(savedFeedback)) throw new TypeError("Stored beta feedback is not an array.");
      savedFeedback.unshift({
        type: feedbackRow.type,
        message: feedbackRow.message,
        email: String(formData.get("email") || "").trim(),
        createdAt: new Date().toISOString()
      });
      localStorage.setItem("lanceflow-feedback", JSON.stringify(savedFeedback.slice(0, 30)));
    } catch (error) {
      console.error("Could not save LanceFlow beta feedback:", error);
      notify("Не удалось сохранить отзыв. Проверьте свободное место в браузере.");
      return;
    }
    const sb = getSupabaseClient();
    if (sb) {
      try {
        const { error } = await window.sb.from("feedback").insert(feedbackRow);
        if (error) throw error;
      } catch (error) {
        reportSupabaseError("feedback submission", error, "Идея сохранена на этом устройстве, но не отправлена на сервер.");
        closeModal();
        return;
    }
    }
    closeModal();
    notify(sb ? "Идея отправлена. Спасибо за обратную связь!" : "Отзыв сохранён на этом устройстве.", true);
  } else if (form.id === "proposalForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const order = orders.find(item => item.id === form.dataset.orderId);
    if (!order) return notify("Заказ не найден. Обновите список.");
    const isOrderAuthor = Boolean(order.userId && order.userId === state.profile.id) || Boolean(order.custom && !order.isDb);
    if (isOrderAuthor) return notify("Нельзя откликнуться на собственный заказ.");
    if (state.role !== "freelancer") return notify("Переключитесь в режим Исполнителя, чтобы отправить отклик.");
    if (order.proposals?.some(proposal => proposal.userId && proposal.userId === state.profile.id)) {
      closeDrawer();
      return notify("Вы уже откликнулись на этот заказ.");
    }
    resetMonthlyQuotaIfNeeded();
    if (getProposalQuota().remaining === 0) {
      closeDrawer();
      return notify("Месячный лимит бесплатных откликов исчерпан. Повышайте уровень исполнителя.");
    }
    const price = Math.max(1, Number(formData.get("price")));
    const proposal = {
      id: makeId("proposal"),
      freelancer: state.profile.name || "Исполнитель",
      userId: state.profile.id || "",
      price,
      deadline: String(formData.get("deadline")).trim(),
      message: String(formData.get("message")).trim(),
      isPrivate: Boolean(formData.get("isPrivate")),
      createdAt: new Date().toISOString(),
      accepted: false
    };
    order.proposals = Array.isArray(order.proposals) ? order.proposals : [];
    order.proposalPrices = Array.isArray(order.proposalPrices) ? order.proposalPrices : [];
    order.proposals.push(proposal);
    order.proposalPrices.push(price);
    order.responses = (Number(order.baseResponses) || 0) + order.proposalPrices.length;
    const sum = (Number(order.baseAverage) || 0) * (Number(order.baseResponses) || 0) + order.proposalPrices.reduce((total, item) => total + Number(item), 0);
    order.average = order.responses ? money(Math.round(sum / order.responses)) : "—";
    state.profile.monthlyProposalsUsed = (Number(state.profile.monthlyProposalsUsed) || 0) + 1;
    state.profile.proposalUsageMonth = new Date().toISOString().slice(0, 7);
    saveData();
    const proposalsSynced = await updateSupabaseOrderProposals(order);
    const profileSynced = await upsertSupabaseProfile({ monthly_proposals_used: state.profile.monthlyProposalsUsed });
    closeDrawer();
    renderMarket();
    addNotification("Новый отклик", `${proposal.freelancer} предложил ${money(price)} для заказа «${order.title}».`, "order", order.id);
    if (proposalsSynced && profileSynced) notify("Предложение отправлено. Счётчик и средняя цена обновлены.", true);
  } else if (form.id === "dealPaymentForm") {
    event.preventDefault();
    const deal = state.activeDeal;
    if (!deal) return;
    deal.paymentScheme = String(new FormData(form).get("paymentScheme") || paymentSchemes[0]);
    state.messages[deal.id].push({ id: makeId("message"), author: "system", text: `Схема оплаты согласована: ${deal.paymentScheme}.`, createdAt: new Date().toISOString() });
    saveData();
    const dealSynced = await updateSupabaseDeal(deal);
    if (dealSynced) notify("Схема оплаты обновлена.", true);
    openDealChat(deal.id);
  } else if (form.id === "resultLinkForm") {
    event.preventDefault();
    const formData = new FormData(form);
    const url = String(formData.get("resultUrl")).trim();
    if (!/^https?:\/\//i.test(url)) return notify("Добавьте ссылку, начинающуюся с http:// или https://.");
    const deal = state.activeDeal;
    if (!deal) return;
    deal.resultUrl = url;
    deal.stage = 2;
    state.messages[deal.id].push({ id: makeId("message"), author: "me", text: `Результат готов к проверке: ${url}`, createdAt: new Date().toISOString() });
    saveData();
    await updateSupabaseDeal(deal);
    addNotification("Результат на проверке", `По сделке «${deal.title}» прикреплена ссылка на результат.`, "deal", deal.id);
    openDealChat(deal.id);
  } else if (form.id === "chatMessageForm") {
    event.preventDefault();
    const message = String(new FormData(form).get("message") || "").trim();
    const deal = state.activeDeal;
    if (!message || !deal) return;
    const newMessage = { id: makeId("message"), author: "me", text: message, createdAt: new Date().toISOString() };
    state.messages[deal.id].push(newMessage);
    saveData();
    await insertSupabaseMessage(deal, newMessage);
    openDealChat(deal.id);
  } else if (form.id === "reviewForm") {
    event.preventDefault();
    const data = new FormData(form);
    if (state.activeDeal) await saveReview(state.activeDeal, data.get("rating"), String(data.get("text")).trim());
  }
});

document.addEventListener("change", event => {
  if (event.target.matches('[data-option]')) updateCalculator();
  if (event.target.id === "level2Filter") {
    state.level2Only = event.target.checked;
    renderMarket();
  }
  if (event.target.matches('#orderPublishForm select[name="paymentScheme"]')) orderDraft.paymentScheme = event.target.value;
  if (event.target.id === "importBackup") importBackup(event.target.files[0]);
  if (event.target.id === "profileAvatarFile") {
    const file = event.target.files[0];
    event.target.value = "";
    if (file) uploadProfileAvatar(file);
  }
  if (event.target.id === "profileAvatarColor") {
    updateProfileAvatarColor(event.target);
  }
});
document.addEventListener("input", event => {
  if (event.target.id === "profileAvatarColor") updateProfileAvatarColor(event.target);
});
function updateProfileAvatarColor(input) {
  const previousColor = state.profile.avatarColor;
  state.profile.avatarColor = input.value;
  if (!saveData()) {
    state.profile.avatarColor = previousColor;
    input.value = safeAvatarColor();
  }
  renderProfileAvatar($(".avatar"));
  renderProfileAvatar($("#profileLargeAvatar"));
}
$("#headerSearch").addEventListener("input", event => updateQuery(event.target.value));
document.addEventListener("input", event => {
  if (event.target.matches('#orderPublishForm input[name="title"]')) {
    orderDraft.title = event.target.value;
    const description = $('#orderPublishForm textarea[name="description"]');
    if (description && description.dataset.manual !== "true") {
      orderDraft.description = generatedBrief();
      description.value = orderDraft.description;
    }
  }
  if (event.target.matches('#orderPublishForm textarea[name="description"]')) {
    event.target.dataset.manual = "true";
    orderDraft.description = event.target.value;
  }
});
$("#heroSearch").addEventListener("input", event => {
  state.query = event.target.value;
  $("#headerSearch").value = event.target.value;
  renderMarket();
});
$("#heroSearch").addEventListener("keydown", event => {
  if (event.key === "Enter") updateQuery(event.currentTarget.value);
});
$("#headerSearch").addEventListener("keydown", event => {
  if (event.key === "Enter") $("#market").scrollIntoView({ behavior: "smooth" });
});
document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".order-card")) {
    event.preventDefault();
    const order = orders.find(item => item.id === event.target.dataset.order);
    if (order) openOrderDetails(order);
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#headerSearch").focus();
  }
  if (event.key === "Escape") {
    closeDrawer();
    closeCompare();
    closeModal();
    $("#headerCategoryOptions").hidden = true;
    $("#categoryQuickButton").setAttribute("aria-expanded", "false");
    $("#notificationPopover").hidden = true;
    $("#notificationToggle").setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".notification-wrap")) {
    $("#notificationPopover").hidden = true;
    $("#notificationToggle").setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("lanceflow-supabase-ready", () => { void initializeSupabase(); });
window.addEventListener("lanceflow-supabase-error", () => { void initializeSupabase(); });
void initializeSupabase();

$("#sortButton").addEventListener("click", () => {
  state.sort = state.sort === "popular" ? "price" : "popular";
  if (state.view === "services" && state.sort === "price") services.sort((a, b) => a.price - b.price);
  else if (state.view === "services") services.sort((a, b) => b.reviews - a.reviews);
  else if (state.sort === "price") orders.sort((a, b) => parseInt(a.budget.replace(/\D/g, ""), 10) - parseInt(b.budget.replace(/\D/g, ""), 10));
  else orders.sort((a, b) => b.responses - a.responses);
  $(".filter-button").innerHTML = `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 5h12M5 9h8m-6 4h4"/></svg>${state.sort === "price" ? "Сначала дешевле" : "По популярности"} <span>⌄</span>`;
  renderMarket();
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => console.error("Service worker registration failed:", error));
  });
}

const linkedServiceId = new URLSearchParams(location.search).get("service");
if (linkedServiceId) {
  const linkedService = services.find(service => service.id === linkedServiceId);
  if (linkedService) {
    state.view = "services";
    openService(linkedService);
  } else if (!getSupabaseClient() && !window.sbLoadPending) {
    notify("Услуга по этой ссылке не найдена.");
  }
}
if (localStorage.getItem("lanceflow-onboarded") !== "true") openWelcomeTour();
