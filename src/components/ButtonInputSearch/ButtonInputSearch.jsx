import React from "react";
import Input from "antd/es/input/Input";
import { Button } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import InputComponents from "../InputComponents/InputComponents";
import ButtonComponents from "../ButtonComponents/ButtonComponents";

const ButtonInputSearch = (props) => {
    const { size , placeholder , textButton,bordered,backgroundColorInput ='#fff',backgroundColorButton='rgb(13,92,182)',colorButton='#fff' } = props // truyền lại khi muốn dùng nhiều lần 
    return(
        <div style={{display:'flex'}}> 
            <InputComponents 
                size={size} 
                placeholder={placeholder} 
                bordered={bordered} 
                style={{backgroundColor: backgroundColorInput }} 
            />
            <ButtonComponents 
                size={size} 
                styleButton={{background: backgroundColorButton,border: !bordered &&  'none'}} 
                icon={<SearchOutlined color={colorButton} style={{color:'#fff'}} />}
                textButton={textButton}
                styleTextButton={{color: colorButton}}
                >
            </ButtonComponents>
        </div>
    )
}
export default ButtonInputSearch