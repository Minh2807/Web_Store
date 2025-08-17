import { Col, Image } from "antd";
import InputNumber from "antd/es/input-number";
import styled from "styled-components";

export const WrapperStyleImageSmall = styled(Image)`
    height:64px;
    width:64px;
`

export const WrapperStyleColImage = styled(Col)`
    flex-basis: unset;  // xác định kích thước ban đầu và reset nó về giá trị mặc định
    display:flex;
`
export const WrapperStyleNameProduct = styled.h1`
    color: rgb(36,36,36);
    font-size: 24px;
    font-weight: 100;
    line-height:32px;
    word-break: break-word;
`
export const WrapperStyleTextSell =styled.span`
    font-size: 15px;
    line-height: 24px;
    color:rgb(120,120,120);
`
export const WrapperPriceProduct = styled.div`
    background: rgb(250,250,250);
    border-radius:4px;
`
export const WrapperPriceTextProduct = styled.h1`
    font-size: 32px;
    line-height: 40px;
    margin-right:8px;
    font-weight:500;
    padding:10px;
    margin-top:10px;
`

export const WrapperAddressProduct = styled.div`
    span.address{
        text-decoration:underline;
        font-size:15px;
        line-height:24px;
        font-weight:500;
        white-space:nowrap;
        overflow: hidden;
        text-overflow: ellipsisl;
    }
    span.change-address{
        color: rgb(11,116,229);
        font-size: 16px;
        line-height:24px;
        font-weight: 500;
    }
`

export const WrapperQualityProduct = styled.div`
    display:flex;
    gap:4px;
    align-items:center;
    border-radius: 4px;
    width:100px;
    border:1px solid #ccc;
`

export const WrapperInputNumber = styled(InputNumber)`
    &.ant-input-number .ant-input-number-sm {
        width: 100px;
        height: 36px; 
        border-top:none;
        border-bottom:none;
        padding: 0 12px;  
        &.ant-input-number-handler-wrap{
            display: none !important;
        } 
    }
    input {
        height: 100%;        
        padding: 0;
        font-size: 14px;
        text-align: center;
    }
`