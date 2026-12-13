import React, { Fragment, useState, useEffect } from "react";
// AXIOS
import instance from "../../../axios/axios_authenticated";
// COMPONENTS
import BackButton from "../BackButton";
import TopBar from "../TopBar";
import LoadingSpinner from "../LoadingSpinner";
// CSS
import "./StudentAttendanceDetails.scss";
// REACT ROUTER
import { useLocation } from "react-router-dom";

function StudentAttendanceDetails({
  customerProfileData,
  setCustomerProfileData,
  customerBackButtonParams,
  setCustomerBackButtonParams,
}) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  const [attendanceData, setAttendanceData] = useState(null);
  const [selectedStudentIndex, setSelectedStudentIndex] = useState(0);

  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  // sets back button default if not set by origin
  const setDefaultBackButton = () => {
    if (!customerBackButtonParams?.originSet) {
      setCustomerBackButtonParams({
        originSet: false,
        isVisible: true,
        text: "ダッシュボードへ戻る",
        link: "/customer/dashboard/",
      });
    }
  };

  /* fetches student attendance data from the API */
  const fetchAttendanceData = () => {
    instance
      .get("api/dashboard/dashboard/attendance_details_for_customer/")
      .then((response) => {
        if (response) {
          setAttendanceData(response.data.student_attendance);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  /* runs on component mount */
  useEffect(() => {
    setDefaultBackButton();
    fetchAttendanceData();
  }, []);

  /* applies class based on number of students */
  const numberOfStudentsClass = {
    1: "single",
    2: "double",
    3: "triple",
    4: "quadruple",
    5: "too-many",
  };

  const statusClassConverter = {
    2: "unknown",
    3: "present",
    4: "absent",
  };

  // formats the date to Japanese date format
  const dateFormatter = (dateString) => {
    const date = new Date(dateString);
    const daysOfWeek = ["日", "月", "火", "水", "木", "金", "土"];
    return `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, "0")}月${String(date.getDate()).padStart(2, "0")}日（${daysOfWeek[date.getDay()]}）`;
  };

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */
  return (
    <Fragment>
      <div className="attendance-details-page">
        <TopBar
          customerProfileData={customerProfileData}
          setCustomerProfileData={setCustomerProfileData}
          customerBackButtonParams={customerBackButtonParams}
          setCustomerBackButtonParams={setCustomerBackButtonParams}
        />
        <BackButton
          customerBackButtonParams={customerBackButtonParams}
          setCustomerBackButtonParams={setCustomerBackButtonParams}
        />
        <section id="student-attendance-details-section">
          <div className="student-attendance-details-container">
            {attendanceData ? (
              <Fragment>
                <div className="customer-card-content">
                  <div
                    className={`student-tabs ${attendanceData ? numberOfStudentsClass[attendanceData.length] || "" : ""}`}
                  >
                    {attendanceData && attendanceData.length > 0
                      ? attendanceData.map((student, index) => {
                          return (
                            <div
                              key={index}
                              className={`tab${selectedStudentIndex === index ? " selected" : ""}`}
                              onClick={() => setSelectedStudentIndex(index)}
                            >
                              {`${student.last_name_kanji} ${student.first_name_kanji}`}
                            </div>
                          );
                        })
                      : null}
                  </div>
                  <div className="attendance-records-data-container">
                    {attendanceData && attendanceData.length > 0
                      ? attendanceData.map((student, index) => {
                          return (
                            <div
                              key={index}
                              className={`student-attendance-record-data ${
                                selectedStudentIndex === index ? "selected" : ""
                              }`}
                            >
                              {student.attendance_records &&
                              student.attendance_records.length > 0 ? (
                                student.attendance_records.map(
                                  (record, recordIndex) => (
                                    <div
                                      key={recordIndex}
                                      className={`record-container ${statusClassConverter[record.status]}`}
                                    >
                                      <div
                                        className={`status-indictator ${statusClassConverter[record.status]}`}
                                      >
                                        {" "}
                                      </div>
                                      <div className="instructor-name">
                                        {`${
                                          record
                                            .attendance_reverse_relationship[0]
                                            .instructor_last_name
                                        }先生`}
                                      </div>
                                      <div
                                        className="instructor-icon"
                                        style={{
                                          backgroundImage: `url("/img/instructors/${record.attendance_reverse_relationship[0].instructor_icon_stub}")`,
                                        }}
                                      />
                                      <div className="attendance-data-container">
                                        <div className="date">
                                          {dateFormatter(
                                            record
                                              .attendance_reverse_relationship[0]
                                              .date,
                                          )}
                                        </div>
                                        <div className="start-time">
                                          {record.attendance_reverse_relationship[0].start_time.slice(
                                            0,
                                            5,
                                          )}
                                        </div>
                                        <div className="event-name">
                                          {
                                            record
                                              .attendance_reverse_relationship[0]
                                              .linked_class_name
                                          }
                                        </div>
                                      </div>
                                      <div className="note-content-container">
                                        {record.lesson_note ? (
                                          <div className="note-container">
                                            <div className="note-title">
                                              レッスン内容
                                            </div>
                                            <div className="note-content">
                                              {record.lesson_note}
                                            </div>
                                          </div>
                                        ) : null}
                                        {record.homework_note ? (
                                          <div className="note-container">
                                            <div className="note-title">
                                              宿題
                                            </div>
                                            <div className="note-content">
                                              {record.homework_note}
                                            </div>
                                          </div>
                                        ) : null}
                                        {record.student_note ? (
                                          <div className="note-container">
                                            <div className="note-title">
                                              フィードバック
                                            </div>
                                            <div className="note-content">
                                              {record.student_note}
                                            </div>
                                          </div>
                                        ) : null}
                                      </div>
                                    </div>
                                  ),
                                )
                              ) : (
                                <div>No attendance records</div>
                              )}
                            </div>
                          );
                        })
                      : null}
                  </div>
                </div>
              </Fragment>
            ) : (
              <LoadingSpinner />
            )}
          </div>
        </section>
      </div>
    </Fragment>
  );
}

export default StudentAttendanceDetails;
