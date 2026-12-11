import type {
  DemoAccount,
  ServiceOffer,
  ServiceRequest,
  SpaceResource,
  SpecialistProfile,
  Vacancy,
  VacancySource,
} from "@/types";

// ---------------------------------------------------------------------------
// ДЕМО-ДАННЫЕ. Все имена, организации, источники, ссылки и статусы вымышлены.
// Ни один элемент не является реальной бизнес-метрикой или проверенным фактом.

/** Текущая дата в момент загрузки модуля — база для демо-дат. */
const now = Date.now();
const daysAgo = (n: number): string =>
  new Date(now - n * 24 * 60 * 60 * 1000).toISOString();

export const demoAccounts: DemoAccount[] = [
  {
    id: "acc-01",
    loginHint: "демо: мастер",
    personName: "Анна Кедрова (вымышленное имя)",
    role: "master",
    memberships: [],
  },
  {
    id: "acc-02",
    loginHint: "демо: заказчик",
    personName: "Пётр Зацепин (вымышленное имя)",
    role: "customer",
    memberships: [],
  },
  {
    id: "acc-03",
    loginHint: "демо: работодатель (сотрудник организации)",
    personName: "Марина Коренёва (вымышленное имя)",
    role: "customer",
    memberships: [
      {
        orgId: "org-01",
        orgName: "Демо-организация «Вектор-А» (вымышленная)",
        orgRole: "employer",
      },
    ],
  },
  {
    id: "acc-04",
    loginHint: "демо: владелец ресурсов",
    personName: "Илларион Дубов (вымышленное имя)",
    role: "owner",
    memberships: [
      {
        orgId: "org-02",
        orgName: "Демо-организация «Цех-7» (вымышленная)",
        orgRole: "owner",
      },
    ],
  },
  {
    id: "acc-05",
    loginHint: "демо: администратор (демо-роль)",
    personName: "Демо-администратор (вымышленный)",
    role: "admin",
    memberships: [],
  },
];

export const demoSources: VacancySource[] = [
  {
    id: "src-demo-a",
    displayName: "Демо-источник «Кадры Севера» (вымышленный)",
    accessMethod: "api",
    permissions: { fetch: true, store: true, display: true, attribution: true, redirect: true },
    status: "ACTIVE",
    permissionCheckedAt: daysAgo(3),
    responsible: "Демо-ответственный А. (вымышленный)",
  },
  {
    id: "src-demo-b",
    displayName: "Демо-источник «Городская биржа» (вымышленный)",
    accessMethod: "feed",
    permissions: { fetch: true, store: true, display: false, attribution: true, redirect: false },
    status: "NOT_VERIFIED",
    permissionCheckedAt: daysAgo(120),
    responsible: "Демо-ответственный Б. (вымышленный)",
  },
  {
    id: "src-demo-c",
    displayName: "Демо-источник «Ручная загрузка-1» (вымышленный)",
    accessMethod: "manual_upload",
    permissions: { fetch: true, store: true, display: true, attribution: false, redirect: true },
    status: "PAUSED",
    permissionCheckedAt: daysAgo(30),
    responsible: "Демо-ответственный В. (вымышленный)",
  },
];

export const demoVacancies: Vacancy[] = [
  {
    id: "vac-001",
    title: "Демо-вакансия: слесарь-сборщик",
    description: "Демонстрационное описание. Работодатель указан источником; текст не является реальным предложением о работе.",
    employerName: "Демо-работодатель «Станкострой-Д» (вымышленный)",
    sourceId: "src-demo-a",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgo(4),
    firstFetchedAt: daysAgo(4),
    lastVerifiedAt: daysAgo(1),
    region: "Лесной (демо)",
    employment: "full_time",
    legalBasisNote: "Демо-основание отображения: разрешение источника «получение/хранение/отображение» (вымышленное).",
  },
  {
    id: "vac-002",
    title: "Демо-вакансия: наладчик оборудования",
    description: "Демонстрационное описание для примера фильтрации по региону.",
    employerName: "Демо-работодатель «Вектор-А» (вымышленный)",
    sourceId: "src-demo-a",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgo(6),
    firstFetchedAt: daysAgo(6),
    lastVerifiedAt: daysAgo(2),
    region: "Лесной (демо)",
    employment: "full_time",
    legalBasisNote: "Демо-основание отображения: разрешение источника (вымышленное).",
  },
  {
    id: "vac-003",
    title: "Демо-вакансия: мастер участка",
    description: "Демонстрационное описание с частичной занятостью.",
    employerName: "Демо-работодатель «Цех-7» (вымышленный)",
    sourceId: "src-demo-a",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgo(9),
    firstFetchedAt: daysAgo(9),
    lastVerifiedAt: daysAgo(5),
    region: "Нижняя Тура (демо)",
    employment: "part_time",
    legalBasisNote: "Демо-основание отображения: разрешение источника (вымышленное).",
  },
  {
    id: "vac-004",
    title: "Демо-вакансия: оператор ЧПУ",
    description: "Демонстрационное описание от источника со статусом PAUSED.",
    employerName: "Демо-работодатель «Ротор-М» (вымышленный)",
    sourceId: "src-demo-c",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgo(12),
    firstFetchedAt: daysAgo(12),
    lastVerifiedAt: daysAgo(11),
    region: "Лесной (демо)",
    employment: "full_time",
    legalBasisNote: "Демо-основание отображения: ручная загрузка с ограниченным разрешением (вымышленное).",
  },
  {
    id: "vac-005",
    title: "Демо-вакансия: инженер-технолог",
    description: "Демонстрационное описание вакансии с устаревшей проверкой (более 30 дней).",
    employerName: "Демо-работодатель «Профиль-К» (вымышленный)",
    sourceId: "src-demo-a",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgo(50),
    firstFetchedAt: daysAgo(50),
    lastVerifiedAt: daysAgo(40),
    region: "Екатеринбург (демо)",
    employment: "contract",
    legalBasisNote: "Демо-основание отображения: разрешение источника (вымышленное).",
  },
  {
    id: "vac-006",
    title: "Демо-вакансия: разнорабочий",
    description: "Демонстрационное описание вакансии без успешной проверки.",
    employerName: "Демо-работодатель «Склад-3» (вымышленный)",
    sourceId: "src-demo-b",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgo(15),
    firstFetchedAt: daysAgo(15),
    lastVerifiedAt: null,
    region: "Лесной (демо)",
    employment: "temporary",
    legalBasisNote: "Демо-основание не подтверждено: источник NOT_VERIFIED (вымышленный).",
  },
];

