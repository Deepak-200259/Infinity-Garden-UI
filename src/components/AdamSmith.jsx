import { useNavigate } from "react-router-dom";
import {
  backButtonIcon,
  blocks,
  echoesOfTheHeartIcon,
  flowerIcon,
  heartbeatsAndVoicesAudio,
  livingMemoryImg,
  momentsInTimeImg,
  personProfileIcon,
} from "../assets";
import AdamSmithMessagePopup from "./AdamSmithMessagePopup";
import HeadingBar from "./HeadingBar";

export const galleryData = [
  { name: "All", selected: true },
  { name: "Photos", selected: false },
  { name: "Voices", selected: false },
  { name: "Video", selected: false },
];

export default function AdamSmith() {
  const navigate = useNavigate();
  const onBackButtonClick = () => {
    console.log("Back Button Clicked");
    navigate("/memorial-garden");
  };
  const onBlocksButtonClick = () => {
    console.log("Blocks Button Clicked");
    navigate("/ambiance", { state: { "adam-smith": true } });
  };

  const onBottomButtonClick = (e) => {
    const type = e.currentTarget.getAttribute("data-type");

    let data = [];
    switch (type) {
      case "images":
        console.log("Images Clicked");
        navigate("/memory-of-adam");
        galleryData.forEach((galleryDataItem) => {
          galleryDataItem.selected = false;
        });
        galleryData[1].selected = true;
        break;
      case "audios":
        console.log("Audios Clicked");
        navigate("/memory-of-adam");
        galleryData.forEach((galleryDataItem) => {
          galleryDataItem.selected = false;
        });
        galleryData[2].selected = true;
        break;
      case "videos":
        console.log("Videos Clicked");
        navigate("/memory-of-adam");
        galleryData.forEach((galleryDataItem) => {
          galleryDataItem.selected = false;
        });
        galleryData[3].selected = true;
        break;
      default:
        console.warn("Unknown type");
    }
    console.log(`Clicked type: ${type}`, data);
    // Do something with `data`, like navigate or update state
  };
  return (
    <>
      <div className="adam-smith-ui">
        <div className="adam-smith-content">
          <div className="adam-smith-main-content">
            <HeadingBar
              heading={"Adam Smith"}
              leftBtn={{
                onLeftBtnClick: onBackButtonClick,
                leftBtnIcon: backButtonIcon,
              }}
            />
            <div className="adam-smith-memories-div">
              <div className="profile-info-div">
                <div className="profile-div">
                  <img src={personProfileIcon} alt="Profile Icon" />
                </div>
                <div className="profile-year-lived">1960 - 2023</div>
              </div>
              <button
                className="adam-smith-blocks-button"
                onClick={onBlocksButtonClick}
              >
                <img
                  draggable="false"
                  className="adam-smith-blocks-button-icon"
                  src={blocks}
                  alt="Blocks icon"
                />
              </button>
              <div className="echoes-of-the-heart-div">
                <img
                  className="echoes-of-the-heart-icon"
                  src={echoesOfTheHeartIcon}
                  alt="Echoes Of the Heart Icon"
                />
                <div className="echoes-of-the-heart-label">
                  Echoes of the Heart
                </div>
              </div>
              <AdamSmithMessagePopup
                message='"Forever in our hearts, your light continues to guide us through the darkest days."'
                subheadingMessage="Loving mother, wife, and friend"
              />
            </div>
            <div className="adam-smith-bottom-buttons-div">
              <div className="adam-smith-button-div-container">
                <div
                  className="moments-in-time-div adam-smith-bottom-button"
                  data-type="images"
                  onClick={onBottomButtonClick}
                >
                  <div className="adam-smith-button-img">
                    <img src={momentsInTimeImg} alt="Moments in Time Logo" />
                  </div>
                  <div className="button-title">Moments in Time</div>
                </div>
                <div
                  className="heartbeat-and-voices-div adam-smith-bottom-button"
                  data-type="audios"
                  onClick={onBottomButtonClick}
                >
                  <div className="adam-smith-button-img">
                    <img
                      src={heartbeatsAndVoicesAudio}
                      alt="HeartBeats And Voices Audio Logo"
                    />
                  </div>
                  <div className="button-title">Heartbeats and Voices</div>
                </div>
                <div
                  className="living-memory-div adam-smith-bottom-button"
                  data-type="videos"
                  onClick={onBottomButtonClick}
                >
                  <div className="adam-smith-button-img">
                    <img src={livingMemoryImg} alt="Living Memory Logo" />
                  </div>
                  <div className="button-title">Living Memory</div>
                </div>
              </div>
              <div className="adam-smith-leave-button-container">
                <button
                  className="adam-smith-leave-button"
                  onClick={onBackButtonClick}
                >
                  Leave
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
