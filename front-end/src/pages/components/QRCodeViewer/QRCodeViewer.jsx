import { useState } from 'react';
import Slider from "@mui/material/Slider";
import QRCode from 'qrcode';
import {jsPDF} from "jspdf";

import InitialQR from '../../../assets/initial-qr.svg';
import './QRCodeViewer.css';

function QRCodeViewer({inputUrl, color1, color2, bgColor, gradientOption}){

  const [qrCode, setQRCode] = useState(InitialQR);
  const [pixelVal, setPixelVal] = useState(1000);
  const [fileType, setFileType] = useState("png");

  async function generateQR(){
    const url = await QRCode.toString(inputUrl, {
      type: "svg",
      width: 300,
      margin: 2,
      color: {
        light: bgColor,
        dark: color1  
      }
    }); 

    let modifiedUrl;

    if(gradientOption == "linear" && color2 != null){
      modifiedUrl = url.replace(
        '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 25 25" shape-rendering="crispEdges">',
        `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 25 25" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="qrGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${color1}" />
              <stop offset="100%" stop-color="${color2}" />
            </linearGradient>
          </defs>
        `
      ).replace(/stroke="[^"]*"/g, 'stroke="url(#qrGradient)"');
    }else if(gradientOption == "radial" && color2 != null){
        modifiedUrl = url.replace(
          '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 25 25" shape-rendering="crispEdges">',
          `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 25 25" shape-rendering="crispEdges">
            <defs>
              <radialGradient id="qrGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="${color1}" />
                <stop offset="100%" stop-color="${color2}" />
              </radialGradient>
            </defs>
          `
        ).replace(/stroke="[^"]*"/g, 'stroke="url(#qrGradient)"');
    }else{
      modifiedUrl = url
    }

    console.log(modifiedUrl);

    const blob = new Blob([modifiedUrl], {
      type: "image/svg+xml",
    });

    const blobUrl = URL.createObjectURL(blob);
    setQRCode(blobUrl);
  }

  async function generatePng(){
    const pngUrl = await QRCode.toDataURL(
      inputUrl,
      {
        width: pixelVal,
        margin: 2
      }
    );

    return pngUrl;
  }

  async function generateSvg(){
    const svgUrl = await QRCode.toString(
      inputUrl,
      {
        type: "svg",
        width: pixelVal,
        margin: 2
      }
    );
  
    return svgUrl;
  }

  function createDonwloadElem(url, format){
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `qrcode.${format}`;
    downloadLink.click();
    return downloadLink;
  }

  async function downloadQRCode(){
    if(fileType == "png"){
      const pngUrl = await generatePng();
      const donwnloadElem = createDonwloadElem(pngUrl, "png");
      donwnloadElem.remove();
    }else if(fileType == "svg"){
      const svgUrl = await generateSvg();
      const blob = new Blob([svgUrl], {
        type: "image/svg+xml",
      });

      const blobUrl = URL.createObjectURL(blob);

      const donwnloadElem = createDonwloadElem(blobUrl, "svg");
      donwnloadElem.remove();
      
      URL.revokeObjectURL(blobUrl);
    }else if(fileType == "pdf"){
      const pngUrl = await generatePng();

      const pdf = new jsPDF();
      pdf.addImage(pngUrl, "PNG", 20, 20, 150, 150);
      pdf.save("qrcode.pdf");  
    }
  } 

  return <div className='qr-code-viewer'>
    <img src={qrCode} width="200px"/>
    <div className='slider-container'>
      <Slider 
        min={200}
        max={2000}
        value={pixelVal}
        onChange={(e, val) => {setPixelVal(Number(val))}}
        sx={
          {
            "& .MuiSlider-track": {
              display:"none"
            }
          }
        }
      />
    </div>

    <div className="pixel-text-container">
      <span className='pixel-text'>
        {pixelVal} x {pixelVal} px
      </span>
    </div>

    <div className="generator-buttons">
      <button onClick={generateQR} className='create-qr-btn'>
        Create QR
      </button>
      <button className='download-btn' onClick={downloadQRCode}>
        Download
      </button>
    </div>

    <div className="file-type">
      <span>File type: </span>
      <select 
        className='type-selector' 
        value={fileType} 
        onChange={(e) => {setFileType(e.target.value)}}>
          <option value="png">png</option>
          <option value="pdf">pdf</option>
          <option value="svg">svg</option>
      </select>
    </div>
  </div>
}

export default QRCodeViewer