import { useGeolocation } from "../../hooks/useGeolocation";

export default function LocationStatus() {
  const { location, error, loading } = useGeolocation();

  return (
    <div className="location-status">
      <h3>My Live Location</h3>

      {loading && <p>Getting your location...</p>}

      {error && <p>Location error: {error}</p>}

      {location && (
        <>
          <p>Latitude: {location.latitude}</p>
          <p>Longitude: {location.longitude}</p>
          <span>GPS Connected</span>
        </>
      )}
    </div>
  );
}