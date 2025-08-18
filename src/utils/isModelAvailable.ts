import { SupportedModel } from "src/@types/models";

export const isModelAvailable = (model: SupportedModel): boolean => {
    if (import.meta.env.VITE_API_ENABLE === "true") {
        return import.meta.env.VITE_API_AVAILABLE_MODELS.includes(model);
    }

    switch (model) {
        case SupportedModel.DEEP_SEEK: {
            return Boolean(import.meta.env.VITE_OPEN_ROUTER_API_KEY);
        }

        case SupportedModel.GEMINI: {
            return Boolean(import.meta.env.VITE_GOOGLE_GEMINI_API_KEY);
        }

        case SupportedModel.CHAT_GPT: {
            return Boolean(import.meta.env.VITE_CHAT_GPT_API_KEY);
        }
    }
};
