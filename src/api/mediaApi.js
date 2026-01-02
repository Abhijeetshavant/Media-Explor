import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY; // ✅ fixed typo
const TENOR_KEY = import.meta.env.VITE_TENOR_KEY;

export async function fetchPhotos(query, page = 1, per_page = 20) {
  const res = await axios.get("https://api.unsplash.com/search/photos", {
    params: { query, page, per_page },
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
  });
  console.log("Unsplash:", res);
  return res.data; // ✅ clean data return
}

export async function fetchVideos(query, page = 1, per_page = 20) {
  const res = await axios.get("https://api.pexels.com/videos/search", {
    params: { query, page, per_page },
    headers: { Authorization: PEXELS_KEY },
  });
  console.log("Pexels:", res);
  return res.data; // ✅ clean data return
}

export async function fetchGifs(query, page = 1, per_page = 20) {
  const res = await axios.get("https://tenor.googleapis.com/v2/search", {
    params: { q: query, key: TENOR_KEY, limit: per_page },
  });
  console.log("Tenor:", res);
  return res.data; // ✅ clean data return
}
