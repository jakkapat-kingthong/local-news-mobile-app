import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  User,
  Mail,
  MapPin,
  Bell,
  Bookmark,
  Settings,
  LogOut,
  ChevronRight,
  Newspaper,
  AlertTriangle,
  Plus,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";

export function AccountInfo() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{
    email: string;
    name: string;
    location: string;
  } | null>(null);
  const [notifications, setNotifications] = useState({
    breaking: true,
    daily: false,
    weather: true,
  });
  const [alertLocations, setAlertLocations] = useState<string[]>([]);
  const [showAddLocation, setShowAddLocation] = useState(false);

  const availableCities = ["San Francisco", "Portland", "Seattle", "Los Angeles"];

  useEffect(() => {
    const userData = localStorage.getItem("newsapp_user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const savedAlertLocations = localStorage.getItem("newsapp_alert_locations");
    if (savedAlertLocations) {
      setAlertLocations(JSON.parse(savedAlertLocations));
    }
  }, []);

  const addAlertLocation = (city: string) => {
    if (!alertLocations.includes(city)) {
      const newLocations = [...alertLocations, city];
      setAlertLocations(newLocations);
      localStorage.setItem("newsapp_alert_locations", JSON.stringify(newLocations));
    }
    setShowAddLocation(false);
  };

  const removeAlertLocation = (city: string) => {
    const newLocations = alertLocations.filter((loc) => loc !== city);
    setAlertLocations(newLocations);
    localStorage.setItem("newsapp_alert_locations", JSON.stringify(newLocations));
  };

  const handleLogout = () => {
    localStorage.removeItem("newsapp_user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Account</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Profile Section */}
        <div className="bg-white mt-4 mx-4 rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 capitalize">
                {user.name}
              </h2>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
            <MapPin className="w-4 h-4" />
            <span>{user.location}</span>
          </div>
        </div>

        {/* Alert Locations */}
        <div className="bg-white mt-4 mx-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">Alert Locations</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Get notified for emergency news
              </p>
            </div>
            <button
              onClick={() => setShowAddLocation(!showAddLocation)}
              className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {showAddLocation && (
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
              <p className="text-xs text-gray-600 mb-2">Select a city to add:</p>
              <div className="flex flex-wrap gap-2">
                {availableCities
                  .filter((city) => !alertLocations.includes(city))
                  .map((city) => (
                    <Badge
                      key={city}
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                      onClick={() => addAlertLocation(city)}
                    >
                      {city}
                    </Badge>
                  ))}
              </div>
            </div>
          )}

          {alertLocations.length > 0 ? (
            <div className="px-4 py-3">
              <div className="flex flex-wrap gap-2">
                {alertLocations.map((city) => (
                  <Badge
                    key={city}
                    className="bg-red-50 text-red-700 border border-red-200 gap-1.5 pr-1"
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span>{city}</span>
                    <button
                      onClick={() => removeAlertLocation(city)}
                      className="ml-1 hover:bg-red-200 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          ) : (
            <div className="px-4 py-6 text-center">
              <AlertTriangle className="w-10 h-10 mx-auto text-gray-300 mb-2" />
              <p className="text-sm text-gray-500">No alert locations set</p>
              <p className="text-xs text-gray-400 mt-1">
                Add cities to receive emergency alerts
              </p>
            </div>
          )}
        </div>

        {/* Preferences */}
        <div className="bg-white mt-4 mx-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Notifications</h3>
          </div>

          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Breaking News Alerts
                </p>
                <p className="text-xs text-gray-500">Get notified instantly</p>
              </div>
            </div>
            <Switch
              checked={notifications.breaking}
              onCheckedChange={(checked) =>
                setNotifications({ ...notifications, breaking: checked })
              }
            />
          </div>

          <Separator />

          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Newspaper className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">Daily Digest</p>
                <p className="text-xs text-gray-500">Morning news roundup</p>
              </div>
            </div>
            <Switch
              checked={notifications.daily}
              onCheckedChange={(checked) =>
                setNotifications({ ...notifications, daily: checked })
              }
            />
          </div>

          <Separator />

          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Weather Updates
                </p>
                <p className="text-xs text-gray-500">Severe weather alerts</p>
              </div>
            </div>
            <Switch
              checked={notifications.weather}
              onCheckedChange={(checked) =>
                setNotifications({ ...notifications, weather: checked })
              }
            />
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white mt-4 mx-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Bookmark className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-900">
                Saved Articles
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <Separator />

          <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-900">
                Email Preferences
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <Separator />

          <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-900">Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Logout */}
        <div className="mx-4 mt-6 mb-6">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full h-12 rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sign Out
          </Button>
        </div>

        {/* App Info */}
        <div className="text-center text-xs text-gray-500 pb-8">
          <p>LocalNews App v1.0.0</p>
          <p className="mt-1">© 2026 LocalNews. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
