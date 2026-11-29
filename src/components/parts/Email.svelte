
<script lang="ts" module>
    import { PUBLIC_EMAIL } from "$app/env/public";
    export function reveal() {
      let decoded = ""
        for (let [i, value] of PUBLIC_EMAIL.entries()) {
            if (i % 2 == 0) {
                value = value.split("").reverse().join("");
            }
            decoded += value;
        }
       return decoded;
    }
</script>

<script lang="ts">
    let email: null | string = $state(null);
</script>

{#if email}
    <a href="mailto:{email}">{email}</a>
{:else}
    <button onclick={() => email = reveal()}>Show email</button>
{/if}

<style lang="scss">
    button,
    a {
        all: unset;
        text-decoration: underline;
        cursor: pointer;

        &:hover {
            color: var(--theme-accent);
        }
    }
</style>
