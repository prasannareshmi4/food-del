import React, { useContext} from 'react'
import './FoodItems.css'
import { assets, food_list } from '../../assets/assets.js'
import { StoreContext } from '../../context/StoreContext.jsx';

const FoodItems = ({ id, name, price, description, image }) => {

    // const [itemCount,setitemCount]=useState(0);
    const {cartItems,addToCart,removeFromCart}=useContext(StoreContext);

    return (
        <div className='food-items'>
            <div className="food-item-img">
                <img src={image} alt="" height="100px" />
                {
                    !cartItems[id]
                    ? <img onClick={()=>addToCart(id)} className='plus-icon-img' src={assets.add_icon_green} alt="" />
                    : <div className="food-item-counter">
                        <img onClick={()=>removeFromCart(id)} className='minus-icon-img' src={assets.remove_icon_red} alt=""/>
                        <p className='counter'>{cartItems[id]}</p>
                        <img onClick={()=>addToCart(id)} className='plus-icon-img1' src={assets.add_icon_green} alt=""/>
                    </div>
                }
            </div>
            <div className="food-item-info">
                <p>{name}</p>
                <p>{description}</p>
                <p>Rs.{price}</p>
            </div>
        </div>
    )
}

export default FoodItems
