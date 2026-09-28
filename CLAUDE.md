# Fintly

Учёт личных финансов: счета, операции, чеки, справочники.

Монорепо на pnpm + turbo, Node 26.

- `apps/web`: React SPA, FSD (`app`, `pages`, `widgets`, `features`, `entities`, `shared`), TanStack Query, openapi-fetch, MSW-моки.
- `apps/api`: NestJS, zod-схемы, Prisma 7 + Postgres (docker compose).
- `packages/api-contract`: старый контракт в YAML. **Не править и не сверяться с ним.** API переходит на code-first, контрактом становится `apps/api/openapi.json`, который генерирует `pnpm --filter fintly-api openapi`.

Проверки: `pnpm quality` (lint, format:check, typecheck, build).

## Как работаем

- Конвенции проекта ещё складываются, их определяем сами. Любое правило здесь можно пересмотреть, если есть аргумент.
- Вопрос это вопрос, а не поручение. На «как лучше?» или «я хочу…» отвечать текстом и ждать явного «делай» или «давай».
- Большие фичи делать по одному слою (API, моки, UI). После каждого шага остановиться и показать результат.
- Прежде чем говорить «готово», прогнать typecheck, lint и prettier, а поведение проверить запуском.
- В коде нет комментариев, кроме `// TODO:` там, где что-то правда не доделано. Если без комментария никак, он пишется по-русски. Объяснения решений писать в ответе, а не в коде.
- Git: коммиты и пуши делает пользователь, Claude предлагает только заголовок коммита. Если пользователь явно просит закоммитить, то коммитить только в текущую ветку, один заголовок без тела, без пуша.

## API (`apps/api`)

