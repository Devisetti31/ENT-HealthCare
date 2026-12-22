import { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { EmptyState } from "../../components/common/EmptyState";
const FaqPage = () => {
  const { faqs } = useHospital();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [openId, setOpenId] = useState(faqs[0]?.id || null);
  const categories = ["All", "Appointments", "Ear Care", "Nose & Sinus", "Throat & Sleep", "Billing & Insurance"];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((f) => {
      const catMatch = category === "All" || f.category === category;
      const textMatch = !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [faqs, category, query]);
  return <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-12 space-y-8 animate-page-enter">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Patient Support
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-[#77718A]">
          Answers about clinic scheduling, diagnostic ENT procedures, and demonstration portal features.
        </p>
      </div>

      <div className="glass-card-strong p-4 space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search questions or keywords..."
    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => <button
    key={cat}
    type="button"
    onClick={() => setCategory(cat)}
    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${category === cat ? "bg-[#6956A5] text-white shadow-xs" : "bg-white/70 border border-[#E8E3F2] text-[#292344] hover:text-[#6956A5]"}`}
  >
              {cat}
            </button>)}
        </div>
      </div>

      {filtered.length === 0 ? <EmptyState
    title="No matching questions"
    description="Try another keyword or reset to All categories."
    actionLabel="Reset Search"
    onAction={() => {
      setQuery("");
      setCategory("All");
    }}
  /> : <div className="glass-card-strong divide-y divide-[#E8E3F2]/80 overflow-hidden">
          {filtered.map((item) => {
    const isOpen = openId === item.id;
    return <div key={item.id}>
                <button
      type="button"
      onClick={() => setOpenId(isOpen ? null : item.id)}
      aria-expanded={isOpen}
      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/60 transition-colors"
    >
                  <div>
                    <p className="text-xs text-[#6956A5] font-medium mb-0.5">{item.category}</p>
                    <p className="text-sm sm:text-base font-semibold text-[#292344]">{item.question}</p>
                  </div>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-[#6956A5] shrink-0" /> : <ChevronDown className="h-4 w-4 text-[#77718A] shrink-0" />}
                </button>
                {isOpen && <div className="px-6 pb-5 text-sm text-[#77718A] leading-relaxed">
                    {item.answer}
                  </div>}
              </div>;
  })}
        </div>}
    </div>;
};
export {
  FaqPage
};
