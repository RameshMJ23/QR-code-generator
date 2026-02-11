import './LogoComponent.css';

function LogoComponent({previewLogo, setPreviewLogo}){

  function onFileUpload(e){
    const file = e.target.files[0];
    if(!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewLogo(reader.result)
      console.log(reader.result);
    };
    reader.readAsDataURL(file);
    
  }


  return <div className="logo-component">
    <p className='primary-heading'>Logo</p>
    <input 
      type='file' 
      id="upload-img-btn" 
      accept='image/*' 
      style={{display: "none"}}
      onChange={onFileUpload}
    />
    <div className="logo-upload-container">
      <div className="view-logo-container">
        {
          previewLogo 
          ? <img className="logo-preview" src={previewLogo}/>
          : <div className="add-logo-container">
            <span className='default-logo'>+</span>
          </div>
        }
      </div>
      <label htmlFor="upload-img-btn" className='upload-img-btn primary-button'>
        Upload image
      </label>
      <button className='remove-img-btn primary-button' onClick={() => {setPreviewLogo(null)}}>
        Remove image
      </button>
    </div>
  </div>
}

export default LogoComponent;