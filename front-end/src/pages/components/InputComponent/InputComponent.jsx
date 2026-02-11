import './InputComponent.css';

function InputComponent({multiLine, inputName, placeholder, inputValue, onValueChange}){
  return (
    <>
      <p className="primary-heading">
        {inputName}
      </p>
      {
        multiLine 
          ? <textarea
            className='multi-line-input'
            rows={3}
            placeholder={placeholder}
            onChange={onInputChange}
          />
          : <input 
            value={inputValue}
            placeholder={placeholder} 
            className="input-text-box" 
            onChange={onInputChange}
          />
      }
    </>
  );

  function onInputChange(event){
    onValueChange(event.target.value)
  }
}

export default InputComponent;