import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './index.css'

export default function App() {
  const mapRef = useRef(null)
  const markersRef = useRef({})

  useEffect(() => {
    mapRef.current = L.map('map').setView([37.0, -122.0], 13)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    }).addTo(mapRef.current)

    const ws = new WebSocket('ws://localhost:8000/ws')
    ws.onmessage = (ev) => {
      const payload = JSON.parse(ev.data)
      if (!payload.entities) return
      payload.entities.forEach((e) => {
        const id = e.id
        const latlng = [e.lat, e.lng]
        if (markersRef.current[id]) {
          markersRef.current[id].setLatLng(latlng)
        } else {
          const color = e.side === 'friendly' ? 'blue' : 'red'
          const marker = L.circleMarker(latlng, { radius: 6, color }).addTo(mapRef.current)
          marker.bindPopup(`${e.type} (${e.side})`)
          markersRef.current[id] = marker
        }
      })
    }

    return () => {
      ws.close()
      mapRef.current.remove()
    }
  }, [])

  return (
    <div id="app">
      <div id="map" style={{ height: '100vh', width: '100%' }} />
    </div>
  )
}
