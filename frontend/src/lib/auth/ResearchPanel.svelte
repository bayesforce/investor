<script lang="ts">
  import InvestorWordmark from '#lib/brand/InvestorWordmark.svelte';
</script>

<aside class="product-panel" aria-labelledby="product-heading">
  <a class="brand" href="/" aria-label="Investor home"><InvestorWordmark inverse /></a>

  <div class="product-introduction">
    <h2 id="product-heading">Company research<br />with economic context.</h2>
    <p>Explore how countries, sectors, and value chains affect a business.</p>
  </div>

</aside>

<style>
  .product-panel {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
    min-height: 100svh;
    padding: 56px clamp(40px, 5vw, 80px) 36px;
    background: var(--bf-graphite);
    color: var(--bf-warm-white);
  }

  .brand { align-self: flex-start; color: inherit; text-decoration: none; }
  .product-introduction { width: 100%; max-width: 460px; margin-block: auto; padding-block: 80px; }
  h2 { font-size: clamp(30px, 2.75vw, 42px); font-weight: 450; letter-spacing: -1px; line-height: 1.3; }
  p { max-width: 430px; margin-top: 28px; color: color-mix(in srgb, var(--bf-warm-white) 84%, var(--bf-graphite)); font-size: 19px; line-height: 1.7; }
  @media (max-width: 800px) { .product-panel { display: none; } }
</style>
