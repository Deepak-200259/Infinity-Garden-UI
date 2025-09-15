import { RouterProvider } from "react-router-dom";
import router from "./Routes";
import Loader from "../loader/loader";
import { useAuth } from "../context/AuthContext";

export default function AppContent() {
  const { loading } = useAuth();
  return (
    <>
      <RouterProvider router={router} />
      {loading ? <Loader display="flex" /> : <Loader display="none" />}
    </>
  );
}
