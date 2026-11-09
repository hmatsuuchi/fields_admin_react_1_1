import React, { Fragment, useState, useEffect } from "react";
// AXIOS
import instance from "../../../axios/axios_authenticated";
// COMPONENTS
import TopBar from "../TopBar";
// CSS
import "./StudentAttendanceDetails.scss";
// REACT ROUTER
import { useLocation } from "react-router-dom";

function StudentAttendanceDetails() {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  const location = useLocation();
  const { customerLastNameKanji } = location.state || {};

  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */
  return (
    <Fragment>
      <TopBar customerLastNameKanji={customerLastNameKanji} />
      <section id="student-attendance-details-section">
        #student-attendance-details-section
      </section>
    </Fragment>
  );
}

export default StudentAttendanceDetails;
