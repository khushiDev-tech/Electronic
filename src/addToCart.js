
import { getCartProductLS} from "./getCart";
import { updateCartValue} from "./updateCartValue";
import { showToast } from "./showToast";
getCartProductLS();
export const addToCart  = (event , id , stock) =>{

    let arrLocalProductStorage = getCartProductLS();
    const currentProductEle = document.querySelector(`#card${id}`);
    let quantity = currentProductEle.querySelector('.productQuantity').innerText;
     let price = currentProductEle.querySelector('.productPrice').innerText;
     

     price = price.replace("₹" ,"");

     let existingProd = arrLocalProductStorage.find((curpod) => curpod.id === id);

      if(existingProd && quantity > 1){
        quantity = Number(existingProd.quantity) + Number(quantity)
        price = Number(price * quantity);
        let updatedCart = {id , price , quantity};
        updatedCart= arrLocalProductStorage.map((curpod) => {
            return curpod.id === id ? updatedCart : curpod;
        });

        console.log(updatedCart);
          localStorage.setItem('cartProductLS' , JSON.stringify(updatedCart));
           showToast("add" , id);
  

     }
     if(existingProd){
        return false;
     }
     price = Number(price * quantity);
     quantity = Number(quantity);
    //  console.log(quantity , price);

    // let updateCart = {id , price , quantity};
    arrLocalProductStorage.push({id , price , quantity});
    //data ko string format mai laane k liye object se
    localStorage.setItem('cartProductLS' , JSON.stringify(arrLocalProductStorage));

    updateCartValue(arrLocalProductStorage);
       //show toast when product is added
       showToast("add" , id);
    
}

