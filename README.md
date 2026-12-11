# MASTER

**MASTER** — единая модульная платформа, которая помогает людям и организациям получать доступ к заказам, профессиональным услугам, рабочим пространствам, оборудованию и производственным возможностям. MASTER соединяет спрос, исполнителей и инфраструктуру; владение собственным оборудованием или помещением не должно быть обязательным условием для начала работы.

Первый территориальный пилот планируется в Лесном, Свердловская область, Россия.

## Статус проекта

**Этап:** документационный фундамент и проверка продуктовой/операционной модели.  
**Реализация:** production-код отсутствует; описанные процессы являются целевой моделью.  
**Foundation v1.1:** проектное расширение двух экономических двигателей и инфраструктурного контура; новые решения не означают юридического одобрения или готовности к запуску.

Ничто в репозитории не является юридическим заключением, гарантией соответствия законодательству или подтверждением доступности платёжного/инфраструктурного провайдера.

## Продуктовое ядро

MASTER объединяет три самостоятельных, но связанных двигателя возможностей и заработка:

1. **Engine C — Работа и рефералки (near-term priority):** проверенные работодатели, вакансии, отклики, найм и авторизованные программы рекомендаций.
2. **Engine A — Услуги и заказы:** спрос клиентов, заявки, предложения, договорённости, выполнение и подтверждение услуг.
3. **Engine B — Инфраструктура и производство:** доступ к площадкам, зонам, рабочим местам, оборудованию, инструментам и производственным мощностям.

Все три двигателя используют общее ядро: Account, Person, Party, Organization, Membership, Representation, Catalog, Agreements, Evidence, Trust, Compliance, Audit и финансовые записи. Один участник может быть клиентом, исполнителем, оператором площадки или пользователем инфраструктуры в разных контекстах.

## Основные принципы

1. Проектировать продукт, операционную модель, правовые роли, данные и безопасность до реализации.
2. Не привязывать ядро к одной категории услуг или типу мастерской.
3. Разделять Account, Person, Party, Organization, Membership, Role Assignment и Representation.
4. Сохранять модульный монолит до появления измеримой причины для распределённой архитектуры.
5. Разделять заказ, бронирование, доступ к ресурсу и финансовые состояния.
6. Различать владельца площадки, оператора, владельца оборудования и пользователя ресурса.
7. Не создавать кошелёк, эскроу или хранение чужих денег как удобную техническую абстракцию.
8. Не считать проектное описание доказательством реализации, спроса, безопасности или правового соответствия.
9. Неизвестное и недостаточно подтверждённое остаётся UNKNOWN / HOLD.
10. Каждое существенное изменение проходит impact analysis и фиксируется в ADR.

## Карта документации

- `SPECIFICATION.md` — продуктовые границы, акторы и пользовательские сценарии.
- `ARCHITECTURE.md` — модули, системные границы и интеграции.
- `DATA_MODEL.md` — концептуальные сущности и жизненные циклы.
- `IDENTITY_AND_ORGANIZATION_MODEL.md` — идентичность, Party, организации и полномочия.
- `GLOSSARY.md` — общий язык домена.
- `SECURITY.md`, `THREAT_MODEL.md`, `DATA_PROTECTION.md` — безопасность и данные.
- `BUSINESS_AND_LEGAL_MODEL.md` — правовые роли и вопросы профессиональной проверки.
- `BUSINESS_VALIDATION_LAYER.md` — проверка спроса, гипотез и экономики.
- `PAYMENT_MODEL.md`, `TRANSACTION_FINANCIAL_MODEL.md` — финансовые потоки и ограничения.
- `SPACE_AND_EQUIPMENT_MODEL.md` — площадки, зоны, ресурсы и оборудование.
- `BOOKING_AND_CAPACITY_MODEL.md` — доступность, бронирования и производственная ёмкость.
- `WORKSHOP_OPERATIONS_AND_SAFETY.md` — допуск, эксплуатация, осмотры, инциденты и обслуживание.
- `MASTER_DUAL_ENGINE_ECONOMICS.md` — экономика двух двигателей и раздельные KPI.
- `FOUNDATION_V1_1_ADDENDUM.md` — согласованное расширение Foundation и карта влияния на базовые документы.
- `ARCHITECTURE_DECISIONS.md` — исторический журнал решений v1.0.
- `ARCHITECTURE_DECISIONS_V1_1.md` — новые ADR v1.1.
- `ROADMAP.md` — этапы и launch gates.
- `CHANGE_MANAGEMENT.md` — управление изменениями.
- `REQUIREMENTS_TRACEABILITY.md` — связь требований, дизайна и будущих проверок.

## Статусы

- **PROPOSED** — предложение, не утверждённое для реализации.
- **ACCEPTED AS DIRECTION** — принято как направление проектирования, но не является разрешением на запуск.
- **LEGAL_REVIEW_REQUIRED / PROVIDER_REVIEW_REQUIRED** — нужна профильная проверка.
- **APPROVED_FOR_PILOT** — разрешено для ограниченного пилота после выполнения перечисленных gate.
- **IMPLEMENTED** — реализовано с указанием commit/release и доказательств.
- **VERIFIED** — критерии приёмки пройдены и воспроизводимо подтверждены.
- **BLOCKED / UNKNOWN / INCONCLUSIVE** — запуск или переход не разрешён.

## Граница MVP

MVP не является ERP мастерской или полноценной системой управления производством. Он проверяет ограниченные клиентские и исполнительские сценарии услуг и отдельно — спрос на доступ к партнёрским рабочим ресурсам. На раннем этапе допускаются ручное подтверждение брони, ручной допуск и ручная фиксация осмотра. Категория первого производственного пилота выбирается по фактическим интервью и спросу, а не назначается заранее.

## Управление изменениями

Перед изменением требований или архитектуры прочитать `CHANGE_MANAGEMENT.md`. Новые ADR дополняют историю и не переписывают прежние решения. Никакой PR не сливается только потому, что документы добавлены: необходимы перекрёстная проверка, юридические/операционные gate и подтверждение критериев приёмки.


## Foundation v1.2 — employment-first product priority

The near-term product priority is **Engine C — Employment and Referrals**: help people discover legitimate earning opportunities from verified employers, apply without a CV-only barrier, and participate in transparent employer-authorized referral programs. Engines A (services/orders) and B (spaces/equipment/production access) remain distinct complementary engines.

The mission is access to opportunity, not a guarantee of employment or income. Employer segments (factories, enterprises, logistics, retail, services, banks, IT and SMEs) are target segments, not claimed partnerships. See EMPLOYMENT_AND_REFERRAL_ENGINE.md for opportunity types, employer verification, candidate experience, hiring pipeline, referral rules, privacy, legal gates and MVP.

MASTER now has three engines sharing one identity and trust core. Engine C is the near-term product and go-to-market priority; no existing engine or legal boundary is silently removed.

