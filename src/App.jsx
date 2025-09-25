// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import LeaveForm from "./components/LeaveForm"; 
import FrontPage from "./components/FrontPage";
import Status from "./Pages/Status";  
import Approvals from "./Pages/Approvals";  

function App() {
  return (
    <BrowserRouter>
    <NavBar />
    <div>
      <Routes>
        <Route path="/" element={<FrontPage />} />
        <Route path="/leave-application" element={<LeaveForm />} />
        <Route path="/status" element={<Status />} />
        <Route path="/approvals" element={<Approvals />} />
      </Routes>
    </div>
  </BrowserRouter>
  );
}

export default App;
