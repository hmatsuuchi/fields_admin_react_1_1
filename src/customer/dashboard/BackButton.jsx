import React from "react";
import { Link, useLocation } from "react-router-dom";
// CSS
import "./BackButton.scss";

function BackButton({ backButtonParams, setBackButtonParams }) {
  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */

  return (
    <section id="back-button-section">
      <div
        className={`back-button-container ${backButtonParams.isVisible ? "" : "hidden"}`}
      >
        <Link
          className="back-button"
          to={backButtonParams.link}
          onClick={() =>
            setBackButtonParams({
              isVisible: false,
              text: "",
              link: "",
            })
          }
        >
          {backButtonParams.text}
        </Link>
      </div>
    </section>
  );
}

export default BackButton;
