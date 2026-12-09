import { cn } from "@/src/lib/utils";

// remark-gfm marks task lists with these classes
export const UlComponent = ({ children, className }: any) => (
  <ul
    className={cn(
      "space-y-2.5 mb-5 text-foreground/80 [&_ul]:mb-0 [&_ol]:mb-0 [&_ul]:mt-2.5 [&_ol]:mt-2.5",
      className?.includes("contains-task-list")
        ? "list-none pl-8"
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
      // loose lists (blank lines between items) wrap content in <p>: drop its mb-5, space children evenly
      "leading-relaxed text-[15px] md:text-[16px] text-foreground/90 [&>p]:mb-0 [&>*+*]:mt-2.5",
      className?.includes("task-list-item") &&
        "relative [&>input]:absolute [&>input]:-left-6 [&>input]:top-[0.45em] [&>input]:size-4 [&>input]:cursor-pointer [&>input]:accent-primary",
    )}
  >
    {children}
  </li>
);

// remark-gfm renders task checkboxes disabled; the click is handled by the preview
export const InputComponent = ({ checked, type }: any) =>
  type === "checkbox" ? (
    <input type="checkbox" checked={!!checked} onChange={() => {}} />
  ) : null;
