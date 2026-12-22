import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { ClinicalIllustration } from "../../components/common/ClinicalIllustration";
import { EmptyState } from "../../components/common/EmptyState";
const BlogPage = () => {
  const { articles } = useHospital();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", "Ear Health", "Nose & Sinus Care", "Throat Health", "Hearing Care"];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      const catMatch = category === "All" || art.category === category;
      const textMatch = !q || art.title.toLowerCase().includes(q) || art.excerpt.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [articles, category, query]);
  const mapIllustration = (cat) => {
    if (cat.includes("Nose")) return "Nose";
    if (cat.includes("Throat")) return "Throat";
    return "Ear";
  };
  const articleServiceSlug = {
    "protecting-hearing-in-noisy-environments": "hearing-loss-treatment",
    "chronic-sinusitis-vs-seasonal-allergies": "nasal-allergy-treatment",
    "vocal-hygiene-for-speakers-and-educators": "voice-disorders",
    "safe-ear-wax-care-for-children-and-adults": "ear-wax-removal"
  };
  return <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-8 animate-page-enter">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Patient Resources
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-3">
          ENT Health Education Library
        </h1>
        <p className="text-[#77718A]">
          Physician-authored guides on hearing protection, sinus hygiene, vocal health, and safe ear care.
        </p>
      </div>

      <div className="glass-card-strong flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4">
        <div className="flex flex-wrap gap-1 p-1 bg-[#F3F0FA]/80 rounded-xl border border-[#E8E3F2]">
          {categories.map((cat) => <button
    key={cat}
    type="button"
    onClick={() => setCategory(cat)}
    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${category === cat ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344] hover:text-[#6956A5]"}`}
  >
              {cat}
            </button>)}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search articles..."
    className="w-full pl-10 pr-3 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
        </div>
      </div>

      {filtered.length === 0 ? <EmptyState
    title="No matching articles"
    description="Clear the search filter to view all ENT education guides."
    actionLabel="Reset Filter"
    onAction={() => {
      setCategory("All");
      setQuery("");
    }}
  /> : <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((art) => <Link
    key={art.id}
    to={`/blog/${art.slug}`}
    className="group glass-card glass-card-interactive p-6 flex flex-col justify-between"
  >
              <div>
                <div className="overflow-hidden rounded-xl mb-4">
                  <ClinicalIllustration
    category={mapIllustration(art.category)}
    slug={articleServiceSlug[art.slug]}
    title={art.title}
    className="w-full h-44 group-hover:scale-[1.03] transition-transform duration-300"
  />
                </div>
                <p className="text-xs text-[#6956A5] font-medium mb-2">
                  {art.category} · {art.publishedDate} · {art.readTime}
                </p>
                <h2 className="font-sans text-xl font-bold text-[#292344] group-hover:text-[#6956A5] mb-2 transition-colors">
                  {art.title}
                </h2>
                <p className="text-sm text-[#77718A] leading-relaxed mb-4">{art.excerpt}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#E8E3F2]/80 text-xs">
                <span className="text-[#292344] font-medium">{art.author}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#6956A5]">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>)}
        </div>}
    </div>;
};
export {
  BlogPage
};
