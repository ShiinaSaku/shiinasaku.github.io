<script lang="ts">
  import { slide } from "svelte/transition";

  interface Heading {
    slug: string;
    text: string;
    depth: number;
  }

  interface Props {
    headings: Heading[];
    variant?: "sidebar" | "mobile";
  }

  const { headings, variant = "sidebar" }: Props = $props();

  let activeSlug = $state("");
  let open = $state(false);
  let indicatorTop = $state(0);
  let indicatorHeight = $state(0);
  let listEl: HTMLOListElement | undefined;

  const currentSlug = $derived(activeSlug || headings[0]?.slug || "");
  const activeHeading = $derived(
    headings.find((heading) => heading.slug === currentSlug) ?? headings[0],
  );

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function measureIndicator() {
    if (!listEl || !currentSlug) return;
    const active = listEl.querySelector<HTMLElement>(`[data-toc-link="${CSS.escape(currentSlug)}"]`);
    if (!active) return;
    indicatorTop = active.offsetTop;
    indicatorHeight = active.offsetHeight;
  }

  function updateActive() {
    const offset = 132;
    let current = headings[0]?.slug ?? "";
    for (const heading of headings) {
      const el = document.getElementById(heading.slug);
      if (!el) continue;
      if (el.getBoundingClientRect().top - offset <= 0) current = heading.slug;
    }
    activeSlug = current;
    measureIndicator();
  }

  function goTo(event: MouseEvent, slug: string) {
    const target = document.getElementById(slug);
    if (!target) return;
    event.preventDefault();
    activeSlug = slug;
    open = false;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    history.replaceState(null, "", `#${slug}`);
    requestAnimationFrame(measureIndicator);
  }

  function attachList(node: HTMLOListElement) {
    listEl = node;
    updateActive();
    measureIndicator();
    return () => {
      if (listEl === node) listEl = undefined;
    };
  }
</script>

<svelte:window onscroll={updateActive} onresize={updateActive} />

{#snippet list()}
  <nav class="toc-nav" aria-label="Table of contents">
    <div class="toc-track" aria-hidden="true">
      <span
        class="toc-indicator"
        style:transform={`translateY(${indicatorTop}px)`}
        style:height={`${indicatorHeight}px`}
      ></span>
    </div>
    <ol {@attach attachList} class="toc-list">
      {#each headings as heading (heading.slug)}
        <li>
          <a
            href={`#${heading.slug}`}
            data-toc-link={heading.slug}
            aria-current={currentSlug === heading.slug ? "location" : undefined}
            class={[
              "toc-link",
              heading.depth === 3 ? "is-sub" : "is-root",
              currentSlug === heading.slug && "is-active",
            ]}
            onclick={(event) => goTo(event, heading.slug)}
          >
            {heading.text}
          </a>
        </li>
      {/each}
    </ol>
  </nav>
{/snippet}

{#if headings.length > 1}
  {#if variant === "mobile"}
    <div class="toc-mobile">
      <button
        type="button"
        class="toc-toggle"
        aria-expanded={open}
        aria-controls="mobile-toc-panel"
        onclick={() => (open = !open)}
      >
        <span class="toc-toggle-copy">
          <span class="toc-kicker">On this page</span>
          <span class="toc-current">{activeHeading?.text ?? "Contents"}</span>
        </span>
        <span class={["i-lucide-chevron-down toc-chevron", open && "is-open"]} aria-hidden="true"></span>
      </button>
      {#if open}
        <div id="mobile-toc-panel" class="toc-panel" transition:slide={{ duration: 220 }}>
          {@render list()}
        </div>
      {/if}
    </div>
  {:else}
    <div class="toc-sidebar">
      <p class="toc-kicker">On this page</p>
      <p class="toc-jp" lang="ja">目次</p>
      {@render list()}
    </div>
  {/if}
{/if}

<style>
  .toc-kicker {
    margin: 0;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #a83824;
  }

  :global(.dark) .toc-kicker {
    color: #d86a4c;
  }

  .toc-jp {
    margin: 0.2rem 0 0.9rem;
    font-family: var(--font-jp);
    font-size: 0.78rem;
    letter-spacing: 0.12em;
    color: #78716c;
  }

  .toc-nav {
    position: relative;
    display: grid;
    grid-template-columns: 2px 1fr;
    gap: 0.85rem;
  }

  .toc-track {
    position: relative;
    width: 2px;
    border-radius: 999px;
    background: rgb(26 20 16 / 0.1);
  }

  :global(.dark) .toc-track {
    background: rgb(243 234 220 / 0.12);
  }

  .toc-indicator {
    position: absolute;
    left: 0;
    width: 2px;
    border-radius: 999px;
    background: #c4452d;
    transition:
      transform 220ms cubic-bezier(0.16, 1, 0.3, 1),
      height 220ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .toc-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .toc-link {
    display: block;
    padding: 0.38rem 0;
    color: #78716c;
    text-decoration: none;
    line-height: 1.35;
    transition: color 160ms ease;
  }

  .toc-link.is-root {
    font-size: 0.86rem;
    font-weight: 700;
  }

  .toc-link.is-sub {
    padding-left: 0.85rem;
    font-size: 0.78rem;
    font-weight: 500;
    color: #a8a29e;
  }

  .toc-link:hover,
  .toc-link.is-active {
    color: #1a1410;
  }

  :global(.dark) .toc-link:hover,
  :global(.dark) .toc-link.is-active {
    color: #f3eadc;
  }

  .toc-link.is-active {
    color: #8a2e1e;
  }

  :global(.dark) .toc-link.is-active {
    color: #e3947c;
  }

  .toc-sidebar {
    padding: 1rem 0 0.25rem;
  }

  .toc-mobile {
    margin: 1.5rem 0 0;
    overflow: hidden;
    border: 1px solid rgb(26 20 16 / 0.1);
    border-radius: 1.1rem;
    background: rgb(255 252 247 / 0.7);
  }

  :global(.dark) .toc-mobile {
    border-color: rgb(243 234 220 / 0.1);
    background: rgb(255 255 255 / 0.03);
  }

  .toc-toggle {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.9rem 1rem;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
  }

  .toc-toggle-copy {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.2rem;
  }

  .toc-current {
    overflow: hidden;
    font-size: 0.92rem;
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .toc-chevron {
    width: 1.1rem;
    height: 1.1rem;
    flex-shrink: 0;
    transition: transform 180ms ease;
  }

  .toc-chevron.is-open {
    transform: rotate(180deg);
  }

  .toc-panel {
    padding: 0 1rem 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .toc-indicator,
    .toc-chevron,
    .toc-link {
      transition: none;
    }
  }
</style>
