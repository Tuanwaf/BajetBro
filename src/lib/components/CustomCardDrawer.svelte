<script>
  // Slide-up drawer listing the picture card designs (PICTURE_CARD_DESIGNS).
  // The preview at the top is a mini card painted exactly like the real one
  // (same background, text colours and border), with sample numbers, so the
  // readability is visible before picking. Nothing is applied until "Use this
  // design" -- closing just discards the browse.
  import { PICTURE_CARD_DESIGNS } from '../constants.js';

  let { open = false, current = null, onPick, onClose } = $props();

  let picked = $state(null);

  $effect(() => {
    if (!open) return;
    picked = PICTURE_CARD_DESIGNS.find((d) => d.key === current) ?? PICTURE_CARD_DESIGNS[0] ?? null;
  });
</script>

<div class="cc-backdrop" class:open onclick={onClose} aria-hidden="true"></div>
<div class="cc-drawer" class:open role="dialog" aria-modal="true" aria-label="Custom card designs">
  <div class="cc-grab"></div>
  <div class="cc-hd">
    <h3>Custom design</h3>
    <button class="icon-btn" aria-label="Close" onclick={onClose}>
      <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>

  {#if picked}
    <div class="cc-card" style="background:{picked.bg}; border-color:{picked.accent}; box-shadow:4px 4px 0 {picked.accent}; color:{picked.fg};">
      <div class="cc-k" style="color:{picked.dim};">Balance</div>
      <div class="cc-amt"><span style="color:{picked.dim};">RM</span>1,234.56</div>
      <div class="cc-stats">
        <div><div class="cc-k" style="color:{picked.dim};">Income</div><div class="cc-v" style="color:var(--good);">RM 0.00</div></div>
        <div class="r"><div class="cc-k" style="color:{picked.dim};">Spending</div><div class="cc-v" style="color:var(--red);">RM 0.00</div></div>
      </div>
    </div>
    <div class="cc-caption"><span class="cc-name">{picked.label}</span></div>
  {/if}

  <div class="cc-grid">
    {#each PICTURE_CARD_DESIGNS as d (d.key)}
      <button class="cc-item" class:selected={picked?.key === d.key} onclick={() => (picked = d)}>
        <span class="cc-thumb" style="background:url('{d.art}') right center / cover no-repeat, {d.base};"></span>
        <span class="cc-lbl">{d.label}</span>
      </button>
    {/each}
  </div>

  <button class="save-btn cc-use" disabled={!picked} onclick={() => picked && onPick(picked.key)}>Use this design</button>
</div>

<style>
  .cc-backdrop {
    position: fixed; inset: 0; z-index: 80;
    background: rgba(0, 0, 0, 0.45);
    opacity: 0; pointer-events: none;
    transition: opacity 0.25s ease;
  }
  .cc-backdrop.open { opacity: 1; pointer-events: auto; }

  /* Sized to fit the designs without scrolling on a normal phone (4-column
     grid), so there's no nested scroller in the common case -- see
     FAB_KEYBOARD_SCROLL_BUG.md. overflow-y is only a fallback for short
     screens. */
  .cc-drawer {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 81;
    max-width: 520px; margin: 0 auto;
    max-height: 92dvh; overflow-y: auto; scrollbar-width: none;
    background: var(--ink);
    border: 2px solid var(--stroke-2); border-bottom: none;
    border-radius: 24px 24px 0 0;
    padding: 8px 16px calc(env(safe-area-inset-bottom, 0px) + 16px);
    box-sizing: border-box;
    transform: translateY(105%);
    transition: transform 0.34s cubic-bezier(0.32, 0.72, 0, 1);
    will-change: transform;
  }
  .cc-drawer::-webkit-scrollbar { display: none; }
  .cc-drawer.open { transform: translateY(0); }

  .cc-grab { width: 40px; height: 5px; border-radius: 3px; background: var(--stroke-2); opacity: 0.3; margin: 2px auto 8px; }
  .cc-hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .cc-hd h3 { margin: 0; font-family: var(--display); font-size: 18px; font-weight: 700; }

  /* Mini version of the real bank card (BankCard.svelte's look). */
  .cc-card {
    max-width: 300px; margin: 0 auto;
    border: 2px solid; border-radius: 18px;
    padding: 30px 16px 14px;
    aspect-ratio: 1.7; box-sizing: border-box;
    display: flex; flex-direction: column; justify-content: flex-end;
  }
  .cc-k { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }
  .cc-amt { font-family: var(--mono); font-variant-numeric: tabular-nums; font-size: 26px; font-weight: 700; margin: 2px 0 10px; }
  .cc-amt span { font-size: 13px; font-weight: 600; margin-right: 3px; }
  .cc-stats { display: flex; justify-content: space-between; }
  .cc-stats .r { text-align: right; }
  .cc-v { font-size: 12.5px; font-weight: 700; margin-top: 2px; }

  .cc-caption { max-width: 300px; margin: 10px auto 12px; }
  .cc-name { font-weight: 700; font-size: 14px; }

  .cc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px 6px; margin-bottom: 14px; }
  .cc-item {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    background: none; border: none; padding: 0; min-width: 0;
  }
  .cc-thumb {
    display: block; width: 100%; aspect-ratio: 1.586;
    border-radius: 8px; border: 2px solid var(--stroke-2);
  }
  .cc-item.selected .cc-thumb { outline: 2px solid var(--gold); outline-offset: 1px; }
  .cc-lbl {
    font-size: 9.5px; font-weight: 600; color: var(--dim);
    max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  /* Pinned so it's reachable even on a short screen where the drawer has
     to scroll. */
  .cc-use { width: 100%; position: sticky; bottom: 0; }
  .cc-use:disabled { opacity: 0.4; }
</style>
