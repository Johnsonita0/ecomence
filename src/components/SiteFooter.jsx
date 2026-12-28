import React from "react";
import { Link } from "react-router-dom";

function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Link className="wordmark" to="/">Johnon Ime <span>clothyLine</span></Link>
      <span>Made for all the little things.</span>
      <span>© JohnonIme clothyLine {currentYear}</span>
    </footer>
  );
}

export default SiteFooter;
