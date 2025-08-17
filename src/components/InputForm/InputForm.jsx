import React, { useState } from 'react';
import { WrapperInputStyle } from './style';

const InputForm = ({ placeholder = "Nhập text", ...restProps }) => {
  const [valueInput, setValueInput] = useState('');

  return (
    <WrapperInputStyle
      placeholder={placeholder}
      value={valueInput}
      onChange={(e) => setValueInput(e.target.value)}
      {...restProps}
    />
  );
};


export default InputForm;
