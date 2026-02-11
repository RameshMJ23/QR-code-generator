import { useState } from 'react';

import OptionsHeader from '../components/OptionsHeader/OptionsHeader';
import QRCodeViewer from '../components/QRCodeViewer/QRCodeViewer';
import InputComponent from '../components/InputComponent/InputComponent';
import QRCodeAppearence from '../components/QRcodeAppearence/QRCodeAppearence';

function TextPage(){

  const [text, setText] = useState("");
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
        multiLine={true}
        inputName="Your Text" 
        placeholder="Enter your text here"
        inputValue={text}
        onValueChange={setText}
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
      inputUrl={text} 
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

export default TextPage