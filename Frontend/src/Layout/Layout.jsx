import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";

const Layout = () => {
  return (
    <div className="flex min-h-screen w-full bg-gradient-to-br from-purple-100 to-blue-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gradient-to-br from-purple-50 to-blue-50">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
