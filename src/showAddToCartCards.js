
import products from "../api/products.json";
import { getCartProductLS} from "./getCart";
import { fetchQuantityFormCart } from "./fetchQuantityFormCart";
import { removeProductToCart} from "./removeProductToCart";
import { incrementDecrement} from "./incrementDecrement";
import { updateCartProductTotal} from "./updateCartProductTotal";

let cartProduct = getCartProductLS();

let filterProducts = products.filter((curprod) =>{
    return cartProduct.some((curElem) =>curElem.id === curprod.id);
});

console.log(filterProducts);
  const cartElement = document.querySelector('#productCartContainer');
const templateContainer = document.querySelector('#productCartTemplate');


const showCartProduct = () =>{
  
  filterProducts.forEach((curprod) => {
        const {id , name ,category  ,price ,stock ,image } = curprod;

       
        let  productClone = document.importNode(templateContainer.content , true);

        let lSActualData = fetchQuantityFormCart(id , price);

          productClone.querySelector('#cardValue').setAttribute("id" , `card${id}`)
         productClone.querySelector(".category").textContent = category;
          productClone.querySelector(".productName").textContent = name;
         productClone.querySelector(".productImage").src = image;
          productClone.querySelector(".productImage").alt = name;
           productClone.querySelector(".productPrice").textContent = lSActualData.price
            productClone.querySelector(".productQuantity").textContent = lSActualData.quantity;


              productClone.querySelector('.stockElement').addEventListener('click' ,(event) =>{
                           incrementDecrement(event , id , stock , price);
                           })

              productClone.querySelector('.remove-to-cart-button').addEventListener('click' ,() =>{
                            removeProductToCart(id);
                           })

         cartElement.appendChild(productClone);
  });
}
  


showCartProduct();

 updateCartProductTotal();