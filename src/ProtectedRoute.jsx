// import { Navigate } from "react-router-dom";
// import { auth } from "./firebase";

// export default function ProtectedRoute({ children }) {
//   const user = auth.currentUser;

//   if (!user || user.email !== "sahil@gvidealpha.com") {
//     console.log("user  not register succesfully");
//     return <Navigate to="/" />;
    
//   }

//   return children;
// }


import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const loginTime = localStorage.getItem("loginTime");

  const ONE_HOUR = 60 * 60 * 1000;

  if (!token) return <Navigate to="/" />;

  if (!loginTime || Date.now() - parseInt(loginTime) > ONE_HOUR) {
    localStorage.clear();
    return <Navigate to="/" />;
  }

  return children;
}