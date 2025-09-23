import Map from './components/Map'
import { useState, useEffect } from 'react'
import Loader from './components/Loader'

function App() {
  const [eventData, setEventData] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true)
      const res = await fetch('https://eonet.gsfc.nasa.gov/api/v2.1/events')
      const { events } = await res.json()

      setEventData(events) // this is async
      setLoading(false)
    }

    fetchEvents().catch(err => console.error(err))
  }, [])  // runs once on mount

  // useEffect(() => {
  //   if (eventData.length > 0) {
  //     console.log("Fetched Events:", eventData)
  //   }
  // }, [eventData])  // runs when eventData changes

  return (
    <div>
      {!loading ? <Map eventData={eventData}/> : <Loader/>}
    </div>
  );
}

export default App;
