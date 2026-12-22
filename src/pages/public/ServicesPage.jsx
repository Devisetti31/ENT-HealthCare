import { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { ClinicalIllustration } from "../../components/common/ClinicalIllustration";
import { EmptyState } from "../../components/common/EmptyState";
const ServicesPage = () => {
  const { services } = useHospital();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    setSelectedCategory(paramCat);
  }, [searchParams]);
  const publishedServices = useMemo(
    () => services.filter((s) => s.published),
    [services]
  );
  const filtered = useMemo(() => {
    return publishedServices.filter((s) => {
      const catMatch = selectedCategory === "All" || s.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const textMatch = !q || s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [publishedServices, selectedCategory, query]);
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };
  return <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 animate-page-enter">
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Specialty Directory
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-3">
          ENT Specialties &amp; Clinical Services
        </h1>
        <p className="text-[#77718A] leading-relaxed">
          Browse all {publishedServices.length} specialized Ear, Nose, and Throat evaluations, diagnostic procedures, and treatment pathways. Select any condition to view symptoms, diagnostic steps, and specialist care.
        </p>
      </div>

      {
    /* Filter & Search Bar */
  }
      <div className="glass-card-strong flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 p-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F0FA]/80 rounded-xl border border-[#E8E3F2]">
          {["All", "Ear", "Nose", "Throat"].map((cat) => <button
    key={cat}
    type="button"
    onClick={() => handleCategoryChange(cat)}
    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${selectedCategory === cat ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344] hover:text-[#6956A5]"}`}
  >
              {cat === "All" ? `All (${publishedServices.length})` : `${cat} (${publishedServices.filter((s) => s.category === cat).length})`}
            </button>)}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search treatments or symptoms..."
    aria-label="Search ENT services"
    className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
        </div>
      </div>

      {filtered.length === 0 ? <EmptyState
    title="No matching ENT services found"
    description="Try clearing your search term or switching back to all Ear, Nose, and Throat categories."
    actionLabel="Reset Filters"
    onAction={() => {
      setQuery("");
      handleCategoryChange("All");
    }}
  /> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((srv) => <Link
    key={srv.id}
    to={`/services/${srv.slug}`}
    className="group glass-card glass-card-interactive p-5 flex flex-col justify-between"
  >
              <div>
                <div className="overflow-hidden rounded-xl mb-4">
                  <ClinicalIllustration
    category={srv.category}
    slug={srv.slug}
    title={srv.name}
    className="w-full h-48 group-hover:scale-[1.03] transition-transform duration-300"
  />
                </div>
                <p className="text-xs text-[#6956A5] font-medium mb-1.5">
                  {srv.category} Division · {srv.durationMinutes} min visit
                </p>
                <h2 className="font-sans text-lg font-semibold text-[#292344] group-hover:text-[#6956A5] transition-colors mb-2">
                  {srv.name}
                </h2>
                <p className="text-sm text-[#77718A] leading-relaxed mb-4">{srv.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6956A5] pt-3 border-t border-[#E8E3F2]/80">
                <span>View Clinical Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>)}
        </div>}
    </div>;
};
export {
  ServicesPage
};
