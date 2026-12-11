import { BrowserRouter, Route, Routes } from "react-router-dom";
import Button from "./Button";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Home from "./Components/Home";
import Layout from "./Layout/Layout";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Shop from "./Components/Shop";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/shop" element={<Shop />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;