<script lang="ts">
  import { tick } from 'svelte';
  import { Alert, Button, Icon, InputDescription, InputError } from '@bayesforce/ui';
  import ProviderSignIn from './ProviderSignIn.svelte';

  type View = 'login' | 'signup' | 'recovery';
  type FieldName = 'name' | 'email' | 'password';
  type FieldErrors = Partial<Record<FieldName, string>>;
  let view = $state<View>('login');
  let email = $state('');
  let password = $state('');
  let name = $state('');
  let showPassword = $state(false);
  let feedback = $state('');
  let providerFeedback = $state('');
  let heading: HTMLHeadingElement;
  let errors = $state<FieldErrors>({});

  async function changeView(next: View) {
    view = next;
    errors = {};
    feedback = '';
    providerFeedback = '';
    password = '';
    showPassword = false;
    await tick();
    heading?.focus();
  }

  function selectProvider(provider: 'Google' | 'Microsoft') {
    errors = {};
    feedback = '';
    providerFeedback = `${provider} ${view === 'signup' ? 'sign-up' : 'sign-in'} is currently unavailable. Please try again later.`;
  }

  function fieldError(input: HTMLInputElement): string | undefined {
    if (input.name === 'name') {
      if (!input.value.trim()) return 'Enter your full name.';
      if (input.value.length > 150) return 'Use 150 characters or fewer for your name.';
    }
    if (input.name === 'email') {
      if (!input.value.trim()) return 'Enter your email address.';
      if (input.validity.typeMismatch) return 'Enter a valid email address, such as name@example.com.';
      if (input.value.length > 254) return 'Use an email address with 254 characters or fewer.';
    }
    if (input.name === 'password') {
      if (!input.value) return view === 'signup' ? 'Create a password.' : 'Enter your password.';
      if (view === 'signup' && input.value.length < 12) return 'Use at least 12 characters for your password.';
    }
    return undefined;
  }

  function validateField(input: HTMLInputElement) {
    errors = { ...errors, [input.name]: fieldError(input) };
  }

  function editField(input: HTMLInputElement) {
    feedback = '';
    providerFeedback = '';
    // Revalidate an invalid field while editing, without flagging untouched fields.
    if (errors[input.name as FieldName]) validateField(input);
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const inputs = [...form.querySelectorAll<HTMLInputElement>('input')];
    const nextErrors: FieldErrors = {};
    for (const input of inputs) {
      const message = fieldError(input);
      if (message) nextErrors[input.name as FieldName] = message;
    }
    errors = nextErrors;
    feedback = '';
    providerFeedback = '';
    const firstInvalid = inputs.find((input) => nextErrors[input.name as FieldName]);
    if (firstInvalid) {
      await tick();
      firstInvalid.focus();
      return;
    }

    // Replace this failure with the account service response when it is connected.
    // Credential failures should use a generic message that does not identify which field matched.
    feedback = view === 'login'
      ? 'Sign-in is currently unavailable. Please try again later.'
      : view === 'signup'
        ? 'Account creation is currently unavailable. Please try again later.'
        : 'Password recovery is currently unavailable. Please try again later.';
  }
</script>

<svelte:head>
  <title>{view === 'recovery' ? 'Reset password' : view === 'signup' ? 'Create account' : 'Sign in'} · Investor</title>
</svelte:head>

