import { useState } from 'react'
import { DIALOGUES, type Dialogue } from '../data/dialogues'
import Recorder from '../components/speak/Recorder'
import Card from '../components/shared/Card'

export default function SpeakPage() {
  const [d, setD] = useState<Dialogue>(DIALOGUES[0])

  const play = (text: string) => {
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-US'; u.rate = 0.85
    speechSynthesis.speak(u)
  }

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <p className="text-[11px] font-medium tracking-widest uppercase text-text-tertiary mb-2">Speaking</p>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Pronunciation</h1>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1 space-y-2">
          {DIALOGUES.map((item) => (
            <button key={item.id} onClick={() => setD(item)}
              className={`w-full text-left px-4 py-3 rounded-lg text-[13px] font-medium transition-all cursor-pointer
                ${d.id === item.id ? 'bg-surface-elevated text-text-primary border border-border' : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-hover'}`}>
              <p className="text-[13px]">{item.title}</p>
              <p className="text-[11px] text-text-tertiary mt-0.5">{item.scene}</p>
            </button>
          ))}
          <Card className="p-4 mt-4">
            <p className="text-[12px] font-semibold text-text-primary mb-2">Recorder</p>
            <p className="text-[11px] text-text-tertiary mb-3">Tap a line to hear it, then record yourself</p>
            <Recorder onRecordingComplete={() => {}} />
          </Card>
        </div>

        <div className="col-span-2">
          <Card className="p-6">
            <p className="text-[11px] font-medium text-text-tertiary uppercase tracking-wider mb-4">{d.scene}</p>
            <div className="space-y-4">
              {d.lines.map((line, idx) => (
                <div key={idx} className={`flex gap-3 ${line.speaker === 'B' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                    style={{ background: line.speaker === 'A' ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)', color: line.speaker === 'A' ? '#FAFAFA' : 'var(--color-text-secondary)' }}>
                    {line.speaker}
                  </div>
                  <div className={`flex-1 max-w-[75%] ${line.speaker === 'B' ? 'text-right' : ''}`}>
                    <div className="rounded-xl p-3 mb-1"
                      style={{ background: line.speaker === 'A' ? 'var(--color-accent-subtle)' : 'rgba(255,255,255,0.03)' }}>
                      <p className="text-[13px] text-text-primary leading-relaxed">{line.text}</p>
                      <p className="text-[11px] text-text-tertiary mt-1">{line.textCn}</p>
                    </div>
                    <button onClick={() => play(line.text)}
                      className="text-[10px] text-text-tertiary hover:text-accent transition-colors cursor-pointer">
                      Play
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
