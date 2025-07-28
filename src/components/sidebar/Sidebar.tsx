"use client";
import { usePathname, useRouter } from "next/navigation";
// import { UserIcon } from "@/features";
import { SidebarLink } from "@/constants";

interface SidebarProps {
  sidebarLinks: SidebarLink[];
}

export function Sidebar({ sidebarLinks }: SidebarProps) {
  const pathName = usePathname();
  const route = useRouter();

  const handleRedirect = (link: string) => {
    route.push(link);
  };

  return (
    <aside className="flex flex-col gap-4 2xl:gap-[1vw] w-full">
      <ul className="flex flex-col gap-4 2xl:gap-[2vw] overflow-scroll sidebar-link-container">
        <h1 className="font-bold text-[1.5rem] 2xl:text-[2vw]">
          Navigation
        </h1>
        {sidebarLinks?.map((link, index) => {
          const isActive = pathName === link?.path;
          return (
            <li
              key={index}
              className={`${
                isActive
                  ? "bg-skyBlue/10 border-l-4 border-skyBlue"
                  : ""
              }`}
            >
              <button
                onClick={() => handleRedirect(link.path)}
                className={`w-full flex items-center gap-4 2xl:gap-[1vw] px-4 py-3 2xl:px-[1vw] 2xl:py-[0.8vw] transition-colors duration-300 ${
                  isActive
                    ? " text-black font-semibold"
                    : "text-gray-700"
                }`}
              >
                <div className="w-[1.5rem] 2xl:w-[2vw] h-[1.5rem] 2xl:h-[2vw]">
                  {isActive ? link.blueIcon : link.hoverIcon}
                </div>
                <span
                  className={`text-[1rem] 2xl:text-[1.5vw] text-gray-700 whitespace-nowrap ${
                    isActive ? "text-skyBlue" : "text-black"
                  }`}
                >
                  {link?.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
