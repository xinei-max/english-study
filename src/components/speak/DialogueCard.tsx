import { useState } from 'react'
import type { Dialogue, DialogueLine } from '../../data/dialogues'

interface DialogueCardProps {
  dialogue: Dialogue
}

function LineItem({ line, onPlay }: { line: DialogueLine; onPlay: (text: string) => void }) {
  const isSpeakerA = line.speaker === 'A'

  return (
    <div className={`flex gap-3 ${isSpeakerA ? '' : 'flex-row-reverse'}`}>
      <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white
        ${isSpeakerA ? 'bg-primary' : 'bg-accent'}`}>
        {line.speaker}
      </div>
      <div className={`flex-1 max-w-[80%] ${isSpeakerA ? '' : 'text-right'}`}>
        <div className={`rounded-lg p-3 mb-1
          ${isSpeakerA ? 'bg-primary-soft rounded-tl-none' : 'bg-accent-soft rounded-tr-none'}`}>
          <p className="text-sm text-foreground leading-relaxed">{line.text}</p>
          <p className="text-xs text-muted mt-1">{line.textCn}</p>
        </div>
        <button
          onClick={() => onPlay(line.text)}
          className="text-xs text-primary hover:text-primary-deep cursor-pointer transition-colors"
        >
          播放发音 ▶
        </button>
      </div>
    </div>
  )
}

interface DialogueCardComponentProps {
  dialogue: Dialogue
}

export default function DialogueCardComponent({ dialogue }: DialogueCardComponentProps) {
  const [activeLine, setActiveLine] = useState<number | null>(null)

  const playText = (text: string) => {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div>
      <div className="text-center mb-4">
        <p className="text-xs text-accent font-medium">{dialogue.scene}</p>
      </div>

      <div className="space-y-4">
        {dialogue.lines.map((line, idx) => (
          <div
            key={idx}
            onClick={() => setActiveLine(idx)}
            className={`transition-opacity ${activeLine !== null && activeLine !== idx ? 'opacity-40' : ''}`}
          >
            <LineItem line={line} onPlay={playText} />
          </div>
        ))}
      </div>
    </div>
  )
}
