import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
const NotFoundPage = () => {
  return <div className="max-w-[700px] mx-auto px-4 py-20 text-center animate-page-enter">
      <div className="glass-card-strong p-10 space-y-4">
        <p className="font-mono text-sm font-semibold text-[#6956A5]">404</p>
        <h1 className="font-display text-3xl font-bold text-[#292344]">Page Not Found</h1>
        <p className="text-sm text-[#77718A]">
          The clinical page or portal route you requested does not exist or has moved.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
    to="/"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Hospital Home</span>
          </Link>
          <Link
    to="/book-appointment"
    className="glass-btn px-5 py-2.5 rounded-full text-sm font-semibold text-[#292344]"
  >
            Book Appointment
          </Link>
        </div>
      </div>
    </div>;
};
export {
  NotFoundPage
};
