// Доменные типы MASTER (frontend-каркас, демо-этап).
// Opportunity как универсальная сущность НЕ вводится: Vacancy, ServiceOffer,
// ServiceRequest, SpaceResource — самостоятельные доменные сущности.

export type DemoRole = "master" | "customer" | "owner" | "admin";

export type OrgRole = "employer" | "owner" | "staff";

export interface Membership {
  orgId: string;
  orgName: string; // вымышленное демонстрационное название
  orgRole: OrgRole;
}

export interface DemoAccount {
  id: string;
  loginHint: string; // подсказка для демо-входа, не реальный логин
  personName: string; // вымышленное имя
  role: DemoRole;
  memberships: Membership[];
}

export interface DemoSession {
  accountId: string;
  personName: string;
  role: DemoRole;
  memberships: Membership[];
  demo: true; // сессия всегда демонстрационная
  issuedAt: string; // ISO
}

// ---------------------------------------------------------------------------
// Агрегатор вакансий: источник и его правовой/технический статус

export type SourceStatus =
  | "NOT_VERIFIED"
  | "NOT_EXPECTED"
  | "ACTIVE"
  | "PAUSED"
  | "REVOKED"
  | "ERROR";

export type SourceAccessMethod = "api" | "feed" | "manual_upload" | "manual_review";

export interface SourcePermissions {
  fetch: boolean;
  store: boolean;
  display: boolean;
  attribution: boolean;
  redirect: boolean;
}

export interface VacancySource {
  id: string;
  displayName: string; // вымышленное название источника
  accessMethod: SourceAccessMethod;
  permissions: SourcePermissions;
  status: SourceStatus;
  permissionCheckedAt: string; // ISO-дата последней проверки прав
  responsible: string; // вымышленное ответственное лицо
}

export type VacancyFreshness = "fresh" | "stale" | "outdated" | "unknown";

export interface Vacancy {
  id: string;
  title: string;
  description: string;
  employerName: string; // работодатель, как его указал источник
  sourceId: string;
  originalUrl: string; // оригинальная ссылка (демо-пример, ведёт на страницу-заглушку)
  publishedAt: string | null; // дата публикации, если источник её предоставляет
  firstFetchedAt: string; // дата первого получения
  lastVerifiedAt: string | null; // дата последней успешной проверки
  region: string;
  employment: "full_time" | "part_time" | "temporary" | "contract";
  legalBasisNote: string; // основание отображения (демо-примечание)
}

// ---------------------------------------------------------------------------
// Услуги и запросы на услуги

export interface ServiceOffer {
  id: string;
  title: string;
  description: string;
  providerName: string; // вымышленный специалист
  category: "repair" | "maintenance" | "consulting" | "design" | "training";
  availability: "available" | "busy" | "planned";
}

export interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  customerName: string; // вымышленный заказчик
  status: "new" | "in_progress" | "completed" | "cancelled";
}

// ---------------------------------------------------------------------------
// Специалисты

export interface SpecialistProfile {
  id: string;
  personName: string; // вымышленное имя
  activity: string;
  competencies: string[];
  portfolioCount: number; // демо-число, не бизнес-метрика
}

// ---------------------------------------------------------------------------
// Пространства и оборудование

export type ResourceKind = "space" | "equipment" | "workplace";

export interface SpaceResource {
  id: string;
  name: string; // вымышленное название
  kind: ResourceKind;
  capacityNote: string;
  availability: "bookable_demo" | "restricted" | "unavailable";
  rulesNote: string;
}
