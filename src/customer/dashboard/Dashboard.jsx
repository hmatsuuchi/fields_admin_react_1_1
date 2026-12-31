import React, { Fragment, useState, useEffect } from "react";
// CSS
import "./Dashboard.scss";
// COMPONENTS
import StudentInvoices from "./StudentInvoices";
import StudentAttendance from "./StudentAttendance";

function Dashboard({ customerProfileData, setCustomerProfileData }) {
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
          <div className="widget-container">
            <StudentAttendance />
            <StudentInvoices />
          </div>
          <div className="footer-container">
            <div className="contact-info-container">
              <div className="name">フィールズ</div>
              <div>〒770-8053 徳島県徳島市沖浜東3-2</div>
              <div>オプスフジタ 2階 I号室</div>
              <div>088-661-3464</div>
              <div>info@fields.jp</div>
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default Dashboard;
