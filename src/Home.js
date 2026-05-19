import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  useNavigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

function Home() {
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);

  /* AUTH CHECK */
  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (!isAuthenticated && !storedUser) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  /* SCROLL TOP ON ROUTE CHANGE */
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-sky-50">
      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* RIGHT CONTENT */}
      <div
        className={`
          min-h-screen transition-all duration-300
          ${open ? "md:ml-64" : "md:ml-20"}
        `}
      >
        {/* HEADER */}
        <Header setOpen={setOpen} /> 

        {/* PAGE CONTENT */}
        <main className="min-h-screen overflow-x-hidden bg-sky-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Home;