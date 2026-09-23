export const getImageUrl = (image) => {
  if (!image || typeof image !== "string") {
    return "https://via.placeholder.com/400x250?text=No+Image";
  }

  const trimmedImage = image.trim();

  if (!trimmedImage) {
    return "https://via.placeholder.com/400x250?text=No+Image";
  }

  if (
    trimmedImage.startsWith("http://") ||
    trimmedImage.startsWith("https://")
  ) {
    return trimmedImage;
  }

  const rawApiUrl = import.meta.env.VITE_API_URL || "http://localhost:4001";
  const baseUrl = rawApiUrl.replace(/\/api\/?$/, "");

  if (trimmedImage.startsWith("/uploads/")) {
    return `${baseUrl}${trimmedImage}`;
  }

  if (trimmedImage.startsWith("uploads/")) {
    return `${baseUrl}/${trimmedImage}`;
  }

  return `${baseUrl}/uploads/${trimmedImage}`;
};