import { useState } from 'react'

const DICT: Record<string, string> = {
  'artificial intelligence': '人工智能', 'machine learning': '机器学习', 'algorithm': '算法',
  'sustainable': '可持续的', 'renewable energy': '可再生能源', 'carbon emission': '碳排放',
  'global warming': '全球变暖', 'biodiversity': '生物多样性', 'innovation': '创新',
  'infrastructure': '基础设施', 'democracy': '民主', 'globalization': '全球化',
  'pandemic': '大流行病', 'vaccine': '疫苗', 'entrepreneur': '企业家',
  'curriculum': '课程', 'philosophy': '哲学', 'psychology': '心理学',
  'economics': '经济学', 'environment': '环境',
}

export default function Translator() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [dir, setDir] = useState<'en2cn' | 'cn2en'>('en2cn')

  const translate = () => {
    if (!input.trim()) return
    if (dir === 'en2cn') {
      let r = input
      Object.entries(DICT).sort((a, b) => b[0].length - a[0].length).forEach(([en, cn]) => {
        r = r.replace(new RegExp(en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), cn)
      })
      setOutput(r)
    } else {
      let r = input
      Object.entries(DICT).sort((a, b) => b[1].length - a[1].length).forEach(([en, cn]) => {
        r = r.replace(new RegExp(cn, 'g'), en)
      })
      setOutput(r)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-1">
        {[
          { k: 'en2cn' as const, l: 'EN → 中' },
          { k: 'cn2en' as const, l: '中 → EN' },
        ].map((d) => (
          <button key={d.k} onClick={() => { setDir(d.k); setOutput('') }}
            className={`px-4 py-1.5 rounded-md text-[12px] font-medium transition-all cursor-pointer
              ${dir === d.k ? 'text-text-primary bg-surface-elevated border border-border' : 'text-text-tertiary hover:text-text-secondary'}`}>
            {d.l}
          </button>
        ))}
      </div>
      <textarea value={input} onChange={(e) => setInput(e.target.value)}
        placeholder={dir === 'en2cn' ? 'Enter English text...' : '输入中文文本...'}
        rows={5} className="input-dark w-full resize-none" />
      <button onClick={translate} className="btn btn-primary w-full py-2.5 text-[13px]">Translate</button>
      {output && (
        <div className="card-dark p-4">
          <p className="text-[10px] text-text-tertiary uppercase tracking-wider mb-2">Result</p>
          <p className="text-[13px] text-text-primary leading-relaxed whitespace-pre-wrap">{output}</p>
        </div>
      )}
    </div>
  )
}
