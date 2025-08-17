import styled from "styled-components";
import ButtonComponents from "../../components/ButtonComponents/ButtonComponents";

export const WrapperTypeProduct = styled.div`
    display: flex;
    align-items: center;
    gap:16px;
    justify-content: space-between ;
    font-size:20px;
    height:44px;
`
export const WraaperButtonMore = styled(ButtonComponents)`
    &:hover {
        color: #fff;
        background: rgb(13,92,182);
        span {
            color:#fff;
        }
    }
    width: 100%;
    text-align:center;
`
export const WrapperProducts = styled.div`
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 15px;
    margin-top: 20px;
    width: 100%;
`