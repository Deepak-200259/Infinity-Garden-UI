import { useNavigate } from "react-router-dom";
import {
  audioPlaceHolderIcon,
  backButtonIcon,
  photoPlaceHolderIcon,
  uploadButtonIcon,
  videoPlaceHolderIcon,
  pauseButton,
} from "../assets";
import { galleryData } from "./AdamSmith";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import HeadingBar from "./HeadingBar";

export default function MemoryOfAdam() {
  const navigate = useNavigate();
  const { mediaFiles, setMediaFiles } = useAuth();
  const [activeFilter, setActiveFilter] = useState("photo");
  const selected = galleryData.filter((item) => item.selected === true);
  const allRef = useRef();
  const photosNavRef = useRef();
  const voicesNavRef = useRef();
  const vidoesNavRef = useRef();
  const uploadedVideosRefs = useRef([]);
  const uploadedAudiosRefs = useRef([]);

  const removeSelected = () => {
    allRef.current?.classList.remove("selected");
    photosNavRef.current?.classList.remove("selected");
    voicesNavRef.current?.classList.remove("selected");
    vidoesNavRef.current?.classList.remove("selected");
  };

  const getAcceptedTypes = () => {
    switch (activeFilter) {
      case "photo":
        return "image/*";
      case "voice":
        return "audio/*";
      case "video":
        return "video/*";
      default:
        return "image/*,audio/*,video/*"; // For 'all'
    }
  };

  useEffect(() => {
    if (selected[0].name === galleryData[0].name) {
      removeSelected();
      allRef.current?.classList.add("selected");
      setActiveFilter("all");
    } else if (selected[0].name === galleryData[1].name) {
      removeSelected();
      photosNavRef.current?.classList.add("selected");
      setActiveFilter("photo");
    } else if (selected[0].name === galleryData[2].name) {
      removeSelected();
      voicesNavRef.current?.classList.add("selected");
      setActiveFilter("voice");
    } else if (selected[0].name === galleryData[3].name) {
      removeSelected();
      vidoesNavRef.current?.classList.add("selected");
      setActiveFilter("video");
    }
  }, [selected]);

  const changeTab = (e) => {
    e.preventDefault();
    uploadedVideosRefs.current.forEach((video) => {
      video.pause();
      video.currentTime = 0;
      video.parentNode.children[1].children[0].src = videoPlaceHolderIcon;
      video.parentNode.children[1].children[0].style.display = "block";
    });
    uploadedAudiosRefs.current.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
      audio.parentNode.children[1].children[0].src = audioPlaceHolderIcon;
      audio.parentNode.children[1].children[0].style.display = "block";
    });
    const tabName = e.currentTarget.textContent.toLowerCase();

    removeSelected();
    galleryData.forEach((item) => {
      item.selected = false;
    });

    galleryData.forEach((item) => {
      if (item.name.toLowerCase() === tabName) {
        item.selected = true;
        e.currentTarget.classList.add("selected");
      }
    });

    let filterKey = "all";
    if (tabName === "photos") filterKey = "photo";
    else if (tabName === "voices") filterKey = "voice";
    else if (tabName === "video") filterKey = "video";

    setActiveFilter(filterKey);
  };

  const onBackButtonClick = () => {
    uploadedVideosRefs.current.forEach((video) => {
      video.pause();
      video.currentTime = 0;
      video.parentNode.children[1].children[0].style.display = "block";
    });
    uploadedAudiosRefs.current.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
      audio.parentNode.children[1].children[0].style.display = "block";
    });
    navigate("/adam-smith");
    console.log("on Back Button click");
  };

  const allowedTypes = ["image/", "audio/", "video/"];

  const handleFileChange = (event) => {
    const validFiles = [];
    const unsupportedFiles = [];

    Array.from(event.target.files).forEach((file) => {
      const isValid = allowedTypes.some((type) => file.type.startsWith(type));

      if (isValid) {
        const type = file.type.startsWith("image/")
          ? "photo"
          : file.type.startsWith("audio/")
          ? "voice"
          : "video";

        validFiles.push({
          file,
          url: URL.createObjectURL(file),
          type,
        });
      } else {
        unsupportedFiles.push(file.name);
      }
    });

    if (unsupportedFiles.length > 0) {
      alert(`Unsupported file(s) format: ${unsupportedFiles.join(", ")}`);
    }
    setMediaFiles((prev) => [...prev, ...validFiles]);
    event.target.value = ""; // Reset input
  };

  const onVideoClick = (e) => {
    e.preventDefault();
    const clickedVideoWrapper = e.currentTarget;
    const videoEl = clickedVideoWrapper.children[0];
    const playIcon = clickedVideoWrapper.children[1].children[0];

    if (!videoEl.paused) {
      videoEl.pause();
      playIcon.src = pauseButton;
      playIcon.style.display = "block";
      return;
    }
    // Pause all other videos
    uploadedVideosRefs.current.forEach((video) => {
      if (video && video.parentNode !== clickedVideoWrapper) {
        video.pause();
        video.currentTime = 0;
        video.parentNode.children[1].children[0].src = videoPlaceHolderIcon;
        video.parentNode.children[1].children[0].style.display = "block";
      }
    });
    uploadedAudiosRefs.current.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
      audio.parentNode.children[1].children[0].style.display = "block";
    });
    videoEl.play();
    playIcon.style.display = "none";
  };

  const onAudioClick = (e) => {
    e.preventDefault();
    const clickedAudioWrapper = e.currentTarget;
    const audioEl = clickedAudioWrapper.children[0];
    const playIcon = clickedAudioWrapper.children[1].children[0];

    if (!audioEl.paused) {
      audioEl.pause();
      playIcon.src = pauseButton;
      playIcon.style.display = "block";
      return;
    }

    // Pause all other audios
    uploadedAudiosRefs.current.forEach((audio) => {
      if (audio && audio.parentNode !== clickedAudioWrapper) {
        audio.pause();
        audio.currentTime = 0;
        const icon = audio.parentNode.children[1].children[0];
        icon.src = audioPlaceHolderIcon;
        icon.style.display = "block";
      }
    });

    // Pause all videos too
    uploadedVideosRefs.current.forEach((video) => {
      video.pause();
      video.currentTime = 0;
      const icon = video.parentNode.children[1].children[0];
      icon.src = videoPlaceHolderIcon;
      icon.style.display = "block";
    });

    // Play the clicked audio
    audioEl.play();
    playIcon.src = pauseButton;
    playIcon.style.display = "none";
  };

  const onAudioComplete = (e) => {
    e.preventDefault();
    const audioEl = e.currentTarget;
    audioEl.pause();
    audioEl.currentTime = 0;

    const icon = audioEl.parentNode.children[1].children[0];
    icon.src = audioPlaceHolderIcon;
    icon.style.display = "block";
  };

  const onVideoComplete = (e) => {
    e.preventDefault();
    const videoEl = e.currentTarget;
    videoEl.pause();
    videoEl.currentTime = 0;

    const icon = videoEl.parentNode?.children[1]?.children[0];
    if (icon) {
      icon.src = videoPlaceHolderIcon;
      icon.style.display = "block";
    }
  };

  return (
    <div className="memory-of-adam-ui">
      <div className="memory-of-adam-content">
        <HeadingBar
          heading={"Memories of Adam"}
          leftBtn={{
            onLeftBtnClick: onBackButtonClick,
            leftBtnIcon: backButtonIcon,
          }}
        />

        <div className="memory-of-adam-navigation-tab">
          <div className="memory-of-adam-navigation-content">
            <div
              className="all-nav-item memory-of-adam-nav-item"
              ref={allRef}
              onClick={changeTab}
            >
              All
            </div>
            <div
              className="images-nav-item memory-of-adam-nav-item"
              ref={photosNavRef}
              onClick={changeTab}
            >
              Photos
            </div>
            <div
              className="audios-nav-item memory-of-adam-nav-item"
              ref={voicesNavRef}
              onClick={changeTab}
            >
              Voices
            </div>
            <div
              className="videos-nav-item memory-of-adam-nav-item"
              ref={vidoesNavRef}
              onClick={changeTab}
            >
              Video
            </div>
          </div>
        </div>

        <div className="memory-of-adam-app-gallery">
          <div className="memory-of-adam-app-gallery-content">
            {mediaFiles.map((media, index) => {
              const isVisible =
                activeFilter === "all" || media.type === activeFilter;

              return (
                <div
                  key={index}
                  className={`media-item ${!isVisible ? "hidden" : ""}`}
                >
                  {media.type === "photo" && (
                    <div
                      className="memory-of-adam-uploaded-button"
                      style={{
                        backgroundImage: `url(${media.url})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                      }}
                    >
                      <div className="memory-of-adam-uploaded-button-content">
                        <img
                          draggable="false"
                          src={photoPlaceHolderIcon}
                          className="photo-uploaded-icon"
                          alt="Uploaded Photo"
                          style={{ display: "block" }}
                        />
                      </div>
                    </div>
                  )}
                  {media.type === "video" && (
                    <div
                      className="memory-of-adam-uploaded-button video-preview-wrapper"
                      onClick={onVideoClick}
                    >
                      <video
                        ref={(ref) => {
                          if (
                            ref &&
                            !uploadedVideosRefs.current.includes(ref)
                          ) {
                            uploadedVideosRefs.current.push(ref);
                          }
                        }}
                        className="video-background"
                        src={media.url}
                        playsInline
                        onEnded={onVideoComplete}
                      />
                      <div className="video-overlay">
                        <img
                          draggable="false"
                          src={videoPlaceHolderIcon}
                          className="video-uploaded-icon"
                          alt="Uploaded Video"
                          style={{ display: "block" }}
                        />
                      </div>
                    </div>
                  )}
                  {media.type === "voice" && (
                    <div
                      className="memory-of-adam-uploaded-button audio-preview"
                      onClick={onAudioClick}
                    >
                      <audio
                        ref={(ref) => {
                          if (
                            ref &&
                            !uploadedAudiosRefs.current.includes(ref)
                          ) {
                            uploadedAudiosRefs.current.push(ref);
                          }
                        }}
                        src={media.url}
                        className="audio-element"
                        onEnded={onAudioComplete}
                      />
                      <div className="memory-of-adam-uploaded-button-content">
                        <img
                          draggable="false"
                          src={audioPlaceHolderIcon}
                          className="audio-uploaded-icon"
                          alt="Uploaded Audio"
                          style={{ display: "block" }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="memory-of-adam-upload-button">
              <input
                multiple
                type="file"
                accept={getAcceptedTypes()}
                onChange={handleFileChange}
                className="hidden-file-input"
              />
              <div className="memory-of-adam-upload-button-content">
                <img
                  draggable="false"
                  className="upload-button-icon"
                  src={uploadButtonIcon}
                  alt="Upload Button Icon"
                />
                <h4 className="upload-media-label">Upload Media</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
