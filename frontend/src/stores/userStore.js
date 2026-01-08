// src/store/userStore.js
import { create } from 'zustand';
import { userAPI } from '../services/api';

const useUserStore = create((set, get) => ({
  // State
  users: [],
  loading: false,
  error: null,
  pagination: null,
  filters: {
    page: 1,
    limit: 10,
    search: '',
    sortBy: 'createdAt',
    order: 'desc',
  },

  // Actions
  
  /**
   * Fetch all users with pagination
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  fetchAllUsers: async (params) => {
    set({ loading: true, error: null });
    
    try {
      const response = await userAPI.getAllUsers(params);
      
      set({
        users: response.data,
        pagination: response.pagination,
        loading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch users';
      
      set({
        users: [],
        pagination: null,
        loading: false,
        error: errorMessage,
      });
      
      throw error;
    }
  },

  /**
   * Fetch users with current filters
   */
  fetchWithFilters: async () => {
    const filters = get().filters;
    return get().fetchAllUsers(filters);
  },

  /**
   * Update filters and fetch users
   * @param {Object} newFilters - New filter values
   */
  setFilters: async (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
    
    return get().fetchWithFilters();
  },

  /**
   * Set page and fetch
   * @param {number} page - Page number
   */
  setPage: async (page) => {
    return get().setFilters({ page });
  },

  /**
   * Set limit and fetch
   * @param {number} limit - Items per page
   */
  setLimit: async (limit) => {
    return get().setFilters({ page: 1, limit });
  },

  /**
   * Set search term and fetch
   * @param {string} search - Search query
   */
  setSearch: async (search) => {
    return get().setFilters({ page: 1, search });
  },

  /**
   * Set sorting and fetch
   * @param {string} sortBy - Field to sort by
   * @param {string} order - Sort order (asc/desc)
   */
  setSort: async (sortBy, order) => {
    return get().setFilters({ sortBy, order });
  },

  /**
   * Delete user by ID
   * @param {string} userId - User ID to delete
   */
  deleteUser: async (userId) => {
    try {
      await userAPI.deleteUser(userId);
      
      // Remove user from local state
      set((state) => ({
        users: state.users.filter((user) => user._id !== userId),
      }));
      
      // Refresh the list to update pagination
      await get().fetchWithFilters();
      
      return true;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete user';
      set({ error: errorMessage });
      throw error;
    }
  },

  /**
   * Get user by ID from local state
   * @param {string} userId - User ID
   * @returns {Object|null} User object
   */
  getUserById: (userId) => {
    return get().users.find((user) => user._id === userId) || null;
  },

  /**
   * Clear all users data
   */
  clearUsers: () => {
    set({
      users: [],
      pagination: null,
      error: null,
      filters: {
        page: 1,
        limit: 10,
        search: '',
        sortBy: 'createdAt',
        order: 'desc',
      },
    });
  },

  /**
   * Reset filters to default
   */
  resetFilters: async () => {
    set({
      filters: {
        page: 1,
        limit: 10,
        search: '',
        sortBy: 'createdAt',
        order: 'desc',
      },
    });
    
    return get().fetchWithFilters();
  },
}));

// Selectors
export const selectUsers = (state) => state.users;
export const selectLoading = (state) => state.loading;
export const selectError = (state) => state.error;
export const selectPagination = (state) => state.pagination;
export const selectFilters = (state) => state.filters;

export default useUserStore;