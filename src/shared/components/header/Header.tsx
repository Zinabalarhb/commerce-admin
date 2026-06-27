import HeaderSearch from "./HeaderSearch";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-6">
      <HeaderSearch />
      <HeaderActions />
    </header>
  );
}