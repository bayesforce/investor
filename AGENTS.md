# Investor Repository Engineering Contract

## About

Investor is a Bayesforce product: an AI-native investment research and market intelligence platform helping researchers move across the world, countries, regions, sectors, value chains, companies, events, and investment theses.

## Objective

Ship maintainable, production-quality software that a human can understand and operate without AI assistance. Optimize for clarity and correctness over minimum code or maximum abstraction.

## Research Integrity and Access

- Separate observation, inference, and scenario throughout the product. Distinguish reported facts, derived metrics, modelled or estimated exposures, and hypothetical scenarios; never present inferred links, proxy data, or simulated outputs as reported facts or causal proof.
- Anchor research in provenance and time. Preserve canonical entity IDs and entity types (so, for example, a country is never confused with a company), units, currencies, reporting periods, sources, publication dates, freshness, and point-in-time (`as-of`) semantics across features.
- Represent incomplete, missing, stale, or lower-granularity coverage explicitly instead of inventing precision. Do not present unfinished behavior, mock data, or ranked research leads as live functionality or assured investment outcomes.
- Make Investor's identity as a Bayesforce product explicit and consistent. Preserve authentication, authorization, tenant boundaries, rate limits, abuse controls, and data-licensing restrictions; never expose protected research data, private theses, or licensed source content to unauthorized users, clients, or automated agents.

## Before Editing

- Inspect relevant code, tests, and existing conventions before modifying anything.
- For nontrivial work, identify affected capabilities, contracts, risks, and a short implementation plan.
- Keep changes scoped. Do not silently refactor unrelated code, change public contracts, add dependencies, or introduce infrastructure.

## Git Workflow

- `main` is production; `dev` is the integration branch. After initialization, create short-lived branches from `dev`, named `<type>/<capability>/<description>`.
- Merge changes into `dev` through PRs. Only the same repository's `dev` branch may be promoted to `main` through a PR; do not commit directly to either branch.
- Commit, push, merge, or deploy only when authorized by the user. Release PRs include a Semantic Versioning bump and changelog.

## Architecture and Code Organization

- Organize by business capability and not technical layer, with directional dependencies and no circular feature imports. Colocate a capability's behavior, contracts, and integrations.
- Prefer descriptive domain names, explicit inputs/outputs, strong types, detailed understandable error messages, and cohesive functions.
- Avoid generic utils/helpers/common dumping grounds, speculative abstractions, and clever code.
- Prefer short maintainable files. Treat ~400 lines per file as a review signal, not a hard limit. Split by responsibility, never arbitrarily. Refactor for cognitive complexity and mixed responsibilities, not line count alone.
- Comment purposefully to explain intent, invariants, and non-obvious tradeoffs. Let names and types explain mechanics; do not narrate obvious code.
- Handle failures explicitly. No shortcuts, workarounds, or smart patchworks. Solve issues via best engineering practices.

## Correctness

- Apply risk-based testing: prioritize business-critical logic, complex behavior, API contracts, security boundaries, and bug regressions. Avoid redundant, trivial, or implementation-coupled tests; do not require new tests for every change.
- Keep unit tests in a dedicated `tests/` folder within the feature or module they exercise, such as `features/screener/tests/`; do not scatter test files alongside production files. Put tests spanning multiple features under `frontend/tests/` or `backend/tests/`, grouped by purpose.
- Prefer fast, deterministic unit tests; add integration and end-to-end tests selectively for cross-component behavior and critical user journeys.
- Run tests when the user requests them, normally before a commit. Do not automatically run or repeat test suites after every prompt. Report clearly when tests have not been run.
- Never weaken existing tests or bypass required checks to make changes pass. Validate inputs, enforce authorization, protect secrets, and keep side effects explicit.

## Reference

Read `docs/system-design/` for structural changes and `docs/product-design/` for visual changes, when they exist.