<section class="account-panel" aria-labelledby="auth-title">
  <div class="form-introduction">
    <h1 id="auth-title" bind:this={heading} tabindex="-1">{view === 'recovery' ? 'Reset your password' : view === 'signup' ? 'Create your account' : 'Sign in to Investor'}</h1>
    <p>{view === 'recovery' ? 'Enter the email address you use for Investor.' : view === 'signup' ? 'For individual researchers and investment teams.' : 'Continue to your investment research workspace.'}</p>
  </div>

  <form method="POST" novalidate onsubmit={submit}>
    {#if view === 'signup'}
      <div class="field">
        <label for="full-name">Full name</label>
        <input id="full-name" name="name" autocomplete="name" placeholder="Your full name" bind:value={name} required maxlength="150" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} onblur={(event) => validateField(event.currentTarget)} oninput={(event) => editField(event.currentTarget)} />
        {#if errors.name}<InputError id="name-error" aria-live="polite">{errors.name}</InputError>{/if}
      </div>
    {/if}
    <div class="field">
      <label for="email">Email address</label>
      <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" bind:value={email} required maxlength="254" spellcheck="false" autocapitalize="none" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} onblur={(event) => validateField(event.currentTarget)} oninput={(event) => editField(event.currentTarget)} />
      {#if errors.email}<InputError id="email-error" aria-live="polite">{errors.email}</InputError>{/if}
    </div>
    {#if view !== 'recovery'}
      <div class="field">
        <div class="password-heading">
          <label for="password">Password</label>
          {#if view === 'login'}<button class="text-button" type="button" onclick={() => changeView('recovery')}>Forgot password?</button>{/if}
        </div>
        <div class="password-field">
          <input id="password" name="password" type={showPassword ? 'text' : 'password'} autocomplete={view === 'signup' ? 'new-password' : 'current-password'} placeholder={view === 'signup' ? 'Create a password' : 'Enter your password'} bind:value={password} required minlength={view === 'signup' ? 12 : undefined} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : view === 'signup' ? 'password-guidance' : undefined} onblur={(event) => validateField(event.currentTarget)} oninput={(event) => editField(event.currentTarget)} />
          <button type="button" class="reveal-password" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onclick={() => (showPassword = !showPassword)}><Icon name={showPassword ? 'ViewOff' : 'View'} size="md" /></button>
        </div>
        {#if errors.password}
          <InputError id="password-error" aria-live="polite">{errors.password}</InputError>
        {:else if view === 'signup'}
          <InputDescription id="password-guidance">Use at least 12 characters.</InputDescription>
        {/if}
      </div>
    {/if}
    <Button type="submit" variant="accent" size="lg" fullWidth class="auth-submit">{view === 'login' ? 'Sign in' : view === 'signup' ? 'Create account' : 'Send reset instructions'}</Button>
    {#if feedback}<Alert severity="error" description={feedback} />{/if}
  </form>

  {#if view !== 'recovery'}
    <div class="email-divider"><span>Or continue with</span></div>
    <ProviderSignIn mode={view} feedback={providerFeedback} onSelect={selectProvider} />
  {/if}

  <div class="account-navigation">
    {#if view === 'recovery'}
      <button type="button" class="text-button" onclick={() => changeView('login')}>Back to sign in</button>
    {:else if view === 'signup'}
      <span>Already have an account?</span><button type="button" class="text-button" onclick={() => changeView('login')}>Sign in</button>
    {:else}
      <span>New to Investor?</span><button type="button" class="text-button" onclick={() => changeView('signup')}>Create an account</button>
    {/if}
  </div>
</section>

<style>
  .account-panel { min-width: 0; width: 100%; }
  h1 { margin: 0; font-size: 30px; font-weight: 550; letter-spacing: -.6px; line-height: 1.25; }
  h1:focus { outline: none; }
  .form-introduction > p { margin-top: 10px; color: var(--bf-slate-gray); font-size: 14px; line-height: 1.6; }
  .email-divider { display: flex; align-items: center; gap: 14px; margin-block: 24px; color: var(--bf-slate-gray); font-size: 12px; }
  .email-divider::before, .email-divider::after { content: ''; height: 1px; flex: 1; background: var(--bf-border-gray); }
  form { display: flex; flex-direction: column; gap: 22px; margin-top: 32px; }
  form :global(.auth-submit) { min-height: 50px; border-radius: 8px; font-size: 15px; font-weight: 550; box-shadow: 0 2px 3px color-mix(in srgb, var(--bf-accent-text) 10%, transparent); }
  form :global(.auth-submit:focus-visible) { outline-color: var(--bf-accent-text); }
  .field { display: grid; gap: 8px; }
  label { font-size: 14px; font-weight: 550; }
  input { display: block; width: 100%; height: 48px; padding: 0 14px; background: var(--bf-warm-white); border: 1px solid var(--bf-border-gray); border-radius: 8px; color: var(--bf-graphite); font: inherit; font-size: 16px; transition: border-color 150ms ease, box-shadow 150ms ease; }
  input::placeholder { color: var(--bf-slate-gray); }
  /* Browsers enforce their autofill background; an inset fill preserves our surface color. */
  input:autofill, input:-webkit-autofill {
    box-shadow: 0 0 0 1000px var(--bf-warm-white) inset;
    -webkit-text-fill-color: var(--bf-graphite);
    caret-color: var(--bf-graphite);
    transition: border-color 150ms ease;
  }
  input:hover { border-color: var(--bf-slate-gray); }
  input[aria-invalid='true'] { border-color: var(--bf-accent-text); }
  .field :global(.bf-field-error), .field :global(.bf-field-description) { margin-top: 0; }
  input:focus-visible { border-color: var(--bf-accent-text); outline: 2px solid var(--bf-accent-text); outline-offset: 3px; }
  .password-field { position: relative; }
  .password-field input { padding-right: 52px; }
  .reveal-password { position: absolute; right: 3px; top: 3px; display: grid; place-items: center; width: 42px; height: 42px; padding: 0; border: 0; border-radius: 4px; color: var(--bf-slate-gray); background: transparent; cursor: pointer; }
  .reveal-password:hover { color: var(--bf-graphite); background: var(--bf-surface-ivory); }
  .text-button { min-height: 32px; padding: 0; background: transparent; border: 0; color: var(--bf-accent-text); font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }
  .text-button:hover { text-decoration: underline; text-underline-offset: 4px; }
  .password-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 24px; }
  .password-heading .text-button { min-height: 24px; font-size: 13px; }
  .account-navigation { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: 24px; color: var(--bf-slate-gray); font-size: 14px; }
  @media (max-width: 800px) { h1 { font-size: 28px; } }
</style>
