# Backend Engineering Contract

Stack: FastAPI.

The repository [AGENTS.md](../AGENTS.md) applies throughout this subtree. The rules below are backend-specific.

## Architecture

- Keep HTTP routers focused on transport validation, authorization, orchestration, and response mapping.
- Keep substantive business rules independent of HTTP, ORM models, and job entry points. Introduce ports, repositories, and provider adapters where complexity or integrations justify the boundary; simple CRUD does not require separate domain or use-case layers.
- Use explicit transactions and clearly owned state transitions.

## Database Boundary

- `../../bayesforce-data/` owns database schemas, migrations, seeds, and snapshot manifests. Do not create a local `alembic/` directory or duplicate migration history here.
- Application ORM mappings and request/response schemas may live here; keep database mappings compatible with the centrally managed schema.
- Keep database ownership separate from other products; do not access their tables directly. Use explicit APIs or versioned data feeds for cross-domain access.

## Contracts and Failures

- Use typed request/response schemas and consistent, safe API errors.
- Include contextual diagnostics and correlation IDs in logs without exposing sensitive data.

## Research Data and Lineage

- Return research metrics, relationships, and model outputs with explicit classification (`reported`, `derived`, `estimated`, or `scenario`), units, currency, reporting period, source identity, publication date, freshness, and revision context where relevant. Represent missing, stale, or proxy coverage explicitly rather than substituting aggregates or zero values.
- Avoid silent mixing of currencies, units, or fiscal calendars. Preserve canonical entity identity (with explicit entity type and identifiers) and point-in-time (`as-of`) semantics so historical queries reconstruct what was known at the requested date, and saved theses or evidence snapshots retain their original inputs instead of mutating silently when new data arrives.
- Keep scenario computations separate from stored observations. Expose calculation inputs, assumptions, and source record references for derived ratios, exposure paths, and AI-assisted summaries, and state inadequate coverage rather than fabricating precision.
- Keep cache freshness consistent with data revisions, restatements, and corporate actions; exclude draft, private, or unlicensed records from unauthorized responses.

## Background Work

- Introduce queues and workers only when the workload or reliability requirements justify them. Job handlers orchestrate reusable application behavior.
- Design durable jobs with appropriate idempotency, retries, backoff, timeouts, observability, and failure handling. Maintain consistency between database state and asynchronous events where necessary.
