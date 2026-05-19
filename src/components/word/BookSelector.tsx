import { BOOKS } from '../../data/cet4-words'

interface BookSelectorProps { selectedBook: string; onSelect: (id: string) => void }

const colors: Record<string, string> = { cet4: '#6C6AF0', cet6: '#22C55E', ky: '#F59E0B', ielts: '#3B82F6', toefl: '#EF4444' }

export default function BookSelector({ selectedBook, onSelect }: BookSelectorProps) {
  return (
    <div className="flex gap-1.5">
      {BOOKS.map((b) => {
        const active = selectedBook === b.id
        return (
          <button key={b.id} onClick={() => onSelect(b.id)}
            className="px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-150 cursor-pointer"
            style={active
              ? { background: colors[b.id], color: '#FAFAFA' }
              : { color: 'var(--color-text-tertiary)', border: '1px solid transparent' }
            }>
            {b.name}
          </button>
        )
      })}
    </div>
  )
}
