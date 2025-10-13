import React from 'react'
import Anniverse from '../mapping/Anniverse';
import heart from '../images/heart.png';
import { useSelector,useDispatch } from 'react-redux';
import { addTocart,deleteFromCart } from '../redux/Slice';


const Pro3 = () => {
   const cartitems = useSelector((state) => state.cart.cartitems);

    const dispatch = useDispatch();


    const addCart = (item) => {
        dispatch(addTocart(item))
    }

    const deleteCart = (item) => {
        dispatch(deleteFromCart(item))
    }
  return (
    <div>

<h1 className='hed'>Anniversary</h1>
  <div className='row7'>
    {Anniverse.map((item)=>( 
    <div className='col13'>
    <div class="card" >
    <div className="heart"><img src={heart}/></div>
    <img className='image1' src={item.image} width="260px"/>
  <div class="card-body">
    <h4 class="card-title">{item.title}</h4>
    <h5 className='card-price'>Rs:{item.price}</h5>
    <p class="card-text">{item.name}</p>
    {
                             cartitems.find(Items => Items.id === item.id) ? (
                                 <button class="btn btn-danger cartbutton" onClick={() => deleteCart(item)} className='button2' >  delete Cart </button>)
                                 :
                                 (<button class="btn btn-danger cartbutton" onClick={() => addCart(item)} className='button2' > add to cart</button>)
   }
  </div>
  </div>
  </div>
    ))}
</div>
















        
    </div>
  )
}

export default Pro3