export const imageSources = [
  {
    name: "backgroundImage",
    type: "texture",
    url: "../Assets/background-ground.png",
  },
  {
    name: "groundImage",
    type: "texture",
    url: "../Assets/background-ground.png",
  },
  {
    name: "slingShotImage",
    type: "texture",
    url: "../Assets/sling-shot.png",
  },
  {
    name: "birdImage",
    type: "texture",
    url: "../Assets/bird-image.png",
  },
  {
    name: "buildingBlocksImage",
    type: "texture",
    url: "../Assets/building-blocks.png",
  },
  {
    name: "grassImage",
    type: "texture",
    url: "../Assets/Grass.png",
  },
  {
    name: "piggyImage",
    type: "texture",
    url: "../Assets/pigs.png",
  },
  {
    name: "slingShotImage2",
    type: "texture",
    url: "../Assets/sling-shot2.png",
  },
  {
    name: "trail",
    type: "texture",
    url: "../Assets/trial.png",
  },
  {
    name: "squareBlockImage",
    type: "texture",
    url: "../Assets/square-block.png",
  },
  {
    name: "background2",
    type: "texture",
    url: "../Assets/background1.png",
  },
  {
    name: "explosion",
    type: "texture",
    url: "../Assets/boom.png",
  },
];

export const audioFiles = {
  "Memorial-garden-welcome-sound": "audios/Memorial-garden-welcome-sound.mp3",
};

export async function loadImages(sources, loadedImages) {
  const promises = [];
  for (let i = 0; i < sources.length; i++) {
    const promise = new Promise((res, rej) => {
      const image = new Image();
      image.onload = () => {
        loadedImages[sources[i].name] = {
          image: image,
          width: sources[i].width,
          height: sources[i].height,
          type: sources[i].type,
        };
        res();
      };
      image.src = sources[i].url;
    });
    promises.push(promise);
  }
  return Promise.all(promises);
}

export const PasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,20}$/;

export const EmailRegex =
  /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const enterEmailString = "Please enter a valid email address";
export const enterValidEmailString = "Please enter a valid email address";
export const incorrectPasswordString = "Password is incorrect";
export const enterPasswordString = "Please enter a password";
export const enterValidPasswordString =
  "Password must be 8 digit and must contain symbol, number, lowercase and uppercase";
export const enterValidConfirmPasswordString = "Passwords doesn't match";
export const termsAndConditionsString = "Please accept the terms and conditions";
export const privacyPolicyString = "Please accept the privacy policy";

export const gardenList = [
  { name: "Tribute Garden", selected: true },
  { name: "Time Capsule & Surprises", selected: false },
  { name: "Live Celebration Events", selected: false },
  { name: "Meditation & Biofeedback", selected: false },
  { name: "Emotional Support & Resources", selected: false },
];
