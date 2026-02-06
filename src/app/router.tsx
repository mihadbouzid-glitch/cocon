import { createBrowserRouter } from "react-router-dom";

import Landing from "../pages/Landing";
import Signup from "../pages/Signup";
import Portal from "../pages/Portal";

import Dashboard from "../pages/Dashboard";
import Suivi from "../pages/Suivi";
import Infos from "../pages/Infos";
import EditProfile from "../pages/EditProfile";

import Meds from "../pages/Meds";
import Phone from "../pages/Phone";
import Meals from "../pages/Meals";
import HomeCare from "../pages/HomeCare";
import Prevention from "../pages/Prevention";
import Budget from "../pages/Budget";

export const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/signup", element: <Signup /> },

  { path: "/portal", element: <Portal /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/suivi", element: <Suivi /> },
  { path: "/infos", element: <Infos /> },
  { path: "/profile", element: <EditProfile /> },

  { path: "/meds", element: <Meds /> },
  { path: "/phone", element: <Phone /> },
  { path: "/alimentation", element: <Meals /> },
  { path: "/menage", element: <HomeCare /> },
  { path: "/prevention", element: <Prevention /> },
  { path: "/budget", element: <Budget /> },
]);
