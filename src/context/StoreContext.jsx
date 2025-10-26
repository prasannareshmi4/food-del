import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setcartItems] = useState({});

  const addToCart = (itemId) => {
    setcartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const removeFromCart = (itemId) => {
    setcartItems((prev) => {
      const updated = { ...prev };
      if (updated[itemId] > 1) updated[itemId] -= 1;
      else delete updated[itemId];
      return updated;
    });
  };

  useEffect(() => {
    console.log(cartItems);
  }, [cartItems]);

  const contextValue = {
    food_list,
    cartItems,
    addToCart,
    removeFromCart,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;




// import { createContext, useContext, useEffect, useState } from "react";
// import { food_list } from "../assets/assets";

// export const StoreContext=createContext(null);

// const StoreContextProvider=(props)=>{

//     const [cartItems,setcartItems]=useState({});

//     const addToCart=(itemId)=>{
//         if (!cartItems[itemId]) {
//             setcartItems((prev)=>({...prev,[itemId]:1}))
//         }
//         else{
//             setcartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
//         }
//     }

//     const removeFromCart=(itemId)=>{
//         setcartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
//     }

//     useEffect(()=>{
//         console.log(cartItems);
//     },[cartItems])

//     const contextValue={
//         food_list,
//         cartItems,
//         setcartItems,
//         addToCart,
//         removeFromCart
//     }
//     return(
//         <StoreContext.Provider value={contextValue}>
//             {props.children}
//         </StoreContext.Provider>
//     )
// }

// export default StoreContextProvider; 