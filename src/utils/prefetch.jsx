const prefetched = /* @__PURE__ */ new Set();
const ROUTE_LOADERS = {
  "/services": () => import("../pages/public/ServicesPage"),
  "/doctors": () => import("../pages/public/DoctorsPage"),
  "/about": () => import("../pages/public/AboutPage"),
  "/contact": () => import("../pages/public/ContactPage"),
  "/book-appointment": () => import("../pages/public/BookingPage"),
  "/blog": () => import("../pages/public/BlogPage"),
  "/gallery": () => import("../pages/public/GalleryPage"),
  "/faq": () => import("../pages/public/FaqPage"),
  "/emergency": () => import("../pages/public/EmergencyPage"),
  "/login": () => import("../pages/public/LoginPage")
};
function prefetchRoute(path) {
  const clean = path.split("?")[0].split("#")[0];
  if (prefetched.has(clean)) return;
  const loader = ROUTE_LOADERS[clean];
  if (!loader) return;
  prefetched.add(clean);
  loader().catch(() => {
    prefetched.delete(clean);
  });
}
function scheduleIdlePrefetch() {
  const warmRoutes = () => {
    prefetchRoute("/services");
    prefetchRoute("/doctors");
    prefetchRoute("/book-appointment");
  };
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    const id = window.requestIdleCallback(warmRoutes, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const timer = setTimeout(warmRoutes, 1500);
  return () => clearTimeout(timer);
}
export {
  prefetchRoute,
  scheduleIdlePrefetch
};
