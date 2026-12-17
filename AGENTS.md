# Investor Engineering Contract

Investor is a Bayesforce product. Keep the frontend, API, and documentation understandable and scoped to this product.

Use Svelte with TypeScript for the frontend and FastAPI for the backend. Share reusable UI through `@bayesforce/ui` when a component is ready for reuse.

`main` is the production branch and `dev` is the integration branch. Create feature branches from the latest `dev`. Merge features into `dev` through pull requests. Promote only this repository’s `dev` into `main` through a pull request.

Keep routes and APIs small, validate inputs when behavior is added, and use accessible HTML. Do not present unfinished behavior as working product functionality.
