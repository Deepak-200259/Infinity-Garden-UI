export default function HeadingBar({ leftBtn, rightBtn, heading }) {
  const leftBtnIcon = leftBtn?.leftBtnIcon;
  const rightBtnIcon = rightBtn?.rightBtnIcon;
  const onLeftBtnClick = leftBtn?.onLeftBtnClick;
  const onRightBtnClick = rightBtn?.onRightBtnClick;
  return (
    <>
      <div className="screen-main-heading-div">
        {leftBtn ? (
          <button className="left-heading-button" onClick={onLeftBtnClick}>
            <img
              draggable="false"
              className="left-heading-button-icon"
              src={leftBtnIcon}
              alt="Left Button icon"
            />
          </button>
        ) : null}
        {heading ? <h1 className="main-heading">{heading}</h1> : null}
        {rightBtn ? (
          <button className="right-heading-button" onClick={onRightBtnClick}>
            <img
              draggable="false"
              className="right-heading-button-icon"
              src={rightBtnIcon}
              alt="Right Button icon"
            />
          </button>
        ) : null}
      </div>
    </>
  );
}
