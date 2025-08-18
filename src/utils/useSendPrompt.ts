import { useCallback, useContext, useState } from "react";
import {
    SupportedModel,
    type PromptPayload,
    type PromptResponse,
} from "src/@types/models";
import googleGeminiModel from "src/models/GoogleGemini";
import deepSeekModel from "src/models/Deepseek";
import chatGptModel from "src/models/ChatGpt";
import AppContext from "src/contexts/AppContext";

type UseSendPrompt = () => {
    isLoading: boolean;
    mutate: (payload: PromptPayload) => Promise<PromptResponse>;
};

export const useSendPrompt: UseSendPrompt = () => {
    const { model } = useContext(AppContext);

    const [isLoading, setIsLoading] = useState(false);

    const mutate = useCallback(
        async (payload: PromptPayload): Promise<PromptResponse> => {
            let response: PromptResponse = {
                code: "",
                message: "",
            };

            if (!model) {
                return response;
            }

            setIsLoading(true);

            if (import.meta.env.VITE_API_ENABLE === "true") {
                const apiResponse = await fetch(
                    `${import.meta.env.VITE_API_URL}/prompt`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            ...payload,
                            model,
                        }),
                    }
                );

                if (!apiResponse.ok || apiResponse.status !== 200) {
                    setIsLoading(false);
                    throw new Error("Invalid response");
                }

                setIsLoading(false);
                return (await apiResponse.json()) as PromptResponse;
            }

            try {
                switch (model) {
                    case SupportedModel.GEMINI: {
                        response = await googleGeminiModel.prompt(payload);
                        break;
                    }

                    case SupportedModel.DEEP_SEEK: {
                        response = await deepSeekModel.prompt(payload);
                        break;
                    }

                    case SupportedModel.CHAT_GPT: {
                        response = await chatGptModel.prompt(payload);
                        break;
                    }
                }
            } catch (error) {
                console.error(error);
            }

            setIsLoading(false);
            return response;
        },
        [model]
    );

    return {
        isLoading,
        mutate,
    };
};
