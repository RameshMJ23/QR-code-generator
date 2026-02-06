import './InputComponent.css';

function InputComponent({inputName, placeholder, inputValue, onValueChange}){
  return (
    <>
      <p className="input-name">
        {inputName}
      </p>
      <input 
        value={inputValue}
        placeholder={placeholder} 
        className="input-text-box" 
        onChange={onInputChange}
      />
    </>
  );

  function onInputChange(event){
    onValueChange(event.target.value)
  }
}

export default InputComponent;