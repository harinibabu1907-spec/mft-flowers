import React from 'react'
import './Nav.css';
import logo from '../images/logo.jpg';
import search from '../images/search.svg';
import map from '../images/map.png';
import truck from '../images/truck.png';
import heart from '../images/heart.png';
import shopping from  '../images/shopping.png';
import user from '../images/user.png';
import menu from'../images/menu.png';
import { Link } from 'react-router-dom';

const Nav = () => {
  return (
  
  <div>
 <section className='one'>       
    <ul className='ull'>
    <Link to="/home"><li><img src={logo} width="150px"/></li></Link>
     <li className='or'><button className='but1'>Search<img src={search} width="20px"/></button></li>
     <li className='orr'><button className='but2' ><img className='map' src={map}/>Deliver to</button></li>
     <li className='menn'><img src={truck} width="30px"/></li>
     <li className='men' ><img src={heart}width="30px"/></li>
    <Link to="/pro6"><li className='men'><img src={shopping}width="30px"/></li></Link> 
     <li className='men'><img src={user}width="30px"/></li>
     <li className='men'><img src={menu}width="30px"/></li>

    </ul>

</section>
<section className='two'>
<ul className='navv' >
<Link to="/pro1" className='orer'><li className='flo'>Flowers</li></Link>
<Link to="/pro2" className='orer'><li className='flo'>cakes</li></Link>  
<Link to="/pro3" className='orer'><li className='flo'>Anniversery</li></Link>  
<Link to="/pro4" className='orer'><li className='flo'>Birthday</li></Link>  
<Link to="/pro5" className='orer'> <li className='flo'>Gifts</li></Link> 
</ul>






</section>



















    </div>
  )
}

export default Nav