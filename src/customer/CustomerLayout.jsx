import { Outlet } from "react-router-dom";
import TopBar from "./dashboard/TopBar";

function CustomerLayout({ customerProfileData, setCustomerProfileData }) {
  return (
    <>
      <TopBar
        customerProfileData={customerProfileData}
        setCustomerProfileData={setCustomerProfileData}
      />
      <Outlet />
    </>
  );
}

export default CustomerLayout;
