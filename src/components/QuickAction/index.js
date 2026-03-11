import { useNavigate } from "react-router-dom";

import "./index.css";

export default function QuickAction({ label, to }) {
  const navigate = useNavigate();
  return (
    <button className="action-btn" onClick={() => navigate(to)}>
      {label}
    </button>
  );
}
