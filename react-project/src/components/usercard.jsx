import React from "react";
import mahakal from "../assets/components/mahakal.jpg";

const UserCard = () => {
  return (
    <div className="user-container">
      <p id="user-name">Ramjee Upadhyay</p>
      <img id="user-img" src={mahakal} alt="Mahakal" />
      <p id="user-desc">Description of Mahakal</p>
    </div>
  );
};

export default UserCard;
