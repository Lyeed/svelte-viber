import styled, { css } from "styled-components";
import { Button } from "../library/Button";

export const Container = styled.form`
    display: flex;
    gap: 6px;
    overflow: auto;
    margin: 0 8px 8px 8px;
    padding: 8px;
    border: 1px solid #313438;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;

    @media only screen and (max-width: 600px) {
        flex-direction: column;
        margin: 0;
    }
`;

export const Input = styled.input`
    padding: 0 24px;
    flex: 1;
    background: #141518;
    border-radius: 8px;
    border: 1px solid #313438;
    font-size: 18px;
    min-height: 44px;

    &::placeholder {
        color: #a2a6a7;
    }
`;

export const SubmitButton = styled(Button)`
    width: 140px;
    font-weight: 600;
    font-size: 22px;
    ${({ $toggled }) =>
        $toggled
            ? css`
                  color: white;

                  &:disabled {
                      opacity: 1;
                      cursor: progress;
                  }
              `
            : css`
                  background: transparent;
              `}

    @media only screen and (max-width: 600px) {
        width: 100%;
    }
`;

export const Models = styled.select`
    cursor: pointer;
    padding: 0 12px;
    background: #141518;
    border-radius: 8px;
    border: 1px solid #313438;
    font-size: 18px;
    min-height: 44px;
`;
