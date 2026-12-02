import React, { useState } from "react";
import { Link } from "react-router-dom";
import AdminLogin from "./Admin/AdminLogin";
import UsersLogin from "./Users/UsersLogin";

const LandingPage = () => {
  let [bool, setBool] = useState(true);
  let handleBool = () => {
    setBool(!bool);
  };
  return (
    <>
      <div className="landing-page">
        <div className="container">
          <div className="brand-header">
            <span className="brand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
                <path d="M2 3h3.2l2.4 12a1.8 1.8 0 0 0 1.8 1.4h9.8a1.8 1.8 0 0 0 1.8-1.4L23 7H6.5" stroke="#FF6B00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="10" cy="20.5" r="1.5" fill="#FF6B00"/>
                <circle cx="18.5" cy="20.5" r="1.5" fill="#FF6B00"/>
                <path d="M12.5 9.5l2 2 3.5-3.5" stroke="#FF8C38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="brand-title">
              SUPER<span>CART</span>
            </span>
          </div>

          <div className="btnbox">
            <button onClick={handleBool} className={bool ? "left" : "right"}>
              {bool ? "Admin" : "Users"}
            </button>
          </div>

          <div className="formbox">
            <h2>{bool ? "Admin Login" : "Users Login"}</h2>
            {/* <div> */}
              {bool ? <AdminLogin/> : <UsersLogin/>}
            {/* </div> */}
          </div>

          <div className="forgetten-pasw">
            <Link to="/forgot-password">
            Forgotten Password ?
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingPage;
