import { flowerIcon } from "../assets";

export default function AdamSmithMessagePopup(props) {
  const { message, subheadingMessage } = props;
  return (
    <>
      <div className="adam-smith-middle-popup-message-modal-container">
        <img src={flowerIcon} alt="Flower Icon" className="flower-icon" />
        <div className="adam-smith-middle-popup-message-modal">
          <div className="adam-smith-message">{message}</div>
          <div className="adam-smith-message-2">{subheadingMessage}</div>
        </div>
      </div>
    </>
  );
}
