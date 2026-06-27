import SidebarHeader from "@/shared/components/sidebar/SidebarHeader";
import SidebarNav from "@/shared/components/sidebar/SidebarNav";

export default function Sidebar() {
  return (
    <aside className="flex h-screen   flex-col border-r bg-background" style={{ width: "var(--sidebar-width)" }}>
      <SidebarHeader />

      <div className="flex-1 overflow-y-auto">
        <SidebarNav />
      </div>
    </aside>
  );
}