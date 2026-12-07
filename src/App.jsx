import { useState } from "react";
import { HashRouter, Link, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage.jsx";
import { CollectionsPage } from "./pages/CollectionsPage.jsx";
import { ImageDetailPage } from "./pages/ImageDetailPage.jsx";

export function App() {
  const [savedImages, setSavedImages] = useState([]);
  const savedIds = new Set(savedImages.map((img) => img.id));

  function toggleSave(image) {
    setSavedImages((prev) =>
      prev.some((item) => item.id === image.id)
        ? prev.filter((item) => item.id !== image.id)
        : [...prev, image]
    );
  }

  return (
    <HashRouter>
      <div className="app-shell">
        <header className="app-header">
          <Link to="/" className="brand">
            SightSpark
          </Link>
          <nav className="app-nav">
            <Link to="/">Explore</Link>
            <Link to="/collections">Saved ({savedImages.length})</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<HomePage onSave={toggleSave} savedIds={savedIds} />} />
            <Route
              path="/collections"
              element={
                <CollectionsPage
                  savedImages={savedImages}
                  onSave={toggleSave}
                  savedIds={savedIds}
                />
              }
            />
            <Route path="/image/:id" element={<ImageDetailPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
