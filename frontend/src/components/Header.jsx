import useAuthStore from "@/stores/authStore";
import { LogOut, Shield } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "./ui/button";
import { ModeToggle } from "./mode-toggle";
import { authAPI } from "@/services/api";

const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const handleLogout = async() => {
    await authAPI.logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 shadow-sm border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <ModeToggle />
            <Popover>
              {/* Avatar Trigger */}
              <PopoverTrigger asChild>
                <button className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 text-white font-semibold hover:opacity-90 transition">
                  {user?.name?.charAt(0).toUpperCase()}
                </button>
              </PopoverTrigger>

              {/* Popover Content */}
              <PopoverContent align="end" className="w-64 p-4">
                <div className="flex gap-4 items-center">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user?.email}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <Button
                    onClick={handleLogout}
                    variant="destructive"
                    size="sm"
                    className="w-full flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
