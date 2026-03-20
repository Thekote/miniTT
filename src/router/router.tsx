import SignUp from "@/features/pages/signUp/signUpPage";
import Login from "@/features/pages/login/loginPage";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <SignUp /> },
]);
