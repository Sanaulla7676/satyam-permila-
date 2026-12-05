import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"

export default function NotFound() {
  return (
    <PageShell eyebrow="404" title="Page not found" description="The page you are looking for does not exist.">
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-base">
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full px-8 py-6 text-base">
          <Link href="/designs">Browse Designs</Link>
        </Button>
      </div>
    </PageShell>
  )
}