import React, { Fragment, useState, useEffect } from "react";
/* AXIOS */
import instance from "../../axios/axios_authenticated";
// CSS
import "./Dashboard.scss";
// COMPONENTS
import BackButton from "./BackButton";
import TopBar from "./TopBar";
import StudentInvoices from "./StudentInvoices";
import StudentAttendance from "./StudentAttendance";

function Dashboard({
  customerProfileData,
  setCustomerProfileData,
  backButtonParams,
  setBackButtonParams,
}) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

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
    fetchCustomerProfileData();
  }, []);

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */
  return (
    <Fragment>
      <section id="customer-dashboard-section">
        <div className="customer-dashboard-container">
          <BackButton
            backButtonParams={backButtonParams}
            setBackButtonParams={setBackButtonParams}
          />
          <TopBar
            customerLastNameKanji={customerProfileData?.last_name_kanji}
            setBackButtonParams={setBackButtonParams}
          />
          <div className="widget-container">
            <StudentAttendance
              customerLastNameKanji={customerProfileData?.last_name_kanji}
              setBackButtonParams={setBackButtonParams}
            />
            <StudentInvoices />
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default Dashboard;
