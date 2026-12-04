// const groceries = itemsArray => {
//     let groceryList = '';
//     let groceryListArray = [];
//     if(itemsArray.length === 1) {
//         groceryList = itemsArray[0].item;
//     } else if(itemsArray.length === 2) {
//         groceryList = itemsArray[0].item + ' and '+ itemsArray[1].item;
//     } else {
//         for(let i = 0; i < itemsArray.length; i++) {
//             groceryListArray.push(itemsArray[i].item);
//             if(i === itemsArray.length - 2) {
//                 groceryList = groceryListArray.join(', ') + ' and ' + itemsArray[i+1].item;
//                 break;
//             }
//         }
//     }
//     return groceryList;
// };


// Below is the chatgpt suggestion brainstorming to reduce the code 
// and use built in map funciton


const groceries = itemsArray => {
    let groceryList = '';
    
    if(itemsArray.length === 1) {
        groceryList = itemsArray[0].item;
    } else if(itemsArray.length === 2) {
        groceryList = itemsArray[0].item + ' and '+ itemsArray[1].item;
    } else {
        let items = itemsArray.map(item => item.item);
        let commaItems = items.slice(0,items.length - 1);
        let lastItem = items[items.length-1];
        
        groceryList =  commaItems.join(', ') + ' and ' + lastItem;
    }
    return groceryList;
};




// const groceries = itemsArray => {
    
// };



console.log(groceries( [{item: 'Carrots'}, {item: 'Hummus'}, {item: 'Pesto'}, {item: 'Rigatoni'}] ));

console.log(groceries( [{item: 'Bread'}, {item: 'Butter'}] ));

console.log(groceries( [{item: 'Cheese Balls'}] ));