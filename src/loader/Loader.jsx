import React from "react";
import OrbitProgress from "react-loading-indicators/OrbitProgress";

const Loader = (props) => (
  <div className="loader-overlay" style={{ display: props.display }}>
    <OrbitProgress color="#6a6a6a" size="small" text="" textColor="" />
  </div>
);

export default Loader;
