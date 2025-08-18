import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import favicons from "@peterek/vite-plugin-favicons";
import { viteStaticCopy } from "vite-plugin-static-copy";

// https://vite.dev/config/
export default defineConfig((env) => ({
    base: env.mode === "production" ? "/svelte-viber/" : "/",
    assetsInclude: ["**/*.png"],
    publicDir: "./public",
    plugins: [
        tsconfigPaths(),
        react(),
        viteStaticCopy({
            // Copies Svelte dependency in order for it to be served to allow live Svelte rendering at runtime
            targets: [
                {
                    src: "node_modules/svelte",
                    dest: "./",
                },
            ],
        }),
        favicons("src/assets/logo.webp", {
            path: env.mode === "production" ? "/svelte-viber/" : "/",
            appName: "SvelteViber, AI powered Svelte playground",
            appDescription:
                "SvelteViber is a playground where AI meets Svelte. You type an idea → the AI instantly generates a live Svelte page → you can refine it through a natural chat.",
            background: "#0e0e0e",
            theme_color: "#ffffff",
            developerName: "Lyeed",
            developerURL: "https://github.com/Lyeed/svelte-viber",
            manifestMaskable: true,
            icons: {
                android: { offset: 16 } as unknown as boolean,
                appleIcon: { offset: 16 } as unknown as boolean,
                appleStartup: { offset: 16 } as unknown as boolean,
                favicons: { offset: 16 } as unknown as boolean,
                windows: { offset: 16 } as unknown as boolean,
                yandex: { offset: 16 } as unknown as boolean,
            },
        }),
    ],
    server: {
        port: 8080,
    },
    optimizeDeps: {
        include: [
            "shallowequal",
            "react-is",
            "hoist-non-react-statics",
            "prop-types",
            "@fortawesome/free-solid-svg-icons/*",
        ], // Non-esm dependencies
    },
}));
