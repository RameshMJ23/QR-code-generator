import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import {SketchPicker} from 'react-color';

import './HomePage.css';
import OptionsHeader from './components/OptionsHeader/OptionsHeader';
import QRCodeViewer from './components/QRCodeViewer/QRCodeViewer';
import InputComponent from './components/InputComponent/InputComponent';

function HomePage(){

  const [url, setUrl] = useState("");
  const [colorOption, setColorOption] = useState("single");
  const [color1 , setColor1] = useState('#000000');
  const [color2, setColor2] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [gradient, setGradient] = useState('linear');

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
          <p>QR code appearence</p>
          <div className='color-options'>
            <div className='color-option' onClick={() => {setColorOption("single")}}>
              <input type='radio' checked={colorOption == "single"} onChange={() => {}}/>
              <span className="color-option-text">Single color</span>
            </div>
            <div className='color-option' onClick={() => {setColorOption("gradient")}}>
              <input type='radio' checked={colorOption == "gradient"} onChange={() => {}}/>
              <span className="color-option-text">Color gradient</span>
            </div>
          </div>
          <div className="color-selector-section">
            <div className="color-container">
              <input
                type="color"
                value={color1}
                onChange={(e) => setColor1(e.target.value)}
              />
              <span style={{color:"black"}}>{color1}</span>
            </div>
            { colorOption == "gradient" &&
              <div className="color-container">
                <input
                  type="color"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                />
                <span style={{color:"black"}}>{color2}</span>
              </div>
            }
          </div>
          { colorOption == "gradient" &&
            <div className='gradient-container'>
              <span className='gradient-type'>Gradient type:</span>
              <select className='gradient-selector' onChange={(e) => setGradient(e.target.value)}>
                <option value="linear">Linear</option>
                <option value="radial">Radial</option>
              </select>
            </div>
          }
          <p>Background color</p>
          <div className="color-container">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
            />
            <span style={{color:"black"}}>{bgColor}</span>
          </div>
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
        />
      </div>
      
    </div>
  </>
}

export default HomePage