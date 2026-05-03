import {useState, useEffect} from 'react';

import Places from './Places.jsx';
import Error from './Error.jsx';
import { fetchAvailablePlaces } from '../http.js';
import { sortPlacesByDistance } from '../loc.js';

const places = localStorage.getItem('places');

export default function AvailablePlaces({ onSelectPlace }) {
  const[isFetching, setIsFetching] = useState(false);
  const[availablePlaces, setAvailablePlaces] = useState([])
  const[error, setError] = useState();

  useEffect(() => {
    async function fetchPlaces() {
      setIsFetching(true);
      try{
      const places = await fetchAvailablePlaces();
      
      navigator.geolocation.getCurrentPosition((position) => {
        const sortedPlaces = sortPlacesByDistance(
          places, 
          position.coords.latitude,
          position.coords.longitude);
        setAvailablePlaces(sortedPlaces);
        setIsFetching(false);
      }), (error) => { //if user denies location access, we will just show the places without sorting by distance
        setAvailablePlaces(resData.places);
        setIsFetching(false);
      };
    } catch (error) {
        setError(error) //error = new Error('Failed to fetch places.') / not state
        //storing object by itself.
        setIsFetching(false);
        }
      setIsFetching(false);
    }

    fetchPlaces();
  }, [])

  if (error) {
    return <Error title="An error occurred!" message={error.message} />
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Loading places..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
