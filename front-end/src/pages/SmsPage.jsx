import { useState } from 'react';

import OptionsHeader from './components/OptionsHeader/OptionsHeader';
import QRCodeViewer from './components/QRCodeViewer/QRCodeViewer';
import InputComponent from './components/InputComponent/InputComponent';
import QRCodeAppearence from './components/QRcodeAppearence/QRCodeAppearence';

function SmsPage(){

  const [phoneNum, setPhoneNum] = useState("");
  const [smsText, setSmsText] = useState("");
  const [colorOption, setColorOption] = useState("single");
  const [color1 , setColor1] = useState('#000000');
  const [color2, setColor2] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [gradient, setGradient] = useState('linear');

  return <>
    <h1>QR code generator</h1>
    <OptionsHeader/>
    <div className='info-container'>
      <InputComponent 
        inputName="Your Phone Number" 
        placeholder="+3708615236"
        inputValue={phoneNum}
        onValueChange={setPhoneNum}
      />
      <InputComponent 
        multiLine={true}
        inputName="Your Message" 
        placeholder="Enter your message.."
        inputValue={smsText}
        onValueChange={setSmsText}
      />
      <QRCodeAppearence 
        color1={color1} 
        color2={color2} 
        setColor1={setColor1} 
        setColor2={setColor2}
        colorOption={colorOption}
        setColorOption={setColorOption}
        setGradient={setGradient}
        bgColor={bgColor}
        setBgColor={setBgColor}
      />
    </div>
    <QRCodeViewer 
      inputUrl={`sms:${phoneNum}`} 
      color1={color1} 
      color2={colorOption == "gradient" 
        ? color2
        : null 
      }
      bgColor={bgColor}
      gradientOption={colorOption == "gradient" 
        ? gradient
        : null 
      }
    />
  </>
}

export default SmsPage