import React from "react";
import { User } from "../menu/page";

interface ProfileProps {
  user: User;
}

const Profile = ({ user }: ProfileProps) => {
  return <div>{user.name}</div>;
};

export default Profile;
