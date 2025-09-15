import { useNavigate } from "react-router-dom";
import { backButtonIcon, flowerIcon, plusIcon } from "../assets";
import HeadingBar from "./HeadingBar";

export const FlowerTypes = [
  {
    name: "Rose",
    icon: flowerIcon,
    symbolizedFor: "(Love)",
  },
  {
    name: "Forget-me-not",
    icon: flowerIcon,
    symbolizedFor: "(Remembrance)",
  },
  {
    name: "Lily",
    icon: flowerIcon,
    symbolizedFor: "(Peace)",
  },
];

export const ColorOptions = [
  "#426fac",
  "#f5426f",
  "#42f56f",
  "#f56f42",
  "#6f42f5",
];

export default function PlantAFlower() {
  const navigate = useNavigate();
  const onBackButtonClick = () => {
    console.log("Back Button Clicked");
  };
  return (
    <>
      <div className="plant-a-flower-ui">
        <div className="plant-a-flower-content">
          <HeadingBar
            heading={"Plant A Flower"}
            leftBtn={{
              leftBtnIcon: backButtonIcon,
              onLeftBtnClick: onBackButtonClick,
            }}
          />
          <div className="plant-a-flower-main-content">
            <div className="plant-a-flower-info">
              <div className="flower-editor-div">
                <div className="flower-editor-bg">
                  <img src={flowerIcon} alt="Flower Icon" />
                </div>
              </div>
              <div className="flower-modification-settings">
                <div className="flower-modification-settings-heading">
                  Choose Flower
                </div>
                <div className="flower-options">
                  {FlowerTypes.map((value, index) => (
                    <CreateFlowerContainer
                      key={value.name}
                      index={index}
                      flowerName={value.name}
                      flowerIcon={value.icon}
                      symbolizedFor={value.symbolizedFor}
                    />
                  ))}
                  <CreateFlowerContainer index={FlowerTypes.length} />
                </div>
                <div className="flower-modification-settings-heading">
                  Choose Color
                </div>
                <div className="color-options">
                  {ColorOptions.map((value, index) => (
                    <CreateColorContainer
                      key={index}
                      index={index}
                      colorValue={value}
                    />
                  ))}
                  <CreateColorContainer index={ColorOptions.length} />
                </div>
              </div>
            </div>
          </div>
          <div className="ambiance-bottom-button-div">
            <button className="ambiance-apply-changes-button">
              Plant Flower
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

const CreateFlowerContainer = ({
  index,
  flowerName,
  flowerIcon,
  symbolizedFor,
}) => {
  return (
    <>
      {index < FlowerTypes.length ? (
        <div className="flower-container">
          <div className="flower-icon-container">
            <img src={flowerIcon} alt={`${flowerName} Icon`} />
          </div>
          <div className="flower-name">{flowerName}</div>
          <div className="flower-symbolized-for">{symbolizedFor}</div>
        </div>
      ) : (
        <div className="flower-container">
          <div className="flower-icon-container">
            <button className="see-more-btn">See More</button>
          </div>
        </div>
      )}
    </>
  );
};

const CreateColorContainer = ({ index, colorValue }) => {
  return (
    <>
      {index < ColorOptions.length ? (
        <div className="color-container">
          <div className="color-content">
            <div
              className="color-icon"
              style={{ backgroundColor: colorValue }}
            ></div>
          </div>
          <div className="color-name">{colorValue}</div>
        </div>
      ) : (
        <div className="color-container">
          <img src={plusIcon} alt="Plus Icon" />
        </div>
      )}
    </>
  );
};
