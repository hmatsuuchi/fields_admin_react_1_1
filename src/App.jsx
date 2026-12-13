import React, { Fragment, useState, useEffect } from "react";
// Axios
import instance_authenticated from "./axios/axios_authenticated";
// COMPONENTS
import Login from "./authentication/Login";
import Logout from "./authentication/Logout";
import StaffProtectedRoute from "./authentication/StaffProtectedRoute";
import CustomerProtectedRoute from "./authentication/CustomerProtectedRoute";
import DisplayProtectedRoute from "./authentication/DisplayProtectedRoute";
import SuperuserProtectedRoute from "./authentication/SuperuserProtectedRoute";
// COMPONENTS - STAFF - GENERAL
import StaffNavigation from "./staff/navigation/StaffNavigation";
import StaffDashboard from "./staff/dashboard/Dashboard";
import StaffOverview from "./staff/dashboard/Overview";
// COMPONENTS - STAFF - STUDENTS
import StudentProfilesCards from "./staff/students/StudentProfilesCards";
import StudentProfilesDetails from "./staff/students/StudentProfilesDetails";
import StudentProfilesCreate from "./staff/students/StudentProfilesCreate";
import StudentProfilesUpdate from "./staff/students/StudentProfilesUpdate";
import StudentProfilesDelete from "./staff/students/StudentProfilesDelete";
import JournalCreate from "./staff/students/StudentProfilesDetails/JournalCreate";
// COMPONENTS - STAFF - SCHEDULE
import Calendar from "./staff/schedule/Calendar";
import CalendarEventCreate from "./staff/schedule/CalendarEventCreate";
// COMPONENTS - STAFF - ATTENDANCE
import Attendance from "./staff/attendance/Attendance";
import AttendanceCreate from "./staff/attendance/AttendanceCreate";
// COMPONENTS - STAFF - INVOICE
import InvoiceListAll from "./staff/invoice/InvoiceListAll";
import InvoiceStatusAll from "./staff/invoice/InvoiceStatusAll";
import InvoiceCreate from "./staff/invoice/InvoiceCreate";
import InvoicePrint from "./staff/invoice/InvoicePrint";
// COMPONENTS - ACCOUNTING
import JounalEntryCreate from "./staff/accounting/JounalEntryCreate";
import BalanceSheet from "./staff/accounting/BalanceSheet";
import AccountTransactions from "./staff/accounting/AccountTransactions";
// COMPONENTS - CUSTOMER
import CustomerDashboard from "./customer/dashboard/Dashboard";
import StudentAttendanceDetails from "./customer/dashboard/dashboard/StudentAttendanceDetails";
// COMPONENTS - DISPLAY - GENERAL
import DisplayDashboard from "./display/dashboard/Dashboard";
// COMPONENTS - DISPLAY - GAME
import DisplayOne from "./display/display_01/DisplayOne";
import DisplayTwo from "./display/display_02/DisplayTwo";

