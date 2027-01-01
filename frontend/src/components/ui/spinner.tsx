import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Lädt"
      className={cn("size-5 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
