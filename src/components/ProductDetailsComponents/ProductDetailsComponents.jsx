import { Col, Row,Image } from 'antd'
import React from 'react'
import imageProduct from '../../assets/images/imageProduct1.jpg'
import imageProductSmall from '../../assets/images/imageProduct1.jpg'
import { WrapperAddressProduct, WrapperInputNumber, WrapperPriceProduct, WrapperPriceTextProduct, WrapperQualityProduct, WrapperStyleColImage, WrapperStyleImageSmall, WrapperStyleNameProduct, WrapperStyleTextSell } from './style'
import {StarFilled , PlusOutlined,MinusOutlined} from  "@ant-design/icons"
import ButtonComponents from '../ButtonComponents/ButtonComponents'

const ProductDetailsComponents = () => {
  return (
    <Row style={{padding:'16px',background:'#fff',borderRight:'4px'}}>
      <Col span={10} style={{borderRight:'1px solid #e5e5e5',paddingLeft:'8px'}}> 
        <Image src={imageProduct} alt="image product" preview={false}/>
        <Row style={{paddingTop:'10px',justifyContent:'space-between'}}>
          <WrapperStyleColImage span={4}>
            <WrapperStyleImageSmall src={imageProductSmall} alt="image small" preview={false}/>
          </WrapperStyleColImage>
          <WrapperStyleColImage span={4}>
            <WrapperStyleImageSmall src={imageProductSmall} alt="image small" preview={false}/>
          </WrapperStyleColImage>
          <WrapperStyleColImage span={4}>
            <WrapperStyleImageSmall src={imageProductSmall} alt="image small" preview={false}/>
          </WrapperStyleColImage>
          <WrapperStyleColImage span={4}>
            <WrapperStyleImageSmall src={imageProductSmall} alt="image small" preview={false}/>
          </WrapperStyleColImage>
          <WrapperStyleColImage span={4}>
            <WrapperStyleImageSmall src={imageProductSmall} alt="image small" preview={false}/>
          </WrapperStyleColImage>
          <WrapperStyleColImage span={4}>
            <WrapperStyleImageSmall src={imageProductSmall} alt="image small" preview={false}/>
          </WrapperStyleColImage>
        </Row>
      </Col>
      <Col span={14} style={{paddingLeft:'10px'}}>
        <WrapperStyleNameProduct>Nội dung viết ở đây</WrapperStyleNameProduct>
        <div>
          <StarFilled style={{ fontSize:'12px' , color:'yellow'}} />
          <StarFilled style={{ fontSize:'12px' , color:'yellow'}} />
          <StarFilled style={{ fontSize:'12px' , color:'yellow'}} />
          <WrapperStyleTextSell> | Đã bán 100+</WrapperStyleTextSell>
        </div>
        <WrapperPriceProduct>
          <WrapperPriceTextProduct>200.000<sup>đ</sup></WrapperPriceTextProduct>
        </WrapperPriceProduct>
        <WrapperAddressProduct>
          <span > Giao đến</span>
          <span className='address' > Bắc Giang </span>
          <span className='change-address'>Đổi địa chỉ</span>
        </WrapperAddressProduct>
        <div style={{margin:'10px 0px 20px' , borderTop:'1px solid #e5e5e5', borderBottom:'1px solid #e5e5e5'}}>
          <div style={{marginBottom:'10px'}}>Số lượng</div>
          <WrapperQualityProduct>
            <button style={{border:'none',background:'transparent'}}>
              <PlusOutlined style={{color:'#000' ,fontSize:'20px'}} size="10" />
            </button>
        
            <WrapperInputNumber min={1} max={10} defaultValue={3} size="small" />

            <button style={{border:'none',background:'transparent'}}>
              <MinusOutlined style={{color:'#000' ,fontSize:'20px'}} size="10" />
            </button>
            
          </WrapperQualityProduct>
        </div>
        <div style={{display:'flex',textAlign:'center',gap:'12px'}}>
          <ButtonComponents 
                size={20} 
                styleButton={{background: 'rgb(255,57,69)',height:'48px',width:'220px',border:'none',borderRadius:'4px'}} 
                textButton="Chọn mua"
                styleTextButton={{color: "#fff", fontSize:'15px',fontWeight:700}}>
          </ButtonComponents>
          <ButtonComponents 
                size={20} 
                styleButton={{background: '#fff',height:'48px',width:'220px',border:'1px solid rgb(13,92,182)',borderRadius:'4px'}} 
                textButton="Mua trả sau "
                styleTextButton={{color: "rgb(13,92,182)", fontSize:'15px'}}>
          </ButtonComponents>
        </div>
      </Col>
    </Row>
  )
}

export default ProductDetailsComponents