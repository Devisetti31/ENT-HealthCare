const getHospitalMapsUrl = (address) => {
  const query = address.trim() || "Plot 42, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
};
export {
  getHospitalMapsUrl
};
