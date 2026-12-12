import AdminPageHeader from "../components/AdminPageHeader";
import TrashContactsList from "./components/TrashContactsList";

export const instant = false;

export default function ContactTrashPage() {
  return (
    <>
      <AdminPageHeader title="Papelera" />
      <p className="mb-5 text-sm text-slate-600">
        Aquí puedes restaurar contactos inactivos o eliminarlos definitivamente.
      </p>
      <TrashContactsList />
    </>
  );
}
