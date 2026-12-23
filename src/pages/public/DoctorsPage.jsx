import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Star, Calendar } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { SafeImage } from "../../components/common/SafeImage";
import { StatusBadge } from "../../components/common/StatusBadge";
import { Pagination } from "../../components/common/Pagination";
import { EmptyState } from "../../components/common/EmptyState";
import { formatCurrency } from "../../utils/formatters";
const PAGE_SIZE = 4;
const DoctorsPage = () => {
  const { doctors, departments } = useHospital();
  const [query, setQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("active");
  const [sortBy, setSortBy] = useState("experience-desc");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = doctors.filter((doc) => {
      const matchQuery = !q || doc.name.toLowerCase().includes(q) || doc.specialization.toLowerCase().includes(q) || doc.qualification.toLowerCase().includes(q);
      const matchDept = departmentFilter === "all" || doc.departmentId === departmentFilter;
      const matchAvail = availabilityFilter === "all" || availabilityFilter === "active" && doc.active || availabilityFilter === "inactive" && !doc.active;
      return matchQuery && matchDept && matchAvail;
    });
    return [...list].sort((a, b) => {
      if (sortBy === "experience-desc") return b.experienceYears - a.experienceYears;
      if (sortBy === "fee-asc") return a.consultationFee - b.consultationFee;
      return b.consultationFee - a.consultationFee;
    });
  }, [doctors, query, departmentFilter, availabilityFilter, sortBy]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagedDoctors = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 animate-page-enter">
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Medical Specialists
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-3">
          ENT Specialists Directory
        </h1>
        <p className="text-[#77718A]">
          Search our board-certified otologists, rhinologists, laryngologists, and pediatric ENT specialists by department, schedule, experience, and consultation fee.
        </p>
      </div>

      {
    /* Filters */
  }
      <div className="glass-card-strong p-4 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
    type="text"
    value={query}
    onChange={(e) => {
      setQuery(e.target.value);
      setPage(1);
    }}
    placeholder="Search doctor or specialty..."
    aria-label="Search doctors"
    className="w-full pl-10 pr-3 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
        </div>

        <select
    value={departmentFilter}
    onChange={(e) => {
      setDepartmentFilter(e.target.value);
      setPage(1);
    }}
    aria-label="Filter by department"
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
          <option value="all">All ENT Departments</option>
          {departments.map((d) => <option key={d.id} value={d.id}>
              {d.name}
            </option>)}
        </select>

        <select
    value={availabilityFilter}
    onChange={(e) => {
      setAvailabilityFilter(e.target.value);
      setPage(1);
    }}
    aria-label="Filter by availability"
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
          <option value="active">Available Now</option>
          <option value="all">All Specialists</option>
          <option value="inactive">Currently Unavailable</option>
        </select>

        <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    aria-label="Sort doctors"
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
          <option value="experience-desc">Sort: Most Experienced</option>
          <option value="fee-asc">Sort: Fee Low to High</option>
          <option value="fee-desc">Sort: Fee High to Low</option>
        </select>
      </div>

      {pagedDoctors.length === 0 ? <EmptyState
    title="No ENT specialists match your filter"
    description="Try clearing your search or selecting All ENT Departments."
    actionLabel="Show All Doctors"
    onAction={() => {
      setQuery("");
      setDepartmentFilter("all");
      setAvailabilityFilter("all");
      setPage(1);
    }}
  /> : <div className="space-y-5">
          {pagedDoctors.map((doc) => {
    const dept = departments.find((d) => d.id === doc.departmentId);
    return <div
      key={doc.id}
      className="group glass-card glass-card-interactive p-5 sm:p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
    >
                <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden shrink-0 border border-white/90 shadow-xs">
                    <SafeImage
      src={doc.avatar}
      alt={doc.name}
      fallbackTitle={doc.name}
      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <StatusBadge status={doc.active ? "Active" : "Inactive"} />
                      <span className="text-xs text-[#77718A]">
                        {dept?.name || "ENT Specialty"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#292344] tabular-nums">
                        <Star className="h-3.5 w-3.5 text-[#C5A66A] fill-current" />
                        {doc.rating.toFixed(1)} ({doc.reviewCount} reviews)
                      </span>
                    </div>
                    <h2 className="font-sans text-xl font-bold text-[#292344]">{doc.name}</h2>
                    <p className="text-sm font-medium text-[#6956A5]">{doc.specialization}</p>
                    <p className="text-xs text-[#77718A]">{doc.qualification}</p>
                    <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#292344]">
                      <span className="tabular-nums">Experience: <strong>{doc.experienceYears} yrs</strong></span>
                      <span className="tabular-nums">Fee: <strong>{formatCurrency(doc.consultationFee)}</strong></span>
                      <span>Days: {doc.availableDays.join(", ")}</span>
                      <span>Hours: {doc.consultationHours}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-stretch gap-2.5 w-full md:w-44 shrink-0">
                  <Link
      to={`/doctors/${doc.id}`}
      className="glass-btn text-center px-4 py-2.5 rounded-full text-sm font-semibold text-[#292344] whitespace-nowrap min-h-[42px] flex items-center justify-center"
    >
                    View Doctor Profile
                  </Link>
                  {doc.active && <Link
      to={`/book-appointment?doctor=${doc.id}&department=${doc.departmentId}`}
      className="glass-pill-primary inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap min-h-[42px]"
    >
                      <Calendar className="h-4 w-4" />
                      <span>Book Visit</span>
                    </Link>}
                </div>
              </div>;
  })}

          <Pagination
    currentPage={page}
    totalPages={totalPages}
    totalItems={filtered.length}
    onPageChange={setPage}
  />
        </div>}
    </div>;
};
export {
  DoctorsPage
};
