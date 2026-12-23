import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { formatCurrency } from "../../utils/formatters";
const SearchPage = () => {
  const { doctors, services, departments, faqs, articles } = useHospital();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) {
      return {
        doctors: doctors.slice(0, 3),
        services: services.filter((s) => s.published).slice(0, 6),
        departments,
        faqs: faqs.slice(0, 3),
        articles: articles.slice(0, 2)
      };
    }
    return {
      doctors: doctors.filter(
        (d) => d.name.toLowerCase().includes(q) || d.specialization.toLowerCase().includes(q) || d.qualification.toLowerCase().includes(q)
      ),
      services: services.filter(
        (s) => s.published && (s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.category.toLowerCase().includes(q))
      ),
      departments: departments.filter(
        (d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
      ),
      faqs: faqs.filter(
        (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      ),
      articles: articles.filter(
        (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
      )
    };
  }, [q, doctors, services, departments, faqs, articles]);
  const totalMatches = results.doctors.length + results.services.length + results.departments.length + results.faqs.length + results.articles.length;
  return <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-8 animate-page-enter">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Clinic Index
        </p>
        <h1 className="font-display text-3xl font-bold text-[#292344] mb-2">
          Global Hospital Search
        </h1>
        <p className="text-sm text-[#77718A]">
          Search across ENT specialists, treatments, clinical departments, FAQs, and health articles.
        </p>
      </div>

      <div className="glass-card-strong p-2">
        <div className="relative">
          <Search className="h-5 w-5 text-[#77718A] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Try searching 'tinnitus', 'sinus', 'Dr. Vance', 'voice', or 'audiometry'..."
    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-[#E8E3F2] bg-white/80 text-base text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
        </div>
      </div>

      {q && <p className="text-sm text-[#77718A] tabular-nums">
          Found <strong className="text-[#292344]">{totalMatches}</strong> results for &ldquo;{query}&rdquo;
        </p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {
    /* Services */
  }
        <section className="glass-card p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            ENT Services ({results.services.length})
          </h2>
          {results.services.length === 0 ? <p className="text-sm text-[#77718A]">No matching services.</p> : <ul className="divide-y divide-[#E8E3F2]/80">
              {results.services.map((s) => <li key={s.id} className="py-2.5">
                  <Link to={`/services/${s.slug}`} className="flex items-center justify-between gap-3 group">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#292344] group-hover:text-[#6956A5] transition-colors">
                        {s.name}
                      </p>
                      <p className="text-xs text-[#77718A]">{s.category} Specialty</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#6956A5] shrink-0" />
                  </Link>
                </li>)}
            </ul>}
        </section>

        {
    /* Doctors */
  }
        <section className="glass-card p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            Specialists ({results.doctors.length})
          </h2>
          {results.doctors.length === 0 ? <p className="text-sm text-[#77718A]">No matching specialists.</p> : <ul className="divide-y divide-[#E8E3F2]/80">
              {results.doctors.map((d) => <li key={d.id} className="py-2.5">
                  <Link to={`/doctors/${d.id}`} className="flex items-center justify-between gap-3 group">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#292344] group-hover:text-[#6956A5] transition-colors">
                        {d.name}
                      </p>
                      <p className="text-xs text-[#77718A]">
                        {d.specialization} · {formatCurrency(d.consultationFee)}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#6956A5] shrink-0" />
                  </Link>
                </li>)}
            </ul>}
        </section>

        {
    /* Departments */
  }
        <section className="glass-card p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            Departments ({results.departments.length})
          </h2>
          {results.departments.length === 0 ? <p className="text-sm text-[#77718A]">No matching departments.</p> : <ul className="divide-y divide-[#E8E3F2]/80">
              {results.departments.map((dept) => <li key={dept.id} className="py-2.5">
                  <Link to={`/services?category=${dept.slug === "ear" ? "Ear" : dept.slug === "nose" ? "Nose" : dept.slug === "throat" ? "Throat" : "All"}`} className="block group">
                    <p className="text-sm font-semibold text-[#292344] group-hover:text-[#6956A5] transition-colors">
                      {dept.name}
                    </p>
                    <p className="text-xs text-[#77718A]">{dept.floorLocation}</p>
                  </Link>
                </li>)}
            </ul>}
        </section>

        {
    /* FAQs & Articles */
  }
        <section className="glass-card p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            FAQs &amp; Health Guides ({results.faqs.length + results.articles.length})
          </h2>
          {results.faqs.length === 0 && results.articles.length === 0 ? <p className="text-sm text-[#77718A]">No matching FAQs or articles.</p> : <ul className="divide-y divide-[#E8E3F2]/80 text-sm">
              {results.faqs.map((f) => <li key={f.id} className="py-2.5">
                  <Link to="/faq" className="font-medium text-[#292344] hover:text-[#6956A5]">
                    FAQ: {f.question}
                  </Link>
                </li>)}
              {results.articles.map((a) => <li key={a.id} className="py-2.5">
                  <Link to={`/blog/${a.slug}`} className="font-medium text-[#6956A5] hover:underline">
                    Article: {a.title}
                  </Link>
                </li>)}
            </ul>}
        </section>
      </div>
    </div>;
};
export {
  SearchPage
};
