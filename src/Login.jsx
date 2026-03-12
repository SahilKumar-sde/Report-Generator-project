// import { useState } from "react";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "./firebase";
// import axiosInstance from "./axiosInstance";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import NewHome from "./NewHome";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const userCredential = await signInWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );

//       const user = userCredential.user;

//       // Get Firebase token
//       const token = await user.getIdToken();

//       // Store token + time
//       localStorage.setItem("token", token);
//       localStorage.setItem("loginTime", Date.now().toString());

//       // Verify with backend using Axios
//       await axiosInstance.get("/protected");

//       navigate("/NewHome");
      

//     } catch (error) {
//       toast.error("Login Failed or Not Authorized");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form 
//         onSubmit={handleLogin} 
//         className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>

//         <label className="block mb-2 text-gray-700">Email</label>
//         <input 
//           type="email" 
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full p-3 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="Enter your email"
//           required
//         />

//         <label className="block mb-2 text-gray-700">Password</label>
//         <input 
//           type="password" 
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full p-3 mb-6 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="Enter your password"
//           required
//         />

//         <button 
//           type="submit"
//           className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition-colors"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }






import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import axiosInstance from "./axiosInstance";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Get Firebase token
      const token = await user.getIdToken();

      // Store token + login time
      localStorage.setItem("token", token);
      localStorage.setItem("loginTime", Date.now().toString());

      
      // await axiosInstance.get("/protected");

      navigate("/NewHome");
      toast.success("Login successfully")
    } catch (error) {
      toast.error("Login Failed or Not Authorized");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4">
      {/* Card */}
      <form
        onSubmit={handleLogin}
        className="bg-white w-full max-w-md rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 px-10 py-12"
      >
        {/* Icon */}
        <div className="w-12 h-12 bg-linear-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200 mb-6">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C9.243 2 7 4.243 7 7s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5zM2 20c0-3.86 4.03-7 9-7h2c4.97 0 9 3.14 9 7v1H2v-1z" />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">Welcome back</h2>
        <p className="text-sm text-gray-400 mb-8">Sign in to continue to your account</p>

        {/* Email Field */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm text-gray-700 bg-orange-50 border border-orange-100 rounded-xl outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 placeholder-gray-300 transition-all"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="mb-3">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Password
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
            <input
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-11 py-3 text-sm text-gray-700 bg-orange-50 border border-orange-100 rounded-xl outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 placeholder-gray-300 transition-all"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-orange-400 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

     

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer flex items-center justify-center gap-2 bg-linear-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-semibold py-3.5 rounded-xl shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-200   duration-150 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          )}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-orange-100" />
          <span className="text-xs text-gray-300 font-medium">or</span>
          <div className="flex-1 h-px bg-orange-100" />
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <a href="#" className="text-orange-400 cursor-pointer font-semibold hover:text-orange-500 transition-colors">
            Create one
          </a>
        </p>
      </form>
    </div>
  );
}

   







