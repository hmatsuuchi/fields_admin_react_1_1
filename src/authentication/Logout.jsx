import { useEffect } from "react";
import instance from "../axios/axios_authenticated";
// React Router
import { Link } from "react-router-dom";
// CSS
import "./Logout.scss";

function Logout({
  setIsAuth,
  setIsStaff,
  setIsCustomer,
  setIsDisplay,
  csrfToken,
}) {
  /* ------------------------------------------- */
  /* ------------------ STATE ------------------ */
  /* ------------------------------------------- */

  /* ----------------------------------------------- */
  /* ------------------ FUNCTIONS ------------------ */
  /* ----------------------------------------------- */

  // logout user on component mount
  useEffect(() => {
    const logoutUser = async () => {
      try {
        await instance
          .post("/api/logout/", {}, { headers: { "X-CSRFToken": csrfToken } })
          .then((response) => {
            // clear local storage
            localStorage.clear();

            // sets auth, staff, customer, and display to null
            setIsAuth(false);
            setIsStaff(null);
            setIsCustomer(null);
            setIsDisplay(null);
          });
      } catch (error) {
        console.error("logout error: ", error);
      }
    };

    // calls logout function
    logoutUser();
  }, [setIsAuth, setIsStaff, setIsCustomer, setIsDisplay, csrfToken]);

  /* ---------------------------------------- */
  /* -----------------  JSX ----------------- */
  /* ---------------------------------------- */

  return (
    <section id="logout-section">
      <div className="logout-container">
        <div className="logout-message">ログアウトしました</div>
        <Link className="login-link" to="/login/">
          戻る
        </Link>
      </div>
    </section>
  );
}

export default Logout;
