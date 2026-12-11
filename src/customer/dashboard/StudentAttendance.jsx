import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  Fragment,
} from "react";
// AXIOS
import instance from "../../axios/axios_authenticated";
// COMPONENTS
import LoadingSpinner from "./LoadingSpinner";
// CSS
import "./StudentAttendance.scss";
// REACT ROUTER
import { Link } from "react-router-dom";

function StudentAttendance({ customerLastNameKanji, setBackButtonParams }) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  const [attendanceData, setAttendanceData] = useState(null);
  const [selectedStudentIndex, setSelectedStudentIndex] = useState(0);

  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  /* fetches student attendance data from the API */
  const fetchAttendanceData = () => {
    instance
      .get("api/dashboard/dashboard/attendance_for_customer/")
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

  // converts date string to Japanese formatted date
  const formatDate = (dateString) => {
    const date = new Date(dateString);

    const dayOfWeekJapanese = {
      0: "日曜日",
      1: "月曜日",
      2: "火曜日",
      3: "水曜日",
      4: "木曜日",
      5: "金曜日",
      6: "土曜日",
    };

    const formattedDate = `${String(date.getMonth() + 1)}/${String(date.getDate())}`;

    return { date: formattedDate, day: dayOfWeekJapanese[date.getDay()] };
  };

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */

  return (
    <section id="student-attendance-section">
      <div className="student-attendance-container customer-card">
        <div className="student-attendance-header">
          <div className="customer-card-title">出欠履歴</div>
          <Link
            to="/customer/dashboard/student_attendance_details"
            state={{ customerLastNameKanji }}
            className="details-button"
            onClick={() =>
              setBackButtonParams({
                isVisible: true,
                text: "ダッシュボードへ戻る",
                link: "/customer/dashboard/",
              })
            }
          >
            明細を見る
          </Link>
        </div>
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
                                  <div className="indicator-symbol">
                                    <span className="attendance-tooltip">
                                      <div className="tooltip-start-time">
                                        {record.attendance_reverse_relationship[0].start_time.slice(
                                          0,
                                          5,
                                        )}
                                      </div>
                                      <div className="tooltip-day">
                                        {
                                          formatDate(
                                            record
                                              .attendance_reverse_relationship[0]
                                              .date,
                                          ).day
                                        }
                                      </div>

                                      <div className="tooltip-instructor">
                                        {`${
                                          record
                                            .attendance_reverse_relationship[0]
                                            .instructor_last_name
                                        }先生`}
                                      </div>
                                    </span>
                                  </div>
                                  <div className="event-date">
                                    {
                                      formatDate(
                                        record
                                          .attendance_reverse_relationship[0]
                                          .date,
                                      ).date
                                    }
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
            <div className="attendance-records-key-container">
              <div className="status-indicator present"></div>
              <div className="key-text">出席</div>
              <div className="status-indicator absent"></div>
              <div className="key-text">欠席</div>
            </div>
          </Fragment>
        ) : (
          <LoadingSpinner />
        )}
      </div>
    </section>
  );
}

export default StudentAttendance;
