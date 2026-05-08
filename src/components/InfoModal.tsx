import { useEffect } from "react";

interface InfoModalProps {
  type: "about" | "contact" | "privacy";
  darkMode: boolean;
  onClose: () => void;
}

const content = {
  about: {
    title: "O nas",
    emoji: "👨‍💻",
    body: (
      <>
        <p className="mb-4 leading-relaxed">
          <strong>DevBlog</strong> to miejsce stworzone przez deweloperów dla deweloperów. Piszemy o tym, czego sami używamy na co dzień — React, TypeScript, Docker, Node.js i wszystkim, co sprawia że kod jest lepszy.
        </p>
        <p className="mb-4 leading-relaxed">
          Założyliśmy tego bloga z prostego powodu: chcieliśmy mieć jedno miejsce, gdzie można znaleźć rzetelne, praktyczne artykuły po polsku — bez lania wody i zbędnych wstępów.
        </p>
        <h3 className="font-bold text-lg mb-3 mt-6">Nasz zespół</h3>
        <div className="space-y-4">
          {[
            { name: "Marek Kowalski", role: "Frontend Developer", avatar: "MK", color: "from-violet-500 to-indigo-600", desc: "10 lat doświadczenia w React i ekosystemie JS. Fan TypeScripta i czystego kodu." },
            { name: "Anna Nowak", role: "Full-Stack Developer", avatar: "AN", color: "from-pink-500 to-rose-600", desc: "Specjalistka od TypeScript i Node.js. Uwielbia testy jednostkowe i TDD." },
            { name: "Piotr Wiśniewski", role: "DevOps & Backend", avatar: "PW", color: "from-emerald-500 to-teal-600", desc: "Pasjonat konteneryzacji i automatyzacji. Docker, Kubernetes i CI/CD to jego żywioł." },
          ].map((person) => (
            <div key={person.name} className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${person.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg`}>
                {person.avatar}
              </div>
              <div>
                <p className="font-semibold">{person.name}</p>
                <p className="text-indigo-500 text-sm mb-1">{person.role}</p>
                <p className="text-sm opacity-70">{person.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </>
    ),
  },
  contact: {
    title: "Kontakt",
    emoji: "✉️",
    body: (
      <>
        <p className="mb-6 leading-relaxed">
          Masz pytania, sugestie artykułów lub chcesz z nami współpracować? Napisz do nas!
        </p>
        <div className="space-y-4 mb-6">
          {[
            { icon: "📧", label: "Email", value: "kontakt@devblog.pl" },
            { icon: "🐦", label: "Twitter / X", value: "@devblogpl" },
            { icon: "💼", label: "LinkedIn", value: "linkedin.com/company/devblog" },
            { icon: "🐙", label: "GitHub", value: "github.com/devblog" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-50">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-indigo-50 rounded-xl">
          <p className="text-sm text-indigo-700 font-medium">⏱ Czas odpowiedzi</p>
          <p className="text-sm text-indigo-600 mt-1">Zazwyczaj odpowiadamy w ciągu 24-48 godzin w dni robocze.</p>
        </div>
      </>
    ),
  },
  privacy: {
    title: "Polityka prywatności",
    emoji: "🔒",
    body: (
      <>
        <p className="text-xs opacity-50 mb-4">Ostatnia aktualizacja: 15 stycznia 2025</p>
        {[
          { heading: "1. Jakie dane zbieramy?", text: "Zbieramy tylko dane, które dobrowolnie nam podajesz — adres email przy zapisie na newsletter. Nie zbieramy danych osobowych bez Twojej wiedzy." },
          { heading: "2. Jak używamy Twoich danych?", text: "Adres email używamy wyłącznie do wysyłania newslettera z nowymi artykułami. Nigdy nie sprzedajemy ani nie udostępniamy Twoich danych osobom trzecim." },
          { heading: "3. Pliki cookies", text: "Używamy plików cookies wyłącznie do zapamiętywania Twoich preferencji (np. tryb ciemny). Nie używamy cookies śledzących ani reklamowych." },
          { heading: "4. Twoje prawa", text: "Masz prawo do wglądu, edycji i usunięcia swoich danych. Możesz zrezygnować z newslettera w każdej chwili klikając link w emailu." },
          { heading: "5. Kontakt", text: "W sprawach dotyczących prywatności skontaktuj się z nami: prywatnosc@devblog.pl" },
        ].map((section) => (
          <div key={section.heading} className="mb-5">
            <h3 className="font-bold mb-2">{section.heading}</h3>
            <p className="text-sm leading-relaxed opacity-70">{section.text}</p>
          </div>
        ))}
      </>
    ),
  },
};

export default function InfoModal({ type, darkMode, onClose }: InfoModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const { title, emoji, body } = content[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl ${darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-800"}`}>
        <div className="h-2 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 rounded-t-2xl" />
        <div className="p-8">
          <button
            onClick={onClose}
            className={`absolute top-6 right-6 p-2 rounded-xl transition-colors ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">{emoji}</span>
            <h2 className="text-2xl font-bold">{title}</h2>
          </div>
          <div>{body}</div>
          <div className={`mt-8 pt-6 border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
            <button
              onClick={onClose}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              Zamknij
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
