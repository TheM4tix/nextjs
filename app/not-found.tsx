import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white px-6">
      <div className="text-center max-w-2xl">
        
        {/* 404 */}
        <h1 className="text-9xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-400 drop-shadow-lg">
          404
        </h1>

        {/* Subtitle */}
        <h2 className="mt-6 text-3xl font-bold">
          Ups... Ta strona wyparowała 👻
        </h2>

        {/* Funny text */}
        <p className="mt-4 text-lg text-gray-300 leading-relaxed">
          Prawdopodobnie została porwana przez kosmitów, 
          schowała się przed deadline'em albo nigdy nie istniała.
          <br />
          (Tak, sprawdziliśmy pod kanapą.)
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all duration-300 shadow-lg hover:scale-105"
          >
            🏠 Zabierz mnie do domu
          </Link>

          <button
            className="px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition-all duration-300"
          >
            ⬅ Cofnij się w czasie
          </button>
        </div>

        {/* Small joke */}
        <p className="mt-10 text-sm text-gray-500">
          Kod błędu: 404. Sens życia: nadal nie znaleziono.
        </p>
      </div>
    </div>
  );
}