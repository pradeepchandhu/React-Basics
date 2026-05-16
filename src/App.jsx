import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Counter from "./Counter";
import Services from "./Services";

import Parent from "./Props-parent-to-child/Parent";
import Parentdata from "./Props-data-child-to-parent/Parentdata";

import One from "./UseEffect/One";
import Two from "./UseEffect/Two";
import Three from "./UseEffect/Three";

import Fetch from "./Fetch-from-api/Fetch";
import Fetchserver from "./FetchServer/Fetchserver";
import Adduser from "./Fetch-Server-Add-user/Adduser";

import Ifelse from "./Condtionaloperators/Ifelse";
import Ternaryoperator from "./Condtionaloperators/Ternaryoperator";
import Shortcircuit from "./Condtionaloperators/Shortcircuit";
import Elementtext from "./Condtionaloperators/Elementtext";

import UseEffectLayout from "./layouts/UseEffectLayout";
import CondtionLayout from "./layouts/CondtionLayout";
import FetchLayout from "./layouts/FetchLayout";

function App() {
  return (
    <>
      <BrowserRouter>

        {/* ✅ Navbar */}
        <nav style={{ display: "flex", gap: "15px", padding: "10px" }}>
          <Link to="/counter">Counter</Link>
          <Link to="/services">Services</Link>

          <Link to="/parent">Props Parent</Link>
          <Link to="/parentdata">Props Data</Link>

          <Link to="/useeffect">UseEffect</Link>

          <Link to="/fetch">Fetch API</Link>
          

          <Link to="/conditions">Conditions</Link>
        </nav>

        <Routes>

          {/* Simple */}
          <Route path="/counter" element={<Counter />} />
          <Route path="/services" element={<Services />} />

          {/* ✅ Props (no layout) */}
          <Route path="/parent" element={<Parent />} />
          <Route path="/parentdata" element={<Parentdata />} />

          {/* ✅ Fetch (no layout) */}
          <Route path="/fetch" element={<FetchLayout />}>
            <Route index element={<Fetch />} />   
            <Route path="api" element={<Fetch />} />
            <Route path="server" element={<Fetchserver />} />
            <Route path="adduser" element={<Adduser />} />

          </Route>


          {/* ✅ UseEffect (nested) */}
          <Route path="/useeffect" element={<UseEffectLayout />}>
            <Route index element={<One />} />
            <Route path="one" element={<One />} />
            <Route path="two" element={<Two />} />
            <Route path="three" element={<Three />} />
          </Route>

          {/* ✅ Conditions (nested) */}
          <Route path="/conditions" element={<CondtionLayout />}>
            <Route index element={<Ifelse />} />
            <Route path="ifelse" element={<Ifelse />} />
            <Route path="ternary" element={<Ternaryoperator />} />
            <Route path="shortcircuit" element={<Shortcircuit />} />
            <Route path="elementtext" element={<Elementtext />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;