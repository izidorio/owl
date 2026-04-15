import { Footer } from "./footer";
import { Header } from "./header";
import { Menu } from "./_menu";
import { MobileMenu } from "./mobile-menu";

export function SideBar() {
  return (
    <div className="hidden md:flex flex-col md:border-r border-zinc-100">
      <MobileMenu />
      <aside className="hidden md:flex flex-col h-full">
        <Header />
        <div className="pr-2">
          <Menu />
        </div>
        <Footer />
      </aside>
    </div>
  );
}
