export async function fetchAvailablePlaces() {
    const response = await fetch('http://localhost:3000/places');
          const resData = await response.json();
    
          if (!response.ok) {
            const error = new Error(resData.message || 'Failed to fetch places.');
            throw error; //after throwing error, the code below will not execute, and the control will jump to the catch block
          }
          
            return resData.places;
        }

export async function fetchUserPlaces() {
    const response = await fetch('http://localhost:3000/user-places');
          const resData = await response.json();
    
          if (!response.ok) {
            const error = new Error(resData.message || 'Failed to fetch user-places.');
            throw error; //after throwing error, the code below will not execute, and the control will jump to the catch block
          }
            return resData.places;
        }


export async function updateUserPlaces(places){
    const response = await fetch('http://localhost:3000/user-places', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ places }) 
        //{ places: places } but since the key and value have the same name, we can just write { places }
    });

    const resData = await response.json();

    if (!response.ok) {
        const error = new Error(resData.message || 'Failed to update user places.');
        throw error;
    }

    return resData.message;
}