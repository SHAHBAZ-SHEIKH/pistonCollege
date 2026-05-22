var products = [
    { id: 1, name: "Samsung Galaxy S24", category: "Mobile", brand: "Samsung", price: 85000, emoji: "📱" },
    { id: 2, name: "iPhone 15 Pro", category: "Mobile", brand: "Apple", price: 320000, emoji: "📱" },
    { id: 3, name: "Xiaomi 14", category: "Mobile", brand: "Xiaomi", price: 65000, emoji: "📱" },
    { id: 4, name: "OnePlus 12", category: "Mobile", brand: "OnePlus", price: 95000, emoji: "📱" },
    { id: 5, name: "Realme GT 5", category: "Mobile", brand: "Realme", price: 45000, emoji: "📱" },
    { id: 6, name: "Dell XPS 15", category: "Laptop", brand: "Dell", price: 280000, emoji: "💻" },
    { id: 7, name: "MacBook Pro M3", category: "Laptop", brand: "Apple", price: 450000, emoji: "💻" },
    { id: 8, name: "HP Pavilion 15", category: "Laptop", brand: "HP", price: 120000, emoji: "💻" },
    { id: 9, name: "Lenovo ThinkPad", category: "Laptop", brand: "Lenovo", price: 195000, emoji: "💻" },
    { id: 10, name: "Asus ZenBook 14", category: "Laptop", brand: "Asus", price: 160000, emoji: "💻" },
    { id: 11, name: "Uniqlo T-Shirt", category: "Clothes", brand: "Uniqlo", price: 2500, emoji: "👕" },
    { id: 12, name: "Levi's Jeans 501", category: "Clothes", brand: "Levi's", price: 8500, emoji: "👖" },
    { id: 13, name: "Nike Hoodie", category: "Clothes", brand: "Nike", price: 6500, emoji: "🧥" },
    { id: 14, name: "Zara Shirt", category: "Clothes", brand: "Zara", price: 3200, emoji: "👔" },
    { id: 15, name: "Khaadi Kurta", category: "Clothes", brand: "Khaadi", price: 4800, emoji: "🧣" }
];


function RenderProducts(productList) {
    console.log(productList)
    var cardContainer = document.getElementById("cardContainer")
    cardContainer.innerHTML = ""
    var filteredproducts = []
    for (var i = 0; i < products.length; i++) {

        if (productList == "all" || products[i].category == productList) {
            filteredproducts.push(products[i])

        }

    }

    for (var j = 0; j < filteredproducts.length; j++) {
        var p = filteredproducts[j]

        cardContainer.innerHTML += `<div id="card" class="card" style="width: 18rem;">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG276J99WMZdlsHfn17ZukWcAHXgSATWaU_Q&s"
                class="card-img-top" alt="...">
            <div class="card-body">
                <h5 class="card-title">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the
                    card’s content.</p>
                <a href="#" class="btn btn-primary">Go somewhere</a>
            </div>
        </div>`
    }
    console.log(filteredproducts)
}





function getCategory(selectElement){
    console.log(selectElement.value)
    var selectValue = selectElement.value
    RenderProducts(selectValue)
}

RenderProducts("all")