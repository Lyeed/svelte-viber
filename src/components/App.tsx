import { AppProvider } from "src/contexts/AppContext";
import type { JSX } from "react";
import { Container, Page } from "./App.styled";
import { Preview } from "./Preview";
import { Prompt } from "./Prompt";
import { Versions } from "./Versions";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const App = (): JSX.Element => (
    <AppProvider>
        <Page>
            <Header />
            <Container>
                <Versions />
                <Preview />
            </Container>
            <Prompt />
        </Page>
        <Footer />
    </AppProvider>
);
