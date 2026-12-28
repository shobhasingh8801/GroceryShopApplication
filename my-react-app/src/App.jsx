import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css';

import Login from './Components/Login.jsx';
import Cart from './Components/Cart.jsx';
import AddProduct from './Components/AddProduct.jsx';
import Dashboard from './Dashboard.jsx';
import Header from './Components/Header.jsx';
import SignUp from './Components/SignUP.jsx';
import AboutUs from './Components/AboutUs.jsx';
import UserProfile from './Components/UserProfile.jsx';
import FruitsVeg from './CategoriesHolder/FruitsVeg.jsx';
import Pulses from './CategoriesHolder/Pulses.jsx';
import DryFruits from './CategoriesHolder/DryFruits.jsx';
import OilsGhee from './CategoriesHolder/OilsGhee.jsx';
import FlourGrains from './CategoriesHolder/FlourGrains.jsx';
import MasalaSpices from './CategoriesHolder/MasalaSpices.jsx';
import Rice from './CategoriesHolder/Rice.jsx';
import Others from './CategoriesHolder/Others.jsx';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Header />}>
            <Route index element={<Dashboard />} />
            <Route path="Login" element={<Login />} />
            <Route path="AddProduct" element={<AddProduct />} />
            <Route path="Cart" element={<Cart />} />
            <Route path="SignUp" element={<SignUp />} />
            <Route path="AboutUs" element={<AboutUs />} />
            <Route path="FruitsVeg" element={<FruitsVeg />} />
            <Route path="Pulses" element={<Pulses />} />
            <Route path="DryFruits" element={<DryFruits />} />
            <Route path="OilsGhee" element={<OilsGhee />} />
            <Route path="FlourGrains" element={<FlourGrains />} />
            <Route path="Rice" element={<Rice />} />
            <Route path="MasalaSpices" element={<MasalaSpices />} />
            <Route path="Others" element={<Others />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