export const demoServiceOffers: ServiceOffer[] = [
  {
    id: "srv-01",
    title: "Демо-услуга: ремонт станков",
    description: "Демонстрационное предложение услуги. Не является реальной услугой.",
    providerName: "Анна Кедрова (вымышленное имя)",
    category: "repair",
    availability: "available",
  },
  {
    id: "srv-02",
    title: "Демо-услуга: техобслуживание оборудования",
    description: "Демонстрационное предложение услуги.",
    providerName: "Илларион Дубов (вымышленное имя)",
    category: "maintenance",
    availability: "busy",
  },
  {
    id: "srv-03",
    title: "Демо-услуга: консультация по организации цеха",
    description: "Демонстрационное предложение услуги.",
    providerName: "Марина Коренёва (вымышленное имя)",
    category: "consulting",
    availability: "available",
  },
];

export const demoServiceRequests: ServiceRequest[] = [
  {
    id: "req-01",
    title: "Демо-запрос: настройка фрезерного станка",
    description: "Демонстрационный запрос на услугу.",
    customerName: "Пётр Зацепин (вымышленное имя)",
    status: "new",
  },
  {
    id: "req-02",
    title: "Демо-запрос: аудит состояния оборудования",
    description: "Демонстрационный запрос на услугу.",
    customerName: "Демо-организация «Вектор-А» (вымышленная)",
    status: "in_progress",
  },
];

export const demoSpecialists: SpecialistProfile[] = [
  {
    id: "spec-01",
    personName: "Анна Кедрова (вымышленное имя)",
    activity: "Наладка и ремонт промышленного оборудования (демо)",
    competencies: ["ЧПУ", "гидравлика", "электрика"],
    portfolioCount: 3, // демо-число
  },
  {
    id: "spec-02",
    personName: "Илларион Дубов (вымышленное имя)",
    activity: "Организация мастерских и рабочих мест (демо)",
    competencies: ["планировка", "безопасность"],
    portfolioCount: 2,
  },
  {
    id: "spec-03",
    personName: "Марина Коренёва (вымышленное имя)",
    activity: "Технологический консалтинг (демо)",
    competencies: ["техпроцессы", "аудит"],
    portfolioCount: 1,
  },
];

export const demoSpaces: SpaceResource[] = [
  {
    id: "res-01",
    name: "Демо-помещение «Мастерская А» (вымышленное)",
    kind: "space",
    capacityNote: "4 рабочих места (демо)",
    availability: "bookable_demo",
    rulesNote: "Демо-правила: инструкция по безопасности не публикуется, это пример.",
  },
  {
    id: "res-02",
    name: "Демо-станок «Токарный-01» (вымышленный)",
    kind: "equipment",
    capacityNote: "1 оператор (демо)",
    availability: "restricted",
    rulesNote: "Демо-правила: требуется допуск (пример).",
  },
  {
    id: "res-03",
    name: "Демо-рабочее место «Стол-12» (вымышленное)",
    kind: "workplace",
    capacityNote: "1 человек (демо)",
    availability: "bookable_demo",
    rulesNote: "Демо-правила: часы доступа 9–18 (пример).",
  },
  {
    id: "res-04",
    name: "Демо-помещение «Склад-Б» (вымышленное)",
    kind: "space",
    capacityNote: "50 м² (демо)",
    availability: "unavailable",
    rulesNote: "Демо-правила: временно закрыто (пример).",
  },
];
