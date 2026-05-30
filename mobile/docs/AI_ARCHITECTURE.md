# Vale AI Architecture

Vale AI is not a chatbot. It is a behavioral finance intelligence layer: quiet, proactive, personal, and deeply embedded in the product.

## Product Promise

The AI should feel like:

> a beautifully designed financial companion in your pocket.

It helps the user notice patterns without shame. It is concise, non-judgmental, emotionally aware, and useful.

## Core Jobs

1. Categorize expenses instantly.
2. Detect behavioral patterns.
3. Predict end-of-month outcomes.
4. Surface invisible spending.
5. Detect emotional spending signals.
6. Detect subscriptions and recurring merchants.
7. Suggest small habit improvements.
8. Accelerate user goals.
9. Generate calm notifications.
10. Create monthly financial stories.
11. Maintain a financial clarity score.

## System Layers

```text
Mobile App
  - Fast input
  - Local optimistic parsing
  - UI state and haptics
  - Cached insights

Supabase
  - Auth
  - Postgres
  - Row Level Security
  - Edge Functions
  - Scheduled jobs

AI Layer
  - Deterministic analytics engine
  - Model router
  - Claude API
  - Prompt templates
  - Context memory

Engagement Layer
  - Notification rules
  - Personalized nudges
  - Monthly stories
```

## Why Hybrid Intelligence

Vale should not call Claude for everything.

Use deterministic code for:

- totals
- projections
- category rules
- recurring merchant frequency
- clarity score
- obvious pattern detection

Use Claude for:

- emotionally intelligent wording
- pattern interpretation
- monthly narratives
- nuanced recommendations
- notification copy

This keeps the product fast, cheaper, and more private.

## Data Model

### `profiles`

```sql
id uuid primary key references auth.users(id)
display_name text
currency text default 'MXN'
monthly_budget numeric
preferred_tone text default 'calm'
created_at timestamptz default now()
updated_at timestamptz default now()
```

### `expenses`

```sql
id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) not null
merchant text not null
amount numeric not null
currency text default 'MXN'
category text not null
payment_type text
source text not null -- typed | voice | receipt | manual
raw_text text
occurred_at timestamptz not null
created_at timestamptz default now()
```

### `goals`

```sql
id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) not null
title text not null
target_amount numeric not null
current_amount numeric default 0
deadline date
created_at timestamptz default now()
```

### `behavioral_patterns`

```sql
id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) not null
signal text not null
category text
merchant text
confidence numeric not null
severity text not null
summary text not null
detected_at timestamptz default now()
```

### `ai_insights`

```sql
id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) not null
type text not null
title text not null
body text not null
tone text not null
confidence numeric not null
action_label text
action_kind text
source_model text
created_at timestamptz default now()
expires_at timestamptz
```

### `ai_memory`

```sql
user_id uuid primary key references auth.users(id)
preferred_tone text default 'calm'
recurring_merchants jsonb default '[]'
sensitive_categories jsonb default '[]'
primary_goal jsonb
behavior_summary text
updated_at timestamptz default now()
```

### `notification_events`

```sql
id uuid primary key default gen_random_uuid()
user_id uuid references auth.users(id) not null
insight_id uuid references ai_insights(id)
title text not null
body text not null
status text default 'queued'
scheduled_for timestamptz
sent_at timestamptz
created_at timestamptz default now()
```

## Edge Functions

### `expense-ingest`

Input:

```json
{
  "rawText": "Uber 350",
  "source": "typed",
  "occurredAt": "2026-05-25T20:12:00Z"
}
```

Flow:

1. Validate auth.
2. Parse locally with fast rules.
3. Route to `claude-haiku` only if confidence is low.
4. Insert expense.
5. Run lightweight pattern checks.
6. Return expense + immediate insight candidate.

Latency target: under 700ms.

### `analyze-day`

Scheduled or triggered after enough expense activity.

Flow:

1. Fetch user expenses for the day/week.
2. Detect patterns.
3. Update `behavioral_patterns`.
4. Generate up to 1 high-quality insight.
5. Store insight.

### `monthly-story`

Runs near the end of each month or on demand.

Flow:

1. Aggregate month.
2. Compare to previous month.
3. Detect emotional/invisible spending.
4. Generate short story with Claude Sonnet.
5. Store in `ai_insights`.

### `notification-planner`

Flow:

1. Read fresh insights.
2. Apply quiet-hour rules.
3. Avoid over-notifying.
4. Generate concise copy.
5. Queue notification.

