import { updateCartValue } from "./updateCartValue";
import { getCartProductLS } from "./getCart";
import { showToast } from "./showToast";
 

export const removeProductToCart = (id) =>{
  let cartProducts = getCartProductLS();
  cartProducts = cartProducts.filter((curProd) => curProd.id !== id);

   localStorage.setItem("cartProductLS", JSON.stringify(cartProducts));
//    console.log(cartProducts);

let removeDiv = document.getElementById(`card${id}`);
  if (removeDiv) {
    removeDiv.remove();
    //show toast when product added to the cart

    showToast("delete" , id);
   
  }
  updateCartValue(cartProducts);
}

// import { getCartProductLS } from "./getCart";

// import { updateCartValue } from "./updateCartValue";

// export const removeProductToCart = (id) => {
//   let cartProducts = getCartProductLS();
//   cartProducts = cartProducts.filter((curProd) => curProd.id !== id);

//   // update the localStorage after removing the item
//   localStorage.setItem("cartProductLS", JSON.stringify(cartProducts));

//   //   to remove the div onclick
//   let removeDiv = document.getElementById(`card${id}`);
//   if (removeDiv) {
//     removeDiv.remove();
//     //show toast when product added to the cart
//     // showToast("delete", id);
  
//   }
//   updateCartValue(cartProducts);
// };