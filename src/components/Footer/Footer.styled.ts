import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    margin: 0 70px;
    width: calc(100% - 140px);
    padding: 12px;
    color: #a2a6a7;

    @media only screen and (max-width: 600px) {
        flex-direction: column;
        align-items: center;
        margin: 48px 0 0 0;
        width: 100%;
        gap: 12px;
    }
`;

export const AuthorLink = styled.a`
    color: inherit;
    transition: color 200ms;
    &:visited {
        color: inherit;
    }
    &:hover {
        color: white;
    }
`;
