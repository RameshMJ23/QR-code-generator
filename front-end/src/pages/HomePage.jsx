import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import {SketchPicker} from 'react-color';

import './HomePage.css';
import OptionsHeader from './components/OptionsHeader/OptionsHeader';
import QRCodeViewer from './components/QRCodeViewer/QRCodeViewer';
import InputComponent from './components/InputComponent/InputComponent';
import QRCodeAppearence from './components/QRcodeAppearence/QRCodeAppearence';
import LogoComponent from './components/LogoComponent/LogoComponent';

function HomePage(){

  const [url, setUrl] = useState("");
  const [colorOption, setColorOption] = useState("single");
  const [color1 , setColor1] = useState('#000000');
  const [color2, setColor2] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [gradient, setGradient] = useState('linear');
  const [previewLogo, setPreviewLogo] = useState(null);
  const [qrConfigs, setQrConfigs] = useState({});

  function generateQRConfig() {
    setQrConfigs({
      logo: previewLogo
    });
  }

  return <>
    <h1>QR code generator</h1>
    <div className='main-container'>
      <OptionsHeader/>
      <div className="type-container">
        <div className='info-container'>
          <InputComponent 
            inputName="Your Url" 
            placeholder="Enter your URL here"
            inputValue={url}
            onValueChange={setUrl}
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
          <LogoComponent 
            setPreviewLogo={setPreviewLogo} 
            previewLogo={previewLogo}
          />
        </div>
        <QRCodeViewer 
          inputUrl={url} 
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
          logo={previewLogo}
          onGenerate={generateQRConfig}
        />
      </div>  
    </div>
  </>
}

export default HomePage