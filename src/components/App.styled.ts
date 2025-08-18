import styled from "styled-components";

export const Container = styled.main`
    display: flex;
    flex: 1;
    padding: 0 8px;
    overflow: hidden;

    @media only screen and (max-width: 600px) {
        flex-direction: column-reverse;
        padding: 0;
    }
`;

export const Title = styled.h1`
    font-family: "Space Grotesk", sans-serif;
    font-optical-sizing: auto;
    font-weight: 700;
    font-style: normal;
    display: flex;
    flex-direction: column;
    margin: 0;
    font-size: 48px;
    & > small {
        font-size: 16px;
        font-weight: 600;
    }
`;

export const Header = styled.header`
    display: flex;
    align-items: center;
`;

export const Logo = styled.img``;

export const Page = styled.div`
    display: flex;
    flex-direction: column;
    background: #0f1112;
    flex: 1;
    overflow: hidden;
    margin: 60px 60px 0 60px;
    border-radius: 12px;
    padding: 15px 40px;

    @media only screen and (max-width: 1024px) {
        margin: 10px 10px 0 10px;
        padding: 4px 10px;
    }

    @media only screen and (max-width: 600px) {
        overflow: initial;
    }
`;
