import React from "react";

export default function AvailabilityPanel(props) {
  return (
    <div className="availability-panel">
      <h2>Availability Status</h2>

      <p>Status: {props.status}</p>
<br />
      <button onClick={props.changeStatus}>
        Change Status
      </button>
    </div>
  );
}