import { Outlet, useLocation, useNavigate } from "react-router";
import { Home, User, Bookmark } from "lucide-react";

export function RootLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Main Content */}
      <Outlet />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
        <div className="flex items-center justify-around h-16 max-w-md mx-auto">
          <button
            onClick={() => navigate("/")}
            className={`flex flex-col items-center justify-center w-20 h-full transition-colors ${
              isActive("/")
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Home className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => navigate("/saved")}
            className={`flex flex-col items-center justify-center w-20 h-full transition-colors ${
              isActive("/saved")
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Bookmark className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Saved</span>
          </button>

          <button
            onClick={() => navigate("/account")}
            className={`flex flex-col items-center justify-center w-20 h-full transition-colors ${
              isActive("/account")
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Account</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
