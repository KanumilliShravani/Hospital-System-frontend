import { useNavigate } from "react-router-dom";

import "./index.css";

const Unauthorised = () => {
  const navigate = useNavigate();

  const ClickHome = () => {
    navigate("/");
  };

  return (
    <div className="unauthorised-container">
      <h1 className="page-heading">Oops!! Unauthorized</h1>
      <p>
        You are not authorised to access this page. Go back to home page by
        clicking below.
      </p>
      <button className="home-btn" onClick={ClickHome}>
        Go Home
      </button>
    </div>
  );
};

export default Unauthorised;
