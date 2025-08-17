import React from "react";
import { Col, Row,Input, Flex, Badge } from 'antd';
import { WrapperHeader, WrapperTextHearder , WrapperHeaderAccount ,WrapperTextHearderSmall} from "./style";
import { UserOutlined } from '@ant-design/icons';
import { CaretDownOutlined } from "@ant-design/icons";
import { ShoppingCartOutlined } from "@ant-design/icons";
import ButtonInputSearch from "../ButtonInputSearch/ButtonInputSearch";

const { Search } = Input;

const HeaderComponents = () => {
  return (
    <div style={{width:'100%' , background:'rgb(26,148,255)', display:'flex',justifyContent:'center'}}>
      <WrapperHeader>
          <Col span={5}>
            <WrapperTextHearder >
              TRẦN NGỌC MINH
            </WrapperTextHearder>
          </Col>
          <Col span={13}>
            <ButtonInputSearch
                placeholder="input search text"
                textButton='Tìm kiếm '
                size="large"
                bordered={false}
            />
          </Col>
          <Col span={6} style={{display:'Flex', gap : '54px',alignItems:"center"}}>    
            <WrapperHeaderAccount>
                <UserOutlined style={{fontSize : '30px'}} />
                <div>
                    <WrapperTextHearderSmall>Đăng nhập / Đăng ký </WrapperTextHearderSmall>
                    <div>
                        <WrapperTextHearderSmall>Tài khoản  </WrapperTextHearderSmall>
                        <CaretDownOutlined />
                    </div>
                </div>
            </WrapperHeaderAccount>
            <div> 
                <Badge count={4} size="small">  {/** dùng để hiển thị một dấu hiệu nhỏ */}
                  <ShoppingCartOutlined style={{fontSize : '30px', color:'#fff'}}/>
                </Badge>
                <WrapperTextHearderSmall>Giỏ hàng </WrapperTextHearderSmall>
            </div>
          </Col>
      </WrapperHeader>
    </div>
  );
};

export default HeaderComponents;
