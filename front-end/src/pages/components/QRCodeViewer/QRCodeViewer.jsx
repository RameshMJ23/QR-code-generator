import {useState } from 'react';
import Slider from "@mui/material/Slider";
import QRCode from 'qrcode';
import {jsPDF} from "jspdf";

import InitialQR from '../../../assets/initial-qr.svg';
import './QRCodeViewer.css';

function QRCodeViewer({inputUrl, color1, color2, bgColor, gradientOption, logo, onGenerate}){

  const [qrCode, setQRCode] = useState(InitialQR);
  const [pixelVal, setPixelVal] = useState(1000);
  const [fileType, setFileType] = useState("png");
  const [fileName, setFileName] = useState("qrcode");

  async function generateQR(){
    onGenerate();
    const url = await generateSvg(pixelVal); 

    const blob = new Blob([url], {
      type: "image/svg+xml",
    });

    const blobUrl = URL.createObjectURL(blob);
    setQRCode(blobUrl);

    //how to revoke Object URL
  }

  async function generatePng(){
    const svgUrl = await generateSvg(pixelVal);
    const pngUrl = await svgToPng(svgUrl);

    return pngUrl;
  }

  async function generateSvg(width){
  
    const svgUrl = await QRCode.toString(
      inputUrl,
      {
        type: "svg",
        width: width,
        margin: 2,
        color: {
          light: bgColor,
          dark: color1  
        }
      }
    );

    let modifiedSvgUrl;

    if(gradientOption == "linear" && color2 != null){
      modifiedSvgUrl = svgUrl.replace(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width}" viewBox="0 0 25 25" shape-rendering="crispEdges">`,
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width}" viewBox="0 0 25 25" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="qrGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${color1}" />
              <stop offset="100%" stop-color="${color2}" />
            </linearGradient>
          </defs>
        `
      ).replace(/stroke="[^"]*"/g, 'stroke="url(#qrGradient)"');
    }else if(gradientOption == "radial" && color2 != null){
        modifiedSvgUrl = svgUrl.replace(
          `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width}" viewBox="0 0 25 25" shape-rendering="crispEdges">`,
          `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width}" viewBox="0 0 25 25" shape-rendering="crispEdges">
            <defs>
              <radialGradient id="qrGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="${color1}" />
                <stop offset="100%" stop-color="${color2}" />
              </radialGradient>
            </defs>
          `
        ).replace(/stroke="[^"]*"/g, 'stroke="url(#qrGradient)"');
    }else{
      modifiedSvgUrl = svgUrl;
    }

    if(logo){
      const logoSize = 5;
      
      const x = 12.5 - logoSize / 2;
      const y = 12.5 - logoSize / 2;

      const imageTag = `
        <image 
          href="${logo}" 
          x="${x}" 
          y="${y}" 
          height="${logoSize}" 
          width="${logoSize}"
        />
      `;

      modifiedSvgUrl = modifiedSvgUrl.replace('</svg>', imageTag + '</svg>');
    }
    console.log("logo", logo);
    console.log(modifiedSvgUrl);
  
    return modifiedSvgUrl;
  }

  function createDonwloadElem(url, format){
    let checkedFileName = (!fileName || fileName.length === 0)
      ? "qrcode" : fileName;

    console.log(fileName, checkedFileName);

    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `${checkedFileName}.${format}`;
    downloadLink.click();
    return downloadLink;
  }

  async function svgToPng(svgUrl){
    return new Promise((resolve, reject) => { 
      const blob = new Blob([svgUrl], {
        type: "image/svg+xml",
      });

      const blobUrl = URL.createObjectURL(blob);

      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = pixelVal;
        canvas.height = pixelVal;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, pixelVal, pixelVal);

        const pngUrl = canvas.toDataURL('image/png');

        URL.revokeObjectURL(blobUrl);
        resolve(pngUrl);
      }

      img.onerror = reject;
      img.src = blobUrl;
    });
  }

  async function downloadQRCode(){
    if(fileType == "png"){
      const svgUrl = await generateSvg(pixelVal);
      const pngUrl = await svgToPng(svgUrl);
      createDonwloadElem(pngUrl, 'png')
    }else if(fileType == "svg"){
      const svgUrl = await generateSvg(pixelVal);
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
      pdf.save(`${fileName}.pdf`);  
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
      <button onClick={generateQR} className='create-qr-btn primary-button'>
        Create QR
      </button>
      <button className='download-btn primary-button' onClick={downloadQRCode}>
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

    <div className="file-name-container">
      <span>File name: </span>
      <input value={fileName} onChange={(e) => setFileName(e.target.value)}/>
    </div>
  </div>
}

export default QRCodeViewer