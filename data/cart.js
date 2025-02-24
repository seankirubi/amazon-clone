export let cart = [{
  id: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2,
}, {
  id: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity: 1,
}];

export function addtocart(productId){
        const selectElement = document.querySelector(`.js-select-${productId}`);
        let cartIncrement = Number(selectElement.value);

        let matchingItem;

        cart.forEach((item) => {
          if (productId === item.id)
          matchingItem = item;
        })

        if (matchingItem){
          matchingItem.quantity += cartIncrement;
        }else {
          cart.push({
            id: productId,
            quantity: cartIncrement
          });  
        }
        console.log(cart);
      };
      
export function removeFromCart(productId){
        let newArray = [];

        cart.forEach(cartItem => {
          if (productId !== cartItem.id){
            newArray = cartItem;
          };
        });

        cart = newArray;
        console.log(cart)
        
      };


