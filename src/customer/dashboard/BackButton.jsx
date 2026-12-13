import React from "react";
import { Link } from "react-router-dom";
// CSS
import "./BackButton.scss";

function BackButton({ customerBackButtonParams, setCustomerBackButtonParams }) {
  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */

  return (
    <section id="back-button-section">
      <div
        className={`back-button-container ${customerBackButtonParams.isVisible ? "" : "hidden"}`}
      >
        <Link
          className="back-button"
          to={customerBackButtonParams.link}
          onClick={() =>
            setCustomerBackButtonParams({
              originSet: false,
              isVisible: false,
              text: "",
              link: "",
            })
          }
        >
          {customerBackButtonParams.text}
        </Link>
      </div>
    </section>
  );
}

export default BackButton;
