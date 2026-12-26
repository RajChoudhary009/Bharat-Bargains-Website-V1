import { toast } from "react-toastify";
import { removeToken } from "./tokenUtils";

// Handles expired or invalid token in one place
export const handleSessionExpired = () => {
    // Remove the expired token so it is not used again
    removeToken();

    toast.error("Your session has expired. Please login again.", {
        toastId: "session-expired",
    });

    // Send the user to the login page
    // window.location.href = "/login";
};

// Returns true if the error is a 401 (unauthorized) error
export const isUnauthorized = (error) => {
    return error?.response?.status === 401;
};

