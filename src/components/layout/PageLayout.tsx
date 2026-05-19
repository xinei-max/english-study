import TopNav from './TopNav'

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full flex flex-col noise">
      <TopNav />
      <main className="flex-1 overflow-y-auto" style={{ background: 'var(--color-bg-page)' }}>
        <div className="max-w-[1280px] mx-auto px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
