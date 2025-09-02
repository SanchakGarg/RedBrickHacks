import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex">
        <AppSidebar />
        <SidebarTrigger className="m-0 p-2" />
      </div>

      <main className="flex items-center justify-center min-h-screen w-full">
        {children}
      </main>
    </SidebarProvider>
  )
}
    