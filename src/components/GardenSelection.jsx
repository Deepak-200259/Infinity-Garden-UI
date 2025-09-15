import { useRef } from "react";
import { gardenList } from "../utils/constants";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeadingBar from "./HeadingBar";
import { backButtonIcon } from "../assets";

export default function GardenSelection() {
  const navigate = useNavigate();
  const onContinueClick = () => {
    console.log(gardenList);
    navigate("/memorial-garden");
  };
  const onBackButtonClick = () => {
    console.log("Back Button Clicked");
    navigate("/home");
  };
  return (
    <>
      <div className="garden-selection-ui">
        <div className="garden-selection-content">
          <HeadingBar
            heading={"Infinity Garden"}
            leftBtn={{
              onLeftBtnClick: onBackButtonClick,
              leftBtnIcon: backButtonIcon,
            }}
          />
          <h2 className="garden-selection-sub-heading">
            Choose a Garden Experience
          </h2>
          <div className="garden-selection-main-content">
            {gardenList.map((garden, index) => {
              return (
                <GardenItem
                  key={index}
                  gardenName={garden.name}
                  selected={garden.selected}
                  index={index}
                />
              );
            })}
          </div>
          <div className="garden-selection-continue-div">
            <button
              className="garden-selection-continue-button"
              onClick={onContinueClick}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function GardenItem(props) {
  const { index, gardenName, selected } = props;
  const gardenClass = `garden-item-${index + 1}`;
  const gardenItemDiv = useRef();

  useEffect(() => {
    if (gardenItemDiv.current) {
      gardenItemDiv.current.classList.remove("selected", "unselected");
      selected ? gardenItemDiv.current.classList.add("selected") : null;
    }
  }, [selected]);

  const selectThisOption = () => {
    const childrenContentList = document.querySelector(
      ".garden-selection-main-content"
    ).children;
    for (let i = 0; i < childrenContentList.length; i++) {
      if (childrenContentList[i].children[0].classList.contains("selected")) {
        childrenContentList[i].children[0].classList.remove("selected");
        childrenContentList[i].children[0].children[0].classList.remove(
          "text-hightlighted"
        );
      }
    }
    gardenList.map((garden) => {
      garden.selected = false;
      return garden;
    });
    gardenList[index].selected = true;
    childrenContentList[index].children[0].classList.add("selected");
    childrenContentList[index].children[0].children[0].classList.add(
      "text-hightlighted"
    );
  };

  return (
    <div className={gardenClass}>
      <div
        className="garden-item-div"
        ref={gardenItemDiv}
        onClick={selectThisOption}
      >
        <h1 className="garden-name">{gardenName}</h1>
      </div>
    </div>
  );
}