## Model Router

Implemented locally in `lib/ai/model-router.ts`.

| Task | Model | Reason |
| --- | --- | --- |
| Categorization | Claude Haiku | Fast, cheap, structured |
| Subscription detection | Claude Haiku | Lightweight classification |
| Clarity score | Deterministic + Haiku wording | Stable and cheap |
| Insight generation | Claude Sonnet | Emotional nuance |
| Monthly story | Claude Sonnet | Narrative quality |
| Notification copy | Claude Haiku | Short copy |

## Token Strategy

Do not send raw full history to Claude.

Send:

- last 20-50 relevant expenses
- aggregate totals
- detected deterministic patterns
- compact `ai_memory`
- active goals

Avoid:

- full transaction history
- personally sensitive notes
- unnecessary timestamps unless pattern-relevant

## Memory System

Memory should be compact and product-owned.

Store:

- recurring merchants
- preferred tone
- sensitive categories
- primary goal
- behavior summary
- known helpful nudges

Do not store:

- raw emotional diary text
- guesses as facts
- shame-based labels

Example memory:

```json
{
  "preferredTone": "calm",
  "recurringMerchants": ["Uber", "Café Nin"],
  "sensitiveCategories": ["food"],
  "primaryGoal": {
    "title": "Viaje a Oaxaca",
    "targetAmount": 28000,
    "currentAmount": 12400
  },
  "behaviorSummary": "Responds well to small, specific suggestions. Avoid strong warnings."
}
```

## Financial Clarity Score

Score should never feel like judgment.

Inputs:

- budget pace
- goal progress
- spending volatility
- recurring spend visibility
- impulse cluster frequency
- month-over-month trend

Output:

```json
{
  "score": 82,
  "label": "Claro y en calma",
  "drivers": ["ritmo del mes", "consistencia de hábitos", "avance hacia metas"]
}
```

## Insight Tone Rules

Good:

- “Tus gastos nocturnos aparecen con más frecuencia esta semana.”
- “Reducir un poco los viajes en Uber aceleraría tu meta de Oaxaca.”
- “Estás gastando con menos impulso que el mes pasado.”

Avoid:

- “You overspent.”
- “You failed your budget.”
- “You need to stop spending.”
- “Here are 10 ways to improve productivity.”

## Notification Rules

Vale notifications are rare.

Rules:

- Max 1 proactive nudge per day.
- Never send shame-based warnings.
- Do not notify during late-night stress windows unless user opted in.
- Prefer reflection over instruction.
- Use actionable, tiny suggestions.

Examples:

- “Pequeño patrón: Uber subió esta semana. Puedes revisarlo luego.”
- “Tu ritmo va estable. Buen momento para avanzar Oaxaca.”
- “Los gastos pequeños sumaron más hoy. Nada grave, solo visible.”

## Security

Required:

- Supabase Row Level Security on every user table.
- Claude key only in Edge Function secrets.
- Never call Claude directly from the mobile app.
- Validate all Edge Function payloads.
- Store model outputs with source model and timestamp.
- Treat AI output as suggestions, not truth.

## Mobile Integration

Current safe implementation:

- `app/modal.tsx` has a local fast parser and detection preview.
- `lib/ai/*` contains portable contracts, model routing, prompts, and local analytics.

Future app flow:

1. User types `Uber 350`.
2. App parses instantly and shows optimistic category.
3. App calls `expense-ingest`.
4. Backend persists and enriches.
5. App receives refined category/insight.
6. Insight appears quietly in Home.

## Implementation Roadmap

### Phase 1 — Stable Local Intelligence

- Keep local parsing.
- Use `lib/ai/behavior-engine.ts`.
- Generate mock insights from local expense events.
- No network dependency.

### Phase 2 — Supabase Persistence

- Add auth.
- Add expenses/goals tables.
- Add RLS.
- Replace mock dashboard with real user data.

### Phase 3 — Edge AI

- Add `expense-ingest`.
- Add Claude Haiku categorization fallback.
- Store AI outputs.

### Phase 4 — Behavioral Engine

- Scheduled daily analysis.
- Subscription detection.
- Clarity scoring.
- Goal acceleration.

### Phase 5 — Monthly Stories + Notifications

- Monthly narrative.
- Notification planner.
- Quiet notification policies.

## Engineering Rule

The AI should never make the UI slower.

Every AI feature must have:

- an immediate local fallback
- a cached state
- a timeout
- a concise output
- a non-judgmental tone

