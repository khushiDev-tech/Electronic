import { updateCartValue} from "./updateCartValue";

export const getCartProductLS = () =>{
   let cartProduct = localStorage.getItem('cartProductLS');
   if(!cartProduct){
    return [];
   }
   cartProduct = JSON.parse(cartProduct);
    //update the cart button value
    updateCartValue(cartProduct);
   return cartProduct;
}
