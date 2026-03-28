//ITENS

// --> criar item com subtotal certo 

async function createItem(name, price, quantity) {
    return { //objeto
        name, price, quantity, 
        subtotal: () => price * quantity,
    };
}

export default createItem;