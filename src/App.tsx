import { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import PostCard from "./components/PostCard";
import PostModal from "./components/PostModal";
import Sidebar from "./components/Sidebar";
import InfoModal from "./components/InfoModal";
import Toast from "./components/Toast";
import { posts, Post } from "./data/posts";

type InfoModalType = "about" | "contact" | "privacy";

interface ToastState {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Wszystkie");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType | null>(null);
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  function showToast(message: string, type: "success" | "error" | "info" = "success") {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  }

  function removeToast(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  function handleNewsletterSubmit() {
    if (!newsletterEmail.trim()) { setNewsletterError("Podaj adres email."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) { setNewsletterError("Nieprawidłowy adres email."); return; }
    setNewsletterError("");
    setNewsletterDone(true);
    showToast("Zapisano na newsletter! Sprawdź skrzynkę. 📬", "success");
    setTimeout(() => { setShowNewsletterModal(false); setNewsletterDone(false); setNewsletterEmail(""); }, 2500);
  }

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchSearch =
        search === "" ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchCategory = selectedCategory === "Wszystkie" || p.category === selectedCategory;
      const matchTag = selectedTag === null || p.tags.includes(selectedTag);
      return matchSearch && matchCategory && matchTag;
    });
  }, [search, selectedCategory, selectedTag]);

  const featuredPosts = filtered.filter((p) => p.featured);
  const regularPosts = filtered.filter((p) => !p.featured);

  const isFiltered = selectedCategory !== "Wszystkie" || selectedTag !== null || search !== "";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-950" : "bg-gray-50"}`}>
      <Navbar
        darkMode={darkMode}
        toggleDark={() => setDarkMode((d) => !d)}
        search={search}
        setSearch={setSearch}
        onOpenInfo={(type) => setInfoModal(type)}
        onShowNewsletter={() => setShowNewsletterModal(true)}
      />

      {/* Hero — only shown when no filters */}
      {!isFiltered && (
        <div className={`border-b ${darkMode ? "border-gray-800" : "border-gray-200"}`}>
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                🚀 Blog deweloperski
              </span>
            </div>
            <h1 className={`text-3xl md:text-5xl font-extrabold leading-tight mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
              Bądź na bieżąco z{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-600">
                technologią
              </span>
            </h1>
            <p className={`text-lg max-w-xl mb-6 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
              Artykuły o React, TypeScript, Node.js, Docker i nie tylko. Dla tych, którzy chcą rosnąć jako developerzy.
            </p>
            <div className="flex flex-wrap gap-3">
              {["React", "TypeScript", "Docker", "Git"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`text-sm font-medium px-4 py-2 rounded-xl border transition-colors ${
                    darkMode
                      ? "border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-indigo-400 bg-gray-800/50"
                      : "border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 bg-white"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main layout */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Active filters bar */}
        {isFiltered && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Filtry:</span>
            {selectedCategory !== "Wszystkie" && (
              <button
                onClick={() => setSelectedCategory("Wszystkie")}
                className="flex items-center gap-1 bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full hover:bg-indigo-200 transition-colors"
              >
                {selectedCategory}
                <span className="ml-1 font-bold">×</span>
              </button>
            )}
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="flex items-center gap-1 bg-violet-100 text-violet-700 text-sm font-medium px-3 py-1 rounded-full hover:bg-violet-200 transition-colors"
              >
                #{selectedTag}
                <span className="ml-1 font-bold">×</span>
              </button>
            )}
            {search && (
              <button
                onClick={() => setSearch("")}
                className="flex items-center gap-1 bg-gray-100 text-gray-700 text-sm font-medium px-3 py-1 rounded-full hover:bg-gray-200 transition-colors"
              >
                „{search}"
                <span className="ml-1 font-bold">×</span>
              </button>
            )}
            <span className={`text-sm ml-1 ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
              — {filtered.length} {filtered.length === 1 ? "artykuł" : filtered.length < 5 ? "artykuły" : "artykułów"}
            </span>
            <button
              onClick={() => { setSearch(""); setSelectedCategory("Wszystkie"); setSelectedTag(null); }}
              className={`text-xs ml-auto underline underline-offset-2 transition-colors ${darkMode ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"}`}
            >
              Wyczyść wszystko
            </button>
          </div>
        )}

        <div className="flex gap-8">
          {/* Posts */}
          <main className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-6xl mb-5">🔍</div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Brak wyników
                </h3>
                <p className={`mb-6 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                  Nie znaleziono artykułów pasujących do filtrów.
                </p>
                <button
                  onClick={() => { setSearch(""); setSelectedCategory("Wszystkie"); setSelectedTag(null); }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors"
                >
                  Wyczyść filtry
                </button>
              </div>
            ) : (
              <>
                {/* Featured */}
                {featuredPosts.length > 0 && (
                  <>
                    <h2 className={`text-xs font-bold uppercase tracking-widest mb-4 ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
                      ⭐ Wyróżnione
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {featuredPosts.map((post) => (
                        <PostCard key={post.id} post={post} darkMode={darkMode} onClick={setSelectedPost} featured />
                      ))}
                    </div>
                  </>
                )}

                {/* Regular */}
                {regularPosts.length > 0 && (
                  <>
                    <h2 className={`text-xs font-bold uppercase tracking-widest mb-4 ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
                      📝 Wszystkie artykuły
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {regularPosts.map((post) => (
                        <PostCard key={post.id} post={post} darkMode={darkMode} onClick={setSelectedPost} />
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </main>

          {/* Sidebar — desktop only */}
          <div className="hidden lg:block w-72 shrink-0">
            <Sidebar
              darkMode={darkMode}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedTag={selectedTag}
              setSelectedTag={setSelectedTag}
              onOpenPost={setSelectedPost}
              onShowToast={showToast}
            />
          </div>
        </div>

        {/* Mobile sidebar filters */}
        <div className="lg:hidden mt-10">
          <div className={`rounded-2xl p-5 ${darkMode ? "bg-gray-800" : "bg-white shadow-md"}`}>
            <h3 className={`font-bold text-xs uppercase tracking-widest mb-4 ${darkMode ? "text-gray-400" : "text-gray-400"}`}>Kategorie</h3>
            <div className="flex flex-wrap gap-2">
              {["Wszystkie", "Frontend", "Backend", "DevOps", "Języki", "Narzędzia"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white"
                      : darkMode
                      ? "bg-gray-700 text-gray-300"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className={`mt-16 border-t py-10 ${darkMode ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs select-none">{"</>"}</span>
              </div>
              <span className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-900"}`}>
                Dev<span className="text-indigo-500">Blog</span>
              </span>
            </div>
            <p className={`text-sm ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
              © 2025 DevBlog. Wszelkie prawa zastrzeżone.
            </p>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
              {(
                [
                  { label: "O nas", action: () => setInfoModal("about") },
                  { label: "Kontakt", action: () => setInfoModal("contact") },
                  { label: "Polityka prywatności", action: () => setInfoModal("privacy") },
                  { label: "Newsletter", action: () => setShowNewsletterModal(true) },
                ] as const
              ).map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`text-sm transition-colors ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-gray-900"}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <div className={`pt-6 border-t text-center ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
            <p className={`text-xs ${darkMode ? "text-gray-600" : "text-gray-300"}`}>
              Zbudowany z ❤️ przy użyciu React, TypeScript i Tailwind CSS
            </p>
          </div>
        </div>
      </footer>

      {/* ── Modals ── */}

      {selectedPost && (
        <PostModal
          post={selectedPost}
          darkMode={darkMode}
          onClose={() => setSelectedPost(null)}
          onShowToast={showToast}
        />
      )}

      {infoModal && (
        <InfoModal
          type={infoModal}
          darkMode={darkMode}
          onClose={() => setInfoModal(null)}
        />
      )}

      {/* Newsletter modal */}
      {showNewsletterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setShowNewsletterModal(false); setNewsletterEmail(""); setNewsletterError(""); setNewsletterDone(false); }} />
          <div className={`relative w-full max-w-md rounded-2xl shadow-2xl overflow-hidden ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}>
            <div className="h-2 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500" />
            <div className="p-8">
              <button
                onClick={() => { setShowNewsletterModal(false); setNewsletterEmail(""); setNewsletterError(""); setNewsletterDone(false); }}
                className={`absolute top-6 right-6 p-2 rounded-xl transition-colors ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {newsletterDone ? (
                <div className="text-center py-6">
                  <div className="text-5xl mb-4">🎉</div>
                  <h2 className="text-2xl font-bold mb-2">Dziękujemy!</h2>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                    Zapisano Cię na newsletter. Sprawdź skrzynkę email.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-bold">📬 Newsletter DevBlog</h2>
                  </div>
                  <p className={`text-sm mb-6 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                    Nowe artykuły, tutoriale i nowości ze świata tech — bezpośrednio na Twój email. Bez spamu, możesz się wypisać w każdej chwili.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                        Adres email
                      </label>
                      <input
                        type="email"
                        placeholder="twoj@email.pl"
                        value={newsletterEmail}
                        onChange={(e) => { setNewsletterEmail(e.target.value); setNewsletterError(""); }}
                        onKeyDown={(e) => e.key === "Enter" && handleNewsletterSubmit()}
                        className={`w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all ${
                          newsletterError
                            ? "border-red-400 bg-red-50"
                            : darkMode
                            ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500"
                            : "bg-gray-50 border-gray-200 text-gray-900 focus:border-indigo-400 focus:bg-white"
                        }`}
                      />
                      {newsletterError && (
                        <p className="text-red-500 text-xs mt-1.5">{newsletterError}</p>
                      )}
                    </div>
                    <button
                      onClick={handleNewsletterSubmit}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
                    >
                      Zapisz mnie na newsletter
                    </button>
                  </div>

                  <div className="flex items-center gap-4 mt-5">
                    {["📰 Tylko wartościowe treści", "🔕 Zero spamu", "❌ Wypisz się kiedy chcesz"].map((txt) => (
                      <span key={txt} className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}>{txt}</span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <Toast message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
