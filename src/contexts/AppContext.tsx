import {
    type SetStateAction,
    type Dispatch,
    type PropsWithChildren,
    createContext,
    useEffect,
    useMemo,
    useState,
    type JSX,
} from "react";
import type { AppGenVersion } from "src/@types/app";
import { type SupportedModel } from "src/@types/models";

interface IAppContext {
    model: SupportedModel | null;
    setModel: Dispatch<SetStateAction<SupportedModel | null>>;
    versions: AppGenVersion[];
    setVersions: Dispatch<SetStateAction<AppGenVersion[]>>;
    selected: number | null;
    setSelected: Dispatch<SetStateAction<number | null>>;
}

const AppContext = createContext<IAppContext>({} as IAppContext);

export const AppProvider = ({ children }: PropsWithChildren): JSX.Element => {
    const [versions, setVersions] = useState<AppGenVersion[]>([]);

    const [selected, setSelected] = useState<number | null>(null);

    const [model, setModel] = useState<SupportedModel | null>(null);

    const context = useMemo(
        () => ({
            versions,
            setVersions,
            selected,
            setSelected,
            model,
            setModel,
        }),
        [versions, selected, model]
    );

    useEffect(() => {
        setSelected(versions.length === 0 ? null : 0);
    }, [versions]);

    return (
        <AppContext.Provider value={context}>{children}</AppContext.Provider>
    );
};

export default AppContext;
