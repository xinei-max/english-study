export interface SentenceItem {
  id: string
  sentence: string
  translation: string
  level: 'easy' | 'medium' | 'hard'
  source: string
  analysis: SentencePart[]
}

export interface SentencePart {
  text: string
  role: string
  roleCn: string
  color: string
}

export const SENTENCES: SentenceItem[] = [
  {
    id: 'sen-1',
    sentence: 'The rapid advancement of artificial intelligence has fundamentally transformed the way businesses operate in the modern economy.',
    translation: '人工智能的快速发展从根本上改变了现代经济中企业的运作方式。',
    level: 'medium',
    source: '科技评论',
    analysis: [
      { text: 'The rapid advancement of artificial intelligence', role: 'Subject', roleCn: '主语', color: '#3B6B9E' },
      { text: 'has fundamentally transformed', role: 'Predicate', roleCn: '谓语（现在完成时）', color: '#D4914A' },
      { text: 'the way', role: 'Object', roleCn: '宾语', color: '#52A87C' },
      { text: 'businesses operate in the modern economy', role: 'Attributive Clause', roleCn: '定语从句（修饰 the way）', color: '#5BAFB5' },
    ],
  },
  {
    id: 'sen-2',
    sentence: 'Although the initial cost of renewable energy systems is relatively high, the long-term benefits, including reduced carbon emissions and lower operating costs, make them a worthwhile investment.',
    translation: '尽管可再生能源系统的初始成本相对较高，但包括减少碳排放和降低运营成本在内的长期利益，使其成为值得的投资。',
    level: 'hard',
    source: '经济学人',
    analysis: [
      { text: 'Although the initial cost of renewable energy systems is relatively high', role: 'Adverbial Clause (Concession)', roleCn: '让步状语从句', color: '#D4914A' },
      { text: 'the long-term benefits', role: 'Subject', roleCn: '主语', color: '#3B6B9E' },
      { text: 'including reduced carbon emissions and lower operating costs', role: 'Parenthesis', roleCn: '插入语（补充说明）', color: '#5BAFB5' },
      { text: 'make', role: 'Predicate', roleCn: '谓语', color: '#D4914A' },
      { text: 'them', role: 'Object', roleCn: '宾语', color: '#52A87C' },
      { text: 'a worthwhile investment', role: 'Object Complement', roleCn: '宾语补足语', color: '#7F8C9B' },
    ],
  },
  {
    id: 'sen-3',
    sentence: 'What makes this discovery particularly significant is that it challenges our fundamental understanding of how memory works in the human brain.',
    translation: '这项发现之所以特别重要，是因为它挑战了我们对人类大脑记忆工作原理的基本理解。',
    level: 'hard',
    source: '科学美国人',
    analysis: [
      { text: 'What makes this discovery particularly significant', role: 'Subject Clause', roleCn: '主语从句', color: '#3B6B9E' },
      { text: 'is', role: 'Link Verb', roleCn: '系动词', color: '#D4914A' },
      { text: 'that it challenges our fundamental understanding', role: 'Predicative Clause', roleCn: '表语从句', color: '#52A87C' },
      { text: 'of how memory works in the human brain', role: 'Attributive (Prepositional Phrase)', roleCn: '介词短语作定语', color: '#5BAFB5' },
    ],
  },
  {
    id: 'sen-4',
    sentence: 'The professor, who had spent decades researching climate patterns, argued that the recent extreme weather events were directly linked to human activities.',
    translation: '那位花了数十年研究气候模式的教授认为，最近的极端天气事件与人类活动直接相关。',
    level: 'medium',
    source: '学术论文',
    analysis: [
      { text: 'The professor', role: 'Subject', roleCn: '主语', color: '#3B6B9E' },
      { text: 'who had spent decades researching climate patterns', role: 'Non-restrictive Attributive Clause', roleCn: '非限制性定语从句', color: '#5BAFB5' },
      { text: 'argued', role: 'Predicate', roleCn: '谓语', color: '#D4914A' },
      { text: 'that the recent extreme weather events were directly linked to human activities', role: 'Object Clause', roleCn: '宾语从句', color: '#52A87C' },
    ],
  },
  {
    id: 'sen-5',
    sentence: 'It was not until I started learning a second language that I truly understood the complexity and beauty of human communication.',
    translation: '直到我开始学习第二语言，我才真正理解人类交流的复杂性和美妙之处。',
    level: 'medium',
    source: '语言学习',
    analysis: [
      { text: 'It was not until I started learning a second language', role: 'Emphatic Structure', roleCn: '强调结构 (It was not until...)', color: '#3B6B9E' },
      { text: 'that I truly understood', role: 'Main Clause', roleCn: '主句', color: '#D4914A' },
      { text: 'the complexity and beauty of human communication', role: 'Object', roleCn: '宾语', color: '#52A87C' },
    ],
  },
  {
    id: 'sen-6',
    sentence: 'Whether we can achieve sustainable development depends largely on our willingness to adopt new technologies and change our consumption habits.',
    translation: '我们能否实现可持续发展，很大程度上取决于我们是否愿意采用新技术和改变消费习惯。',
    level: 'medium',
    source: '环境报告',
    analysis: [
      { text: 'Whether we can achieve sustainable development', role: 'Subject Clause', roleCn: '主语从句', color: '#3B6B9E' },
      { text: 'depends largely on', role: 'Predicate', roleCn: '谓语', color: '#D4914A' },
      { text: 'our willingness to adopt new technologies and change our consumption habits', role: 'Object', roleCn: '宾语', color: '#52A87C' },
    ],
  },
]
