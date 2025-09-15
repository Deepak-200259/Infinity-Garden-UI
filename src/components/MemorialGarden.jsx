import { useNavigate } from "react-router-dom";
import {
  griefSupportAndResources,
  livePerformance,
  medidationYogaAndBioFeedBack,
  timeCapsuleArea,
  tributeGarden,
  blocks,
  curve,
  settingsIcon,
} from "../assets";

import Experience from "../Experience";
import { useEffect } from "react";
import { audioFiles } from "../utils/constants";
import HeadingBar from "./HeadingBar";

const navigationButtonImages = [
  {
    name: "Tribute Garden",
    image: tributeGarden,
    className: "tribute-garden-navigation-button memorial-garden-nav-btn",
  },
  {
    name: "Time Capsule Area",
    image: timeCapsuleArea,
    className: "time-capsule-area-navigation-button memorial-garden-nav-btn",
  },
  {
    name: "Live Remembrance",
    image: livePerformance,
    className: "live-performance-navigation-button memorial-garden-nav-btn",
  },
  {
    name: "Meditation/ Yoga & Biofeedback",
    image: medidationYogaAndBioFeedBack,
    className:
      "meditation-yoga-and-biofeedback-navigation-button memorial-garden-nav-btn",
  },
  {
    name: "Grief Support & Resources",
    image: griefSupportAndResources,
    className:
      "grief-support-and-resources-navigation-button memorial-garden-nav-btn",
  },
];

export default function MemorialGarden() {
  const navigate = useNavigate();
  useEffect(() => {
    const audio = new Audio(audioFiles["Memorial-garden-welcome-sound"]); // Adjust the path as needed
    audio.preload = "auto";
    audio.volume = 1.0; // Max volume
    audio.play().catch((err) => {
      console.warn(
        "Audio playback failed (possibly due to autoplay restrictions):",
        err
      );
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);
  const onSettingsButtonClick = () => {
    console.log("On Setting's Button Clicked");
  };
  const onBlocksButtonClick = () => {
    console.log("On Blocks Button Clicked");
    navigate("/ambiance", { state: { "memorial-garden": true } });
  };
  const onClickAdamSmithButton = () => {
    console.log("Adam Smith Button Clicked");
    navigate("/adam-smith");
  };
  const onClickCreateTributeButton = () => {
    console.log("Create Tribute Button clicked");
    navigate("/create-tribute");
  };
  return (
    <div className="memorial-garden-ui">
      <div className="memorial-garden-content">
        <div className="memorial-garden-main-content">
          <HeadingBar
            leftBtn={{
              onLeftBtnClick: onSettingsButtonClick,
              leftBtnIcon: settingsIcon,
            }}
            heading={"Tribute Garden"}
            rightBtn={{
              onRightBtnClick: onBlocksButtonClick,
              rightBtnIcon: blocks,
            }}
          />
          <div className="canvas-main-content">
            <Experience />
            <div className="memorial-garden-temporary-data">
              <div>
                <img
                  draggable="false"
                  src="./assets/temp/tree.png"
                  alt="Tree"
                />
                <img
                  draggable="false"
                  src="./assets/temp/fountain.png"
                  alt="Fountain"
                />
              </div>
              <div>
                <img
                  draggable="false"
                  src="./assets/temp/Adam-Smith-1.png"
                  alt="Adam-Smith-1"
                  onClick={onClickAdamSmithButton}
                />
                <img
                  draggable="false"
                  className="memorial-garden-temp-img"
                  src="./assets/temp/Adam-Smith-2.png"
                  alt="Adam-Smith-2"
                  onClick={onClickAdamSmithButton}
                />
                <img
                  draggable="false"
                  src="./assets/temp/Adam-Smith-3.png"
                  alt="Adam-Smith-3"
                  onClick={onClickAdamSmithButton}
                />
              </div>
            </div>
            <button
              className="memorial-garden-add-tribute-button"
              onClick={onClickCreateTributeButton}
            >
              <span className="memorial-garden-add-tribute-plus-icon">
                &#x002B;
              </span>
            </button>
            <div className="garden-memorial-navigation-tab">
              <div className="garden-memorial-navigation-tab-content">
                {navigationButtonImages.map((element, index) => (
                  <NavigationButton
                    index={index}
                    key={element.name}
                    buttonName={element.name}
                    image={element.image}
                    className={element.className}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavigationButton(props) {
  const { buttonName, image, className, index } = props;
  const onBtnClick = () => {
    console.log(buttonName + "Button Clicked");
  };
  return (
    <>
      {index !== 2 ? (
        <div className={className}>
          <button className="navigation-button" onClick={onBtnClick}>
            <img
              className="navigation-button-image"
              src={image}
              alt="Navigation Button Icon"
            />
            <h3 className="navigation-button-name">{buttonName}</h3>
          </button>
        </div>
      ) : (
        <div className="live-performance-navigation-button-div">
          <div className="semicircle"></div>
          <div className={className}>
            <button className="center-navigation-button" onClick={onBtnClick}>
              <img
                className="center-navigation-button-image"
                src={image}
                alt="Navigation Button Icon"
              />
            </button>
          </div>
          <h3 className="navigation-button-bottom-name">{buttonName}</h3>
        </div>
      )}
    </>
  );
}
