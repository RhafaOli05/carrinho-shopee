//CARRINHO

// --> Adicionar item;
async function addItem(userCart, item) { //O carrinho é um vetor
    userCart.push(item); // push = função para adicionr um elemento dentro de um vetor
}

// --> deletar item do carrinho;
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// --> remover um item (diminui 1);
async function removeItem(userCart, item) {
    // 1- encontrar indice do item
    const indexFound = userCart.findIndex((product) => product.name === item.name);

    // 2 - caso não encontre
    if(indexFound === -1){
        console.log("Item não encontrado");
        return;
    }

    // 3 - Item > que 1, subtrair um
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1; 
        return
    }
    // 4 - Item = 1, deletar o item
    if(userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1)
        return
    }
}

// --> Lista todos os itens do carrinho
async function displayCart(userCart) {
    console.log("Shopee Cart List: \n");
    userCart.forEach((item, index) => { // forEach = percorrer o que tem dentro
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} 
        ${item.quantity}x | Subtotal: R$ ${item.subtotal()} \n`);
});

}

// --> calcular o total dos valores
async function calculateTotaL(userCart) {
    console.log("Shopee cart TOTAL is: ");
                                        // valor anterior, corrente e inicial
    const result = (userCart.reduce((total, item) => total + item.subtotal(), 0)) 
    // reduce = função que me permite interagir com todos os itens,
    // fazer algo com eles e reduzir a um valor
    console.log(`R$ ${result} \n`);
}


export {
    addItem,
    calculateTotaL,
    removeItem,
    deleteItem, 
    displayCart,
}
