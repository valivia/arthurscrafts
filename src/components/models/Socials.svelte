<script lang="ts">
    import { PUBLIC_INSTAGRAM } from '$app/env/public';
    import LogoInstagram from "virtual:icons/carbon/logoInstagram";
    import EmailIcon from "virtual:icons/carbon/email";
    import { reveal } from '#components/parts/Email.svelte';
    let email = "#";
</script>

<section>
    <a
        target="_blank"
        href="https://www.instagram.com/{PUBLIC_INSTAGRAM}"
        aria-label="Instagram profile"
    >
        <LogoInstagram />
    </a>
    <span>

    </span>
    <a target="_blank" href={email} aria-label="Email" onmouseenter={() => email = `mailto: ${reveal()}`}>
        <EmailIcon />
    </a>
</section>

<style lang="scss">
    section {
        font-size: 1.5rem;
        padding-block: 1rem;
        a:hover {
            color: var(--theme-accent);
        }
    }
</style>
