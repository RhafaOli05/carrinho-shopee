import * as cartService from "./services/cart.js"
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee cart!! \n");

//criar 2 itens
const item1 = await createItem(" Caixa de sapato", 22.50, 2);
const item2 = await createItem(" Listras", 50.00, 3);

//adicionar 2 itens
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

//remover 1 item
await cartService.removeItem(myCart, item2);
// await cartService.removeItem(myCart, item1);

//deletar 2 itens
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item2.name);

//exibir todos os itens
await cartService.displayCart(myCart);


await cartService.calculateTotaL(myCart);