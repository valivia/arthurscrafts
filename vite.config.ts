import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import Icons from "unplugin-icons/vite";
import { fileURLToPath } from "url";

export default defineConfig({
    css: {
        preprocessorOptions: {
            scss: {
                loadPaths: [
                    fileURLToPath(new URL("./src/styles", import.meta.url)),
                ],
            },
        },
    },
    plugins: [
        sveltekit({
            preprocess: [vitePreprocess()],
            adapter: adapter({ fallback: "404.html", strict: true }),
            experimental: {
                remoteFunctions: true,
            },
        }),
        Icons({ compiler: "svelte", autoInstall: true }),
    ],
});
