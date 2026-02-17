import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

export default function DashboardLayout({children}:{children:React.ReactNode}){
    return (
        <div className="min-h-screen flex bg-accent/20">
             <DashboardSidebar />
              <main id="main" className="flex-1 p-8">
                    {children}
              </main>
        </div>
    )
}