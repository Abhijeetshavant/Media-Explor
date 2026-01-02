import React, { useState } from "react";
import { fetchPhotos, fetchGifs, fetchVideos } from "./api/mediaApi";
import { FaDownload, FaShareAlt, FaTimes } from "react-icons/fa";

const App = () => {
  const [media, setMedia] = useState([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("nature");
  const [selectedItem, setSelectedItem] = useState(null);

  // Fetch Unsplash photos
  const getPhotos = async () => {
    setLoading(true);
    setType("photo");
    const data = await fetchPhotos(search);
    setMedia(data.results || []);
    setLoading(false);
  };

  // Fetch Pexels videos
  const getVideos = async () => {
    setLoading(true);
    setType("video");
    const data = await fetchVideos(search);
    setMedia(data.videos || []);
    setLoading(false);
  };

  // Fetch Tenor GIFs
  const getGifs = async () => {
    setLoading(true);
    setType("gif");
    const data = await fetchGifs(search);
    setMedia(data.results || []);
    setLoading(false);
  };

  // 📥 Download function
  const handleDownload = async (url, name = "media") => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = `${name}.${blob.type.split("/")[1] || "jpg"}`;
      link.click();
      window.URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error("Download failed:", err);
      alert("Unable to download this media.");
    }
  };

  // 📤 Share function
  const handleShare = async (url) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Cool media!", url });
      } catch (err) {
        console.log("Share cancelled:", err);
      }
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white px-6 py-10">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          🌿 Media Explorer
        </h1>
        <p className="text-gray-300 mb-10">
          Explore stunning <span className="text-green-400">photos</span>,{" "}
          <span className="text-blue-400">videos</span>, and{" "}
          <span className="text-pink-400">GIFs</span> — all in one place.
        </p>

        {/* 🔍 Search Bar */}
        <div className="flex flex-col sm:flex-row justify-center  gap-4 mb-12">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search something cool..."
            className="px-4 py-3 w-full sm:w-80 rounded-lg text-white bg-white/10 backdrop-blur-md border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition-all duration-300"
          />
          <div className="flex gap-2">
            <button
              onClick={getPhotos}
              className="px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform"
            >
              Photos 📸
            </button>
            <button
              onClick={getVideos}
              className="px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform"
            >
              Videos 🎥
            </button>
            <button
              onClick={getGifs}
              className="px-6 py-3 bg-gradient-to-r from-pink-400 to-pink-600 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform"
            >
              GIFs 🎞️
            </button>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center mt-20 text-gray-300 text-lg animate-pulse">
          Loading {type}s...
        </div>
      )}

      {/* Media Grid */}
      {!loading && media.length > 0 && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {type === "photo" &&
            media.map((item) => (
              <div
                key={item.id}
                className="rounded-lg overflow-hidden bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.urls.small}
                  alt={item.alt_description || "Unsplash Photo"}
                  className="w-full h-56 object-cover"
                />
                <div className="p-3">
                  <p className="font-medium text-gray-200">{item.user.name}</p>
                  <a
                    href={item.links.html}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 text-sm hover:underline"
                  >
                    View on Unsplash
                  </a>
                </div>
              </div>
            ))}

          {type === "video" &&
            media.map((item) => (
              <div
                key={item.id}
                className="rounded-lg overflow-hidden bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <video
                  className="w-full h-56 object-cover"
                  src={item.video_files[0]?.link}
                  muted
                />
                <div className="p-3">
                  <p className="font-medium text-gray-200">{item.user.name}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 text-sm hover:underline"
                  >
                    View on Pexels
                  </a>
                </div>
              </div>
            ))}

          {type === "gif" &&
            media.map((item) => (
              <div
                key={item.id}
                className="rounded-lg overflow-hidden bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.media_formats?.gif?.url}
                  alt={item.content_description || "GIF"}
                  className="w-full h-56 object-cover"
                />
                <div className="p-3">
                  <p className="font-medium text-gray-200">
                    {item.content_description || "Tenor GIF"}
                  </p>
                  <a
                    href={item.itemurl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-400 text-sm hover:underline"
                  >
                    View on Tenor
                  </a>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && media.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          Click a button to fetch media ✨
        </p>
      )}

      {/* 🌌 Fullscreen Viewer */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center z-50">
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-5 right-5 text-white text-2xl hover:text-gray-300"
          >
            <FaTimes />
          </button>

          <div className="max-w-4xl w-full px-4 text-center">
            {type === "photo" && (
              <img
                src={selectedItem.urls.full}
                alt="Full"
                className="max-h-[80vh] mx-auto rounded-lg object-contain"
              />
            )}
            {type === "video" && (
              <video
                controls
                autoPlay
                className="max-h-[80vh] mx-auto rounded-lg"
                src={selectedItem.video_files[0]?.link}
              />
            )}
            {type === "gif" && (
              <img
                src={selectedItem.media_formats?.gif?.url}
                alt="GIF"
                className="max-h-[80vh] mx-auto rounded-lg"
              />
            )}

            {/* Buttons */}
            <div className="flex justify-center gap-6 mt-6">
              <button
                onClick={() =>
                  handleDownload(
                    type === "photo"
                      ? selectedItem.urls.full
                      : type === "video"
                      ? selectedItem.video_files[0]?.link
                      : selectedItem.media_formats?.gif?.url
                  )
                }
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold"
              >
                <FaDownload /> Download
              </button>

              <button
                onClick={() =>
                  handleShare(
                    type === "photo"
                      ? selectedItem.links.html
                      : type === "video"
                      ? selectedItem.url
                      : selectedItem.itemurl
                  )
                }
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full font-semibold"
              >
                <FaShareAlt /> Share
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-20 text-center text-gray-500 text-sm">
        Built with 💜 React + TailwindCSS
      </footer>
    </div>
  );
};

export default App;
