import {Routes, Route} from 'react-router';

import './App.css';
import HomePage from './pages/HomePage';
import TextPage from './pages/TextPage/TextPage';
import EmailPage from './pages/EmailPage';
import PhonePage from './pages/PhonePage';
import SmsPage from './pages/SmsPage';
import SocialMediaPage from './pages/SocialMediaPage';
import LocationPage from './pages/LocationPage';

function App() {
  return (
    <Routes>
      <Route index element={HomePage()}/>
      <Route path='text' element={TextPage()}/>
      <Route path='email' element={EmailPage()}/>
      <Route path='phone' element={PhonePage()}/>
      <Route path='sms' element={SmsPage()}/>
      <Route path='social-media' element={SocialMediaPage()}/>
      <Route path='location' element={LocationPage()}/>
    </Routes>
  );
}

export default App
