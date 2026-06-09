// Map backend error messages or status codes to custom frontend text
export const getCustomErrorMessage = (errorObject) => {
  if (!errorObject) return "";

  const status = errorObject.response?.status;
  const backendError = errorObject.response?.data?.error;

  // Check by HTTP Status Code first
  if (status === 404) return "The requested product could not be found on our servers.";
  if (status === 401) return "Your session has expired. Please log in again.";
  if (status === 403) return "You do not have permission to modify this product.";

  // Check by specific database/backend error strings
  if (typeof backendError === 'string') {
    if (backendError.includes("duplicate key")) {
      return "A product with this exact name already exists. Please pick a new name.";
    }
    if (backendError.includes("violates foreign key")) {
      return "Invalid administrator account assigned to this product.";
    }
  }

  // Fallback for everything else (e.g., server completely down)
  return "Our servers are experiencing technical difficulties. Please try again later.";
};