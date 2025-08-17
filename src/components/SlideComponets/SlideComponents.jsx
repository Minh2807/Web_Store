import React from 'react'
import Slider from 'react-slick';
import { Image } from 'antd';
import { WrapperSliderStyle } from './style';

export const SlideComponents = ({arrImage}) => {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1000,
    };
    return (
      <WrapperSliderStyle {...settings}>
        {arrImage.map((image, index) => (
          <div key={index}>
            <Image
              src={image}
              alt="slider"
              preview={false}
              style={{ width: '100%', height: '100%',objectFit:'cover',display: 'block', }} // objectFit:'cover' có tác dụng tự điều chỉnh kích thức vừa với phần tử chứa nó 
            />
          </div>
        ))}
      </WrapperSliderStyle>
    )
}
