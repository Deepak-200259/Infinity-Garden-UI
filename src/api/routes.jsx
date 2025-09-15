export const routes = {
  login: "/auth/login", // POST
  signup: "/auth/signup", // POST
  "resend-OTP": "auth/resend-otp", // POST
  "verify-OTP": "auth/verify-otp", // POST
  "forgot-password": "auth/forgot-password", // POST
  "reset-password": "auth/reset-password/$token", // POST
  getUserDetails: "user/me", // GET
  updateUserDetails: "user/me", // PATCH
};