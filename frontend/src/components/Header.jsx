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
import { avatarPlaceholder } from "@/constant/avatarPlaceholder";
import AuthUserAvatar from "./AuthUserAvatar";

const Header = () => {
  const { user } = useAuthStore();

  return (
    <nav className="sticky top-0 z-50 shadow-sm border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 " />
            </div>
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <ModeToggle variant="secondary" />
            <AuthUserAvatar/>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
