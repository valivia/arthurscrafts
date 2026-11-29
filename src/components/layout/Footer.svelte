<script lang="ts">
    import Email from '#components/parts/Email.svelte';
    import { PUBLIC_INSTAGRAM } from '$app/env/public';
</script>

<footer>
    <section>
        <h2>Contact</h2>

            <span>
                Email: <Email/>
            </span>

            <span>
                Instagram:
                <a
                    href="https://www.instagram.com/{PUBLIC_INSTAGRAM}"
                    target="_blank"
                    aria-label="Instagram profile"
                >
                    @{PUBLIC_INSTAGRAM}
                </a>
            </span>
    </section>
    <div class="detail">
        <p>
            © Arthur Blight 2023 - {new Date().getFullYear()} All rights reserved.
        </p>
    </div>
</footer>

<style lang="scss">
    footer {
        position: relative;
        background-color: var(--theme-tertiary);
        display: flex;
        justify-content: center;
        gap: 2rem;
        text-align: center;

        padding-inline: 2rem;
        padding-block: 1.5rem 4rem;
        box-shadow: 0 0 10px 3px rgba(black, 0.8);

        section {
            display: flex;
            flex-direction: column;
            gap: 0.5em;

            h2 {
                font-size: 1.2em;
                margin-bottom: 0.5em;
                font-weight: 300;
            }

            span {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;

                opacity: 0.8;
                font-size: 0.9em;
            }
        }
    }

    a {
        text-decoration: underline;
        &:hover {
            color: var(--theme-accent);
        }
    }

    .detail {
        position: absolute;
        bottom: 1rem;
        font-size: 0.8rem;
        opacity: 0.8;
    }
</style>
