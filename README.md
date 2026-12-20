# Investor

Investor is a Bayesforce product. This repository contains the Svelte research workspace and a FastAPI scaffold.

## Run with Docker

The frontend installs `@bayesforce/ui` from GitHub Packages. Authenticate once with `npm login --scope=@bayesforce --auth-type=legacy --registry=https://npm.pkg.github.com` using a token with `read:packages` before building locally or with Docker.

```sh
docker compose up --build
```

Open the UI at `http://localhost:8080` and the API at `http://localhost:8000/api`. Stop with `docker compose down`.

## Local development

Frontend requirements are Node.js 24.16.0 and pnpm 11.23.0.

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1
```

See [backend/README.md](backend/README.md) for the Python command.

Open `/map` for the interactive administrative map workspace, also available under Economic Atlas → Map. It progressively reveals locally tiled countries, regions, cities and India districts, with a live metric scale. See the [geography source and rebuild instructions](frontend/src/lib/data/economic-atlas/geography/README.md).
