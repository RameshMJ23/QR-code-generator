import { useState } from 'react';

import './HomePage.css';
import OptionsHeader from './components/OptionsHeader/OptionsHeader';
import QRCodeViewer from './components/QRCodeViewer/QRCodeViewer';
import InputComponent from './components/InputComponent/InputComponent';

function HomePage(){

  const [url, setUrl] = useState("1234");

  return <>
    <h1>QR code generator</h1>
    <div className='main-container'>
      <div className="type-container">
        <OptionsHeader/>
        <div className='info-container'>
          <InputComponent 
            inputName="Your Url" 
            placeholder="Enter your URL here"
            inputValue={url}
            onValueChange={setUrl}
          />
        </div>
      </div>
      <QRCodeViewer inputUrl={url}/>
    </div>
  </>
}

export default HomePage