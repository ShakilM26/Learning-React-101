async function GetUsers() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error('HTTP error! status: ${response.status}');
        }

        const data = await response.json();
        console.log('Users List:', data)
    }   catch(error) {
        console.log('There is a problem fetching data', error);
    }
}

export default GetUsers();