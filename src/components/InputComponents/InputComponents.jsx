import { Input } from "antd";
import React from "react";

const InputComponents = ({size,placeholder,bordered,style,...rests}) => {
    return(
        <Input 
            size={size} 
            placeholder={placeholder} 
            variant="borderless"
            style={style}
            {...rests} 
        ></Input>
    )
}
export default InputComponents