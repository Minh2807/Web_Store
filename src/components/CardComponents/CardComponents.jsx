import { Card } from 'antd'
import React from 'react'
import { StyleNameProduct, WrapperDiscountText, WrapperPriceText, WrapperReporText,WrapperCardStyle, WrapperStyleTextSell } from './style'
import {StarFilled} from  "@ant-design/icons"
import logo from '../../assets/images/logo.jpg';
import { Image } from 'antd';


export const CardComponents = () => {
  return (
    <WrapperCardStyle
      hoverable
      styles={{
        header: { width: '100%', height: '200px' },
        body: { padding: 10 }
      }}
      style={{ width: '100%' }}  
      cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
    >
      <img 
        src={logo}
        style={{ 
          width:'68px' , height: '14px' , position: 'absolute' , top: '-1px', left:'-1px',
          borderTopLeftRadius:'3px'
        }}
      />
      <StyleNameProduct>Quần áo </StyleNameProduct>
      <WrapperReporText> 
        <span style={{marginRight:'4px'}}>4.96</span> <StarFilled style={{ fontSize:'12px' , color:'yellow'}} />
        <WrapperStyleTextSell> | Đã bán 100+</WrapperStyleTextSell>
      </WrapperReporText>
      <WrapperPriceText><span style={{marginRight:'8px'}}> 1.000.000đ</span> <WrapperDiscountText>-5%</WrapperDiscountText> </WrapperPriceText>
    </WrapperCardStyle>
  )
}
