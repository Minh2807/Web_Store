import React, { Fragment } from 'react'
import { NavbarComponents } from '../../components/NavbarComponents/NavbarComponents'
import { CardComponents } from '../../components/CardComponents/CardComponents'
import { Col, Pagination, Row } from 'antd'
import { WrapperNavBar, WrapperProducts } from './style'

export const TypeProductPage = () => {
    const onChange = () =>{}
  return (
    <div style={{width:'100%',background:'#efefef'}}>
        < div style={{width:'1270px' , margin:'0 auto' }}>
            <Row style={{flexWrap:'nowrap',paddingTop:'10px'}}> {/**nowrap có tác dụng các item sẽ nằm trên một hàng không xuống dòng kể cả không đủ chỗ chỉ bị ép thu nhỏ lại  */}
                <WrapperNavBar span={4} >
                    <NavbarComponents/>
                </WrapperNavBar>
                <Col span={20} >
                    <WrapperProducts >
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                    </WrapperProducts>
                    <div style={{ display: 'flex',justifyContent:'center',marginTop:'10px'}}>
                        <Pagination defaultCurrent={2} total={100} onChange={onChange} />
                    </div>
                </Col>
            </Row>
        </div>
    </div>
  )
}
export default TypeProductPage;