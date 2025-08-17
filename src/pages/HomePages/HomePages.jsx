import React from "react";
import { TypeProduct } from "../../components/TypeProduct/TypeProduct";
import Item from "antd/es/list/Item";
import { WraaperButtonMore, WrapperProducts, WrapperTypeProduct } from "./style";
import { SlideComponents } from "../../components/SlideComponets/SlideComponents";
import Slide1 from '../../assets/images/imageSlide1.webp';
import Slide2 from '../../assets/images/imageSlide2.webp';
import Slide3 from '../../assets/images/imageSlide3.webp';
import { CardComponents } from "../../components/CardComponents/CardComponents";
import { NavbarComponents } from "../../components/NavbarComponents/NavbarComponents";
import ButtonComponents from "../../components/ButtonComponents/ButtonComponents";

const HomePages = () => {
    const arr=['Nam', 'Nữ' , 'Trẻ em ']
    return(
        <>
            <div style={{width:'1270px',margin:'0 auto'}}>
                <WrapperTypeProduct>
                    {arr.map((item) => {    
                        return(
                            <TypeProduct name={item} key={item} />
                        )
                    })}
                </WrapperTypeProduct>
            </div>
            <div className="body" style={{width:'100%' , background:'#efefef'}}>
                <div id="container" style={{width:'1270px',margin:'0 auto'}} >
                    <SlideComponents 
                        arrImage = {[Slide1,Slide2,Slide3]}
                    />
                    <WrapperProducts>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                        <CardComponents/>
                    </WrapperProducts>
                    <div style={{width:'100%' , display:'flex' ,justifyContent:'center',marginTop:'10px'}}>
                        <WraaperButtonMore textButton="Xem thêm " type="outline" styleButton ={{
                            border: '1px solid rgba(11,116,229)', color:'rgb(11,116,229)',
                            width:'240px',height:'38px' , borderRadius:'4px'
                        }}
                        styleTextButton={{fontWeight:'500'}} />
                    </div>
                </div>
            </div>
        </>
    )
}
export default HomePages