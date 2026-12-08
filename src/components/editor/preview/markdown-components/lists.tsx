import { cn } from "@/src/lib/utils";

// remark-gfm marks task lists with these classes
export const UlComponent = ({ children, className }: any) => (
  <ul
    className={cn(
      "space-y-2.5 mb-5 text-foreground/80 [&_ul]:mb-0 [&_ol]:mb-0 [&_ul]:mt-2.5 [&_ol]:mt-2.5",
      className?.includes("contains-task-list")
        ? "list-none pl-2"
        : "list-disc pl-8",
    )}
  >
    {children}
  </ul>
);

export const OlComponent = ({ children }: any) => (
  <ol className="list-decimal pl-8 space-y-2.5 mb-5 text-foreground/80 [&_ul]:mb-0 [&_ol]:mb-0 [&_ul]:mt-2.5 [&_ol]:mt-2.5">
    {children}
  </ol>
);

export const LiComponent = ({ children, className }: any) => (
  <li
    className={cn(
      "leading-relaxed text-[15px] md:text-[16px] text-foreground/90",
      className?.includes("task-list-item") &&
        "[&>input]:mr-2 [&>input]:size-4 [&>input]:align-[-0.15em] [&>input]:accent-primary",
    )}
  >
    {children}
  </li>
);
