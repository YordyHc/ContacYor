import AdminPageHeader from "../components/AdminPageHeader";
import ContactsList from "./components/ContactsList";

export default function ContactsPage() {
  return (
    <>
      <AdminPageHeader title="Contactos" />
      <ContactsList />
    </>
  );
}