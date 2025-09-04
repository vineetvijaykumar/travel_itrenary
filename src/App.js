import { useState, useEffect } from "react";
import DestinationGallery from "./components/DestinationGallery";
import SearchBar from "./components/SearchBar"
import { fetchPhotos } from "./api/unsplashAPI";


function App() {
  const [query, setQuery] = useState("");       // user input
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounce logic
  useEffect(() => {
    if (!query) {
      setPhotos([]);
      return;
    }

    const handler = setTimeout(async () => {
      setLoading(true);
      const results = await fetchPhotos(query, 12);
      setPhotos(results);
      setLoading(false);
    }, 500); // 500ms debounce

    return () => clearTimeout(handler); // clear timeout if query changes
  }, [query]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Live Unsplash Search</h1>

      {/* <input
        type="text"
        placeholder="Type a keyword like Paris..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", fontSize: "16px", width: "300px" }}
      /> */}

      <SearchBar onChange={(e) => setQuery(e.target.value)}/>

      

      {loading ? <p>Loading...</p> : <DestinationGallery destinations={photos} />}
    </div>
  );
}

export default App;
