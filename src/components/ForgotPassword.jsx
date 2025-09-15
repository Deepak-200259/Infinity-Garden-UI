import { useRef } from "react";
import { backButtonIcon, emailIcon, lockIcon } from "../assets";
import { EmailRegex, enterEmailString } from "../utils/constants.js";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../api/ServerDataManager.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const emailField = useRef(null);
  const emailTip = useRef(null);
  const { setLoading } = useAuth();

  const hideTips = () => {
    emailTip.current.style.display = "none";
  };

  const onBackButtonClick = () => {
    navigate("/login");
  };

  const handleSubmit = async () => {
    let error = false;
    const email = emailField.current.value;

    emailTip.current.style.display = "none";

    if (email === "") {
      emailTip.current.innerHTML = enterEmailString;
      emailTip.current.style.display = "block";
      error = true;
    }
    if (!EmailRegex.test(email)) {
      emailTip.current.innerHTML = enterEmailString;
      emailTip.current.style.display = "block";
      error = true;
    }
    if (error) return;
    emailTip.current.style.display = "none";

    const apiBody = {
      email: email,
    };
    setLoading(true);
    forgotPassword(apiBody)
      .then((data) => {
        if (data.isError) {
          throw data?.error;
        }
        emailField.current.value = "";
        navigate("/otp", { state: { email } });
      })
      .catch((err) => {
        emailTip.current.textContent =
          `${err?.response?.data?.message}` || "Something went wrong";
        emailTip.current.style.display = "block";
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <>
      <div className="forgot-password-ui">
        <div className="forgot-password-content">
          <div className="forgot-back-button-container">
            <button className="forgot-back-button" onClick={onBackButtonClick}>
              <img
                draggable="false"
                className="forgot-back-button-icon"
                src={backButtonIcon}
                alt="Back button icon"
              />
            </button>
          </div>
          <div className="forgot-main-content">
            <div className="forgot-main-logo-icon-container">
              <div className="forget-logo-parent">
                <img
                  draggable="false"
                  className="forgot-main-logo-icon"
                  src={lockIcon}
                  alt="Lock icon"
                />
              </div>
            </div>
            <div className="forgot-content">
              <div className="forgot-heading-div">
                <div className="forgot-heading">Forgot Password?</div>
                <div className="forgot-subheading">
                  Enter your register email id to reset the password
                </div>
              </div>
              <div className="forgot-input-div">
                <div className="forgot-email-input-div">
                  <div className="forgot-emailId-div">
                    <img
                      draggable="false"
                      src={emailIcon}
                      className="forgot-icon"
                      alt="Email Icon"
                    />
                    <input
                      className="forgot-emailId-input text-input"
                      type="email"
                      name="Email"
                      ref={emailField}
                      onChange={hideTips}
                      id="email"
                      placeholder="Email"
                      autoComplete="on"
                    />
                  </div>
                  <div className="forgot-email-tip" ref={emailTip}></div>
                </div>
                <div className="forgot-submit-div">
                  <button
                    className="forgot-submit-button"
                    onClick={handleSubmit}
                  >
                    Submit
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
