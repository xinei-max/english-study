import { useState, useRef, useCallback } from 'react'

interface RecorderProps { onRecordingComplete: (blob: Blob) => void }

export default function Recorder({ onRecordingComplete }: RecorderProps) {
  const [recording, setRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const mr = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      mr.current = recorder; chunks.current = []
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.current.push(e.data) }
      recorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: 'audio/webm' })
        setAudioUrl(URL.createObjectURL(blob))
        onRecordingComplete(blob)
        stream.getTracks().forEach((t) => t.stop())
      }
      recorder.start(); setRecording(true); setAudioUrl(null)
    } catch { alert('Cannot access microphone. Check browser permissions.') }
  }, [onRecordingComplete])

  const stop = () => { mr.current?.stop(); setRecording(false) }

  return (
    <div className="flex flex-col gap-3">
      <button onClick={recording ? stop : start}
        className={`btn text-[12px] py-2 px-4 w-full cursor-pointer ${recording ? 'text-danger bg-danger-subtle animate-pulse' : 'btn-secondary'}`}>
        {recording ? 'Stop recording' : 'Start recording'}
      </button>
      {audioUrl && !recording && (
        <audio src={audioUrl} controls className="w-full h-8" />
      )}
    </div>
  )
}
