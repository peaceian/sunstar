import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
// import { CartContext } from '../features/ContextProvider';
// import { Button } from './Button1.js';

function Navbar() {
  const [click, setClick] = useState(false); //true or false is all ok, the ifelse sort needs to be changed.
  const handleClick = () => setClick(!click);//must be !click, (means not equal the click)
  const closeMobileMenu = () => setClick(false);
  //cart count
  // const {cart}=useContext(CartContext)

  // const [button,setButton] = useState(true);
  // const showButton = () => {
  //   if(window.innerWidth<=960){
  //     setButton(false);
  //   }else{
  //     setButton(true);
  //   }
  // };

  // useEffect(
  //   () => {
  //     showButton()},[]
  // );

  // window.addEventListener('resize',showButton);
  return (
    <>
      <nav className='navbar'>
        <div className='navbar-container'>
          <Link to='/' className='navbar-logo' onClick={closeMobileMenu}>
            <img src="images/SunStar_/SunStar_6.png" alt='logo' width={140} height={130} style={{objectFit:'cover'}}/>{/* <i class="fa-solid fa-sun" /><i class="fa-solid fa-s" /><i class="fa-solid fa-u" /><i class="fa-solid fa-n" /><i class="fa-solid fa-s" /><i class="fa-solid fa-t" /><i class="fa-solid fa-a" /><i class="fa-solid fa-r" /><i class="fa-solid fa-star" /> */}
          </Link>
          <button className='menu-icon' type='button' onClick={handleClick} aria-expanded={click} aria-label={click ? '關閉選單' : '開啟選單'}>
            <i className={click ? 'fas fa-times' : 'fas fa-bars'} />
          </button>
          <ul className={click ? 'nav-menu active' : 'nav-menu'}>
            <li className='nav-item'>
              <NavLink to='/' end className={({ isActive }) => `nav-links${isActive ? ' active-link' : ''}`} onClick={closeMobileMenu}>
                首頁
              </NavLink>
            </li>
            {/* <li className='nav-item'>
              <Link to='/product' className='nav-links' onClick={closeMobileMenu}>
                Product
              </Link>
            </li> */}
            <li className='nav-item'>
              <NavLink to='/productlist' className={({ isActive }) => `nav-links${isActive ? ' active-link' : ''}`} onClick={closeMobileMenu}>
                產品列表
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/services' className={({ isActive }) => `nav-links${isActive ? ' active-link' : ''}`} onClick={closeMobileMenu}>
                服務條款
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/calculator' className={({ isActive }) => `nav-links${isActive ? ' active-link' : ''}`} onClick={closeMobileMenu}>
                尺寸計算
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/locate' className={({ isActive }) => `nav-links${isActive ? ' active-link' : ''}`} onClick={closeMobileMenu}>
                廠房地點
              </NavLink>
            </li>
            <li className='nav-item'>
              <NavLink to='/contact' className={({ isActive }) => `nav-links${isActive ? ' active-link' : ''}`} onClick={closeMobileMenu}>
                聯絡我們
              </NavLink>
            </li>
            {/* <li className='nav-item'>
              <Link to='/cart' className='nav-links' onClick={closeMobileMenu}>
                <i class="fa-solid fa-cart-arrow-down"/>{cart.length}
              </Link>
            </li> */}
            {/* <li className='nav-item'>
              <Link to='/sign-up' className='nav-links-mobile' onClick={closeMobileMenu}>
                Sign up
              </Link>
            </li> */}
          </ul>
          {/* {button && <Button buttonStyle='btn--outline'>SIGN UP</Button>} */}
        </div>
      </nav>
    </>
  )
}

export default Navbar