- Схемы на zod в `dto/` модуля, одна схема на файл, имя файла равно имени типа в kebab-case плюс `.dto.ts`: `xxx-id-params.dto.ts`, `list-xxxs-query.dto.ts`, `update-xxx-request.dto.ts`, `xxx-response.dto.ts`. Типы берутся через `z.infer`, Swagger строится из тех же схем (`@ApiOkResponse({ standardSchema })`).
- Слои модуля: контроллер работает только с HTTP (провалидированные схемы на входе, `toXxxResponse` на выходе, без логики и проверок на пустоту). Сервис работает с сущностями и бросает наследников `AppException`, про схемы запросов и ответов не знает. Маппер `xxx.mapper.ts` единственный превращает сущность в ответ. Отдельного репозитория нет, эту роль играет Prisma.
- Структура модуля: `xxx.controller.ts`, `xxx.service.ts`, `xxx.mapper.ts`, `xxx.exceptions.ts`, `dto/`. Сущность до появления модели Prisma лежит в `xxx.entity.ts`.
- Имена по Google AIP. Методы контроллера и сервиса: `list`, `get`, `create`, `update`, `delete` (отсюда `operationId`: `currenciesList`, `currenciesGet`). Схемы и файлы: `xxxIdParamsSchema` → `XxxIdParams` (`xxx-id-params.dto.ts`), `listXxxsQuerySchema` → `ListXxxsQuery` (`list-xxxs-query.dto.ts`), `updateXxxRequestSchema` → `UpdateXxxRequest` (`update-xxx-request.dto.ts`), `xxxResponseSchema` → `XxxResponse` (`xxx-response.dto.ts`), `listXxxsResponseSchema` → `ListXxxsResponse` (`list-xxxs-response.dto.ts`). Суффикс роли не даёт типу совпасть с моделью Prisma.
- `meta({ id })`: ответ-ресурс называется по ресурсу (`Currency`), ответы операций и тела запросов совпадают с типом (`ListCurrenciesResponse`, `UpdateCurrencyRequest`), у params и query его нет.
- Списки по AIP: ключ по имени ресурса, `{ currencies: [...] }`. При пагинации добавляется `nextPageToken`, общего конверта `{ items }` нет.
- Имена файлов в kebab-case, после точки стоит слой (`.controller.ts`, `.service.ts`, `.mapper.ts`, `.dto.ts`).
- Параметры пути и query проверяются схемой: `@Param({ schema })`, `@Query({ schema })`. Swagger строит параметры сам, `@ApiParam` не нужен. UUID проверяется общей `uuidSchema` из `common/schemas`. Параметр пути, не прошедший схему, даёт 404 `RESOURCE_NOT_FOUND` (`SchemaValidationPipe`); правильный UUID несуществующего объекта даёт доменную `XXX_NOT_FOUND` из сервиса. В Swagger 404 описывается как `errorSchema('XXX_NOT_FOUND', 'RESOURCE_NOT_FOUND')`. Если кривой id и кривое тело пришли вместе, ответ 400 за тело: Nest проверяет аргументы параллельно. Если понадобится строгий порядок, проверку переносим в тело метода.
- Тело запроса проверяется только через `@Body({ schema })`. Без `schema` проверки нет вообще.
- Изменение ресурса: `PATCH /xxx/:xxxId` с частичным телом, а не отдельный эндпоинт под каждое поле. Поля в `updateXxxRequestSchema` необязательные, пустое тело отклоняется через `refine` (400 `VALIDATION_FAILED`, нарушение без `field`). Сервис принимает свой тип `UpdateXxxInput`, а не схему тела.
- Ответы отдаются только через явный маппер `toXxxResponse(entity)` с перечислением полей. `...entity` запрещён, Prisma-модели напрямую не возвращать. Секреты (`passwordHash`, `tokenHash`) скрывать глобальным `omit` в PrismaClient.
- Ошибки: упрощённый Google AIP-193, всё проходит через `ApiExceptionFilter`. Формат `{ error: { status, reason, message, fieldViolations?: [{ field?, description }] } }`.
  - `status` — категория из фиксированного списка, у каждой ровно один HTTP-код (`common/errors/error-status.ts`): `INVALID_ARGUMENT` 400, `UNAUTHENTICATED` 401, `PERMISSION_DENIED` 403, `NOT_FOUND` 404, `FAILED_PRECONDITION` 422, `RESOURCE_EXHAUSTED` 429, `INTERNAL` 500. `ABORTED` 409 заведём для конкурентных изменений (версии записей), `ALREADY_EXISTS` не используем.
  - Выбор категории: 400 — запрос не разобрать или не прошёл схему (баг клиента, фронт должен поймать сам); 404 — нет ресурса из URL, маршрута или параметр пути не прошёл схему; 422 — схема прошла, но выполнить нельзя: уникальность, ссылки на несуществующее в теле, бизнес-правила. 413 и 415 тоже идут как 400.
  - `reason` — конкретная причина `СУЩНОСТЬ_ПРОБЛЕМА`, принадлежит ровно одному `status` (`common/errors/error-reason.ts`), никогда не переименовывается. Общие причины рождает инфраструктура (`VALIDATION_FAILED`, `MALFORMED_REQUEST`, `UNSUPPORTED_MEDIA_TYPE`, `PAYLOAD_TOO_LARGE`, `AUTH_REQUIRED`, `ACCESS_DENIED`, `RESOURCE_NOT_FOUND`, `CONSTRAINTS_VIOLATED`, `RATE_LIMITED`, `INTERNAL_ERROR`), доменные бросает сервис (`CURRENCY_NOT_FOUND`). Доменную причину заводить, только когда у фронта появляется для неё своя реакция.
  - `message` — текст для пользователя по-русски, фронт не строит на нём логику.
  - `fieldViolations` может прийти при любом `status`. `field` — путь в теле через точку (`tags.0.name`), без `field` — ошибка формы. Своего `reason` у нарушения нет, добавим необязательным, когда понадобится.
  - Проверка в две очереди: схема (400 `VALIDATION_FAILED`), потом сервис (422). Сервис собирает все нарушения, привязанные к полям, в одно исключение `CONSTRAINTS_VIOLATED`, а не падает на первом. Поле указывать, если исправить нужно значение конкретного поля; если мешает состояние (нельзя отключить базовую валюту), поля нет, конкретная причина идёт в верхний `reason`.
  - Уникальность гарантирует индекс в базе, `P2002` от Prisma переводится в 422 `CONSTRAINTS_VIOLATED` с нужным `field`.
  - Доменные ошибки наследуют `AppException(reason, message, fieldViolations?)`, `status` и HTTP-код выводятся из `reason`. Неизвестная ошибка уходит как `INTERNAL_ERROR` и пишется в лог как error.
  - Тело запроса принимается только в JSON: `requireJsonBody` отвечает `UNSUPPORTED_MEDIA_TYPE` на тело в другом формате. Запасной язык сообщений zod — русский (`z.config(z.locales.ru())` в `configureApp`), но у полей лучше задавать свои тексты.
- Глобального интерцептора, который проверяет ответы схемой, нет, и возвращать его не нужно: от утечек защищают мапперы.
- Примеры для Swagger: у полей через `.meta({ example })` в zod (не `examples`), у ответов с ошибкой через `example: {...} satisfies ApiError<'CURRENCY_NOT_FOUND'>` в декораторе, схема через `errorSchema('CURRENCY_NOT_FOUND')`.
- Окружение: `src/config/env.ts` загружает `.env` (`process.loadEnvFile`) и проверяет его zod-схемой. `dotenv` не используется. `DATABASE_URL` в схему `env.ts` сознательно не добавлена: `prisma.config.ts` загружает `.env` сам, а `PrismaService` читает `process.env`, чтобы `prisma generate` в `postinstall` не требовал базу.
- `app.enableShutdownHooks()` вызывается только в `main.ts`, не в `configureApp`.
- `prisma.config.ts` входит в `tsconfig.json` и в ESLint. Сборка идёт через `tsconfig.build.json` (`rootDir: src`).

