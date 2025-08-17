import React from "react";
import { Button } from "antd";

const ButtonComponents = ({ size, styleButton, styleTextButton, textButton, ...rests }) => {
    return (
        <Button 
            size={size}
            style={styleButton}
            {...rests}
        >
            <span style={styleTextButton}>{textButton}</span>
        </Button>
    );
};

export default ButtonComponents;

/**
 * Lưu ý :
 * {..rests} sẽ gom tất cả các props còn lại khi truyền vào nhưng vẫn chưa được liệt kê 
 * khi button có props mới thì khi dùng {..rests} thì vẫn được truyền mà không cần sửa code  
 * 
 */