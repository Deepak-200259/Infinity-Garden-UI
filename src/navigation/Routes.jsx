import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
} from "react-router-dom";
import HomePage from "../components/HomePage";
import ProtectedRoutes from "./ProtectedRoutes";
import SignIn from "../components/SignIn";
import Signup from "../components/Signup";
import ForgotPassword from "../components/ForgotPassword";
import { isAuthenticated } from "../utils/utils";
import OTPScreen from "../components/OTPScreen";
import ChangePassword from "../components/ChangePassword";
import GardenSelection from "../components/GardenSelection";
import MemorialGarden from "../components/MemorialGarden";
import AdamSmith from "../components/AdamSmith";
import MemoryOfAdam from "../components/MemoryOfAdam";
import CreateTribute from "../components/CreateTribute";
import Ambiance from "../components/Ambiance";
import PlantAFlower from "../components/PlantAFlower";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Outlet />}>
      <Route element={<ProtectedRoutes />}>
        <Route index element={<HomePage />} />
        <Route path="home" element={<HomePage />} />
        <Route path="mainnavigation" element={<GardenSelection />} />
        <Route path="memorial-garden" element={<MemorialGarden />} />
        <Route path="adam-smith" element={<AdamSmith />} />
        <Route path="ambiance" element={<Ambiance />} />
        <Route path="memory-of-adam" element={<MemoryOfAdam />} />
        <Route path="create-tribute" element={<CreateTribute />} />
      </Route>

      <Route
        path="login"
        element={<SignIn />}
        loader={async () => await isAuthenticated()}
      />
      <Route
        path="signup"
        element={<Signup />}
        loader={async () => await isAuthenticated()}
      />
      <Route path="forgotpassword" element={<ForgotPassword />} />
      <Route path="otp" element={<OTPScreen />} />
      <Route path="changepassword" element={<ChangePassword />} />
      <Route path="plant-a-flower" element={<PlantAFlower />} />
      <Route path="*" element={<h1>Page not found</h1>} />
    </Route>
  )
);

export default router;
