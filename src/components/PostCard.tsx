import { Post } from "../data/posts";

interface PostCardProps {
  post: Post;
  darkMode: boolean;
  onClick: (post: Post) => void;
  featured?: boolean;
}

const categoryColors: Record<string, string> = {
  Frontend: "bg-blue-100 text-blue-700",
  Backend: "bg-green-100 text-green-700",
  DevOps: "bg-orange-100 text-orange-700",
  Języki: "bg-purple-100 text-purple-700",
  Narzędzia: "bg-yellow-100 text-yellow-700",
};

const categoryColorsDark: Record<string, string> = {
  Frontend: "bg-blue-900/40 text-blue-300",
  Backend: "bg-green-900/40 text-green-300",
  DevOps: "bg-orange-900/40 text-orange-300",
  Języki: "bg-purple-900/40 text-purple-300",
  Narzędzia: "bg-yellow-900/40 text-yellow-300",
};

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

export default function PostCard({ post, darkMode, onClick, featured }: PostCardProps) {
  const catColor = darkMode
    ? categoryColorsDark[post.category] || "bg-gray-700 text-gray-300"
    : categoryColors[post.category] || "bg-gray-100 text-gray-700";

  if (featured) {
    return (
      <div
        onClick={() => onClick(post)}
        className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 col-span-2 ${
          darkMode ? "bg-gray-800 hover:shadow-indigo-900/30" : "bg-white hover:shadow-indigo-100/80 shadow-md"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 opacity-90" />
        <div className="relative z-10 p-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              ⭐ Wyróżniony
            </span>
            <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              {post.category}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-indigo-100 transition-colors">
            {post.title}
          </h2>
          <p className="text-white/80 mb-6 text-base leading-relaxed max-w-2xl">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-4">
            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${getAvatarColor(post.author)} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
              {post.authorAvatar}
            </div>
            <div>
              <p className="text-white font-medium text-sm">{post.author}</p>
              <p className="text-white/60 text-xs">
                {new Date(post.date).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })} · {post.readTime} min czytania
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map((tag) => (
              <span key={tag} className="bg-white/15 backdrop-blur-sm text-white/90 text-xs px-2.5 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onClick(post)}
      className={`group rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col ${
        darkMode
          ? "bg-gray-800 hover:shadow-xl hover:shadow-indigo-900/20"
          : "bg-white shadow-md hover:shadow-xl hover:shadow-indigo-100/80"
      }`}
    >
      {/* Header gradient */}
      <div className="h-2 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500" />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${catColor}`}>
            {post.category}
          </span>
          <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-400"}`}>
            {post.readTime} min
          </span>
        </div>

        <h3 className={`font-bold text-lg leading-snug mb-2 group-hover:text-indigo-500 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}>
          {post.title}
        </h3>
        <p className={`text-sm leading-relaxed flex-1 mb-4 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2 py-0.5 rounded-full ${
                darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-500"
              }`}
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(post.author)} flex items-center justify-center text-white font-bold text-xs shadow`}>
            {post.authorAvatar}
          </div>
          <div>
            <p className={`font-medium text-sm ${darkMode ? "text-gray-200" : "text-gray-700"}`}>{post.author}</p>
            <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
              {new Date(post.date).toLocaleDateString("pl-PL", { day: "numeric", month: "short" })}
            </p>
          </div>
          <div className={`ml-auto text-indigo-500 group-hover:translate-x-1 transition-transform`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