## Web (`apps/web`)

- Ошибки (сейчас, до перевода на новый формат): `parseApiError` в `shared/api/errors.ts`, одна глобальная таблица реакций в `shared/api/handle-global-error.ts`. Фича забирает обработку кода себе через `meta: { handledCodes: [...] }`.
- Авторизация: серверные сессии в HttpOnly-cookie `sid`, без JWT и без токенов в `localStorage`.

## Текущая работа

Ветка `feat/api-code-first`. Если пользователь пишет «давай продолжим», продолжать отсюда.

### Где остановились

Слой API для валют доделан и закоммичен. Правила в разделе API выше — окончательные договорённости. Главное, к чему пришли:

- Модуль: контроллер, сервис, маппер, сущность, `dto/` с файлом на схему (`currency-id-params.dto.ts`, `update-currency-request.dto.ts`, `currency-response.dto.ts`, `list-currencies-response.dto.ts`).
- Имена по Google AIP: методы `list`/`get`/`update`, `ListCurrenciesResponse`, `UpdateCurrencyRequest`; тело запроса называется `Request` (не `Body`), файлы `*.dto.ts` (не `.request.ts`).
- Правило «ответ только через маппер» обсудили и оставили.
- `PUT /currencies/:id/enabled` заменён на `PATCH /currencies/:id` с частичным телом.
- Ошибки: упрощённый AIP-193, `status` + `reason` + `message` + `fieldViolations`. 400 — баг клиента (схема), 404 — нет ресурса, 422 — бизнес-правила (включая уникальность и ссылки). `ALREADY_EXISTS`/409 не используем, 409 оставлен под будущий `ABORTED`. `reason` у отдельного нарушения пока нет.
- id в пути проверяется схемой в `@Param`, кривой id даёт 404 `RESOURCE_NOT_FOUND`, несуществующий UUID — `CURRENCY_NOT_FOUND` из сервиса. Проверку в теле метода обсудили и отказались (схема тела дублировалась бы в `@ApiBody`), вернёмся, если понадобится строгий порядок ошибок.

Не проверены запуском, потому что нечем вызвать: `CONSTRAINTS_VIOLATED` (исключения под него ещё нет), `AUTH_REQUIRED`, `ACCESS_DENIED`, `RATE_LIMITED`, `INTERNAL_ERROR`. Перевод `P2002` в `CONSTRAINTS_VIOLATED` — при подключении базы.

### Следующий шаг: фронт

Фронт пока на старом `@fintly/api-contract` и с настоящим API не совместим (с моками работает).

1. Перевести типы фронта на `apps/api/openapi.json` вместо `@fintly/api-contract`.
2. `parseApiError` раскладывает ответ в `{ status, reason, message, fields, form }`: нарушения с `field` в `fields`, без `field` в `form`, если нарушений нет — `message` в общий блок формы.
3. Глобальная таблица реакций (`handle-global-error.ts`) работает по `status`, фича забирает ошибку через `handledReasons` вместо `handledCodes`.
4. `use-toggle-currency.ts` и MSW-моки (`shared/api/mocks/handlers/currencies.ts`) переходят на `PATCH /currencies/{currencyId}` и новый формат ошибок.
5. Правило «нельзя отключить базовую валюту» есть только в MSW-моке. Перенести в API как 422 `BASE_CURRENCY_DISABLE_FORBIDDEN` — отдельным шагом, когда появятся настройки пользователя в API.

### Оставшиеся пункты ревью `apps/api`

1. Тестов нет. Нужны e2e (supertest) на фильтр (`MALFORMED_REQUEST`, `PAYLOAD_TOO_LARGE`, `UNSUPPORTED_MEDIA_TYPE`, `VALIDATION_FAILED`, `RESOURCE_NOT_FOUND` на маршрут и на кривой id, запасной `INTERNAL_ERROR`) и на эндпоинты валют.
2. В `src/openapi.ts` `import './config/env.js'` стоит последним, его нужно поставить первым.
3. Не включён `noUncheckedIndexedAccess`.
4. Каждый 404 пишется в лог как `warn`, в production это шум.
5. Вне префикса `/api` (например, `GET /currencies`) Express отдаёт HTML «Cannot GET». Под `/api` всё идёт через фильтр.
6. `pnpm quality` падает на lint старого `packages/api-contract`. Его не трогаем, проверки гонять через `pnpm turbo run lint typecheck build --filter=fintly-api`.

Отложено до подключения базы и auth: Swagger `/docs` в production, helmet и `X-Powered-By`, CORS и CSRF для cookie-сессий, ограничение частоты запросов (throttler).
