import { useState } from 'react'
import GoogleMapReact from 'google-map-react'
import LocationMarker from './LocationMarker'
import LocationInfoBox from './LocationInfoBox';

// ID used for wildfires, constant value
const NATURAL_EVENT_WILDFIRE = 8;

const Map = ({eventData,center, zoom}) => {

  const [locationInfo, setLocationInfo] = useState(null)
  const [mapCenter, setMapCenter] = useState(center)
  const [mapZoom, setMapZoom] = useState(zoom)

  // const markers = eventData.map((ev, index) => {
  //     if(ev.categories[0].id === NATURAL_EVENT_WILDFIRE) {
  //         return <LocationMarker style={{width: "50px", height: "50px", position: "relative", top: "-50px", left: "-25px"}} key={index} lat={ev.geometries[0].coordinates[1]} lng={ev.geometries[0].coordinates[0]} onClick={() => setLocationInfo({ id: ev.id, title: ev.title })} />
  //     }
  //     return null
  // })
  const mapOptions = {
    zoomControl: true, // Set to false to hide zoom buttons
    // Other options like panControl, streetViewControl, etc.
  };

  const markers = eventData
    .filter(ev => ev.categories[0].id === NATURAL_EVENT_WILDFIRE)
    .map((ev, index) => {
      const [lng, lat] = ev.geometries[0].coordinates
      return (
        <LocationMarker
          key={index}
          lat={lat}
          lng={lng}
          onClick={() => setLocationInfo({ id: ev.id, title: ev.title })}
        />
      )
    })

  
  const defaultProps = {
    center: {
      lat: -25.2744,
      lng: 133.7751
    },
    zoom: 4
  }


  return (
    <div className="map">
        <GoogleMapReact bootstrapURLKeys={{key: ''}} defaultCenter={ defaultProps.center } defaultZoom={ defaultProps.zoom } options={mapOptions}>
        {/* <LocationMarker lat={-33.8911} lng={150.8688}/> */}
          {markers}
        </GoogleMapReact>
        {locationInfo && <LocationInfoBox info={locationInfo} />}
    </div>
  )
}

export default Map