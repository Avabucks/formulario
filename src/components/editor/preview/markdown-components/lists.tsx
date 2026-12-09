import { cn } from "@/src/lib/utils";

// Spacing and markers live in styles/editor.css
// remark-gfm marks task lists with these classes
export const UlComponent = ({ children, className }: any) => (
  <ul
    className={
      className?.includes("contains-task-list") ? "list-none!" : undefined
    }
  >
    {children}
  </ul>
);

export const OlComponent = ({ children, start }: any) => (
  <ol start={start}>{children}</ol>
);

export const LiComponent = ({ children, className }: any) => (
  <li
    className={cn(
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
