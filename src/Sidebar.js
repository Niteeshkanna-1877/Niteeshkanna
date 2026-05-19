import React from "react";
import { NavLink } from "react-router-dom";
import { MenuOutlined, LeftOutlined } from "@ant-design/icons";

export default function Sidebar({ open, setOpen }) {
  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Services", path: "/our-services", icon: "🪄" },
    { name: "Bookings", path: "/bookings", icon: "📅" },
    { name: "BookStore", path: "/book-store", icon: "📚" },
    { name: "Profile", path: "/profile", icon: "👤" },
    { name: "About Us", path: "/aboutus", icon: "ℹ️" },
    { name: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 h-screen overflow-hidden
          border-r border-sky-200 bg-sky-50
          shadow-[8px_0_25px_rgba(14,165,233,0.12)]
          transition-all duration-300 ease-in-out
          ${open ? "w-64 translate-x-0" : "-translate-x-full md:w-20 md:translate-x-0"}
        `}
      >
        <div
          className={`
            flex h-[88px] items-center border-b border-sky-200 bg-sky-100
            ${open ? "justify-between px-4" : "justify-center px-2"}
          `}
        >
          {!open ? (
            <button
              onClick={() => setOpen(true)}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-800 shadow-sm hover:bg-sky-50"
            >
              <MenuOutlined className="text-xl" />
            </button>
          ) : (
            <>
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1 shadow-sm">
                  <img
                    src="/magiclogo.png"
                    alt="Magic Show"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-base font-bold text-slate-900">
                    Magic Show
                  </h2>
                  <p className="truncate text-[11px] font-medium text-sky-700">
                    Admin Panel
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm hover:bg-sky-50"
              >
                <LeftOutlined />
              </button>
            </>
          )}
        </div>

        <nav className="h-[calc(100vh-88px)] overflow-y-auto px-3 py-5">
          <ul className="space-y-2">
            {menu.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => {
                    if (window.innerWidth < 768) setOpen(false);
                  }}
                  className={({ isActive }) =>
                    `
                    group relative flex h-12 items-center rounded-2xl
                    transition-all duration-200
                    ${open ? "px-3" : "justify-center px-0"}
                    ${
                      isActive
                        ? "bg-sky-700 text-white shadow-md"
                        : "text-slate-600 hover:bg-sky-100 hover:text-sky-900"
                    }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`
                          flex h-10 w-10 shrink-0 items-center justify-center
                          rounded-xl text-xl transition
                          ${isActive ? "bg-white/15" : "bg-white group-hover:bg-sky-50"}
                        `}
                      >
                        {item.icon}
                      </span>

                      {open && (
                        <span className="ml-3 truncate text-sm font-semibold">
                          {item.name}
                        </span>
                      )}

                      {!open && (
                        <span
                          className="
                            pointer-events-none absolute left-[68px] z-[999]
                            hidden whitespace-nowrap rounded-lg bg-slate-900
                            px-3 py-2 text-xs font-semibold text-white
                            opacity-0 shadow-lg transition
                            group-hover:opacity-100 md:block
                          "
                        >
                          {item.name}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}