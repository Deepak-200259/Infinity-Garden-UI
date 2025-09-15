import { useLocation, useNavigate } from "react-router-dom";
import { helpIcon, logoPlaceholder, settingsIcon } from "../assets";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserDetails, patchUserDetails } from "../api/ServerDataManager";
import HeadingBar from "./HeadingBar";

export default function HomePage() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const welcomeMessageRef = useRef("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const { user, setUser, setLoading } = useAuth();

  useEffect(() => {
    setLoading(true);
    getUserDetails()
      .then((response) => {
        if (response?.isError) {
          throw response.error;
        } else {
          const userData = response.data.user;
          setUser(userData);
          const message = userData.welcomeMessage || "";
          setWelcomeMessage(message);
          welcomeMessageRef.current = message;
        }
      })
      .catch((err) => {
        console.log("Error While Fetching User Details : => ", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isInputFocused &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        console.log("User was inside, now clicked outside");
        setIsInputFocused(false);
        onMessageModified(); // no event passed
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isInputFocused]);

  const onLetsBeginClick = () => {
    navigate("/mainnavigation");
  };
  const onSettingsClick = () => {
    console.log("Settings clicked");
  };
  const onHelpClick = () => {
    console.log("Help clicked");
    console.log("Temporarily Signing Out");
    localStorage.clear();
    setUser({});
    navigate("/login");
  };

  const onMessageModified = (e) => {
    e?.preventDefault();

    const messageToUpdate = welcomeMessageRef.current;

    // Avoid unnecessary API call if nothing changed
    if (user?.welcomeMessage === messageToUpdate) return;

    const apiBody = { welcomeMessage: messageToUpdate };

    setLoading(true);
    patchUserDetails(apiBody)
      .then((response) => {
        if (response?.error) {
          throw response.error;
        } else {
          const updatedUser = response.data.user;
          setUser(updatedUser);
          setWelcomeMessage(updatedUser.welcomeMessage || "");
          welcomeMessageRef.current = updatedUser.welcomeMessage || "";
        }
      })
      .catch((err) => {
        console.log("Error updating welcome message:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div className="homepage-ui">
      <div className="homepage-content">
        <HeadingBar
          leftBtn={{
            onLeftBtnClick: onSettingsClick,
            leftBtnIcon: settingsIcon,
          }}
          rightBtn={{
            onRightBtnClick: onHelpClick,
            rightBtnIcon: helpIcon,
          }}
        />
        <div className="main-logo-div">
          <img className="logo" src={logoPlaceholder} alt="Logo" />
        </div>
        <div className="welcome-bottom-div">
          <div className="welcome-heading-div">
            <h1 className="welcome-heading">Welcome!</h1>
          </div>
          <textarea
            ref={inputRef}
            placeholder="Customizable welcome quote/ message."
            className="welcome-sub-heading-div"
            value={welcomeMessage}
            onClick={() => setIsInputFocused(true)}
            onChange={(e) => {
              setWelcomeMessage(e.target.value);
              welcomeMessageRef.current = e.target.value;
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onMessageModified(e);
                inputRef.current.blur();
                setIsInputFocused(false);
              }
            }}
          />
          <div className="lets-begin-div">
            <button className="lets-begin-button" onClick={onLetsBeginClick}>
              Let's Begin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
