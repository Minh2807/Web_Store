import React, { useState } from 'react';
import { WrapperContainerLeft, WrapperContainerRight, WrapperTextLight } from './style'
import InputForm from '../../components/InputForm/InputForm'
import { Image } from 'antd'
import imageLogo from '../../assets/images/SignIn.jpg'
import ButtonComponents from '../../components/ButtonComponents/ButtonComponents'
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';


const SignUpPages = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowComfirmPassword, setIsShowComfirmPassword] = useState(false);
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',background:'#ccc',height:'100vh'}}>
      <div style={{width:'800px',height:'445px',borderRadius:'6px' , background:'#fff',display:'flex'}}>
        <WrapperContainerLeft>
          <h1> Xin chào </h1>
          <p>Đăng nhập và tạo tài khoản </p>
          <InputForm style={{marginBottom:'10px'}} placeholder="abc@gmail.com"/>
          <div style={{position:'relative'}}>
            <span
              onClick={() => setIsShowPassword(!isShowPassword)}
              style={{
                
                zIndex:10,
                position:'absolute',
                top:'10px',
                right:'8px'
              }}
            >{
              isShowPassword ? (
                <EyeOutlined />
              ) : (
                <EyeInvisibleOutlined />
              )
            }
            </span>
          <InputForm style={{marginBottom:'10px'}} placeholder="password" type={isShowPassword ? "text" : "password"}/>
          </div>
          <div style={{position:'relative'}}>
            <span
              onClick={() => setIsShowComfirmPassword(!isShowComfirmPassword)}
              style={{
                cursor:'pointer',
                zIndex:10,
                position:'absolute',
                top:'10px',
                right:'8px'
              }}
            >{
              isShowComfirmPassword ? (
                <EyeOutlined />
              ) : (
                <EyeInvisibleOutlined />
              )
            }
            </span>
          <InputForm placeholder="comfirm password" type={isShowComfirmPassword ? "text" : "password"}/>
          </div>
          <ButtonComponents 
                  size={20} 
                  styleButton={{background: 'rgb(255,57,69)',height:'48px',width:'100%',border:'none',borderRadius:'4px',margin:'26px 0 10px'}} 
                  textButton="Đăng nhập "
                  styleTextButton={{color: "#fff", fontSize:'15px',fontWeight:700}}>
          </ButtonComponents>   
          <p>Bạn đã có tài khoản ?<WrapperTextLight>Đăng nhập </WrapperTextLight></p>
        </WrapperContainerLeft>
        <WrapperContainerRight>
          <Image src={imageLogo} preview={false} alt="image sign in " height='203px' width='203px' gap='10px'/>
          <h4>Mua sắm tại </h4>
        </WrapperContainerRight> 
      </div>
    </div>
  )
}

export default SignUpPages