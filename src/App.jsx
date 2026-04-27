import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_API_KEY;

  const fetchApi = async () => {
    if (!debouncedSearch) return;

    try {
      setLoading(true);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${debouncedSearch}&units=metric&appid=${API_KEY}`
      );

      const result = await res.json();

      if (result.cod !== 200) {
        setData(null);
        setLoading(false);
        return;
      }

      setData(result);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timerId);
  }, [search]);

  useEffect(() => {
    fetchApi();
  }, [debouncedSearch]);
  

  return (
    <>
    
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      {data && data.main && (
        <div>
          <h2>{data.name}</h2>
          <p>{data.main.temp} °C</p>
          <p>{data.weather[0].description}</p>
        </div>
      )}
    </>
  );
}

export default App;