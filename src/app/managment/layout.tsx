
import { EmployerSidebar, View } from "@/components/common/employer-sidebar";


export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <EmployerSidebar  />
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  )
}
