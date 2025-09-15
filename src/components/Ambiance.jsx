import { useLocation, useNavigate } from "react-router-dom";
import { backButtonIcon } from "../assets";
import HeadingBar from "./HeadingBar";
import { useEffect, useState } from "react";

const initialVisualOptions = [
  { name: "Whispering Woods", selected: true },
  { name: "Tranquil Waters", selected: false },
  { name: "Serenity Garden", selected: false },
  { name: "Highland Haven", selected: false },
];

const initialSoundSettings = [
  { name: "Ambient Sound", "enabled-option": { enabled: true } },
  { name: "Optional Addition", "enabled-option": null },
];

export default function Ambiance() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;

  const [visualOptions, setVisualOptions] = useState(initialVisualOptions);
  const [soundSettings, setSoundSettings] = useState(initialSoundSettings);

  // Load from localStorage on mount
  useEffect(() => {
    const storedVisual = localStorage.getItem("visualOption");
    const storedAmbientSound = localStorage.getItem("ambientSound");

    if (storedVisual) {
      setVisualOptions((prevOptions) =>
        prevOptions.map((opt) => ({
          ...opt,
          selected: opt.name === storedVisual,
        }))
      );
    }

    if (storedAmbientSound !== null) {
      setSoundSettings((prevSettings) =>
        prevSettings.map((setting) =>
          setting.name === "Ambient Sound"
            ? {
                ...setting,
                "enabled-option": {
                  enabled: storedAmbientSound === "true",
                },
              }
            : setting
        )
      );
    }
  }, []);

  const onBackButtonClick = () => {
    console.log("Back Button Clicked");
    state["memorial-garden"]
      ? navigate("/memorial-garden")
      : navigate("/adam-smith");
  };

  const onApplyChangesClick = () => {
    const selectedVisual = visualOptions.find((opt) => opt.selected)?.name;
    const ambientSound = soundSettings.find(
      (opt) => opt.name === "Ambient Sound"
    );

    const isAmbientSoundEnabled =
      ambientSound?.["enabled-option"]?.enabled ?? false;

    // Save to localStorage
    localStorage.setItem("visualOption", selectedVisual);
    localStorage.setItem("ambientSound", isAmbientSoundEnabled.toString());

    console.log("Changes Applied:");
    console.log("Selected Visual Option:", selectedVisual);
    console.log("Ambient Sound Enabled:", isAmbientSoundEnabled);
  };

  const handleSoundToggle = (index) => {
    setSoundSettings((prevSettings) =>
      prevSettings.map((setting, i) =>
        i === index
          ? {
              ...setting,
              "enabled-option": {
                enabled: !(setting["enabled-option"]?.enabled ?? false),
              },
            }
          : setting
      )
    );
  };

  const handleVisualOptionClick = (clickedIndex) => {
    setVisualOptions((prevOptions) =>
      prevOptions.map((option, i) => ({
        ...option,
        selected: i === clickedIndex,
      }))
    );
  };

  return (
    <div className="ambiance-ui">
      <div className="ambiance-screen-content">
        <HeadingBar
          heading={"Your Garden Atmosphere"}
          leftBtn={{
            leftBtnIcon: backButtonIcon,
            onLeftBtnClick: onBackButtonClick,
          }}
        />
        <div className="ambiance-main-content">
          <div className="ambiance-sub-heading">
            Choose your peaceful setting and calming background sound.
          </div>

          <div className="ambiance-visual-options-div">
            <div className="ambiance-mini-heading">
              Visual Environment Options
            </div>
            {visualOptions.map((visualOption, index) => (
              <VisualOption
                key={visualOption.name}
                name={visualOption.name}
                selected={visualOption.selected}
                onClick={() => handleVisualOptionClick(index)}
              />
            ))}
          </div>

          <div className="ambiance-visual-options-div">
            <div className="ambiance-mini-heading">Sound Settings</div>
            {soundSettings.map((soundOption, index) => (
              <VisualOption
                key={soundOption.name}
                name={soundOption.name}
                enabledOptions={soundOption["enabled-option"]}
                isChecked={soundOption["enabled-option"]?.enabled ?? false}
                onToggle={() => handleSoundToggle(index)}
              />
            ))}
          </div>
        </div>
        <div className="ambiance-bottom-button-div">
          <button
            className="ambiance-apply-changes-button"
            onClick={onApplyChangesClick}
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}

const VisualOption = ({
  name,
  selected,
  enabledOptions,
  isChecked,
  onToggle,
  onClick,
}) => {
  return (
    <div
      className={
        selected ? "ambiance-visual-option selected" : "ambiance-visual-option"
      }
      onClick={onClick}
    >
      <div className="ambiance-visual-option-name">
        <div className="ambiance-visual-option-name-text">{name}</div>
        {enabledOptions ? (
          <label className="switch" onClick={(e) => e.stopPropagation()}>
            <input type="checkbox" checked={isChecked} onChange={onToggle} />
            <span className="slider round"></span>
          </label>
        ) : null}
      </div>
    </div>
  );
};
