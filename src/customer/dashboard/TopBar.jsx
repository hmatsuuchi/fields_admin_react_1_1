import React, { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
/* AXIOS */
import instance from "../../axios/axios_authenticated";
// CSS
import "./TopBar.scss";

function TopBar({ customerProfileData, setCustomerProfileData }) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  // detects if the current path is the dashboard page
  const { pathname } = useLocation();
  const isDashboard =
    pathname === "/customer/dashboard" || pathname === "/customer/dashboard/";

  const [isMenuActive, setIsMenuActive] = React.useState(false);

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

  // closes the menu whenever the pathname changes
  useEffect(() => {
    setIsMenuActive(false);
  }, [pathname]);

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
            aria-label="ダッシュボードへ"
          />
          <div className="fields-name">フィールズ</div>
          <div className="customer-name">
            {customerProfileData?.last_name_kanji
              ? `${customerProfileData.last_name_kanji}様`
              : ""}
          </div>
        </div>
        <button
          type="button"
          className={`menu-button${isMenuActive ? " is-open" : ""}`}
          aria-label={isMenuActive ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuActive}
          onClick={() => setIsMenuActive((open) => !open)}
        >
          <div className="bar-element" />
          <div className="bar-element" />
          <div className="bar-element" />
        </button>
      </div>
      <nav
        id="customer-menu"
        aria-label="顧客メニュー"
        className={isMenuActive ? "active" : ""}
      >
        <NavLink to="/customer/dashboard/" end>
          ダッシュボード
        </NavLink>
        <NavLink to="/customer/dashboard/student_attendance_details/">
          出欠明細
        </NavLink>
        <NavLink to="/logout/">ログアウト</NavLink>
      </nav>
    </section>
  );
}

export default TopBar;
