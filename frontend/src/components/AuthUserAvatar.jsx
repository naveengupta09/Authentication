import React, { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useNavigate } from "react-router-dom";
import { authAPI } from "@/services/api";
import useAuthStore from "@/stores/authStore";
import { avatarPlaceholder } from "@/constant/avatarPlaceholder";
import { Button } from "./ui/button";
import { Loader2, LogOut } from "lucide-react";

const AuthUserAvatar = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await authAPI.logout();
    setLoading(false);

    navigate("/login");
  };

  return (
    <Popover>
      {/* Avatar Trigger */}
      <PopoverTrigger asChild>
        <Button
          tooltip={
            <div>
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-primary-foreground/70">{user?.email}</p>
            </div>
          }
          className="size-9 rounded-full bg-sky-500 hover:bg-sky-500 p-0"
        >
          <img
            src={
              avatarPlaceholder[
                user?.name?.charAt(0).toLowerCase() || "default"
              ]
            }
            className="w-full h-full object-cover"
            alt=""
          />
        </Button>
      </PopoverTrigger>

      {/* Popover Content */}
      <PopoverContent align="end" className="w-64 p-4">
        <div className="flex gap-4 items-center">
          <div className="size-9 bg-sky-500 flex-shrink-0 rounded-full flex items-center justify-center  font-semibold">
            <img
              src={
                avatarPlaceholder[
                  user?.name?.charAt(0).toLowerCase() || "default"
                ]
              }
              alt=""
            />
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
            disabled={loading}
            className="w-full flex items-center gap-2"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            Logout
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default AuthUserAvatar;
