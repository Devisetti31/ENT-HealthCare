import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { ClinicalIllustration } from "../../components/common/ClinicalIllustration";
const BlogDetailPage = () => {
  const { slug } = useParams();
  const { articles } = useHospital();
  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    return <div className="max-w-[800px] mx-auto px-4 py-16 text-center animate-page-enter">
        <div className="glass-card-strong p-10">
          <h1 className="font-display text-2xl font-bold text-[#292344] mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-sm font-semibold text-[#6956A5] hover:underline">
            Back to Health Education Blog
          </Link>
        </div>
      </div>;
  }
  const illustrationType = article.category.includes("Nose") ? "Nose" : article.category.includes("Throat") ? "Throat" : "Ear";
  const articleServiceSlug = {
    "protecting-hearing-in-noisy-environments": "hearing-loss-treatment",
    "chronic-sinusitis-vs-seasonal-allergies": "nasal-allergy-treatment",
    "vocal-hygiene-for-speakers-and-educators": "voice-disorders",
    "safe-ear-wax-care-for-children-and-adults": "ear-wax-removal"
  }[article.slug];
  return <article className="max-w-[820px] mx-auto px-4 sm:px-6 py-12 space-y-6 animate-page-enter">
      <Link
    to="/blog"
    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6956A5] hover:text-[#574591]"
  >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Health Education</span>
      </Link>

      <div className="glass-card-strong p-6 sm:p-10 space-y-6">
        <div>
          <p className="text-xs text-[#6956A5] font-medium mb-2">
            {article.category} · {article.publishedDate} · {article.readTime}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#292344] mb-2">{article.title}</h1>
          <p className="text-sm font-medium text-[#77718A]">By {article.author}</p>
        </div>

        <ClinicalIllustration
          category={illustrationType}
          slug={articleServiceSlug}
          title={article.title}
          priority
          className="w-full h-64 sm:h-72"
        />

        <div className="space-y-4 text-base text-[#292344]/90 leading-relaxed">
          {article.content.map((para, idx) => <p key={idx}>{para}</p>)}
        </div>

        <div className="pt-6 border-t border-[#E8E3F2]/80 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#77718A] max-w-md">
            Educational overview only; consult an ENT specialist for personal symptom evaluation.
          </p>
          <Link
    to="/book-appointment"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
            <Calendar className="h-4 w-4" />
            <span>Book Evaluation</span>
          </Link>
        </div>
      </div>
    </article>;
};
export {
  BlogDetailPage
};
