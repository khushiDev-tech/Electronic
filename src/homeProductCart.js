
import { homeQuantityToggle} from "./homeQuantityToggle";
import { addToCart} from "./addToCart";
// import { removeProductToCart} from "./removeProductToCart";


const productContainer = document.querySelector('#productContainer');
const productTemplate = document.querySelector('#productTemplate');

export const showProductContainer = (products) =>{
   if(!products){
    return false;
   }

      products.forEach(proEle => {
        const{id , name ,category ,brand ,price ,stock ,image ,description} = proEle;

       
        const productClone = document.importNode(productTemplate.content , true);
        productClone.querySelector('#cardValue').setAttribute("id" , `card${id}`)
        productClone.querySelector(".productName").textContent = name;
         productClone.querySelector(".productImage").src = image;
          productClone.querySelector(".productImage").alt = name;
           productClone.querySelector(".productDescription").textContent = description;
            productClone.querySelector(".productStock").textContent = stock;
             productClone.querySelector(".category").textContent = category;
              productClone.querySelector(".productPrice").textContent = `₹${price}`;
               productClone.querySelector(".productActualPrice").textContent = `₹${price * 4}`;
        


               productClone.querySelector('.stockElement').addEventListener('click' ,(event) =>{
                homeQuantityToggle(event , id , stock);
               })
              
                productClone.querySelector('.add-to-cart-button').addEventListener('click' ,(event) =>{
                addToCart(event , id , stock);
               })

          



        productContainer.appendChild(productClone);
        
      });
}