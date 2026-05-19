interface SidebarProps {
  children: React.ReactNode
}

export default function Sidebar({ children }: SidebarProps) {
  return (
    <aside className="w-55 bg-surface border-r border-divider p-4 shrink-0 overflow-y-auto hidden lg:block">
      {children}
    </aside>
  )
}
