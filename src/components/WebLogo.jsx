import { Link } from "react-router";
import WebLogoIcon from "../assets/app_logo.png";

export default function WebLogo() {
  return (
    <Link to="/" className="inline-flex items-center gap-1 group shrink-0">
      <div className="w-12 h-12 rounded-xl p-1 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
        <img
          src={WebLogoIcon}
          alt="10 Minute School Logo"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="inline-flex items-center gap-1 leading-none tracking-tight text-slate-900">
        <span className="text-3xl font-medium text-red-600">10</span>

        <span className="flex flex-col text-left">
          <span className="text-md font-thin text-slate-900">Minute</span>
          <span className="text-md font-thin text-slate-900">School</span>
        </span>
      </div>
    </Link>
  );
}