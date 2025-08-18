import LogoUrl from "src/assets/logo.webp";
import type { JSX } from "react";
import { Container, Title } from "./Header.styled";

export const Header = (): JSX.Element => (
    <Container>
        <img height={128} width={128} src={LogoUrl} />
        <Title>
            SvelteViber
            <small>
                Where AI meets <a target="_blank" rel="noreferrer" href="https://svelte.dev/">Svelte</a>. You type an idea → the AI instantly
                generates a live Svelte page → you can refine it through a
                natural chat.
            </small>
        </Title>
    </Container>
);
