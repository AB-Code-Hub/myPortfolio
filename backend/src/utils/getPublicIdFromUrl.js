const getPublicIdFromUrl = async (url) => {
  try {
    const parts = url.split("/");
    const lastPart = parts[parts.length - 1];
    const publicId = lastPart.split(".")[0];
    return publicId;
  } catch (error) {
    console.error("Could not extract public_id from URL:", url);
    return null;
  }
};

export { getPublicIdFromUrl };
