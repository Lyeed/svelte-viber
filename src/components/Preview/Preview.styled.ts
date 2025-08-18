import styled from "styled-components";

export const PreviewIframe = styled.iframe`
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    border: 0;
`;

export const CodeEditor = styled.textarea`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #191a1e;
    border: none;
    padding: 18px;
`;

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    border: 1px solid #313438;
    border-top-right-radius: 10px;
    border-left: none;

    @media only screen and (max-width: 600px) {
        min-height: 612px;
        border-left: 1px solid #313438;
        border-top-left-radius: 10px;
    }
`;

export const Header = styled.header`
    display: flex;
    gap: 6px;
    padding: 8px;
    justify-content: flex-end;
    border-bottom: 1px solid #313438;
`;

export const Content = styled.div`
    display: flex;
    position: relative;
    flex: 1;
    background: #191a1d;
`;

export const Placeholder = styled.div`
    display: flex;
    flex-direction: column;
    margin: auto;
    justify-content: center;
    align-items: center;
    text-align: center;
    font-size: 24px;
    font-weight: 600;
    padding: 0 8px 120px 8px;
`;
