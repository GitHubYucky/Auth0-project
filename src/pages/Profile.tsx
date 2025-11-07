import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { UserProfileAvatar } from "../components/user/UserProfileAvatar.tsx";

const Profile = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated || !user) {
    return <div>ログインしてください。</div>;
  }

  return (
    <div>
      <h1>Profile</h1>
      <UserProfileAvatar style={{ width: "50px" }} />

      <h2>name</h2>
      <div>{user.name}</div>

      <h2>nickname</h2>
      <div>{user.nickname}</div>

      <h2>picture</h2>
      <img src={user.picture} alt={user.name} width="50" />

      <h2>email</h2>
      <div>{user.email}</div>
    </div>
  );
};

export default Profile;
