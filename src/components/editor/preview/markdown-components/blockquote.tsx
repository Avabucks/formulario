export const BlockquoteComponent = ({ children }: any) => (
  <blockquote className="my-6 pl-5 pr-4 py-3 bg-muted/40 border-l-4 border-primary rounded-r-lg text-muted-foreground [&>div>*:last-child]:mb-0">
    <div className="not-italic text-foreground/95">{children}</div>
  </blockquote>
);
