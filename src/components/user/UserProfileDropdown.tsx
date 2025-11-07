import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { NavDropdown, Dropdown } from "react-bootstrap";
import { UserProfileAvatar } from "./UserProfileAvatar.tsx";

const UserProfileDropdown = (props: any) => {
  const { user, isAuthenticated, logout } = useAuth0();
  if (!isAuthenticated || !user) {
    return null;
  }
  return (
    <NavDropdown
      align="end"
      title={<UserProfileAvatar {...props} />}
      id="basic-nav-dropdown"
    >
      <Dropdown.Header>
        <div>{user.name}</div>
        <div>Japan</div>
      </Dropdown.Header>
      <NavDropdown.Divider />
      <NavDropdown.Item href="#/action-2">Another action</NavDropdown.Item>
      <NavDropdown.Item href="#/action-3">Something else</NavDropdown.Item>
      <NavDropdown.Divider />
      <NavDropdown.Item
        onClick={() => {
          logout({ logoutParams: { returnTo: window.location.origin } });
        }}
      >
        → Logout
      </NavDropdown.Item>
    </NavDropdown>
  );
};
export default UserProfileDropdown;
