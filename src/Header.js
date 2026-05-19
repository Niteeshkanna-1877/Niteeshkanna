import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { logout } from "./redux/authSlice";
import { Avatar, Dropdown } from "antd";
import {
  UserOutlined,
  MenuOutlined,
  LockOutlined,
} from "@ant-design/icons";

/* ✅ MOVE OUTSIDE COMPONENT */
const breadcrumbMap = {
  home: "Home",
  dashboard: "Dashboard",
  profile: "Profile",
  settings: "Settings",
  store: "Store",
  "book-store": "Book Store",
  bookings: "Bookings",
  "our-services": "Our Services",
  "stage-magic": "Stage Magic",
  "close-up-magic": "Close-up Magic",
  "wedding-show": "Wedding Show",
  "corporate-show": "Corporate Show",
  "kids-magic-show": "Kids Magic Show",
};

function Header({ setOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser = useSelector(
    (state) => state.auth.user?.username
  );

  const user = useSelector((state) => state.auth.user);

  const [showConfirm, setShowConfirm] = useState(false);

  /* LOGOUT */
  const handleLogout = () => {
    dispatch(logout());
    navigate("/", { replace: true });
    setShowConfirm(false);
  };

  /* DROPDOWN */
  const items = [
    {
      key: "user",
      label: (
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">
            Signed in as
          </span>

          <span className="font-semibold">
            {currentUser}
          </span>
        </div>
      ),
      disabled: true,
    },

    {
      key: "settings",
      label: "Settings",
      onClick: () => navigate("/settings"),
    },

    { type: "divider" },

    {
      key: "logout",
      label: (
        <span className="text-red-500">
          Logout
        </span>
      ),
      onClick: () => setShowConfirm(true),
    },
  ];

  /* BREADCRUMBS */
  const breadcrumbs = useMemo(() => {
    const paths = location.pathname
      .split("/")
      .filter(Boolean);

    return paths.map((item, index) => {
      const to =
        "/" + paths.slice(0, index + 1).join("/");

      return {
        label:
          breadcrumbMap[item.toLowerCase()] ||
          item.charAt(0).toUpperCase() +
            item.slice(1),

        to,
      };
    });
  }, [location.pathname]);

  /* DATE */
  const today = new Date().toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <>
      {/* HEADER */}
     <header className="sticky top-0 h-[88px] z-40 bg-sky-50 border-b border-sky-200 flex items-center px-4 sm:px-6 shadow-sm">
        
        <div className="flex w-full items-center justify-between">

          {/* LEFT */}
          <div className="min-w-0">

            {/* TITLE */}
            <div className="flex items-center gap-3">
              
              <button
                onClick={() => setOpen(true)}
                className="md:hidden flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-200 bg-sky-100 shadow-sm transition hover:bg-sky-200"
              >
                <MenuOutlined className="text-xl text-sky-900" />
              </button>

              <h2 className="truncate text-xl font-bold text-sky-900">
                Niteesh Kanna
              </h2>
            </div>

            {/* BREADCRUMBS */}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-sky-600">

              {breadcrumbs.map((crumb, index) => {
                const isLast =
                  index === breadcrumbs.length - 1;

                return (
                  <React.Fragment key={crumb.to}>

                    {index !== 0 && (
                      <span className="text-gray-300">
                        ›
                      </span>
                    )}

                    {isLast ? (
                      <span className="font-medium text-sky-900">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        to={crumb.to}
                        className="hover:text-sky-900"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </React.Fragment>
                );
              })}

              {/* PRIVATE */}
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-700">
                <LockOutlined />
                Private
              </span>

              {/* DATE */}
              <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700">
                {today}
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex shrink-0 items-center gap-4">

            <Dropdown
              menu={{ items }}
              trigger={["click"]}
              placement="bottomRight"
            >
              <div className="flex cursor-pointer items-center gap-2">

                <Avatar
                  size="large"
                  src={user?.image}
                  icon={
                    !user?.image && (
                      <UserOutlined />
                    )
                  }
                />

                <div className="text-left hidden sm:block">
                  
                  <p className="text-sm font-semibold text-sky-900">
                    {currentUser}
                  </p>

                  <p className="text-xs text-sky-600">
                    {user?.role || "User"}
                  </p>
                </div>
              </div>
            </Dropdown>
          </div>
        </div>
      </header>

      {/* LOGOUT POPUP */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-72 rounded-xl bg-white p-6 text-center shadow-2xl">

            <p className="mb-4 text-sky-700">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-center gap-4">

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
              >
                Yes
              </button>

              <button
                onClick={() => setShowConfirm(false)}
                className="rounded-lg border px-4 py-2 hover:bg-gray-100"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;