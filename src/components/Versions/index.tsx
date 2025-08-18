import { Fragment, useCallback, useContext, type JSX } from "react";
import AppContext from "src/contexts/AppContext";
import {
    Container,
    Item,
    ResetButton,
    ResetContainer,
} from "./Versions.styled";

export const Versions = (): JSX.Element => {
    const { setSelected, versions, setVersions } = useContext(AppContext);

    const handleReset = useCallback(() => {
        setVersions([]);
        setSelected(null);
    }, [setVersions, setSelected]);

    return (
        <Container>
            {versions.length > 0 ? (
                <ResetContainer>
                    <ResetButton $size={32} type="button" onClick={handleReset}>
                        Start over
                    </ResetButton>
                    or enhance what’s already here.
                </ResetContainer>
            ) : null}
            {versions.map((version) => (
                <Fragment key={version.id}>
                    <Item key={version.id} data-id={version.id} $user={false}>
                        <b>{version.model}</b>
                        {version.message || "-"}
                    </Item>
                    <Item $user data-id={version.id}>
                        {version.prompt}
                    </Item>
                </Fragment>
            ))}
            <Item $user={false}>Hello 👋</Item>
        </Container>
    );
};
