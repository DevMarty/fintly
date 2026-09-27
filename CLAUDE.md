# Fintly

Учёт личных финансов: счета, операции, чеки, справочники.

Монорепо на pnpm + turbo, Node 26.

- `apps/web`: React SPA, FSD (`app`, `pages`, `widgets`, `features`, `entities`, `shared`), TanStack Query, openapi-fetch, MSW-моки.
- `apps/api`: NestJS, zod-схемы, Prisma 7 + Postgres (docker compose).
- `packages/api-contract`: старый контракт в YAML. **Не править и не сверяться с ним.** API переходит на code-first, контрактом становится `apps/api/openapi.json`, который генерирует `pnpm --filter fintly-api openapi`.

Проверки: `pnpm quality` (lint, format:check, typecheck, build).

## Как работаем

- Вопрос это вопрос, а не поручение. На «как лучше?» или «я хочу…» отвечать текстом и ждать явного «делай» или «давай».
- Большие фичи делать по одному слою (API, моки, UI). После каждого шага остановиться и показать результат.
- Прежде чем говорить «готово», прогнать typecheck, lint и prettier, а поведение проверить запуском.
- В коде нет комментариев, кроме `// TODO:` там, где что-то правда не доделано. Если без комментария никак, он пишется по-русски. Объяснения решений писать в ответе, а не в коде.
- Git: коммиты и пуши делает пользователь, Claude предлагает только заголовок коммита. Если пользователь явно просит закоммитить, то коммитить только в текущую ветку, один заголовок без тела, без пуша.

## API (`apps/api`)

- Схемы на zod рядом с модулем (`dto/*.dto.ts`). Типы берутся через `z.infer`, Swagger строится из тех же схем (`@ApiOkResponse({ standardSchema })`).
- Тело запроса проверяется только через `@Body({ schema })`. Без `schema` проверки нет вообще.
- Ответы отдаются только через явный маппер `toXxxDto(entity)` с перечислением полей. `...entity` запрещён, Prisma-модели напрямую не возвращать. Секреты (`passwordHash`, `tokenHash`) скрывать глобальным `omit` в PrismaClient.
- Ошибки проходят через `ApiExceptionFilter`: `{ error: { code, message } }`, а для валидации ещё `fieldErrors` и `formErrors`.
  - 422 `VALIDATION_ERROR`: данные не прошли схему. 400 `VALIDATION_ERROR`: запрос не удалось разобрать (битый JSON).
  - Доменные ошибки наследуют `AppException` со своим кодом (например, `CURRENCY_NOT_FOUND`).
  - Статус без записи в `CODE_BY_STATUS` уходит как `INTERNAL_ERROR` и пишется в лог как error. Новый код заводить, только когда у фронта появляется для него своя реакция.
- Глобального интерцептора, который проверяет ответы схемой, нет, и возвращать его не нужно: от утечек защищают мапперы.
- Примеры для Swagger: у полей через `.meta({ example })` в zod (не `examples`), у ответов с ошибкой через `example: {...} satisfies ValidationErrorResponse | SimpleErrorResponse` в декораторе.
- Окружение: `src/config/env.ts` загружает `.env` (`process.loadEnvFile`) и проверяет его zod-схемой. `dotenv` не используется. `DATABASE_URL` в схему `env.ts` сознательно не добавлена: `prisma.config.ts` загружает `.env` сам, а `PrismaService` читает `process.env`, чтобы `prisma generate` в `postinstall` не требовал базу.
- `app.enableShutdownHooks()` вызывается только в `main.ts`, не в `configureApp`.
- `prisma.config.ts` входит в `tsconfig.json` и в ESLint. Сборка идёт через `tsconfig.build.json` (`rootDir: src`).

## Web (`apps/web`)

- Ошибки: `parseApiError` в `shared/api/errors.ts`, одна глобальная таблица реакций в `shared/api/handle-global-error.ts`. Фича забирает обработку кода себе через `meta: { handledCodes: [...] }`.
- Авторизация: серверные сессии в HttpOnly-cookie `sid`, без JWT и без токенов в `localStorage`.

## Текущая работа

Ветка `feat/api-code-first`. Если пользователь пишет «давай продолжим», продолжать отсюда.

Последний шаг: ревью `apps/api`. Пользователю отдан список ниже, ждём ответа, с чего начать. Предложено начать с пунктов 1, 5 и 6. Ничего из списка ещё не сделано.

1. Убрать поясняющие комментарии: `src/config/env.ts` («.env нужен только…») и `src/common/errors/api-exception.filter.ts` над `isClientHttpError`. Вместо второго переименовать функцию в `isBodyParserError`.
2. Формат ошибки расходится с фронтом. API отдаёт `{ error: { code, message, fieldErrors, formErrors } }`, а `apps/web` (`parseApiError`) ждёт `{ code, message, errors: { form, fields } }`. Нужно выбрать один формат, это требует отдельного обсуждения. Если формат поменяется, `satisfies` в примерах Swagger покажет, что поправить.
3. Тестов в `apps/api` нет. Нужны e2e-тесты (supertest) на фильтр (400 на битый JSON, 413, 415, 422, 404, запасной вариант для неизвестного статуса) и на эндпоинты валют.
4. С Prisma неверный UUID в параметре даст 500 (колонки `@db.Uuid`). Сейчас формат проверяет `isUuid` в сервисе. Проверку надо перенести на вход, в пайп или схему для `@Param`.
5. `DomainError` в `common/errors/exceptions.ts` и его ветка в фильтре не используются. Либо удалить, либо принять правило «сервис бросает доменную ошибку, фильтр переводит её в HTTP».
6. В `CurrenciesController` повторяется `if (!currency) throw new CurrencyNotFoundException(...)`. Решается вместе с пунктом 5 (метод сервиса, который бросает сам).
7. В `src/openapi.ts` `import './config/env.js'` стоит последним. Его нужно поставить первым.
8. `ValidationException.fromIssues`: `path.map(String)` не обрабатывает сегменты пути `{ key }` из Standard Schema.
9. Имена в `dto/` несогласованны: `Currency` против `SetCurrencyEnabledDto` (в Swagger `SetCurrencyEnabledRequest`).
10. `SimpleErrorResponse` допускает любой код, поэтому `satisfies` не поймает чужой код в примере.
11. Не включён `noUncheckedIndexedAccess`.
12. Каждый 404 на неизвестный маршрут пишется в лог как `warn`, в production это шум.

Отложено до подключения базы и auth: Swagger `/docs` в production, helmet и `X-Powered-By`, CORS и CSRF для cookie-сессий, ограничение частоты запросов (throttler).
