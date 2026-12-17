<svelte:head>
  <title>Investor | Bayesforce</title>
  <meta name="description" content="Welcome to Investor, a Bayesforce product." />
</svelte:head>

<main>
  <p>Bayesforce</p>
  <h1>Welcome to Investor.</h1>
</main>

<style>
  main {
    display: grid;
    align-content: center;
    gap: 1rem;
    min-height: 100svh;
    max-width: 76rem;
    margin-inline: auto;
    padding: clamp(1.5rem, 6vw, 5rem);
  }

  p {
    color: var(--bf-accent-text);
    font-size: 1rem;
    font-weight: 600;
  }

  h1 {
    max-width: 12ch;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 500;
    line-height: 1.15;
  }
</style>
