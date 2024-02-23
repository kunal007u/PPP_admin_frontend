import React from 'react'
import { GoogleMap, Marker, useJsApiLoader, Autocomplete, DirectionsRenderer } from '@react-google-maps/api';
import { Button, TextField } from '@mui/material';

const containerStyle = {
    width: '100%',
    height: '70vh'
};

const Map = ({ startLocation, endLocation }) => {
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
        libraries: ['places'],
    })

    const [map, setMap] = React.useState<google.maps.Map>(null)
    const [directionsResponse, setDirectionsResponse] = React.useState(null)
    const [distance, setDistance] = React.useState('')
    const [duration, setDuration] = React.useState('')

    const originRef = React.useRef(null);
    const destinationRef = React.useRef(null);

    React.useEffect(() => {
        isLoaded && calculateRoute();
    }, [isLoaded]);

    if (!isLoaded) {
        return <h1>Loadning Google Map....</h1>
    }


    async function calculateRoute() {
        // if (originRef.current.value === '' || destinationRef.current.value === '') {
        //     return
        // }
        const directionService = new google.maps.DirectionsService();
        const results = await directionService.route({
            // origin: originRef.current.value,
            // destination: destinationRef.current.value,
            origin: startLocation,
            destination: endLocation,
            travelMode: google.maps.TravelMode.DRIVING
        })
        console.log("🚀 ~ calculateRoute ~ results:", results)
        setDirectionsResponse(results);
        setDistance(results.routes[0].legs[0].distance.text)
        setDuration(results.routes[0].legs[0].duration.text)
    }

    return <div className='relative'>
        <div className='flex gap-3 absolute z-10 top-5 right-5'>
            {/* <Autocomplete>
                <TextField type="text" placeholder='Origin' ref={originRef} />
            </Autocomplete>
            <Autocomplete>
                <TextField type="text" placeholder='Destination' ref={destinationRef} />
            </Autocomplete> */}
            <Button variant='contained' className='outlinedBtn' onClick={() => map.panTo(startLocation)}>Re Center</Button>
            <Button variant='contained' className='outlinedBtn' onClick={calculateRoute}>Get Direction</Button>
        </div>
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={startLocation}
            zoom={11}
            options={{
                // mapTypeControl: false,
                streetViewControl: false,
                zoomControl: false,
                fullscreenControl: false
            }}
            onLoad={(map) => setMap(map)}
        >
            <Marker position={startLocation} />
            <Marker position={endLocation} />
            {directionsResponse && <DirectionsRenderer directions={directionsResponse} />}
        </GoogleMap>
    </div>
}

export default React.memo(Map)