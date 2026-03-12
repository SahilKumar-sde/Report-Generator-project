import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import NewHome from "./NewHome";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/newhome"
          element={
            <ProtectedRoute>
              <NewHome />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;