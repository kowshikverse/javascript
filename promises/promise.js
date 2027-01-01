const fetchUsers = () => {
    return fetch("https://jsonplaceholder.typicode.com/users");
};

fetchUsers()
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
    })
    .then(users => {
        console.log("User names:");
        users.slice(0, 5).forEach(user => console.log(user.name));
    })
    .catch(error => {
        console.error("Unable to fetch users:", error.message);
    });