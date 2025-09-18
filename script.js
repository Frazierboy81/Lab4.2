    let shoppingList = [];
    

    function addItem (item) {
        let hasItem;
        for (let product of shoppingList) {
            if (product === item) {
                hasItem = true
            }
        }
        if (!hasItem) {
            shoppingList.push(item)
        }
    }
    addItem('mac')
    addItem('monitor')
    addItem('keyboard')
    addItem('bag')
    addItem('pc')
    addItem('mac-pc')
    console.log(shoppingList)

    function removeLastItem() {
        shoppingList.pop()
    }
    
    removeLastItem()

    console.log(shoppingList)


    function displayList() {
        displayList(shoppingList)
    }
     

    console.log(shoppingList)

    function filterItems(searchTerm) {
        const results = shoppingList.filter((item)=> item.includes(searchTerm))
        console.log(results);
    }
    filterItems('pc');

const input = document.getElementById('item-input');
const addButton = document.getElementById('add-btn');
const itemsUl = document.getElementById("shopping-list");
const removeBtn = document.getElementById("remove-btn");


console.log(input);
console.log(addButton);
console.log(itemsUl);

function addAndDisplayItems() {
    //add the item to the array
    shoppingList.push(input.value)
    
    let li= document.createElement('li');
    li.textContent = input.value
    itemsUl.appendChild(li);
}

function removeLastItemAndUpdate () {
    //remove last item in array
    shoppingList.pop();
    itemsUl.lastElementChild.remove();

    console.log(shoppingList);
}

addButton.addEventListener('click', addAndDisplayItems);
removeBtn.addEventListener('click', removeLastItemAndUpdate)