import {
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type JSX,
} from "react";
import { compile } from "svelte/compiler";
import AppContext from "src/contexts/AppContext";
import LogoUrl from "src/assets/logo.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretLeft } from "@fortawesome/free-solid-svg-icons/faCaretLeft";
import { faCaretRight } from "@fortawesome/free-solid-svg-icons/faCaretRight";
import { Button } from "../library/Button";
import {
    CodeEditor,
    Container,
    Content,
    Header,
    Placeholder,
    PreviewIframe,
} from "./Preview.styled";

export const Preview = (): JSX.Element => {
    const { versions, selected, setSelected } = useContext(AppContext);

    const last = useMemo(
        () => versions[selected ?? 0]?.code ?? null,
        [versions, selected]
    );

    const [viewCode, setViewCode] = useState(false);

    const [showPlaceholder, setShowPlaceholder] = useState(true);

    const iframeRef = useRef<HTMLIFrameElement>(null);

    const handleToggleCodePreview = useCallback(() => {
        setViewCode((previous) => !previous);
    }, []);

    const handleGoBackward = useCallback(() => {
        if (selected === null) return;
        setSelected((previous) => (previous ?? 0) + 1);
    }, [selected, setSelected]);

    const handleGoForward = useCallback(() => {
        if (selected === null) return;
        setSelected((previous) => Math.max((previous ?? 0) - 1, 0));
    }, [selected, setSelected]);

    useEffect(() => {
        if (!last) {
            setShowPlaceholder(true);
            return;
        }

        let jsCode = "";
        let error = "";

        try {
            const result = compile(last);

            jsCode = result.js.code
                .replace(
                    /from\s+['"]svelte\/internal['"]/g,
                    'from "./svelte/src/runtime/internal/index.js"'
                )
                .replace(
                    /from\s+['"]svelte['"]/g,
                    'from "./svelte/src/runtime/index.js"'
                )
                .replace(
                    /import\s+['"]svelte\/internal\/disclose-version['"]/g,
                    'import "./svelte/src/runtime/internal/disclose-version/index.js"'
                )
                .replaceAll(/\\u003c/g, "<")
                .replaceAll(/\\u003e/g, ">");
        } catch (error_: unknown) {
            error =
                error_ &&
                typeof error_ === "object" &&
                "message" in error_ &&
                typeof error_.message === "string"
                    ? error_.message
                    : typeof error_ === "string"
                      ? error_
                      : "An error occurred";
        }

        const html = `
            <!DOCTYPE html>
            <html>
                <head>
                    ${
                        jsCode
                            ? `<script type="module">${jsCode}const target = document.getElementById('svelte-root');new Component({ target });</script>`
                            : ""
                    }
                    <style>
                        body {
                            margin: 0;
                        }
                        body:has(> .svelte-viber-error) {
                            background: #191a1d;
                        }
                        .svelte-viber-error {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100vh;
                            width: 100vw;
                            color: #ca0e0e;
                            font-size: 24px;
                            text-align: center;
                        }
                    </style>
                </head>
                <body>
                    ${error ? `<span class="svelte-viber-error">${error}</span>` : ""}
                    <div id="svelte-root"></div>
                </body>
            </html>
        `;

        if (iframeRef.current) {
            iframeRef.current.srcdoc = html;
        }

        setShowPlaceholder(false);
    }, [last]);

    return (
        <Container>
            <Header>
                <Button
                    $rounded
                    title="Go to the previously generated code"
                    disabled={
                        versions.length === 0 ||
                        selected === versions.length - 1
                    }
                    $size={40}
                    onClick={handleGoBackward}
                >
                    <FontAwesomeIcon icon={faCaretLeft} />
                </Button>
                <Button
                    $rounded
                    title="Go to the next generated code"
                    style={{ marginRight: "auto" }}
                    disabled={selected === 0 || selected === null}
                    $size={40}
                    onClick={handleGoForward}
                >
                    <FontAwesomeIcon icon={faCaretRight} />
                </Button>
                <Button
                    disabled={selected === null}
                    $toggled={viewCode}
                    $size={40}
                    onClick={handleToggleCodePreview}
                >
                    View code
                </Button>
            </Header>
            <Content>
                {showPlaceholder ? (
                    <Placeholder>
                        <img width={180} height={180} src={LogoUrl} />
                        Your flow begins with a prompt.
                    </Placeholder>
                ) : null}
                {viewCode ? <CodeEditor readOnly value={last ?? ""} /> : null}
                <PreviewIframe
                    ref={iframeRef}
                    title="Svelte Preview"
                    style={{ display: showPlaceholder ? "none" : "initial" }}
                    tabIndex={-1}
                />
            </Content>
        </Container>
    );
};
