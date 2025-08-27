import React from "react";
import { User } from "../menu/page";

interface SideBarProps {
  user: User;
}

const SideBar = ({ user }: SideBarProps) => {
  return (
    <div>
      <div>{user.name}</div>
      <div>is user valid : {user.isValid}</div>
    </div>
  );
};

export default SideBar;
