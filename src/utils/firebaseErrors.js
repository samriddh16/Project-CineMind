export const getFirebaseErrorMessage = (errorCode) => {
    switch (errorCode) {
        // Sign In errors
        case "auth/invalid-email":
            return "Please enter a valid email address.";

        case "auth/user-not-found":
            return "No account found with this email. Please sign up.";

        case "auth/wrong-password":
            return "Incorrect password. Please try again.";

        case "auth/invalid-credential":
            return "Invalid email or password. Please check your credentials.";

        // Sign Up errors
        case "auth/email-already-in-use":
            return "An account with this email already exists. Please sign in.";

        case "auth/weak-password":
            return "Your password is too weak. Please choose a stronger password.";

        case "auth/missing-password":
            return "Please enter your password.";

        // Network errors
        case "auth/network-request-failed":
            return "Network error. Please check your internet connection.";

        case "auth/too-many-requests":
            return "Too many unsuccessful attempts. Please try again later.";

        default:
            return "Something went wrong. Please try again.";
    }
};