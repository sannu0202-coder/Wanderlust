mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: 'map', // Container ID
        style: 'mapbox://styles/mapbox/streets-v12', // Style URL
        center: listing.geometry.coordinates, // Starting position [lng, lat]
        zoom: 8// Starting zoom
    });

    console.log(listing.geometry.coordinates);

    const marker = new mapboxgl.Marker({color:"red"})
    .setLngLat(listing.geometry.coordinates) //listing.geometry.cordinate
    .setPopup(new mapboxgl.Popup({offset: 25})
    .setHTML(`<h4>${listing.location}<p>Exact location will be provided after booking</p></h4>`))
    .addTo(map);