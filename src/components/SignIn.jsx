import { useRef, useState } from "react";
import {
  eyeHidden,
  emailIcon,
  lockPasswordIcon,
  logoPlaceholder,
  eyeShown,
} from "../assets";
import {
  PasswordRegex,
  EmailRegex,
  enterValidPasswordString,
  enterValidEmailString,
  enterPasswordString,
  enterEmailString,
  incorrectPasswordString,
} from "../utils/constants.js";
import { useNavigate } from "react-router-dom";
import { setLocalStorageData } from "../utils/utils.js";
import { useAuth } from "../context/AuthContext";
import { login } from "../api/ServerDataManager.js";
import Loader from "../loader/loader.jsx";

export default function SignIn() {
  const navigate = useNavigate();
  const { setIsLoggedIn, setUser, setLoading } = useAuth();
  const [eyeVisible, setEyeVisible] = useState(false);
  const [passwordType, setPasswordType] = useState("password");
  const toggleEye = () => {
    setEyeVisible(!eyeVisible);
    setPasswordType(eyeVisible ? "password" : "text");
  };

  const emailField = useRef(null);
  const passwordField = useRef(null);

  const emailTip = useRef(null);
  const passwordTip = useRef(null);

  const hideTips = () => {
    emailTip.current.style.display = "none";
    passwordTip.current.style.display = "none";
  };

  const onSignUpBtnClick = () => {
    navigate("/signup");
  };

  const onForgotPasswordClick = () => {
    navigate("/forgotpassword");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let error = false;
    const email = emailField.current.value;
    const password = passwordField.current.value;
    emailTip.current.style.display = "none";
    passwordTip.current.style.display = "none";

    if (email === "" && !error) {
      emailTip.current.innerHTML = enterEmailString;
      emailTip.current.style.display = "block";
      error = true;
    }
    if (password === "" && !error) {
      console.log("here", passwordTip.current);
      passwordTip.current.innerHTML = enterPasswordString;
      passwordTip.current.style.display = "block";
      error = true;
    }
    if (!EmailRegex.test(email) && !error) {
      emailTip.current.innerHTML = enterValidEmailString;
      emailTip.current.style.display = "block";
      error = true;
    }
    // if (!PasswordRegex.test(password) && !error) {
    //   passwordTip.current.innerHTML = incorrectPasswordString;
    //   passwordTip.current.style.display = "block";
    //   error = true;
    // }

    if (error) return;
    emailTip.current.style.display = "none";
    passwordTip.current.style.display = "none";
    const apiBody = {
      email: email,
      password: password,
    };
    setLoading(true);
    login(apiBody)
      .then((response) => {
        if (response.isError) {
          throw response.error;
        } else {
          setUser(response.user);
          setLoading(false);
          setIsLoggedIn(true);
          setLocalStorageData("token", response.token);
          navigate("/home");
          console.log("Login successful");
        }
      })
      .catch((err) => {
        passwordTip.current.innerHTML =
          err?.response?.data?.message || "Something went wrong. Try Again!";
        passwordTip.current.style.display = "block";
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <>
      <div className="login-ui">
        <div className="login-ui-content">
          <div className="logo-div">
            <img
              draggable="false"
              className="logo"
              src={logoPlaceholder}
              alt="Logo"
            />
          </div>
          <div className="content-div">
            <div className="heading-div">
              <h1 className="heading">Welcome Back!</h1>
              <h3 className="sub-heading">Step into your peaceful space.</h3>
            </div>
            <div className="input-div">
              <div className="email-input-div">
                <div className="emailId-div text-input-div">
                  <img
                    draggable="false"
                    src={emailIcon}
                    className="email-icon"
                    alt="Email Icon"
                  />
                  <input
                    className="emailId-input text-input"
                    type="email"
                    name="Email"
                    ref={emailField}
                    id="email"
                    onChange={hideTips}
                    placeholder="Email"
                    autoComplete="on"
                  />
                </div>
                <div className="email-tip" ref={emailTip}></div>
              </div>
              <div className="password-input-div">
                <div className="password-div text-input-div">
                  <img
                    draggable="false"
                    src={lockPasswordIcon}
                    className="password-icon"
                    alt="Password Icon"
                  />
                  <input
                    className="emailId-input text-input"
                    type={passwordType}
                    name="Password"
                    ref={passwordField}
                    id="password"
                    onChange={hideTips}
                    minLength="8"
                    maxLength="16"
                    placeholder="Password"
                    autoComplete="off"
                  />
                  <img
                    draggable="false"
                    src={!eyeVisible ? eyeShown : eyeHidden}
                    onClick={toggleEye}
                    className="password-eye"
                    alt="Password eye"
                  />
                </div>
                <div className="password-tip" ref={passwordTip}></div>
              </div>
              <div className="forgot-password-div">
                <button
                  className="forgot-password"
                  onClick={onForgotPasswordClick}
                >
                  Forgot Password?
                </button>
              </div>
            </div>
            <div className="submit-div">
              <button className="signin-button" onClick={handleSubmit}>
                Sign In
              </button>
            </div>
          </div>
          <div className="login-bottom-div">
            <div className="login-bottom-content">
              <span>Don't have an account?</span>
              <button className="sign-up-button" onClick={onSignUpBtnClick}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
