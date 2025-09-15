import { useNavigate } from "react-router-dom";
import HeadingBar from "./HeadingBar";
import {
  audioPlaceHolderIcon,
  backButtonIcon,
  photoPlaceHolderIcon,
  uploadPhotoIcon,
  videoPlaceHolderIcon,
} from "../assets/index";
import { useRef, useState } from "react";

const memorialTypeOptions = [
  {
    icon: null,
    label: "Infinity Crystals",
  },
  {
    icon: null,
    label: "Honor Plaque",
  },
  {
    icon: null,
    label: "Celebration Tree",
  },
];

const decorationTypes = [
  {
    icon: "🕯️",
    label: "Candle",
  },
  {
    icon: "🌸",
    label: "Flower",
  },
  {
    icon: "🎈",
    label: "Lantern",
  },
];

const uploadMediaTypes = [
  {
    icon: photoPlaceHolderIcon,
    label: "Moments in Time",
    accept: "image/*",
  },
  {
    icon: audioPlaceHolderIcon,
    label: "Heartbeats & Voices",
    accept: "audio/*",
  },
  {
    icon: videoPlaceHolderIcon,
    label: "Living Memory",
    accept: "video/*",
  },
];

export default function CreateTribute() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [selectedDecorationType, setSelectedDecorationType] = useState("");
  const [selectedMemorialType, setMemorialType] = useState("");
  const [selectedCelebrationType, setSelectedCelebrationType] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [uploadedMedia, setUploadedMedia] = useState({});
  const [mediaErrors, setMediaErrors] = useState({});
  const [errors, setErrors] = useState({
    fullName: false,
    dates: false,
    celebrationType: false,
    memorialType: false,
    decorationType: false,
    media: false, // Optional if media required
  });
  const fullNameRef = useRef(null);
  const celebrationRef = useRef(null);
  const memorialRef = useRef(null);
  const decorationRef = useRef(null);
  const [selected, setSelected] = useState("Select Celebration");

  const handleUploadedMedia = (file, label) => {
    if (!file) return;

    const type = file.type;
    const size = file.size;
    const maxSizeBytes = 5 * 1024 * 1024; // 5MB

    let isValid = false;
    if (
      label === "Moments in Time" &&
      ["image/jpeg", "image/jpg", "image/png", "image/gif"].includes(type)
    ) {
      isValid = size <= maxSizeBytes;
    } else if (
      label === "Heartbeats & Voices" &&
      ["audio/mpeg", "audio/mp3", "audio/wav", "audio/ogg"].includes(type)
    ) {
      isValid = size <= maxSizeBytes;
    } else if (
      label === "Living Memory" &&
      ["video/mp4", "video/webm", "video/ogg"].includes(type)
    ) {
      isValid = size <= maxSizeBytes;
    }

    if (!isValid) {
      setMediaErrors((prev) => ({
        ...prev,
        [label]:
          "Invalid file. Please upload a valid " +
          label.toLowerCase() +
          " (max 5MB).",
      }));
      setUploadedMedia((prev) => ({
        ...prev,
        [label]: null,
      }));
    } else {
      setMediaErrors((prev) => ({
        ...prev,
        [label]: null,
      }));
      setUploadedMedia((prev) => ({
        ...prev,
        [label]: file,
      }));
    }
  };

  const onBackButtonClick = () => {
    console.log("Back Button Click");
    navigate("/memorial-garden");
  };
  const onUploadPhotoClick = () => {
    console.log("Upload Photo Clicked");
    fileInputRef.current?.click();
  };
  const onMemorialTypeOrDectorationTypeSelect = (e, label, type) => {
    e.preventDefault();

    // Remove "selected" from all siblings
    const siblings = e.currentTarget.parentElement.children;
    for (let i = 0; i < siblings.length; i++) {
      siblings[i].classList.remove("selected");
    }

    // Add "selected" to current
    e.currentTarget.classList.add("selected");

    // Update state
    if (type === "memorial") {
      setMemorialType(label);
      setErrors((prev) => ({
        ...prev,
        memorialType: false,
      }));
    }

    if (type === "decoration") {
      setSelectedDecorationType(label);
      setErrors((prev) => ({
        ...prev,
        decorationType: false,
      }));
    }
  };

  const handleMediaUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
    const maxSizeMB = 5;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    if (!validTypes.includes(file.type) || file.size > maxSizeBytes) {
      setErrors((prev) => ({ ...prev, media: true }));
      setPhotoFile(null);
    } else {
      setErrors((prev) => ({ ...prev, media: false }));
      setPhotoFile(file);
    }
  };

  const onSave = () => {
    const fullName = document.getElementById("full-name").value.trim();
    const birthDate = document.getElementById("birth-date").value.trim();
    const legacyDate = document.getElementById("legacy-date").value.trim();
    const personalMessage = document
      .getElementById("personal-message")
      ?.value.trim();

    const newErrors = {
      fullName: fullName === "",
      dates: birthDate === "" || legacyDate === "",
      celebrationType: selectedCelebrationType.trim() === "",
      memorialType: selectedMemorialType.trim() === "",
      decorationType: selectedDecorationType.trim() === "",
      // media: Add check if media is required
    };

    setErrors(newErrors);

    const firstErrorField = Object.keys(newErrors).find(
      (key) => newErrors[key]
    );

    if (firstErrorField) {
      const refMap = {
        fullName: fullNameRef,
        celebrationType: celebrationRef,
        memorialType: memorialRef,
        decorationType: decorationRef,
      };
      refMap[firstErrorField]?.current?.scrollIntoView({ behavior: "smooth" });
    } else {
      // ✅ Gather all data
      const submissionData = {
        fullName,
        birthDate,
        legacyDate,
        celebrationType: selectedCelebrationType,
        memorialType: selectedMemorialType,
        decorationType: selectedDecorationType,
        personalMessage,
        uploadedMedia, // contains media files by label
      };
      console.log("✅ Submit Data:");
      console.log(submissionData);
      alert("Data Has been Saved Successfully. (This is a temporary Alert).");
      navigate("/memorial-garden");
      // Proceed to next step...
    }
  };

  return (
    <>
      <div className="create-tribute-ui">
        <div className="create-tribute-content">
          <HeadingBar
            heading={"Create Tribute"}
            leftBtn={{
              onLeftBtnClick: onBackButtonClick,
              leftBtnIcon: backButtonIcon,
            }}
          />

          <div className="create-tribute-form">
            <div className="create-tribute-form-bg">
              <div className="tribute-for-div">
                <h3 className="create-tribute-form-heading">
                  Who is this tribute for?
                </h3>
                <div className="create-tribute-input-div">
                  <input
                    type="text"
                    name="full-name"
                    id="full-name"
                    className="create-tribut-input"
                    placeholder="Full Name"
                    onChange={(e) => {
                      setErrors((prev) => ({
                        ...prev,
                        fullName: e.target.value.trim() === "",
                      }));
                    }}
                  />
                </div>
                {errors.fullName && (
                  <div className="create-tribute-error-tip">
                    Please enter your full name
                  </div>
                )}
                <div className="create-tribute-date-inputs">
                  <div className="birth-date-div">
                    <input
                      type="text"
                      name="Birth Date"
                      id="birth-date"
                      className="birth-date"
                      placeholder="Birth Date"
                      onFocus={(e) => {
                        e.currentTarget.type = "date";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.type = "text";
                      }}
                      onChange={(e) => {
                        setErrors((prev) => ({
                          ...prev,
                          dates: e.target.value.trim() === "",
                        }));
                      }}
                    />
                  </div>
                  <div className="legacy-date-div">
                    <input
                      type="text"
                      name="Legacy Date"
                      id="legacy-date"
                      className="legacy-date"
                      placeholder="Legacy Date"
                      onFocus={(e) => (e.currentTarget.type = "date")}
                      onBlur={(e) => (e.currentTarget.type = "text")}
                      onChange={(e) => {
                        setErrors((prev) => ({
                          ...prev,
                          dates: e.target.value.trim() === "",
                        }));
                      }}
                    />
                  </div>
                </div>
                {errors.dates && (
                  <div className="create-tribute-error-tip">
                    Please Enter Your Birth Date and Legacy Date
                  </div>
                )}
                <div
                  className="upload-label create-tribut-input"
                  onClick={onUploadPhotoClick}
                >
                  <div className="upload-label-div">
                    {photoFile ? photoFile.name : "Upload Photo (optional)"}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="upload-photo"
                    style={{ display: "none" }}
                    ref={fileInputRef}
                    onChange={handleMediaUpload}
                  />
                  <img
                    src={uploadPhotoIcon}
                    alt="Upload Photo Icon"
                    className="upload-photo-icon"
                  />
                </div>
                {errors.media && (
                  <div className="create-tribute-error-tip">
                    Please upload a valid image file (JPG, JPEG, PNG, GIF). Max
                    file size: 5MB.
                  </div>
                )}
              </div>
              <div className="honoring-or-celebrating">
                <h3 className="create-tribute-form-heading">
                  What are you honoring or celebrating?
                </h3>
                <div className="create-tribute-input-div">
                  <select
                    className="select-celebration-dropdown create-tribut-input"
                    value={selected}
                    onChange={(e) => {
                      setSelected(e.target.value);
                      setSelectedCelebrationType(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        celebrationType: e.target.value.trim() === "",
                      }));
                    }}
                  >
                    <option value="" hidden>
                      Select celebration
                    </option>
                    <option value="Birthday">Birthday</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Celebration of life">Celebration of Life / Memorial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                {errors.celebrationType && (
                  <div className="create-tribute-error-tip">
                    Please select honoring or celebration type
                  </div>
                )}
              </div>
              <div className="choose-memorial-type">
                <h3 className="create-tribute-form-heading">
                  Choose Memorial Type
                </h3>
                <div className="form-choosing-options">
                  {memorialTypeOptions.map((option) => (
                    <CreateOption
                      icon={option.icon}
                      key={option.label}
                      label={option.label}
                      onclick={(e) => {
                        setMemorialType(option.label);
                        onMemorialTypeOrDectorationTypeSelect(
                          e,
                          option.label,
                          "memorial"
                        );
                      }}
                    />
                  ))}
                </div>
                {errors.memorialType && (
                  <div className="create-tribute-error-tip">
                    Please Select an option
                  </div>
                )}
              </div>
              <div className="decoration-type">
                <h3 className="create-tribute-form-heading">Decoration</h3>
                <div className="form-choosing-options">
                  {decorationTypes.map((option) => (
                    <CreateOption
                      textIcon={option.icon}
                      key={option.label}
                      label={option.label}
                      onclick={(e) => {
                        setSelectedDecorationType(option.label);
                        onMemorialTypeOrDectorationTypeSelect(
                          e,
                          option.label,
                          "decoration"
                        );
                      }}
                    />
                  ))}
                </div>
                {errors.decorationType && (
                  <div className="create-tribute-error-tip">
                    Please Select an option
                  </div>
                )}
              </div>
              <div className="upload-media-type">
                <h3 className="create-tribute-form-heading">Upload Media</h3>
                <div className="form-choosing-options">
                  {uploadMediaTypes.map((option) => (
                    <CreateOption
                      icon={option.icon}
                      key={option.label}
                      label={option.label}
                      input={option.accept}
                      onFileSelect={handleUploadedMedia}
                      uploadedFile={uploadedMedia[option.label]}
                      error={mediaErrors[option.label]}
                    />
                  ))}
                </div>
                {errors.media && (
                  <div className="create-tribute-error-tip">
                    Upload at least one media file.
                  </div>
                )}
              </div>
              <div className="personal-message-div">
                <h3 className="create-tribute-form-heading">
                  Personal Message (Optional)
                </h3>
                <textarea
                  name="personal message"
                  id="personal-message"
                  className="create-tribute-personal-message"
                  placeholder="Add personal message..."
                  rows={4}
                ></textarea>
              </div>
            </div>
          </div>
          <div className="create-tribute-bottom-buttons">
            <button className="save-button" onClick={onSave}>
              Save
            </button>
            <button className="preview-button">Preview</button>
          </div>
        </div>
      </div>
    </>
  );
}

const CreateOption = ({
  label,
  icon,
  textIcon,
  input,
  onclick,
  onFileSelect,
  uploadedFile,
}) => {
  const fileInputRef = useRef();

  const handleClick = onclick
    ? onclick
    : () => {
        if (input) {
          fileInputRef.current?.click();
        }
      };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (onFileSelect) {
      onFileSelect(file, label);
    }
  };

  // Show preview if uploaded image
  let preview = null;
  if (
    uploadedFile &&
    uploadedFile.type &&
    uploadedFile.type.startsWith("image/")
  ) {
    preview = URL.createObjectURL(uploadedFile);
  }

  return (
    <div className="form-option" onClick={handleClick}>
      {preview ? (
        <img
          src={preview}
          alt="uploaded preview"
          className="form-option-preview"
        />
      ) : icon ? (
        <img src={icon} alt="icon" className="form-option-icon" />
      ) : textIcon ? (
        <div className="form-option-icon">{textIcon}</div>
      ) : null}

      <label className="form-option-lable">{label}</label>

      {input && (
        <input
          type="file"
          style={{ display: "none" }}
          accept={input}
          ref={fileInputRef}
          onChange={handleChange}
        />
      )}
    </div>
  );
};
