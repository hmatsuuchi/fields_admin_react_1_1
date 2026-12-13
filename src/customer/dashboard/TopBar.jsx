import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
/* AXIOS */
import instance from "../../axios/axios_authenticated";
// CSS
import "./TopBar.scss";

function TopBar({
  customerProfileData,
  setCustomerProfileData,
  setCustomerBackButtonParams,
}) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  // detects if the current path is the dashboard page
  const { pathname } = useLocation();
  const isDashboard =
    pathname === "/customer/dashboard" || pathname === "/customer/dashboard/";

  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  /* fetches customer profile data from the API */
  const fetchCustomerProfileData = () => {
    instance
      .get("api/dashboard/dashboard/customer_profile/")
      .then((response) => {
        if (response) {
          setCustomerProfileData(response.data.customer_profile);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  /* runs on component mount */
  useEffect(() => {
    !customerProfileData ? fetchCustomerProfileData() : null;
  }, []);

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
              setCustomerBackButtonParams({
                originSet: false,
                isVisible: false,
                text: "",
                link: "",
              })
            }
          />
          <div className="fields-name">フィールズ英会話</div>
          <div className="customer-name">
            {customerProfileData?.last_name_kanji
              ? `${customerProfileData.last_name_kanji}様`
              : ""}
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
