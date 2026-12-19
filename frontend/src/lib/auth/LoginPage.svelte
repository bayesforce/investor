<script lang="ts">
  import LoginForm from './LoginForm.svelte';
  import ResearchPanel from './ResearchPanel.svelte';
  import InvestorWordmark from '#lib/brand/InvestorWordmark.svelte';
</script>

<svelte:head>
  <meta name="description" content="Sign in to Investor, the Bayesforce investment research workspace for studying companies, economies, and investment ideas." />
</svelte:head>

<main class="login-page">
  <ResearchPanel />
  <div class="account-pane">
    <div class="form-container">
      <div class="mobile-brand"><InvestorWordmark /></div>
      <LoginForm />
    </div>
    <div class="copyright">© {new Date().getFullYear()} Bayesforce</div>
  </div>
</main>

<style>
  .login-page { display: grid; grid-template-columns: 1fr 1.1fr; min-height: 100svh; background: var(--bf-warm-white); }
  .account-pane { position: relative; display: flex; flex-direction: column; justify-content: center; align-items: center; min-width: 0; min-height: 100svh; padding: 40px 48px 72px; }
  .form-container { width: 100%; max-width: 400px; margin-block: auto; }
  .mobile-brand { display: none; }
  .copyright { position: absolute; bottom: 36px; color: var(--bf-slate-gray); font-size: 12px; }
  @media (max-width: 1000px) and (min-width: 801px) { .account-pane { padding-inline: 32px; } }
  @media (max-width: 800px) {
    .login-page { grid-template-columns: 1fr; }
    .account-pane { padding: 40px 24px 32px; }
    .mobile-brand { display: block; margin-bottom: 36px; }
    .copyright { position: static; margin-top: 40px; }
  }
</style>
