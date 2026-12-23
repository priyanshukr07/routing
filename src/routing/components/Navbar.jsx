import React from "react";
import {
  Layers,
  Bell,
  ChevronDown,
  LayoutDashboard,
  FolderKanban,
  ChartNoAxesColumn,
  Users,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-white border-b border-slate-600">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo - Left */}
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-xl">
            <Layers className="w-6 h-6 text-white" />
          </div>

          <h1 className="text-xl font-bold text-slate-900">
            Nexa<span className="text-indigo-600">Flow</span>
          </h1>
        </div>

        {/* Menu - Center */}
        <div className="flex items-center gap-8">
          <div
            className="flex items-center gap-2 text-slate-600
             px-4 py-2 rounded-lg"
          >
            <LayoutDashboard size={18} />
            <NavLink to={"men"} className="text-sm font-medium">
              MEN
            </NavLink>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <FolderKanban size={18} />
            <NavLink to={"women"} className="text-sm font-medium">
              WOMEN
            </NavLink>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <ChartNoAxesColumn size={18} />
            <NavLink to={"kids"} className="text-sm font-medium">
              KIDS
            </NavLink>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Users size={18} />
            <NavLink to={"sale"} className="text-sm font-medium">
              SALE
            </NavLink>
          </div>
        </div>

        {/* Notification & Profile - Right */}
        <div className="flex items-center gap-5">
          {/* Notification */}
          <Link to={'notification'}>
            <div className="relative p-2.5 bg-slate-50 rounded-full">
              <Bell size={21} className="text-slate-600" />
              <span
                className="absolute top-2 right-2 w-2 h-2
              bg-red-500 rounded-full"
              />
            </div>
          </Link>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full bg-indigo-100
              flex items-center justify-center"
            >
              <Link
                to={"profile"}
                className="text-indigo-700 font-semibold text-sm"
              >
                MT
              </Link>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800"></p>
              <p className="text-xs text-slate-500"></p>
            </div>

            <ChevronDown size={16} className="text-slate-500" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
