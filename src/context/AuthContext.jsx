import { createContext, useContext, useEffect, useState } from "react";
import { getLocalStorageData } from "../utils/utils";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({});
  const [errors, setErrors] = useState({});
  const [mediaFiles, setMediaFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const checkToken = async () => {
    const token = getLocalStorageData("token");
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
      localStorage.clear();
    }
  };

  useEffect(() => {
    checkToken();
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isLoggedIn,
        setIsLoggedIn,
        errors,
        setErrors,
        mediaFiles,
        setMediaFiles,
        loading,
        setLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};
