import { ToastContainer } from "react-toastify";
import { useLocation, Routes, Route, useNavigate } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
import { NavBar } from "./Components/Navbar";
import { Contact } from "./Components/Contact";
import About from "./Components/About";
import { Login } from "./Components/Login";
import { Register } from "./Components/Register";
import { Feedback } from "./Components/Feedback";
import { ROLES } from "./constants/RoleConstant";
import UploadResume from "./Components/UploadResume";
import Suggestions from "./Components/Suggestions";
import Payment from "./Components/Payment";
import { PrivateRoute } from "./Components/PrivateRoute";
import { FeedbackList } from "./Components/FeedbackList";
import { Skills } from "./Components/Skills";
import { AddSkill } from "./Components/AddSkill";
import { EditSkill } from "./Components/EditSkill";
import { Users } from "./Components/Users";
import Footer from "./Components/Footer";

function App() {
  const navigate = useNavigate();
  return (
    <>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About/>} />
        <Route element={<PrivateRoute allowedRoles={[ROLES.ADMIN]} />}>
          <Route path="/feedback-list" element={<FeedbackList/>} />
          <Route path="/skill-list" element={<Skills/>} />
          <Route path="/edit-skill/:id" element={<EditSkill/>} />
          <Route path="/add-skill" element={<AddSkill/>} />
          <Route path="/user-list" element={<Users/>} />
        </Route>
        <Route element={<PrivateRoute allowedRoles={[ROLES.USER]} />}>
         <Route path="/feedback" element={<Feedback/>} />
          <Route path="/upload-resume" element={<UploadResume/>} />
          <Route path="/suggestions" element={<Suggestions/>} />
          <Route path="/payment" element={<Payment/>} />

        </Route>

        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
      <Footer/>
      <ToastContainer />
    </>
  )
}

export default App
