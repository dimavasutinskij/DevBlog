import { useState } from "react";
import { categories, allTags, posts, Post } from "../data/posts";

interface SidebarProps {
  darkMode: boolean;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  selectedTag: string | null;
  setSelectedTag: (t: string | null) => void;
  onOpenPost: (post: Post) => void;
  onShowToast: (msg: string, type?: "success" | "info" | "error") => void;
}

export default function Sidebar({
  darkMode,
  selectedCategory,
  setSelectedCategory,
  selectedTag,
  setSelectedTag,
  onOpenPost,
  onShowToast,
}: SidebarProps) {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const recentPosts = [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  function handleSubscribe() {
    if (!email.trim()) {
      setEmailError("Podaj adres email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Nieprawidłowy adres email.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
    onShowToast("Zapisano! Sprawdź skrzynkę email. 📬", "success");
  }

  return (
    <aside className="space-y-6">
      {/* Categories */}
      <div className={`rounded-2xl p-5 ${darkMode ? "bg-gray-800" : "bg-white shadow-md"}`}>
        <h3 className={`font-bold text-xs uppercase tracking-widest mb-4 ${darkMode ? "text-gray-400" : "text-gray-400"}`}>
          Kategorie
        </h3>
        <div className="space-y-1">
          {categories.map((cat) => {
            const count = cat === "Wszystkie" ? posts.length : posts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white"
                    : darkMode
                    ? "text-gray-300 hover:bg-gray-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span>{cat}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${selectedCategory === cat ? "bg-white/20 text-white" : darkMode ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-400"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tags */}
      <div className={`rounded-2xl p-5 ${darkMode ? "bg-gray-800" : "bg-white shadow-md"}`}>
        <h3 className={`font-bold text-xs uppercase tracking-widest mb-4 ${darkMode ? "text-gray-400" : "text-gray-400"}`}>
          Tagi
        </h3>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`text-xs px-3 py-1.5 rounded-full transition-colors font-medium ${
                selectedTag === tag
                  ? "bg-indigo-600 text-white"
                  : darkMode
                  ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Recent posts */}
      <div className={`rounded-2xl p-5 ${darkMode ? "bg-gray-800" : "bg-white shadow-md"}`}>
        <h3 className={`font-bold text-xs uppercase tracking-widest mb-4 ${darkMode ? "text-gray-400" : "text-gray-400"}`}>
          Ostatnie artykuły
        </h3>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <button
              key={post.id}
              onClick={() => onOpenPost(post)}
              className={`w-full text-left pb-4 border-b last:border-0 last:pb-0 group ${darkMode ? "border-gray-700" : "border-gray-100"}`}
            >
              <p className={`text-sm font-medium leading-snug mb-1 group-hover:text-indigo-500 transition-colors ${darkMode ? "text-gray-200" : "text-gray-800"}`}>
                {post.title}
              </p>
              <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
                {new Date(post.date).toLocaleDateString("pl-PL", { day: "numeric", month: "short", year: "numeric" })}
                {" · "}
                {post.readTime} min
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="rounded-2xl p-5 bg-gradient-to-br from-indigo-600 to-violet-700 text-white">
        <h3 className="font-bold text-base mb-1">📬 Newsletter</h3>
        <p className="text-indigo-100 text-sm mb-4">Nowe artykuły prosto na Twój email. Bez spamu.</p>
        {subscribed ? (
          <div className="bg-white/20 rounded-xl px-4 py-3 text-center">
            <p className="font-semibold text-sm">✅ Jesteś już na liście!</p>
            <p className="text-indigo-100 text-xs mt-1">Sprawdź swoją skrzynkę email.</p>
          </div>
        ) : (
          <>
            <input
              type="email"
              placeholder="twoj@email.pl"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              className={`w-full px-3 py-2 rounded-xl text-sm text-gray-900 outline-none mb-1 focus:ring-2 focus:ring-white/50 ${emailError ? "ring-2 ring-red-400" : ""}`}
            />
            {emailError && (
              <p className="text-red-200 text-xs mb-2">{emailError}</p>
            )}
            <button
              onClick={handleSubscribe}
              className="w-full bg-white text-indigo-700 font-semibold text-sm py-2 rounded-xl hover:bg-indigo-50 transition-colors mt-1"
            >
              Zapisz się
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
