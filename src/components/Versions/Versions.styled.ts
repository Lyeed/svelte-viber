import styled, { css } from "styled-components";
import { Button } from "../library/Button";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    padding: 48px 24px;
    flex: 1;
    gap: 18px;
    overflow: auto;
    border: 1px solid #313438;
    border-top-left-radius: 10px;
    border-bottom: none;
    max-width: 600px;

    @media only screen and (max-width: 600px) {
        padding: 12px 6px;
        min-height: 420px;
        border-top-left-radius: 0;
    }
`;

export const Item = styled.div<{
    $user: boolean;
}>`
    display: flex;
    flex-direction: column;
    padding: 16px;
    font-size: 18px;
    border-radius: 14px;
    width: fit-content;
    ${({ $user }) =>
        $user
            ? css`
                  background: #dc5013;
                  margin-left: auto;
                  border-bottom-right-radius: 4px;
                  align-items: flex-end;
              `
            : css`
                  background: #431f6a;
                  border-bottom-left-radius: 4px;
              `}
`;

export const ResetButton = styled(Button)`
    margin-left: auto;
    background: transparent;

    @media only screen and (max-width: 600px) {
        margin: 0;
    }
`;

export const ResetContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
`;
