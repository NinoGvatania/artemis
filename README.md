# Афина × Ambi

Клон платформы Афина ИИ — управление AI‑ассистентами в мессенджерах, сайт‑виджете и CRM — оформленный по [Ambi Design System](https://claude.ai/design): архитектурно‑чертёжная эстетика, ferro/ink/paper, Instrument Serif + IBM Plex Sans + JetBrains Mono.

## Стек

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** для лэйаут‑утилит, **CSS variables Ambi** для цветов/шрифтов/радиусов
- **Prisma + PostgreSQL**
- **NextAuth.js** (credentials provider)
- **Anthropic Claude API** (`claude-sonnet-4-5-20250929`) с prompt caching на статической части системного промпта
- **lucide-react** для иконок
- **bullmq + ioredis + socket.io** объявлены в зависимостях для будущих очередей и live‑чата

## Структура

```
src/
├── app/
│   ├── layout.tsx                  — корневая разметка
│   ├── page.tsx                    — редирект /app/statistics
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              — баннер + сайдбар + виджет‑превью + онбординг
│   │   └── app/
│   │       ├── statistics/page.tsx
│   │       ├── content/page.tsx
│   │       ├── inbox/page.tsx
│   │       ├── channels/{page,add}.tsx
│   │       ├── tables/page.tsx
│   │       ├── knowledge/page.tsx
│   │       ├── integrations/page.tsx
│   │       ├── broadcasts/page.tsx
│   │       ├── team/page.tsx
│   │       └── billing/page.tsx
│   └── api/
│       ├── auth/[...nextauth]/route.ts
│       ├── auth/register/route.ts
│       ├── statistics/route.ts
│       ├── channels/route.ts                + [id]/route.ts
│       ├── dialogs/route.ts                 + [id]/messages,pause-ai,complete-task
│       ├── knowledge-bases/route.ts         + [id]/documents
│       ├── tables/route.ts                  + [id]/toggle-active
│       ├── integrations/route.ts
│       ├── broadcasts/route.ts
│       ├── team/route.ts                    + invite
│       ├── billing/route.ts                 + upgrade
│       ├── content/generate/route.ts
│       └── webhook/[channelId]/route.ts     — приём входящих сообщений
├── components/
│   ├── Icon.tsx                   — обёртка над lucide
│   ├── layout/                    — Sidebar, PromoBanner, WidgetPreview
│   ├── onboarding/                — OnboardingGate + OnboardingModal (2 шага)
│   └── ui/                        — PageHead, EmptyState, MetricCard, Modal
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── ai.ts                      — Claude API + prompt caching
│   ├── rag.ts                     — наивный RAG (вектор-стор подключается отдельно)
│   ├── messaging.ts               — ядро обработки входящих
│   ├── utils.ts
│   └── channels/{telegram,whatsapp}.ts
└── styles/
    ├── ambi-tokens.css            — токены Ambi (цвет, шрифты, отступы, радиусы)
    ├── ambi-components.css        — компоненты Ambi (.btn, .card, .badge…)
    └── globals.css                — app‑шелл, сайдбар, чат, таблицы, модалки
```

## Запуск

```bash
cp .env.example .env
# заполните DATABASE_URL и ANTHROPIC_API_KEY

pnpm i             # или npm i
pnpm db:push       # создать схему в Postgres
pnpm dev           # http://localhost:3000
```

## Важно

- **Tailwind не переопределяет цвета.** Все токены приходят из `ambi-tokens.css` через CSS‑переменные; Tailwind лишь даёт алиасы (`bg-paper`, `text-fg-muted`, `border-border`…).
- **Тёмная тема** включается атрибутом `data-theme="dark"` на `<html>`. Дефолт — `light`.
- Маршруты внутри `(dashboard)/app/` собираются под URL `/app/<page>` — скобки в имени фолдера служат группировкой и не попадают в путь.
- **Webhook** `/api/webhook/:channelId` обрабатывает Telegram, WhatsApp Cloud API и универсальные виджет‑события. Реальные подключения требуют валидных токенов в `Channel.config`.

## Что осталось (vs полное ТЗ)

Это полнофункциональный фронтенд + базовое ядро. Вне scope этого коммита:
- настоящие OAuth‑провайдеры (NextAuth настроен только на email/пароль)
- подключение S3/MinIO для аплоадов баз знаний
- BullMQ воркер для рассылок (структура есть в `Broadcast`, очередь не запущена)
- vector store (pgvector / Qdrant) — `rag.ts` использует keyword‑скоринг
- live‑чат через socket.io (хук есть в зависимостях, gateway не реализован)
- адаптеры Instagram/Facebook/Avito и CRM‑модули (`amocrm`, `bitrix24`, `hubspot`)

Каждое из этих направлений добавляется без изменений UI и моделей данных.
