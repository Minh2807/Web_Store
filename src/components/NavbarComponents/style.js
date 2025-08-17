import styled from "styled-components";

export const WrapperLabelText = styled.h4`
    color: rgb(56,56,61);
    font-size: 14px;
    font-weight:500;
`
export const WrapperTextValue = styled.div`
    color: rgn(56,56,61);
    font-size:12px;
    font-weight:400;
`
export const WrapperContent = styled.div`
    dispaly:flex;
    flex-direction:column; // các phần tử được sắp xếp theo chiều dọc 
    gap:12px;
`
export const WrapperTextPrice = styled.div`
    margin-top: 5px;
    padding:4px;
    color:rgb(56,56,61);
    border-radius:20px;
    background:rgb(238,238,238);
    width:fit-content; // chiều rộng sẽ tự động co bằng nột dung bên trong nó 
`