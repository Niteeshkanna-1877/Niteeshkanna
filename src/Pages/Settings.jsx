import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Profile from "./Profile";

function Settings() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("settings");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");

    if (tab === "profile") {
      setActiveTab("profile");
    } else {
      setActiveTab("settings");
    }
  }, [location.search]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow-md">
        <div className="mb-6 border-b pb-3">
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your settings and profile from one place
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-3 border-b pb-4">
          <button
            onClick={() => setActiveTab("settings")}
            className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
              activeTab === "settings"
                ? "bg-yellow-400 text-black shadow"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Settings
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
              activeTab === "profile"
                ? "bg-yellow-400 text-black shadow"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Profile
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="rounded-xl border bg-gray-50 p-5">
              <h2 className="text-lg font-semibold text-gray-800">
                General Settings
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                This is your settings section. You can add notification
                settings, theme settings, password options, or any admin
                controls here.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border p-5">
                <h3 className="font-semibold text-gray-800">Notifications</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Control alerts and updates.
                </p>
              </div>

              <div className="rounded-xl border p-5">
                <h3 className="font-semibold text-gray-800">Privacy</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Manage privacy and account visibility.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "profile" && <Profile />}
      </div>
    </div>
  );
}

export default Settings;