const cartValue = document.querySelector('#cartValue');
 
export const updateCartValue = (cartProduct) =>{
   return (cartValue.innerHTML = `<i class="fa-solid fa-cart-shopping"> ${cartProduct.length} </i> `);
}

// const cartValue = document.querySelector("#cartValue");

// export const updateCartValue = (cartProducts) => {
//   return (cartValue.innerHTML = ` <i class="fa-solid fa-cart-shopping"> ${cartProducts.length} </i>`);
// };