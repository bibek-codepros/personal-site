import { cn } from "@/lib/utils";

type EmptyStateProps = {
  message: string;
  /** "h1" when the message is the page's only heading. Looks the same. */
  as?: "p" | "h1";
  className?: string;
};

/** Never "No data." Every empty state gets thoughtful, human language. */
export function EmptyState({ message, as: Tag = "p", className }: EmptyStateProps) {
  return (
    <Tag className={cn("font-heading text-xl text-muted-foreground italic", className)}>
      {message}
    </Tag>
  );
}
