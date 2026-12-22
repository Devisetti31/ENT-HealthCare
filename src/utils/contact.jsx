const getTelUrl = (phone) => {
  const sanitized = phone.replace(/[^\d+]/g, "");
  return `tel:${sanitized}`;
};
const getMailtoUrl = (email, subject) => {
  const cleanEmail = email.trim();
  if (!subject) return `mailto:${cleanEmail}`;
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}`;
};
export {
  getMailtoUrl,
  getTelUrl
};
