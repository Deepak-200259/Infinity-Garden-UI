import { useEffect, useRef, useState } from "react";
import {
  backButtonIcon,
  emailIcon,
  eyeHidden,
  eyeShown,
  lockPasswordIcon,
  logoPlaceholder,
  personIcon,
} from "../assets";
import {
  EmailRegex,
  PasswordRegex,
  enterEmailString,
  enterPasswordString,
  enterValidConfirmPasswordString,
  enterValidEmailString,
  enterValidPasswordString,
  privacyPolicyString,
  termsAndConditionsString,
} from "../utils/constants.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signup } from "../api/ServerDataManager.js";
import Loader from "../loader/loader.jsx";
import { setLocalStorageData } from "../utils/utils.js";

export default function Signup() {
  const navigate = useNavigate();
  const { setIsLoggedIn, setLoading, setUser } = useAuth();
  const [error, setError] = useState(null);

  const [passwordEyeVisible, setPasswordEyeVisible] = useState(false);
  const [confirmPasswordEyeVisible, setConfirmPasswordEyeVisible] =
    useState(false);
  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");

  const togglePasswordEye = () => {
    setPasswordEyeVisible(!passwordEyeVisible);
    setPasswordType(passwordEyeVisible ? "password" : "text");
  };
  const toggleConfirmPasswordEye = () => {
    setConfirmPasswordEyeVisible(!confirmPasswordEyeVisible);
    setConfirmPasswordType(confirmPasswordEyeVisible ? "password" : "text");
  };

  const emailField = useRef(null);
  const passwordField = useRef(null);
  const confirmPasswordField = useRef(null);
  const nameYourGardenField = useRef(null);
  const privacyPolicyCheckBox = useRef(null);
  const termsAndConditionsCheckBox = useRef(null);
  const emailTip = useRef(null);
  const passwordTip = useRef(null);
  const confirmPasswordTip = useRef(null);
  const nameYourGardenTip = useRef(null);
  const termsAndConditionsTip = useRef(null);

  const onBackButtonClick = () => {
    navigate("/login");
  };

  const hideTips = () => {
    emailTip.current.style.display = "none";
    passwordTip.current.style.display = "none";
    confirmPasswordTip.current.style.display = "none";
    nameYourGardenTip.current.style.display = "none";
    termsAndConditionsTip.current.style.display = "none";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let error = false;
    const email = emailField.current.value;
    const password = passwordField.current.value;
    const confirmPassword = confirmPasswordField.current.value;
    const nameYourGarden = nameYourGardenField.current.value;
    const termsAndConditions = termsAndConditionsCheckBox.current;
    const privacyPolicy = privacyPolicyCheckBox.current;

    emailTip.current.style.display = "none";
    passwordTip.current.style.display = "none";
    confirmPasswordTip.current.style.display = "none";
    nameYourGardenTip.current.style.display = "none";

    if (email === "") {
      emailTip.current.innerHTML = enterEmailString;
      emailTip.current.style.display = "block";
      error = true;
    }
    if (password === "" && !error) {
      passwordTip.current.innerHTML = enterPasswordString;
      passwordTip.current.style.display = "block";
      error = true;
    }
    if (!EmailRegex.test(email) && !error) {
      emailTip.current.innerHTML = enterValidEmailString;
      emailTip.current.style.display = "block";
      error = true;
    }
    if (!PasswordRegex.test(password) && !error) {
      passwordTip.current.innerHTML = enterValidPasswordString;
      passwordTip.current.style.display = "block";
      error = true;
    }
    if (password !== confirmPassword && !error) {
      confirmPasswordTip.current.innerHTML = enterValidConfirmPasswordString;
      confirmPasswordTip.current.style.display = "block";
      error = true;
    }
    if (!privacyPolicy.checked && !error) {
      console.log("Privacy Policy Error", !privacyPolicy.checked);
      
      termsAndConditionsTip.current.innerHTML = privacyPolicyString;
      termsAndConditionsTip.current.style.display = "block";
      error = true;
    }
    if (!termsAndConditions.checked && !error) {
      termsAndConditionsTip.current.innerHTML = termsAndConditionsString;
      termsAndConditionsTip.current.style.display = "block";
      error = true;
    }
    if (error) return;
    emailTip.current.style.display = "none";
    passwordTip.current.style.display = "none";
    confirmPasswordTip.current.style.display = "none";
    nameYourGardenTip.current.style.display = "none";
    const apiBody = {
      email: email,
      password: password,
      gardenName: nameYourGarden,
    };
    setLoading(true);
    signup(apiBody)
      .then((response) => {
        if (response.isError) {
          throw response.error;
        } else {
          setUser(response.user);
          setIsLoggedIn(true);
          setLocalStorageData("token", response.token);
          navigate("/home");
          console.log("User signed up successfully");
        }
      })
      .catch((err) => {
        setError(err?.response?.data?.message);
        emailTip.current.innerHTML =
          err?.response?.data?.message || "Signup failed.";
        emailTip.current.style.display = "block";
        console.error("Signup error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onPrivacyPolicyClick = () => {
    console.log("Privacy Policy");
  };
  const onTermsAndConditionClick = () => {
    console.log("Terms and Conditions");
  };
  return (
    <>
      <div className="signup-ui">
        <div className="signup-content">
          <div className="signup-back-button-container">
            <button className="signup-back-button" onClick={onBackButtonClick}>
              <img
                draggable="false"
                className="signup-back-button-icon"
                src={backButtonIcon}
                alt="Back button icon"
              />
            </button>
          </div>
          <div className="signup-main-content">
            <div className="signup-logo-div">
              <img
                draggable="false"
                className="logo"
                src={logoPlaceholder}
                alt="Logo"
              />
            </div>
            <div className="signup-input-content-div">
              <div className="signup-email-input-div">
                <div className="signup-emailId-div">
                  <img
                    draggable="false"
                    src={emailIcon}
                    className="email-icon"
                    alt="Email Icon"
                  />
                  <input
                    className="signup-emailId-input text-input"
                    type="email"
                    name="Email"
                    ref={emailField}
                    onChange={hideTips}
                    id="email"
                    placeholder="Email"
                    autoComplete="on"
                  />
                </div>
                <div className="email-tip" ref={emailTip}></div>
              </div>
              <div className="signup-password-input-div">
                <div className="signup-password-div">
                  <img
                    draggable="false"
                    src={lockPasswordIcon}
                    className="password-icon"
                    alt="Password Icon"
                  />
                  <input
                    className="signup-password-input text-input"
                    type={passwordType}
                    name="Password"
                    onChange={hideTips}
                    ref={passwordField}
                    id="password"
                    minLength="8"
                    maxLength="16"
                    placeholder="Password"
                    autoComplete="off"
                  />
                  <img
                    draggable="false"
                    src={!passwordEyeVisible ? eyeShown : eyeHidden}
                    onClick={togglePasswordEye}
                    className="password-eye"
                    alt="Password eye"
                  />
                </div>
                <div className="password-tip" ref={passwordTip}></div>
              </div>
              <div className="signup-confirm-password-input-div">
                <div className="signup-confirm-password-div">
                  <img
                    draggable="false"
                    src={lockPasswordIcon}
                    className="password-icon"
                    alt="Confirm Password Icon"
                  />
                  <input
                    className="confirm-password-input text-input"
                    type={confirmPasswordType}
                    name="Confirm-Password"
                    onChange={hideTips}
                    ref={confirmPasswordField}
                    onPaste={(e) => e.preventDefault()}
                    id="confirm-password"
                    minLength="8"
                    maxLength="16"
                    placeholder="Confirm Password"
                    autoComplete="off"
                  />
                  <img
                    draggable="false"
                    src={!confirmPasswordEyeVisible ? eyeShown : eyeHidden}
                    onClick={toggleConfirmPasswordEye}
                    className="password-eye"
                    alt="Password eye"
                  />
                </div>
                <div
                  className="confirm-password-tip"
                  ref={confirmPasswordTip}
                ></div>
              </div>
              <div className="signup-name-your-garden-input-div">
                <div className="signup-name-your-garden-div">
                  <img
                    draggable="false"
                    src={personIcon}
                    className="name-your-garden-icon"
                    alt="Person Icon"
                  />
                  <input
                    className="name-your-garden-input text-input"
                    type="text"
                    name="Name-Your-Garden"
                    onChange={hideTips}
                    ref={nameYourGardenField}
                    id="name-your-garden"
                    placeholder="Name your garden (optional)"
                    autoComplete="on"
                  />
                </div>
                <div
                  className="name-your-garden-tip"
                  ref={nameYourGardenTip}
                ></div>
              </div>
              <div className="signup-terms-and-condition-div">
                <div className="signup-terms-content">
                  <input
                    type="checkbox"
                    name="Privacy Policy"
                    id="Privacy-Policy"
                    ref={privacyPolicyCheckBox}
                    onChange={hideTips}
                    className="signup-terms-and-conditions"
                  />
                  <label className="Terms-And-Conditions-Label">
                    I confirm that I have read and accept Infinity Garden's
                    <span
                      className="Terms-And-Conditions-Button"
                      onClick={onPrivacyPolicyClick}
                    >
                      Privacy Policy.
                    </span>
                  </label>
                </div>
                <div className="signup-terms-content">
                  <input
                    type="checkbox"
                    name="Terms And Conditions"
                    id="Terms-And-Conditions"
                    ref={termsAndConditionsCheckBox}
                    onChange={hideTips}
                    className="signup-terms-and-conditions"
                  />
                  <label className="Terms-And-Conditions-Label">
                    I confirm that I have read and accept Infinity Garden's
                    <span
                      className="Terms-And-Conditions-Button"
                      onClick={onTermsAndConditionClick}
                    >
                      Terms of Service
                    </span>
                    and agree to receive communications from Infinity Garden.
                  </label>
                </div>
                <div
                  className="terms-and-conditions-tip"
                  ref={termsAndConditionsTip}
                ></div>
              </div>
              <div className="signup-submit-div">
                <button className="signup-button" onClick={handleSubmit}>
                  Sign Up
                </button>
              </div>
              <div className="signup-bottom-div">
                <div className="or-better-yet-div">
                  <div className="before-line">
                    <hr />
                  </div>
                  <span className="or-better-yet-label">Or better yet...</span>
                  <div className="after-line">
                    <hr />
                  </div>
                </div>
                <div className="already-have-account-div">
                  <span>Already have an account?</span>
                  <button
                    className="sign-in-button"
                    onClick={onBackButtonClick}
                  >
                    Login
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
