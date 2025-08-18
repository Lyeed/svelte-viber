/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_OPEN_ROUTER_API_KEY: string;
    readonly VITE_GOOGLE_GEMINI_API_KEY: string;
    readonly VITE_CHAT_GPT_API_KEY: string;
    readonly VITE_API_ENABLE: string;
    readonly VITE_API_URL: string;
    readonly VITE_API_AVAILABLE_MODELS: string;
}
