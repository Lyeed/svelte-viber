import styled, { css } from "styled-components";

export const Button = styled.button<{
    $toggled?: boolean;
    $rounded?: boolean;
    $size: number;
}>`
    white-space: nowrap;
    margin: 0;
    background: #191a1d;
    padding: 0 16px;
    border: 1px solid #313438;
    border-radius: 8px;
    font: inherit;
    cursor: pointer;
    height: ${({ $size }) => `${$size}px`};
    transition:
        background 200ms,
        border-color 200ms;
    ${({ $toggled }) =>
        $toggled
            ? css`
                  background: #ff4d00;
                  border-color: #ff4d00;
              `
            : null}
    ${({ $rounded, $size }) =>
        $rounded
            ? css`
                  width: ${`${$size}px`};
                  padding: 0;
              `
            : css`
                  width: fit-content;
              `}

    &:not(:disabled):active {
        background: #ff4d00;
    }
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;
