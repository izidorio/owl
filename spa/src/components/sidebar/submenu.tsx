import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useAuth } from "@/states";
import { useId } from "react";
import { IconType } from "react-icons";
import { intersection } from "lodash";

interface SubmenuProps {
  title: string;
  children: React.ReactNode;
  icon: IconType;
  can?: Array<string>;
}

export const Submenu = ({ can, icon: Icon, title, children }: SubmenuProps) => {
  const id = useId();
  const [user] = useAuth((s) => [s.user]);

  if (can && can?.length > 0) {
    can.push("admin");
  }

  if (!can || intersection(can, user?.acl).length > 0) {
    return (
      <Accordion type="single" collapsible>
        <AccordionItem value={id} className="w-full border-none px-2 rounded-md">
          <AccordionTrigger className="w-full py-1.5 px-2.5 rounded-md hover:bg-zinc-100 hover:text-zinc-900">
            <div className="flex items-center gap-2 font-normal text-md">
              <Icon /> {title}
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col ml-4 pl-3 py-1 border-l border-l-zinc-200">
              {children}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }

  return null;
};
