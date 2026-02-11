import { useState } from 'react';

import OptionsHeader from './components/OptionsHeader/OptionsHeader';
import QRCodeViewer from './components/QRCodeViewer/QRCodeViewer';
import InputComponent from './components/InputComponent/InputComponent';
import QRCodeAppearence from './components/QRcodeAppearence/QRCodeAppearence';

function EmailPage(){

  const [email, setEmail] = useState("");
  const [subject, setsubject] = useState("");
  const [message, setMessage] = useState("");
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
        inputName="Your Email" 
        placeholder="example@email.com"
        inputValue={email}
        onValueChange={setEmail}
      />
      <InputComponent 
        inputName="Subject" 
        placeholder="Enter your subject here.."
        inputValue={subject}
        onValueChange={setsubject}
      />
      <InputComponent 
        multiLine={true}
        inputName="Message" 
        placeholder="Enter your message here.."
        inputValue={message}
        onValueChange={setMessage}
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
      inputUrl={`mailto:${email}?subject=${subject}&body=${message}`} 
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

export default EmailPage