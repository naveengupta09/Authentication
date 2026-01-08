// src/store/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      
      // Actions
      
      /**
       * Login user and store credentials
       * @param {Object} userData - User information
       * @param {string} token - JWT token
       */
      login: (userData, token) => {
        set({
          user: userData,
          token: token,
          isAuthenticated: true,
        });
      },
      
      /**
       * Logout user and clear credentials
       */
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
        // Clear session storage
        sessionStorage.removeItem('auth-storage');
      },
      
      /**
       * Update user information
       * @param {Object} userData - Updated user data
       */
      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData },
        }));
      },
      
      /**
       * Get current user
       * @returns {Object|null} Current user object
       */
      getUser: () => {
        return get().user;
      },
      
      /**
       * Get current token
       * @returns {string|null} Current JWT token
       */
      getToken: () => {
        return get().token;
      },
      
      /**
       * Check if user is authenticated
       * @returns {boolean} Authentication status
       */
      checkAuth: () => {
        return get().isAuthenticated;
      },
      
      /**
       * Refresh user data from API
       * Can be called after profile updates
       * @param {Object} newUserData - Fresh user data from API
       */
      refreshUser: (newUserData) => {
        set((state) => ({
          user: newUserData,
        }));
      },
    }),
    {
      name: 'auth-storage', // Key name in sessionStorage
      getStorage: () => sessionStorage, // Use sessionStorage instead of localStorage
      
      // Optional: Customize what gets persisted
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      
      // Optional: Rehydrate state when app loads
      onRehydrateStorage: () => (state) => {
        if (state) {
          console.log('Auth state rehydrated from sessionStorage');
        }
      },
    }
  )
);

// Selectors - for better performance and reusability
export const selectUser = (state) => state.user;
export const selectToken = (state) => state.token;
export const selectIsAuthenticated = (state) => state.isAuthenticated;

export default useAuthStore;