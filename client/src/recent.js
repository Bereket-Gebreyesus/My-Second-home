const KEY = 'msh_recent';

export function rememberListing(listing) {
  if (!listing?._id) return;
  const item = {
    _id: listing._id,
    title: listing.title,
    city: listing.city,
    neighborhood: listing.neighborhood,
    rent: listing.rent,
    size: listing.size,
    furnished: listing.furnished,
    propertyType: listing.propertyType,
    images: listing.images?.slice(0, 1) || [],
  };
  const prev = getRecent().filter((entry) => entry._id !== item._id);
  localStorage.setItem(KEY, JSON.stringify([item, ...prev].slice(0, 6)));
}

export function getRecent() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
