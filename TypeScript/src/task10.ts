async function fetchUsers(): Promise<void> {
    try {
        const response = await fetch("https://fakestoreapi.com/products/1");
        
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        const data = await response.json();
        console.log("Users:", data);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        console.log("Request completed.");
    }
}

fetchUsers();