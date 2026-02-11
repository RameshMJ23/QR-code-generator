
import './QRCodeAppearence.css';

function QRCodeAppearence({
  colorOption,
  setColorOption, 
  color1, 
  setColor1, 
  color2,
  setColor2, 
  setGradient, 
  bgColor, 
  setBgColor
}){
  return <div className="code-appearence-fragment">
    <p className='primary-heading'>QR code appearence</p>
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
      <p className='secondary-heading'>Background color</p>
      <div className="color-container">
        <input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
        <span style={{color:"black"}}>{bgColor}</span>
      </div>
  </div>
}

export default QRCodeAppearence;