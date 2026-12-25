<script lang="ts">
  interface NavItem {
    label: string;
    href: string;
  }

  interface Props {
    items: NavItem[];
    activePath?: string;
  }

  const { items, activePath = "/" }: Props = $props();

  let open = $state(false);

  function close() {
    open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") close();
  }
</script>

<svelte:window onkeydown={onKeydown} />

<button
  type="button"
  class="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-stone-700 dark:text-stone-200"
  aria-expanded={open}
  aria-controls="mobile-nav"
  aria-label={open ? "Close menu" : "Open menu"}
  onclick={() => (open = !open)}
>
  <span class="{open ? 'i-lucide-x' : 'i-lucide-menu'} size-5" aria-hidden="true"></span>
</button>

{#if open}
  <div
    id="mobile-nav"
    class="absolute inset-x-0 top-16 border-b border-stone-300/70 bg-[#f3eadc] px-5 py-4 shadow-lg dark:border-white/10 dark:bg-[#100e0c]"
  >
    <nav class="flex flex-col gap-1" aria-label="Mobile">
      {#each items as item (item.href)}
        <a
          href={item.href}
          aria-current={activePath === item.href ? "page" : undefined}
          class="rounded-xl px-3 py-3 text-base font-bold text-stone-700 dark:text-stone-200"
          onclick={close}
        >
          {item.label}
        </a>
      {/each}
    </nav>
  </div>
{/if}
