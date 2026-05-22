import { CORPORATE_INFO } from "../data";
import { Clock } from "lucide-react";

export function NewsSection() {
  const featured = CORPORATE_INFO[0];
  const smallArticles = CORPORATE_INFO.slice(1, 4);

  return (
    <section>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
          Najnovije vijesti
        </h2>
        <div className="h-0.5 bg-slate-200 flex-1 mt-1"></div>
      </div>

      <div className="flex flex-col gap-8">
        {/* Main Featured Article */}
        {featured && (
          <article className="group cursor-pointer">
            <div className="aspect-[16/9] lg:aspect-[2/1] overflow-hidden mb-5 bg-slate-100">
              <img
                src={featured.imageUrl}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-red-700 text-xs font-black uppercase tracking-widest px-2 py-0.5 bg-red-50 rounded-sm">
                {featured.category}
              </span>
              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" /> {featured.timestamp}
              </div>
            </div>
            <h1 className="text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.1] mb-4 group-hover:text-blue-700 transition-colors tracking-tight text-balance">
              {featured.title}
            </h1>
            <p className="text-slate-600 sm:text-lg leading-relaxed md:max-w-3xl text-pretty">
              {featured.summary}
            </p>
          </article>
        )}

        {/* 3 Small Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 pt-8 border-t border-slate-200">
          {smallArticles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden mb-4 bg-slate-100">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="flex flex-col flex-1">
                <div className="mb-2">
                  <span className="text-blue-700 text-xs font-bold uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-slate-900 text-lg font-bold leading-snug mb-3 group-hover:text-blue-700 transition-colors line-clamp-3">
                  {article.title}
                </h3>
                <div className="mt-auto flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                  <Clock className="w-3 h-3" />
                  {article.timestamp}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
