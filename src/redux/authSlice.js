import { createSlice } from "@reduxjs/toolkit";
import users from "../User.json";

const storedUser = JSON.parse(localStorage.getItem("user"));

const saveUserToLocalStorage = (userData) => {
  const safeUser = { ...userData };

  if (
    typeof safeUser.image === "string" &&
    safeUser.image.startsWith("data:")
  ) {
    delete safeUser.image;
  }

  localStorage.setItem("user", JSON.stringify(safeUser));
};

const saveUpdatedProfile = (userData) => {
  const updatedProfiles = JSON.parse(localStorage.getItem("updatedProfiles")) || {};
  
  const safeUser = { ...userData };
  if (
    typeof safeUser.image === "string" &&
    safeUser.image.startsWith("data:")
  ) {
    delete safeUser.image;
  }

  updatedProfiles[userData.username] = safeUser;
  localStorage.setItem("updatedProfiles", JSON.stringify(updatedProfiles));
};

const getUpdatedProfile = (username) => {
  const updatedProfiles = JSON.parse(localStorage.getItem("updatedProfiles")) || {};
  return updatedProfiles[username] || null;
};

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: storedUser || null,
    isAuthenticated: storedUser ? true : false,
    error: null,
    success: false,
  },

  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;

      const foundUser = users.find(
        (u) => u.username === username && u.password === password
      );

      if (foundUser) {
        // Check if user has updated profile in localStorage
        const updatedProfile = getUpdatedProfile(username);
        const userWithUpdates = updatedProfile ? { ...foundUser, ...updatedProfile } : foundUser;
        
        state.user = userWithUpdates;
        state.isAuthenticated = true;
        state.error = null;
        state.success = true;

        saveUserToLocalStorage(userWithUpdates);
      } else {
        state.user = null;
        state.isAuthenticated = false;
        state.error = "Invalid username or password";
        state.success = false;
      }
    },

    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      saveUserToLocalStorage(action.payload);
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem("user");
    },

    resetSuccess: (state) => {
      state.success = false;
    },

    updateProfile: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload,
      };

      saveUserToLocalStorage(state.user);
      saveUpdatedProfile(state.user);
    },
  },
});

export const { login, logout, resetSuccess, updateProfile, loginSuccess } =
  authSlice.actions;

export default authSlice.reducer;