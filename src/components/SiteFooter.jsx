import React from "react";

function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <a className="wordmark" href="#home">Johnon Ime <span>clothyLine</span></a>
      <span>Made for all the little things.</span>
      <span>© Johnon Ime clothyLine {currentYear}</span>
    </footer>
  );
}

export default SiteFooter;
