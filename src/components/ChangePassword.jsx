import { useRef, useState } from "react";
import {
  backButtonIcon,
  eyeHidden,
  eyeShown,
  lockPasswordIcon,
} from "../assets";
import {
  enterPasswordString,
  enterValidConfirmPasswordString,
  enterValidPasswordString,
  PasswordRegex,
} from "../utils/constants";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../api/ServerDataManager";
import { useAuth } from "../context/AuthContext";
import { getSessionStorageData } from "../utils/utils";
import { routes } from "../api/routes";

export default function ChangePassword() {
  const navigate = useNavigate();
  const { setLoading } = useAuth();
  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");
  const [passwordEyeVisible, setPasswordEyeVisible] = useState(false);
  const [confirmPasswordEyeVisible, setConfirmPasswordEyeVisible] =
    useState(false);

  const passwordField = useRef(null);
  const passwordTip = useRef(null);
  const confirmPasswordField = useRef(null);
  const confirmPasswordTip = useRef(null);

  const togglePasswordEye = () => {
    setPasswordEyeVisible(!passwordEyeVisible);
    if (passwordType === "password") {
      setPasswordType("text");
    } else {
      setPasswordType("password");
    }
  };

  const toggleConfirmPasswordEye = () => {
    setConfirmPasswordEyeVisible(!confirmPasswordEyeVisible);
    if (confirmPasswordType === "password") {
      setConfirmPasswordType("text");
    } else {
      setConfirmPasswordType("password");
    }
  };

  const hideTips = () => {
    passwordTip.current.style.display = "none";
    confirmPasswordTip.current.style.display = "none";
  };

  const onBackButtonClick = () => {
    navigate("/otp");
  };

  const handleSubmit = (e) => {
    console.log("Handle Submit clicked");
    e.preventDefault();
    let error = false;

    const password = passwordField.current.value;
    const confirmPassword = confirmPasswordField.current.value;

    passwordTip.current.style.display = "none";
    confirmPasswordTip.current.style.display = "none";

    if (password === "" && !error) {
      passwordTip.current.innerHTML = enterPasswordString;
      passwordTip.current.style.display = "block";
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

    if (error) return;
    const apiBody = {
      password: password,
    };
    setLoading(true);
    changePassword(apiBody, getSessionStorageData("token"))
      .then((data) => {
        if (data.isError) {
          throw data?.error;
        } else {
          passwordTip.current.style.display = "none";
          confirmPasswordTip.current.style.display = "none";
          alert("Password changed successfully");
          navigate("/login");
          sessionStorage.clear();
          console.log("Change Password Successfully! Now Login");
        }
      })
      .catch((err) => {
        confirmPasswordTip.current.innerHTML =
          err?.response?.data?.message || "Something went wrong";
        confirmPasswordTip.current.style.display = "block";
      })
      .finally(() => {
        setLoading(false);
      });
    console.log("Change Password Clicked");
  };
  return (
    <>
      <div className="change-password-ui">
        <div className="change-password-content">
          <div className="change-password-back-button-container">
            <button
              className="change-password-back-button"
              onClick={onBackButtonClick}
            >
              <img
                draggable="false"
                className="change-password-back-button-icon"
                src={backButtonIcon}
                alt="Back button icon"
              />
            </button>
          </div>
          <div className="change-password-main-content">
            <div className="change-password-heading-div">
              <h1 className="change-password-heading">
                Create a new password to access your account
              </h1>
            </div>
            <div className="change-password-input-div">
              <div className="change-password-input-div">
                <div className="change-password-div">
                  <img
                    draggable="false"
                    src={lockPasswordIcon}
                    className="password-icon"
                    alt="Password Icon"
                  />
                  <input
                    className="change-password-input text-input"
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
                <div className="change-password-tip" ref={passwordTip}></div>
              </div>
              <div className="change-confirm-password-input-div">
                <div className="change-confirm-password-div">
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
                  className="change-confirm-password-tip"
                  ref={confirmPasswordTip}
                ></div>
              </div>
            </div>
            <div className="submit-div">
              <button className="change-password-button" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
