import React, { Fragment, useState, useEffect } from "react";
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
  customerBackButtonParams,
  setCustomerBackButtonParams,
}) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */
  return (
    <Fragment>
      <section id="customer-dashboard-section">
        <div className="customer-dashboard-container">
          <BackButton
            customerBackButtonParams={customerBackButtonParams}
            setCustomerBackButtonParams={setCustomerBackButtonParams}
          />
          <TopBar
            customerProfileData={customerProfileData}
            setCustomerProfileData={setCustomerProfileData}
            setCustomerBackButtonParams={setCustomerBackButtonParams}
          />
          <div className="widget-container">
            <StudentAttendance
              setCustomerBackButtonParams={setCustomerBackButtonParams}
            />
            <StudentInvoices />
          </div>
          <div className="footer-container">
            <div className="contact-info-container">
              <div className="name">フィールズ</div>
              <div>〒770-8053 徳島県徳島市沖浜東3-2</div>
              <div>オプスフジタ 2階 I号室</div>
              <div>088-661-3464</div>
              <div>info@fields.com</div>
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default Dashboard;