// CSS
import "./App.css";
// Browser Router
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  const [isAuth, setIsAuth] = useState(localStorage.getItem("is_auth"));
  const [isStaff, setIsStaff] = useState(localStorage.getItem("is_staff"));
  const [isCustomer, setIsCustomer] = useState(
    localStorage.getItem("is_customer"),
  );
  const [isDisplay, setIsDisplay] = useState(
    localStorage.getItem("is_display"),
  );
  const [isSuperuser, setIsSuperuser] = useState(
    localStorage.getItem("is_superuser"),
  );
  const [csrfToken, setCsrfToken] = useState("");

  /* BACK BUTTON */
  const [backButtonText, setBackButtonText] = useState("");
  const [backButtonLink, setBackButtonLink] = useState("");
  const [displayBackButton, setDisplayBackButton] = useState(false);

  /* SCHEDULE */
  const [highlightedEventId, setHighlightedEventId] = useState(null);

  /* STUDENT PROFILES */
  const [monthFilters, setMonthFilters] = useState({
    month0: true,
    month1: true,
    month2: true,
    month3: true,
    month4: true,
    month5: true,
    month6: true,
    month7: true,
    month8: true,
    month9: true,
    month10: true,
    month11: true,
    month12: true,
  });
  const [archiveFilters, setArchiveFilters] = useState({
    unarchived: true,
    archived: true,
  });
  const [sorts, setSorts] = useState({
    id: 1,
    birth_month_day: 0,
  });

  // CUSTOMER DASHBOARD PROPS
  const [customerBackButtonParams, setCustomerBackButtonParams] = useState({
    originSet: false,
    isVisible: false,
    text: "",
    link: "",
  });
  const [customerProfileData, setCustomerProfileData] = useState(null);

  /* ------------------------------------------- */
  /* ---------------- FUNCTIONS ---------------- */
  /* ------------------------------------------- */

  /* SYNCHONIZES IS_AUTH, IS_STAFF AND IS_CUSTOMER LOCAL STORAGE VARIABLES WITH STATE */
  useEffect(() => {
    // gets authentication bool from local storage
    if (localStorage.getItem("is_auth")) {
      setIsAuth(true);
    } else {
      setIsAuth(false);
    }
    // gets isStaff bool from local storage
    if (localStorage.getItem("is_staff")) {
      setIsStaff(true);
    } else {
      setIsStaff(null);
    }
    // gets isStaff bool from local storage
    if (localStorage.getItem("is_customer")) {
      setIsCustomer(true);
    } else {
      setIsCustomer(null);
    }
  }, []);

  /* REFRESH CSRF TOKEN ON COMPONENT MOUNT */
  /* this allows csrf token to be kept in state even when page is manually refreshed */
  useEffect(() => {
    // refresh csrf token function
    const refreshCsrfToken = async () => {
      try {
        await instance_authenticated
          .get("api/csrf/refresh/")
          .then((response) => {
            setCsrfToken(response.data["csrftoken"]);
          });
      } catch (e) {
        console.error(e);
      }
    };

    // drives code if not on login page
    if (window.location.pathname !== "/login") {
      refreshCsrfToken();
    }
  }, []);

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */

  return (
    <BrowserRouter>
      {isAuth && isStaff ? (
        <StaffNavigation
          setBackButtonText={setBackButtonText}
          setBackButtonLink={setBackButtonLink}
          setDisplayBackButton={setDisplayBackButton}
        />
      ) : null}
      <Routes>
        {/* AUTHENTICATION ROUTES - DASHBOARD */}
        <Route path="/" element={<Navigate replace to="/staff/dashboard/" />} />

        {/* AUTHENTICATION ROUTES - LOGIN */}
        <Route
          path="/login"
          element={
            <Login
              isAuth={isAuth}
              setIsAuth={setIsAuth}
              isStaff={isStaff}
              setIsStaff={setIsStaff}
              isCustomer={isCustomer}
              setIsCustomer={setIsCustomer}
              isDisplay={isDisplay}
              setIsDisplay={setIsDisplay}
              setIsSuperuser={setIsSuperuser}
              setCsrfToken={setCsrfToken}
            />
          }
        />

        {/* AUTHENTICATION ROUTES - LOGOUT */}
        <Route
          path="/logout"
          element={
            <Logout
              setIsAuth={setIsAuth}
              setIsStaff={setIsStaff}
              setIsCustomer={setIsCustomer}
              setIsDisplay={setIsDisplay}
              csrfToken={csrfToken}
            />
          }
        />

        {/* STAFF ROUTES - DASHBOARD */}
        <Route
          path="/staff/dashboard/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <StaffDashboard
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* DISPLAY ROUTES - OVERVIEW */}
        <Route
          path="/staff/overview/"
          element={
            <SuperuserProtectedRoute isAuth={isAuth} isSuperuser={isSuperuser}>
              <StaffOverview />
            </SuperuserProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - STUDENTS - ALL STUDENT PROFILES */}
        <Route
          path="/staff/students/profiles/cards"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <StudentProfilesCards
                monthFilters={monthFilters}
                setMonthFilters={setMonthFilters}
                archiveFilters={archiveFilters}
                setArchiveFilters={setArchiveFilters}
                sorts={sorts}
                setSorts={setSorts}
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - STUDENTS - STUDENT PROFILE DETAILS */}
        <Route
          path="/staff/students/profiles/details/:profileId/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <StudentProfilesDetails
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - STUDENTS - CREATE PROFILE */}
        <Route
          path="/staff/students/profiles/create"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <StudentProfilesCreate csrfToken={csrfToken} />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - STUDENTS - UPDATE PROFILE */}
        <Route
          path="/staff/students/profiles/update/:profileId"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <StudentProfilesUpdate
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - STUDENTS - DELETE PROFILE */}
        <Route
          path="/staff/students/profiles/delete/:profileId"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <StudentProfilesDelete
                csrfToken={csrfToken}
                setBackButtonText={setBackButtonText}
                setBackButtonLink={setBackButtonLink}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - CALENDAR - WEEK VIEW */}
        <Route
          path="/staff/schedule/events/calendar/week-view"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <Calendar
                csrfToken={csrfToken}
                highlightedEventId={highlightedEventId}
                setHighlightedEventId={setHighlightedEventId}
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - CALENDAR - CREATE EVENT */}
        <Route
          path="/staff/schedule/events/calendar/create"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <CalendarEventCreate
                csrfToken={csrfToken}
                setHighlightedEventId={setHighlightedEventId}
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - ATTENDANCE - DAY VIEW */}
        <Route
          path="/staff/attendance/day-view"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <Attendance
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - ATTENDANCE - CREATE ATTENDANCE */}
        <Route
          path="/staff/attendance/create/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <AttendanceCreate
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - JOURNAL - CREATE JOURNAL ENTRY */}
        <Route
          path="/staff/students/journal/create/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <JournalCreate
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - INVOICE - LIST ALL */}
        <Route
          path="/staff/invoice/list/all/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <InvoiceListAll
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - INVOICE - STATUS ALL */}
        <Route
          path="/staff/invoice/status/all/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <InvoiceStatusAll
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - INVOICE - CREATE */}
        <Route
          path="/staff/invoice/create/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <InvoiceCreate
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - INVOICE - PRINT */}
        <Route
          path="/staff/invoice/print/:invoiceId/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <InvoicePrint
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - ACCOUNTING - JOURNAL ENTRY CREATE */}
        <Route
          path="/staff/accounting/journal/create/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <JounalEntryCreate
                csrfToken={csrfToken}
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - ACCOUNTING - BALANCE SHEET */}
        <Route
          path="/staff/accounting/balance_sheet/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <BalanceSheet
                backButtonText={backButtonText}
                setBackButtonText={setBackButtonText}
                backButtonLink={backButtonLink}
                setBackButtonLink={setBackButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* STAFF ROUTES - ACCOUNTING - ACCOUNT TRANSACTIONS */}
        <Route
          path="/staff/accounting/account/transactions/:accountId/"
          element={
            <StaffProtectedRoute isAuth={isAuth} isStaff={isStaff}>
              <AccountTransactions
                backButtonText={backButtonText}
                backButtonLink={backButtonLink}
                displayBackButton={displayBackButton}
                setDisplayBackButton={setDisplayBackButton}
              />
            </StaffProtectedRoute>
          }
        ></Route>

        {/* CUSTOMER ROUTES - DASHBOARD */}
        <Route
          path="/customer/dashboard"
          element={
            <CustomerProtectedRoute isAuth={isAuth} isCustomer={isCustomer}>
              <CustomerDashboard
                customerProfileData={customerProfileData}
                setCustomerProfileData={setCustomerProfileData}
                customerBackButtonParams={customerBackButtonParams}
                setCustomerBackButtonParams={setCustomerBackButtonParams}
              />
            </CustomerProtectedRoute>
          }
        ></Route>

        {/* CUSTOMER ROUTES - STUDENT ATTENDANCE DETAILS */}
        <Route
          path="/customer/dashboard/student_attendance_details"
          element={
            <CustomerProtectedRoute isAuth={isAuth} isCustomer={isCustomer}>
              <StudentAttendanceDetails
                customerProfileData={customerProfileData}
                setCustomerProfileData={setCustomerProfileData}
                customerBackButtonParams={customerBackButtonParams}
                setCustomerBackButtonParams={setCustomerBackButtonParams}
              />
            </CustomerProtectedRoute>
          }
        ></Route>

        {/* DISPLAY ROUTES - DASHBOARD */}
        <Route
          path="/display/dashboard/"
          element={
            <DisplayProtectedRoute isAuth={isAuth} isDisplay={isDisplay}>
              <DisplayDashboard />
            </DisplayProtectedRoute>
          }
        ></Route>

        {/* DISPLAY ROUTES - GAME - DISPLAY ONE */}
        <Route
          path="/display/game/display/01"
          element={
            <DisplayProtectedRoute isAuth={isAuth} isDisplay={isDisplay}>
              <DisplayOne csrfToken={csrfToken} />
            </DisplayProtectedRoute>
          }
        ></Route>

        {/* DISPLAY ROUTES - GAME - DISPLAY TWO */}
        <Route
          path="/display/game/display/02"
          element={
            <DisplayProtectedRoute isAuth={isAuth} isDisplay={isDisplay}>
              <DisplayTwo />
            </DisplayProtectedRoute>
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
