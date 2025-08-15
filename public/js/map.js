    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: 'map', // Container ID
        style: 'mapbox://styles/mapbox/streets-v12', // Style URL
        center: [ 77.2245, 28.6358], // Starting position [lng, lat]
        zoom: 9 // Starting zoom
    });
