import {
    type ChangeEventHandler,
    type FormEventHandler,
    useCallback,
    useContext,
    useState,
    type JSX,
} from "react";
import AppContext from "src/contexts/AppContext";
import { useSendPrompt } from "src/utils/useSendPrompt";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons/faSpinner";
import { SupportedModel } from "src/@types/models";
import { isModelAvailable } from "src/utils/isModelAvailable";
import { SubmitButton, Container, Input, Models } from "./Prompt.styled";

export const Prompt = (): JSX.Element => {
    const { setVersions, versions, selected, setModel, model } =
        useContext(AppContext);

    const [value, setValue] = useState("");

    const { mutate, isLoading } = useSendPrompt();

    const handleModelChange = useCallback<
        ChangeEventHandler<HTMLSelectElement>
    >(
        (event) => {
            setModel(event.currentTarget.value as SupportedModel);
        },
        [setModel]
    );

    const handleValueChange = useCallback<ChangeEventHandler<HTMLInputElement>>(
        (event) => {
            setValue(event?.currentTarget.value);
        },
        []
    );

    const handleSubmit = useCallback<FormEventHandler<HTMLFormElement>>(
        (event) => {
            event.preventDefault();
            if (isLoading || !value || !model) {
                return;
            }

            void mutate({
                prompt: value,
                lastVersion:
                    selected === null ? null : (versions[selected] ?? null),
            })
                .then((response) => {
                    setVersions((previous) => [
                        {
                            id: crypto.randomUUID(),
                            message: response.message,
                            date: Date.now(),
                            code: response.code,
                            prompt: value,
                            model,
                        },
                        ...previous,
                    ]);
                    setValue("");
                })
                .catch((error: unknown) => {
                    console.error(error);
                });
        },
        [value, mutate, isLoading, versions, selected, setVersions, model]
    );

    return (
        <Container onSubmit={handleSubmit}>
            <Models required value={model ?? ""} onChange={handleModelChange}>
                <option disabled value="">
                    Choose your LLM
                </option>
                {Object.values(SupportedModel).map((m) => (
                    <option key={m} disabled={!isModelAvailable(m)} value={m}>
                        {m}
                    </option>
                ))}
            </Models>
            <Input
                required
                placeholder={
                    versions.length > 0
                        ? "Refine your idea."
                        : "Type a feeling, get a page."
                }
                value={value}
                onChange={handleValueChange}
            />
            <SubmitButton
                $size={44}
                type="submit"
                disabled={isLoading}
                $toggled={isLoading}
                title={model ? "" : "You must choose a LLM first"}
            >
                {isLoading ? (
                    <FontAwesomeIcon pulse icon={faSpinner} />
                ) : (
                    "Send"
                )}
            </SubmitButton>
        </Container>
    );
};
