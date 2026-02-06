import { useState } from 'react';
import InitialQR from '../../../assets/initial-qr.svg';
import QRCode from 'qrcode';
import './QRCodeViewer.css';

function QRCodeViewer({inputUrl}){

  const [qrCode, setQRCode] = useState(InitialQR);

  async function generateQR(){
    const url = await QRCode.toDataURL(inputUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#ffffff"
      }
    }); 

    setQRCode(url);
  }

  return <>
    <img src={qrCode} width="200px"/>

    <button onClick={generateQR}>
      Create QR
    </button>
  </>
}

export default QRCodeViewer