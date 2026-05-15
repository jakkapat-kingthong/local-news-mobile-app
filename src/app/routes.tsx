import { createBrowserRouter, Navigate } from "react-router";
import { LoginScreen } from "./components/login-screen";
import { NewsFeed } from "./components/news-feed";
import { AccountInfo } from "./components/account-info";
import { SavedArticles } from "./components/saved-articles";
import { RootLayout } from "./components/root-layout";

// Simple auth check
function isAuthenticated() {
  return localStorage.getItem("newsapp_user") !== null;
}

// Protected route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <NewsFeed />,
      },
      {
        path: "saved",
        element: <SavedArticles />,
      },
      {
        path: "account",
        element: <AccountInfo />,
      },
    ],
  },
]);
