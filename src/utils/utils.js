export function setLocalStorageData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getLocalStorageData(key) {
  const data = JSON.parse(localStorage.getItem(key));
  return data;
}

export function setSessionStorageData(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value));
}

export function getSessionStorageData(key) {
  const data = JSON.parse(sessionStorage.getItem(key));
  return data;
}

export function sendResponseTofunction(success, message) {
  return { success, message };
}

import { redirect } from "react-router-dom";

export const isAuthenticated = async () => {
  const token = localStorage.getItem("token");
  if (token) throw redirect("/");
  return null;
};

export const saveToSessionStorage = (mediaArray) => {
  sessionStorage.setItem("adamMedia", JSON.stringify(mediaArray));
};
