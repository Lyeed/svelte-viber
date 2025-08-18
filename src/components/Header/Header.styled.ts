import styled from "styled-components";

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

    & a:visited,
    & a {
        color: inherit;
    }
`;

export const Container = styled.header`
    display: flex;
    align-items: center;

    @media only screen and (max-width: 600px) {
        flex-direction: column;
        margin-bottom: 48px;
    }
`;
