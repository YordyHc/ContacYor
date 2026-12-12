import AdminPageHeader from "../components/AdminPageHeader";
import UsersList from "./components/UsersList";

export default function UsersPage() {
  return (
    <>
      <AdminPageHeader title="Usuarios" />
      <UsersList />
    </>
  );
}