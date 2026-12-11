import SidebarButton from "./SidebarButton";
import SidebarItem from "./SidebarItem";

export default function Sidebar() {
  return (
    <aside>
      <nav aria-label="Navegación principal">
        <ul>
          <SidebarItem href="/contacts">Contacts</SidebarItem>
          <SidebarItem href="/users">Users</SidebarItem>
        </ul>
      </nav>
      <SidebarButton />
    </aside>
  );
}