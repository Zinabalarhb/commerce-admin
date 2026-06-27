import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Notifications from "./Notifications";
import UserMenu from "./UserMenu";

export default function HeaderActions() {
  return (
    <div className="flex items-center gap-2">
      <LanguageSwitcher />
      <ThemeToggle />
      <Notifications />
      <UserMenu />
    </div>
  );
}