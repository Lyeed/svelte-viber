import type { SupportedModel } from "./models";

export interface AppGenVersion {
    id: string;
    date: number;
    message: string;
    code: string;
    prompt: string;
    model: SupportedModel;
}
