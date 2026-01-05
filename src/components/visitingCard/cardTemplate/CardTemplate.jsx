import React from "react";
import "./CardTemplate.css";
export default function CardTemplate(props) {
  return (
    <div className="card-template">
        <h3>Google Employees ID Card</h3>
        {/* <hr style={{"color": "black"}}/> */}
      <div className="card-container">
        <div className="photo">
          <img src={props.imageUrl} alt="" />
        </div>
        <div className="card-details">
            {props.children}
          <ul>
            <li>UserName: {props.username}</li>
            <li>Email: {props.email}</li>
            <li>Phone Number: {props.phoneNumber}</li>
            <li>Address: {props.address}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
