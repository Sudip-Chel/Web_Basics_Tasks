function fetchProducts(): Promise<any> {
    return fetch("https://fakestoreapi.com/products")
        .then(response => response.json());
}

fetchProducts()
    .then(data => {
        console.log("Products:", data);
    })
    .catch(error => {
        console.error("Error fetching products:", error);
    }).finally(() => {
        console.log("Request completed.");
    });
