import { useState } from "react";
import withAuthorization from "./components/HOC/withAuthorization";
import AdminPanel from "./components/AdminPanel";
import AccessDenied from "./components/AccessDenied";

export const allowedRoles = ["admin", "user"];
const userWithoutAccess = { roles: [""] };

const AdminPanelWithAuth = withAuthorization(AdminPanel, ["admin"]);

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <AdminPanelWithAuth currentUser={userWithoutAccess} />
    </div>
  );
}
