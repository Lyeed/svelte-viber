import type { JSX } from "react";
import { AuthorLink, Container } from "./Footer.styled";

export const Footer = (): JSX.Element => (
    <Container>
        <AuthorLink
            target="_blank"
            href="https://github.com/Lyeed/svelte-viber"
        >
            GitHub repository
        </AuthorLink>
        <AuthorLink target="_blank" href="https://lyeed.github.io">
            @Lyeed
        </AuthorLink>
    </Container>
);
