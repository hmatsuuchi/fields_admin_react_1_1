import React from "react";
import { Link, useLocation } from "react-router-dom";
// CSS
import "./TopBar.scss";

function TopBar({ customerLastNameKanji, setBackButtonParams }) {
  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  // detects if the current path is the dashboard page
  const { pathname } = useLocation();
  const isDashboard =
    pathname === "/customer/dashboard" || pathname === "/customer/dashboard/";

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */

  return (
    <section id="top-bar-section">
      <div className="top-bar-container">
        <div className="customer-container">
          <Link
            className={`customer-chip${isDashboard ? " is-dashboard" : ""}`}
            to="/customer/dashboard/"
            onClick={() =>
              setBackButtonParams({
                isVisible: false,
                text: "",
                link: "",
              })
            }
          />
          <div className="fields-name">フィールズ英会話</div>
          <div className="customer-name">
            {customerLastNameKanji ? `${customerLastNameKanji}様` : ""}
          </div>
        </div>
        <button className="menu-button">
          <div className="bar-element" />
          <div className="bar-element" />
          <div className="bar-element" />
        </button>
      </div>
    </section>
  );
}

export default TopBar;
