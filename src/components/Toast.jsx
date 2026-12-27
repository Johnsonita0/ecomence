import React from "react";
import { Check } from "lucide-react";

function Toast({ children }) {
  if (!children) return null;
  return <div className="toast" role="status"><Check size={16} /> {children}</div>;
}

export default Toast;
