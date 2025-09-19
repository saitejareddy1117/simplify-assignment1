import React from "react";
import "./card.css";

const Card = ({ name, email, phone, company, website, address, image }) => {
  return (
    <div className="card">
      <div className="card-left">
        <img src={image} alt={name} className="profile-pic" />
      </div>
      <div className="card-right">
        <h2>{name}</h2>
        <p>
          <strong>Email:</strong> {email}
        </p>
        <p>
          <strong>Phone:</strong> {phone}
        </p>
        <p>
          <strong>Company:</strong> {company}
        </p>
        <p>
          <strong>Website:</strong> {website}
        </p>
        <p>
          <strong>Address:</strong> {address}
        </p>
      </div>
    </div>
  );
};

export default Card;
