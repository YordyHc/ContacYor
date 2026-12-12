import AdminPageHeader from "../../components/AdminPageHeader";
import TrashContactsList from "../components/TrashContactsList";

export default function ContactTrashPage() {
  return (
    <>
      <AdminPageHeader title="Papelera" />
      <p className="mb-5 text-sm text-slate-600">
        Inactive contacts can be restored or permanently deleted here.
      </p>
      <TrashContactsList />
    </>
  );
}
