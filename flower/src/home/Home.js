import React from 'react'
import './Home.css';
import back1 from '../images/back1.jpg';
import back2 from '../images/back2.jpg';
import back3 from '../images/back3.jpg';
import back4 from '../images/back4.jpg';
import back5 from '../images/back5.jpg';
import back6 from '../images/back6.jpg';
import flo1  from '../images/flo1.jpg';
import flo2  from '../images/flo2.jpg';
import flo3  from '../images/flo3.jpg';
import flo4  from '../images/flo4.jpg';
import flo5  from '../images/flo5.jpg';
import flo6  from '../images/flo6.jpg';
import flo7  from '../images/flo7.jpg';
import flo8  from '../images/flo8.jpg';
import Page  from '../mapping/Page'
import order from '../images/order.jpg';
import cho1  from '../images/cho1.jpg';
import cho2  from '../images/cho2.jpg';
import cho3  from '../images/cho3.jpg';
import cho4  from '../images/cho4.jpg';
import cho5  from '../images/cho5.jpg';
import cho6  from '../images/cho6.jpg';
import cho7  from '../images/cho7.jpg';
import cho8  from '../images/cho8.jpg';
import gitfs from '../images/gitfs.jpg';
import anniversary from '../images/anniversary.jpg';
import rose1 from '../images/rose1.jpg';
import rose2 from '../images/rose2.jpg';
import rose3 from '../images/rose3.jpg';
import rose4 from '../images/rose4.jpg';
import rose5 from '../images/rose5.jpg';
import rose6 from '../images/rose6.jpg';

const Home = () => {
  return (
    <div>
   <section className='three'>     
   <div id="carouselExampleFade" class="carousel slide carousel-fade">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={back1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={back2} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={back3} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={back4} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={back5} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={back6} class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div></section>
<section className='four'>
    <div className='row'>
    <div className='col1'><img className='txt' src={flo1} width="160px"/>Karwa Chauth</div>
    <div className='col1'><img src={flo2} width="160px"/>Diwali</div>    
    <div className='col1'><img src={flo3} width="160px"/>Birthday</div>   
    <div className='col1'><img src={flo4} width="160px"/>Anniversery</div>    
    <div className='col1'><img src={flo5} width="160px"/>Flowers</div>    
    <div className='col1'><img src={flo6} width="160px"/>Cakes</div>       
    </div>
</section>
<section className='five'>
  <h1 className='hedd'>Find Gifts Faster</h1>


</section>
<section className='six'>
  <h1 className='hed'>Same Day Delivery</h1>
  <div className='row1'>
    {Page.map((item)=>( 
    <div className='col10'>
    <div class="card" >
    <img className='image1' src={item.image} width="260px"/>
  <div class="card-body">
    <h4 class="card-title">{item.title}</h4>
    <h5 className='card-price'>Rs:{item.price}</h5>
    <p class="card-text">{item.name}</p>
  </div>
  </div>
  </div>
    ))}
</div>
</section>

<section className='seven'>
 <img src={order} width="90.5%" height="100px"/>
 </section>
<section className='eight'>
  <h1 className='hed'>Send Cakes</h1>
<div className='row3'>
    <div className='col11'><img className='txt' src={cho1} width="250px"/>Chocolate Cake</div>
    <div className='col12'><img className='txt' src={cho2} width="250px"/>Black Forest Cake</div>    
    <div className='col13'><img className='txt' src={cho3} width="250px"/>Red velvet Cake</div>   
    <div className='col14'><img className='txt' src={cho4} width="250px"/>Pineappale Cake</div>       
    </div>
<div className='row4'>
    <div className='col11'><img className='txt' src={cho5} width="250px"/>ButterScotch cake</div>
    <div className='col12'><img className='txt' src={cho6} width="250px"/>Photo Ckae</div>    
    <div className='col13'><img className='txt' src={cho7} width="250px"/>SugarFree Cake</div>   
    <div className='col14'><img className='txt' src={cho8} width="250px"/>Eggless Cake</div>       
    </div>   

</section>
<section className='nine'>
 <div className='row5'>
    <div className='col15'><img className='txt1'  src={gitfs} width="520px"/></div>
    <div className='col16'><img className='txt1'   src={anniversary} width="520px"/></div>    
    </div>  

</section>
<section className='Ten'>
  <h1 className='hed'>Send Flowers</h1>
<div className='row6'>
    <div className='col17'><img className='txt2' src={rose1} width="350px"/>Roses</div>
    <div className='col18'><img className='txt2' src={rose2} width="350px"/>Carnations</div>    
    <div className='col19'><img className='txt2' src={rose3} width="350px"/>Lilies</div>   
    
    </div>
<div className='row7'>
    <div className='col20'><img className='txt2' src={rose4} width="350px"/>Mixed Flowers</div>
    <div className='col21'><img className='txt2' src={rose5} width="350px"/>Eoxtic</div>    
    <div className='col22'><img className='txt2' src={rose6} width="350px"/>Flowers Boxes</div>   
    </div>    

</section>


    </div>
  )
}

export default Home