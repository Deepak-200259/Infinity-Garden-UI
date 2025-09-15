import httpClient from "./interceptor";
import { routes } from "./routes";

/**
 * Sends a POST request to sign in an already existing user.
 * @param {{email: string, password: string}} body email and password for login
 * @returns {Promise<{user: {id: string, email: string, welcomeMessage:string, firstName: string, lastName: string, createdAt: string, updatedAt: string}, token: string} | { isError: boolean, error: Error }>} Data containing User information
 * @throws { isError: boolean, error: Error } On failure (e.g., user does not exists, invalid email or password or server error).
 */
export const login = (body) =>
  httpClient
    .post(routes.login, body)
    .then((result) => result.data?.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a POST request to sign up a new user.
 * @param {{ email: string, password: string, gardenName: string }} body - The signup details.
 * @returns {Promise<{user: {id: "string",email: "string",welcomeMessage: "string",firstName: "string",lastName: "string"}, token: string} | { isError: boolean, error: Error }>} Resolves with response data i.e. user token on success.
 * @throws On failure (e.g., user already exists or server error).
 */
export const signup = (body) =>
  httpClient
    .post(routes.signup, body)
    .then((result) => result.data?.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a POST request for already existing user - will then send an otp over the Email if Email exists in database
 * @param {{email: string}} body Object containing email for password change
 * @returns {Promise<null | { isError: boolean, error: Error }>} Message and response code of successful password
 * @throws Invalid email ID or email ID Does not exist in database or Something went wrong
 */
export const forgotPassword = (body) =>
  httpClient
    .post(routes["forgot-password"], body)
    .then((result) => result.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a POST request to resend OTP to user's registered Email ID
 * @param {{email: string}} body Object containing email for requesting OTP
 * @returns {Promise<null | { isError: boolean, error: Error }>} Message and response code of successful sending of otp
 * @throws Invalid email ID or email ID Does not exist in database or Something went wrong
 */
export const resendOTP = (body) =>
  httpClient
    .post(routes["resend-OTP"], body)
    .then((result) => result.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a POST request to verify OTP entered by the user for specific email ID
 * @param {{email: string, otp: string}} body Object containing email and otp
 * @returns {Promise<null | { isError: boolean, error: Error }>} Message and response code of successful otp verification
 * @throws Invalid email ID or email ID Does not exist in database or Something went wrong
 */
export const verifyOTP = (body) =>
  httpClient
    .post(routes["verify-OTP"], body)
    .then((result) => result.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a POST request to change password for registered Email ID
 * @param {{password: string}} body New password
 * @param {string} temp_token OTP used for changing password
 * @returns {Promise<null | { isError: boolean, error: Error }>} Message and response code of successful password
 * @throws Invalid Password or email ID Does not exist in database or Something went wrong
 */
export const changePassword = (body, temp_token) =>
  httpClient
    .post(routes["reset-password"].replace("$token", temp_token), body)
    .then((result) => result.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a Get request to get User Details
 * @returns {Promise<{data:{user:{id: string, email: string, welcomeMessage: string, firstName: string, lastName: string, createdAt: string, updatedAt: string}}} | { isError: boolean, error: Error }>} Message and response code of successful password
 * @throws Failed Fetching if token doesn't exist or Something went wrong
 */
export const getUserDetails = () =>
  httpClient
    .get(routes.getUserDetails)
    .then((result) => result.data)
    .catch((err) => ({ isError: true, error: err }));

/**
 * Sends a Patch request to update User Details
 * @param {{ firstName?: string, lastName?: string, welcomeMessage?: string }} body - The Details to be modified
 * @returns {Promise<{data:{user:{id: string, email: string, welcomeMessage: string, firstName: string, lastName: string, createdAt: string, updatedAt: string}}} | { isError: boolean, error: Error }>} Message and response code of successful password
 * @throws Failed Fetching if token doesn't exist or Something went wrong
 */
export const patchUserDetails = (body) =>
  httpClient
    .patch(routes.updateUserDetails, body)
    .then((result) => result.data)
    .catch((err) => ({ isError: true, error: err }));
