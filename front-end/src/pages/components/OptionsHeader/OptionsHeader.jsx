import {NavLink} from 'react-router';

import './OptionsHeader.css';

function OptionsHeader(){ 
  return <>
    <div className="navigation-div">
      <NavLink to="/" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          URL
        </div>
      </NavLink>
      <NavLink to="/text" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          Text
        </div>
      </NavLink>   
      <NavLink to="/email" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          Email
        </div>
      </NavLink> 
      <NavLink to="/phone" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          Phone
        </div>
      </NavLink>
      <NavLink to="/sms" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          SMS
        </div>
      </NavLink>
      <NavLink to="/social-media" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          Social Media
        </div>
      </NavLink>
      <NavLink to="/location" className={({isActive}) => isActive ? "type active": "type"}>
        <div>
          Location
        </div>
      </NavLink>
    </div>
  </>
}

export default OptionsHeader;