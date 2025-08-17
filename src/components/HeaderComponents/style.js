import { Row } from "antd";
import styled from "styled-components";

export const WrapperHeader = styled(Row)`
  background-color: rgb(26, 148, 255);
  align-items:center;
  gap: 16px;
  flex-wrap: nowrap;
  width:1270px;
  padding: 10px 0;
`;

export const WrapperTextHearder = styled.span`
  font-size: 18px;
  color: #fff;
  font-weight: bold;
  text-align: left;
`;

export const WrapperHeaderAccount = styled.div`
    display : flex;
    align-items : center;
    cursor:pointer;
    color: #fff;
    gap: 10px;
    font-size: 13px;
`;

export const WrapperTextHearderSmall = styled.span`
    font-size:13px;
    color:#fff;
    white-space: nowrap; // ngăn không cho nội dung xuống dòng - toàn bộ nội dung sẽ nằm trên một dòng 
` 