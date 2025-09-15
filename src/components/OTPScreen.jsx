import { useEffect, useRef, useState } from "react";
import { backButtonIcon } from "../assets";
import { useNavigate, useLocation } from "react-router-dom";
import { resendOTP, verifyOTP } from "../api/ServerDataManager";
import { useAuth } from "../context/AuthContext";
import { setSessionStorageData } from "../utils/utils";

export default function OTPScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setLoading } = useAuth();
  const email = location.state?.email || "";
  const inputRefs = useRef([]);
  const otpTip = useRef();
  const [otpTimerValue, setOtpTimerValue] = useState(30);
  const otpTimer = useRef();
  const [resendingAllowed, setResendingAllowed] = useState(false);

  const hideTips = () => {
    otpTip.current.style.display = "none";
  };

  const onResendOtpClick = async () => {
    if (!resendingAllowed) return;
    const apiBody = {
      email: email,
    };
    setLoading(true);
    resendOTP(apiBody)
      .then((data) => {
        if (data.isError) {
          throw data?.error;
        } else {
          setResendingAllowed(false);
          otpTimer.current.style.display = "block";
          setOtpTimerValue(30);
          if (
            document
              .querySelector(".resend-otp-text")
              .classList.contains("enabled")
          ) {
            document
              .querySelector(".resend-otp-text")
              .classList.remove("enabled");
          }
        }
      })
      .catch((err) => {
        otpTip.current.innerHTML = err?.response?.data?.message;
        otpTip.current.style.display = "block";
      })
      .finally(() => {
        setLoading(false);
      });
    console.log("Resend OTP clicked");
  };

  useEffect(() => {
    if (otpTimer.current) {
      otpTimer.current.innerHTML = `(00:${
        otpTimerValue < 10 ? `0${otpTimerValue}` : otpTimerValue
      })`;
    }
  }, [otpTimerValue]);

  useEffect(() => {
    if (otpTimerValue === 0 && otpTimer.current) {
      otpTimer.current.style.display = "none";
      document.querySelector(".resend-otp-text").classList.add("enabled");
      setResendingAllowed(true);
      return;
    }
    const timer = setTimeout(() => {
      setOtpTimerValue((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [otpTimerValue]);

  useEffect(() => {
    inputRefs.current.forEach((input, index) => {
      if (!input) return;

      const handleInput = (e) => {
        const value = e.target.value;
        if (/[^0-9]/.test(value)) {
          e.target.value = "";
          return;
        }
        if (value && index < inputRefs.current.length - 1) {
          inputRefs.current[index + 1]?.focus();
        }
      };

      const handleKeyDown = (e) => {
        if (e.key === "Backspace" && e.target.value === "" && index > 0) {
          inputRefs.current[index - 1]?.focus();
        }
      };

      const handleClick = () => {
        const allEmpty = inputRefs.current.every(
          (input) => input && input.value === ""
        );
        if (allEmpty) {
          inputRefs.current[0]?.focus();
        } else {
          input?.select();
        }
      };

      input.addEventListener("input", handleInput);
      input.addEventListener("keydown", handleKeyDown);
      input.addEventListener("click", handleClick);

      return () => {
        input.removeEventListener("input", handleInput);
        input.removeEventListener("keydown", handleKeyDown);
        input.removeEventListener("click", handleClick);
      };
    });
  }, []);

  const onBackButtonClick = () => {
    console.log("Back button clicked");
    navigate("/forgotpassword");
  };

  const handleSubmit = () => {
    const isValid = inputRefs.current.every((input) => input && input.value);
    const enteredOTP = inputRefs.current.map((i) => i.value).join("");
    if (!isValid) {
      if (otpTip.current) {
        otpTip.current.innerHTML = "Please Enter valid OTP";
        otpTip.current.style.display = "block";
      }
      return;
    }
    // if (enteredOTP !== generatedOtp.current) {
    //   if (otpTip.current) {
    //     otpTip.current.innerHTML = "Entered OTP is incorrect";
    //     otpTip.current.style.display = "block";
    //   }
    //   return;
    // }
    // handle valid OTP here
    const apiBody = {
      email: email,
      otp: enteredOTP,
    };
    setLoading(true);
    verifyOTP(apiBody)
      .then((data) => {
        if (data.isError) {
          throw data?.error;
        } else {
          setSessionStorageData("token", `${enteredOTP}`);
          navigate("/changepassword");
        }
      })
      .catch((err) => {
        otpTip.current.innerHTML =
          err?.response?.data?.message || "Entered OTP is incorrect";
        otpTip.current.style.display = "block";
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="otp-screen-ui">
      <div className="otp-screen-content">
        <div className="otp-back-button-container">
          <button className="otp-back-button" onClick={onBackButtonClick}>
            <img
              draggable="false"
              className="otp-back-button-icon"
              src={backButtonIcon}
              alt="Back button icon"
            />
          </button>
        </div>
        <div className="otp-main-content">
          <div className="otp-heading-div">
            <h1 className="otp-heading">
              Enter 4 digit verification code sent to your email
            </h1>
          </div>
          <div className="otp-input-content-div">
            <div className="otp-input-div">
              {[0, 1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="text"
                  className="otp-input"
                  maxLength={1}
                  onChange={hideTips}
                  ref={(el) => (inputRefs.current[i] = el)}
                />
              ))}
            </div>
            <div className="otp-tip" ref={otpTip}></div>
            <div className="resend-otp-timer-div">
              <span className="resend-otp-text" onClick={onResendOtpClick}>
                Resend Code
              </span>
              <span className="resend-otp-timer" ref={otpTimer}></span>
            </div>
          </div>
          <div className="submit-div">
            <button className="otp-send-button" onClick={handleSubmit}>
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
