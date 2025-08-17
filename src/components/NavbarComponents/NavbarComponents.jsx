import React from 'react'
import { WrapperContent, WrapperLabelText, WrapperTextPrice, WrapperTextValue } from './style'
import { Checkbox, Col , Rate } from 'antd'

export const NavbarComponents = () => {
    const renderContent = (type , options) => {
        switch (type) {
            case 'text':
                return options.map((option, index) => (
                    <WrapperTextValue key={index}>{option}</WrapperTextValue>
                ));
            case 'checkbox':
                return(
                    <Checkbox.Group style={{ width: '100%' , display:'flex',flexDirection:'column',gap:'12px' }} >
                        {
                            options.map((option) =>{
                                return(
                                    <Checkbox style={{marginLeft:'0px'}} value={option.value} key={option.value}> {option.label}</Checkbox>
                                )
                            })
                        }
                        <Checkbox value="A">A</Checkbox>
                        <Checkbox value="B">B</Checkbox>
                    </Checkbox.Group>
                )
            case 'star':
                return options.map((option , index) => {
                    console.log('star',option);
                    return(
                        <div key={index} style={{display:'flex' , gap:'4px'}}>
                            <Rate style={{fontSize:'12px'}} disabled value={option} />
                            <span> {`từ ${option} sao`} </span>
                        </div>
                    )     
                });
            case 'price':
                return options.map((option,index) => {
                    return (
                        <WrapperTextPrice key={index}>
                            {option}
                        </WrapperTextPrice>
                    )
                })
            default: 
                return null;
        }
    }
    
    return (
    <div>
        <WrapperLabelText>label</WrapperLabelText>
        <WrapperContent>
            {renderContent('text',['Quần nam ','Quần nữ','Quần trẻ em '])}
        </WrapperContent>
        <WrapperContent>
            {renderContent('checkbox',[
                {value:'a',label: 'A'},
                {value:'b',label: 'B'}
            ])}  
        </WrapperContent>
        <WrapperContent>
            {renderContent('star',[3,4,5])}  
        </WrapperContent>
        <WrapperContent>
            {renderContent('price',['dưới 40', ' trên 50000'])}  
        </WrapperContent>
    </div>
    )
}
