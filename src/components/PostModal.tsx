import { useEffect, useState } from "react";
import { Post } from "../data/posts";

interface PostModalProps {
  post: Post;
  darkMode: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type?: "success" | "info" | "error") => void;
}

const avatarColors = [
  "from-violet-500 to-indigo-600",
  "from-pink-500 to-rose-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
];

function getAvatarColor(name: string) {
  const idx = name.charCodeAt(0) % avatarColors.length;
  return avatarColors[idx];
}

function parseContent(content: string): Array<{ type: "heading" | "list" | "code" | "text" | "break"; value: string; lang?: string }> {
  const lines = content.split("\n");
  const result: Array<{ type: "heading" | "list" | "code" | "text" | "break"; value: string; lang?: string }> = [];
  let inCode = false;
  let codeLang = "";
  let codeLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (!inCode) {
        inCode = true;
        codeLang = line.replace("```", "").trim();
        codeLines = [];
      } else {
        inCode = false;
        result.push({ type: "code", value: codeLines.join("\n"), lang: codeLang });
        codeLines = [];
      }
      continue;
    }
    if (inCode) {
      codeLines.push(line);
      continue;
    }
    if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
      result.push({ type: "heading", value: line.replace(/\*\*/g, "") });
    } else if (line.startsWith("- ")) {
      result.push({ type: "list", value: line.replace(/^- /, "") });
    } else if (line.trim() === "") {
      result.push({ type: "break", value: "" });
    } else {
      result.push({ type: "text", value: line });
    }
  }
  return result;
}

function InlineText({ text, darkMode }: { text: string; darkMode: boolean }) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <>
      {parts.map((part, j) =>
        j % 2 === 1 ? (
          <strong key={j} className={darkMode ? "text-white font-bold" : "text-gray-900 font-bold"}>
            {part}
          </strong>
        ) : (
          <span key={j}>{part}</span>
        )
      )}
    </>
  );
}

export default function PostModal({ post, darkMode, onClose, onShowToast }: PostModalProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const parsed = parseContent(post.content);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") { if (shareOpen) setShareOpen(false); else onClose(); } };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, shareOpen]);

  function handleCopyLink() {
    navigator.clipboard.writeText(`https://devblog.pl/artykuly/${post.id}`).catch(() => {});
    setShareOpen(false);
    onShowToast("Link skopiowany do schowka! 🔗", "success");
  }

  function handleShareTwitter() {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://devblog.pl/artykuly/${post.id}`)}`;
    window.open(url, "_blank", "noopener");
    setShareOpen(false);
  }

  function handleShareLinkedIn() {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://devblog.pl/artykuly/${post.id}`)}`;
    window.open(url, "_blank", "noopener");
    setShareOpen(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        {/* Header stripe */}
        <div className="h-2 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 rounded-t-2xl sticky top-0 z-10" />

        <div className="p-8">
          {/* Close button */}
          <button
            onClick={onClose}
            className={`absolute top-6 right-6 p-2 rounded-xl transition-colors z-10 ${darkMode ? "hover:bg-gray-800 text-gray-400 hover:text-white" : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"}`}
            aria-label="Zamknij"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Category & tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
              {post.category}
            </span>
            {post.tags.map((tag) => (
              <span key={tag} className={`text-xs px-2.5 py-1 rounded-full ${darkMode ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-500"}`}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 className={`text-2xl md:text-3xl font-bold leading-tight mb-4 pr-10 ${darkMode ? "text-white" : "text-gray-900"}`}>
            {post.title}
          </h2>

          {/* Author row */}
          <div className={`flex items-center gap-3 mb-6 pb-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(post.author)} flex items-center justify-center text-white font-bold text-sm shadow-lg shrink-0`}>
              {post.authorAvatar}
            </div>
            <div>
              <p className={`font-semibold text-sm ${darkMode ? "text-gray-100" : "text-gray-800"}`}>{post.author}</p>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-400"}`}>
                {new Date(post.date).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })}
                {" · "}
                {post.readTime} min czytania
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-1">
            {parsed.map((block, i) => {
              if (block.type === "heading") {
                return (
                  <h3 key={i} className={`text-lg font-bold mt-6 mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {block.value}
                  </h3>
                );
              }
              if (block.type === "list") {
                return (
                  <div key={i} className="flex items-start gap-2 ml-2 mb-1">
                    <span className="text-indigo-500 mt-1.5 shrink-0">•</span>
                    <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                      <InlineText text={block.value} darkMode={darkMode} />
                    </p>
                  </div>
                );
              }
              if (block.type === "code") {
                return (
                  <div key={i} className="my-4 rounded-xl overflow-hidden">
                    {block.lang && (
                      <div className={`px-4 py-1.5 text-xs font-mono font-semibold ${darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-800 text-gray-300"}`}>
                        {block.lang}
                      </div>
                    )}
                    <pre className={`p-4 overflow-x-auto text-sm font-mono ${darkMode ? "bg-gray-800 text-green-400" : "bg-gray-900 text-green-400"}`}>
                      <code>{block.value}</code>
                    </pre>
                  </div>
                );
              }
              if (block.type === "break") {
                return <div key={i} className="h-2" />;
              }
              return (
                <p key={i} className={`text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  <InlineText text={block.value} darkMode={darkMode} />
                </p>
              );
            })}
          </div>

          {/* Footer */}
          <div className={`mt-8 pt-6 border-t flex items-center justify-between gap-3 ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
            <button
              onClick={onClose}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Wróć do bloga
            </button>

            {/* Share dropdown */}
            <div className="relative">
              <button
                onClick={() => setShareOpen((o) => !o)}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Udostępnij
              </button>
              {shareOpen && (
                <div className={`absolute bottom-full right-0 mb-2 w-48 rounded-xl shadow-xl border overflow-hidden z-20 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
                  <button
                    onClick={handleCopyLink}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${darkMode ? "text-gray-200 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    Kopiuj link
                  </button>
                  <button
                    onClick={handleShareTwitter}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${darkMode ? "text-gray-200 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    <svg className="w-4 h-4 text-sky-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    Twitter / X
                  </button>
                  <button
                    onClick={handleShareLinkedIn}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${darkMode ? "text-gray-200 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
