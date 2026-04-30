
import './App.css'
import { BrowserRouter } from "react-router";
import { Route , Routes } from 'react-router';
import Login from './pages/Authentication/Login';
import SignUp from './pages/Authentication/SignUp';
import Otp from './pages/Authentication/Otp';
import ForgetPassword from './pages/Authentication/ForgetPassword';
import HomeNote from "./pages/Notes/HomeNote";
import Updated from './pages/Authentication/Updated';
import SpecificNote from './pages/Notes/SpecificNote';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/signup" element={<SignUp></SignUp>}></Route>
        <Route path="/otp" element={<Otp></Otp>}></Route>
        <Route path="/Updated" element={<Updated></Updated>}></Route>
        <Route
          path="/SpecificNote"
          element={<SpecificNote></SpecificNote>}
        ></Route>
        <Route
          path="/forgetPassword"
          element={<ForgetPassword></ForgetPassword>}
        ></Route>
        <Route path="/" element={<HomeNote></HomeNote>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
