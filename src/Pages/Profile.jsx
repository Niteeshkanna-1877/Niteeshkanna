import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../redux/authSlice";
import { UserOutlined } from "@ant-design/icons";
import { Modal } from "antd";
import { toast } from "react-toastify";

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  // 🔥 States
  const [image, setImage] = useState(user?.image || "");
  const [name, setName] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [role, setRole] = useState(user?.role || "");
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [passwords, setPasswords] = useState({
    old: "",
    new: "",
    confirm: "",
  });

  const MAX_IMAGE_STORAGE_SIZE = 220000;

  const compressImageFile = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSize = 300;
          const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
          const width = Math.round(img.width * scale);
          const height = Math.round(img.height * scale);

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          let quality = 0.8;
          let imageData = canvas.toDataURL("image/jpeg", quality);
          while (imageData.length > MAX_IMAGE_STORAGE_SIZE && quality > 0.4) {
            quality -= 0.1;
            imageData = canvas.toDataURL("image/jpeg", quality);
          }

          resolve(imageData);
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // 🔥 Load saved data after refresh
  useEffect(() => {
    if (user) {
      setImage(user.image || "");
      setName(user.username || "");
      setEmail(user.email || "");
      setRole(user.role || "");
    }
  }, [user]);

  // 🔥 Image Upload (Preview only)
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const compressed = await compressImageFile(file);
      setImage(compressed);
    } catch (error) {
      console.warn("Failed to load profile image:", error);
    }
  };

  // 🔥 Role Change (NO dispatch here)
  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  // 🔥 Submit (ONLY place Redux updates)
  const handleSubmit = () => {
    const updatedData = {
      username: name,
      email,
      role,
      image,
    };

    dispatch(updateProfile(updatedData));
    toast.success("Profile Updated Successfully!");
  };

return (
  <div className="relative p-6 min-h-full bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">

    {/* 🌈 Animated Background Glow */}
    <div className="absolute inset-0 -z-10">
      <div className="absolute top-10 left-10 w-60 h-60 bg-blue-300/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl animate-pulse"></div>
    </div>

    {/* Title */}
    <h1 className="text-3xl font-bold mb-6 text-gray-800 tracking-wide">
      👤 Profile
    </h1>

    {/* 🌟 Profile Card */}
    <div className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-xl mb-6 border border-white/40 hover:shadow-2xl transition duration-500">

      {/* Profile Image */}
      <div className="flex flex-col items-center gap-4 mb-6">
        <div className="relative group">
          {image ? (
            <img
              src={image}
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 shadow-lg group-hover:scale-105 transition duration-300"
              alt="Profile"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center border shadow">
              <UserOutlined className="text-4xl text-gray-500" />
            </div>
          )}

          {/* Glow Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-20"></div>
        </div>

        <input
          type="file"
          onChange={handleImageChange}
          className="text-sm"
        />
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none transition"
        />
      </div>

      {/* Role */}
      <select
        value={role}
        onChange={handleRoleChange}
        className="w-full p-3 border rounded-lg mb-6 focus:ring-2 focus:ring-blue-400"
      >
        <option value="">Select Role</option>
        <option>Magic Manager</option>
        <option>Accountant</option>
        <option>Junior Magician</option>
        <option>Senior Magician</option>
        <option>Joker</option>
      </select>

      {/* 🚀 Animated Button */}
      <button
        onClick={handleSubmit}
        className="relative overflow-hidden px-6 py-3 rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg group"
      >
        <span className="relative z-10">Update Profile</span>

        {/* Ripple Effect */}
        <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition duration-300"></span>

        {/* Glow */}
        <span className="absolute inset-0 rounded-lg blur-xl bg-blue-400 opacity-20 group-hover:opacity-40 transition"></span>
      </button>
    </div>

    {/* 🔐 Change Password */}
    <button
      onClick={() => setIsModalVisible(true)}
      className="text-blue-600 font-semibold hover:underline"
    >
      🔑 Change Password
    </button>

    {/* Change Password Modal */}
    <Modal
      title="🔑 Change Password"
      open={isModalVisible}
      onCancel={() => setIsModalVisible(false)}
      footer={null}
      centered
      width={400}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Old Password
          </label>
          <input
            type="password"
            placeholder="Enter old password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={passwords.old}
            onChange={(e) =>
              setPasswords({ ...passwords, old: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <input
            type="password"
            placeholder="Enter new password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            value={passwords.new}
            onChange={(e) =>
              setPasswords({ ...passwords, new: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Confirm new password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            value={passwords.confirm}
            onChange={(e) =>
              setPasswords({ ...passwords, confirm: e.target.value })
            }
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => {
            setIsModalVisible(false);
            setPasswords({ old: "", new: "", confirm: "" });
          }}
          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            if (passwords.new !== passwords.confirm) {
              toast.error("Passwords do not match!");
              return;
            }
            if (!passwords.old || !passwords.new) {
              toast.error("Please fill all fields!");
              return;
            }
            toast.success("Password Updated Successfully!");
            setIsModalVisible(false);
            setPasswords({ old: "", new: "", confirm: "" });
          }}
          className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 transition"
        >
          Update Password
        </button>
      </div>
    </Modal>
  </div>
);
}

export default Profile;