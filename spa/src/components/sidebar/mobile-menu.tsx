import { Sheet as SheetUi, SheetContent } from "@/components/ui/sheet";
import { useLayoutState } from "@/states";
import { Menu } from "./_menu";
import { Header } from "./header";
import { Footer } from "./footer";

export function MobileMenu() {
  const [showSheetManMenu, toggleSheetManMenu] = useLayoutState((s) => [
    s.showMobileMenu,
    s.toggleShowMobileMenu,
  ]);
  return (
    <div className="flex md:hidden" onClick={toggleSheetManMenu}>
      <SheetUi key="sheet-man-menu" open={showSheetManMenu}>
        <SheetContent
          className="w-[15rem] px-0 py-0"
          side="left"
          hiddenBtnClose
        >
          <div
            className="flex h-full w-full flex-col gap-2 text-zinc-600"
            onClick={(e) => e.stopPropagation()}
          >
            <Header />
            <div className="mr-2">
              <Menu />
            </div>
            <Footer />
          </div>
        </SheetContent>
      </SheetUi>
    </div>
  );
}
