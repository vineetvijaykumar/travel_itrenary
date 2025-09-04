// unsplashAPI.js
const ACCESS_KEY = process.env.REACT_APP_UNSPLASH_ACCESS_KEY;

export const fetchPhotos = async (query = "travel", perPage = 10) => {
  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&per_page=${perPage}`,
      {
        headers: {
          Authorization: `Client-ID ${ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) throw new Error("Failed to fetch photos");

    const data = await response.json();
    // Map to a simplified structure
    return data.results.map(photo => ({
      key: photo.id, 
      title: photo.id || "Unknown",
      image: photo.urls.small,
      description: photo.alt_description || "Unknown"
    }));
  } catch (error) {
    console.error("Error fetching Unsplash photos:", error);
    return [];
  }
};
