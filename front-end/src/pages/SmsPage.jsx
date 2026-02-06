import OptionsHeader from './components/OptionsHeader/OptionsHeader';

function SmsPage(){
  return <>
    <h1>QR code generator</h1>
    <OptionsHeader/>
    <div className='info-container'>
      <p>Text Page</p>
    </div>
  </>
}

export default SmsPage