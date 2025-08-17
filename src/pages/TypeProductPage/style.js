import { Col } from "antd"
import styled from "styled-components"

export const WrapperProducts = styled.div`
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 15px;
    margin-top: 20px;
    width: 100%;
`

export const WrapperNavBar = styled(Col)`
    background:#fff;
    margin-right:10px;
    border-radius:6px;
    padding : 10px;
    height: fit-content; /*Chiều cao của phần tử sẽ tự co lại vừa đủ để chứa nội dung bên trong */
    margin-top:20px; 
    width: 200px;
`
