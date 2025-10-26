import React, { useContext } from 'react'
import './Cart.css'
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';

const Cart = () => {
  const {cartItems,food_list,removeFromCart}=useContext(StoreContext);

  const totalAmount = food_list.reduce((total, item) => {
    const quantity = cartItems[item.id] || 0; // use _id from your food_list
    return total + item.price * quantity;
  }, 0);

  return (
    <div className='cart'>
      <div className='cart-container'>
        <div className='cart-container-items'>
          <p>Item</p>
          <p>Name</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />
        {food_list.map((item,index)=>{
            if (cartItems[item.id]>0) {
              return(
                <div className='cart-container-items-details'>
                  <img src={item.image} alt="" height='50px' width='50px'/>
                  <p>{item.name}</p>
                  <p>{item.price}</p>
                  <p>{cartItems[item.id]}</p>
                  <p>{item.price*cartItems[item.id]}</p>
                  <p onClick={()=>removeFromCart(item.id)} >X</p>
                </div>
              )
            }
          })
        }
      </div>
      <div className='cart-billing'>
        <h3>Billing Summary</h3>
        <p>Total Amount: Rs.{totalAmount}</p>
        <button onClick={() => alert('Checkout dummy!')}>Checkout</button>
      </div>
    </div>
  )
}

export default Cart
