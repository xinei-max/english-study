export interface ListeningItem {
  id: string
  title: string
  transcript: string
  transcriptCn: string
  audioText: string // Web Speech API 朗读用
  questions: ListeningQuestion[]
}

export interface ListeningQuestion {
  id: string
  type: 'choice' | 'blank'
  question: string
  options?: string[]
  answer: string
  explanation: string
}

export const LISTENING_DATA: ListeningItem[] = [
  {
    id: 'listen-1',
    title: 'Daily Conversation — Ordering Coffee',
    transcript: `A: Good morning! What can I get for you today?
B: Hi, I'd like a medium latte with oat milk, please.
A: Sure. Would you like anything else with that?
B: Yes, a blueberry muffin as well.
A: Great. That'll be $8.50. Cash or card?
B: Card, please.`,
    transcriptCn: `A：早上好！今天想要点什么？
B：你好，我要一杯中杯拿铁，加燕麦奶。
A：好的，还需要别的吗？
B：再来一个蓝莓松饼。
A：好的，一共8.5美元。现金还是刷卡？
B：刷卡。`,
    audioText: `Good morning! What can I get for you today? Hi, I'd like a medium latte with oat milk, please. Sure. Would you like anything else with that? Yes, a blueberry muffin as well. Great. That'll be eight fifty. Cash or card? Card, please.`,
    questions: [
      {
        id: 'l1q1',
        type: 'choice',
        question: 'What did the customer order to drink?',
        options: ['A small latte', 'A medium latte with oat milk', 'A cappuccino', 'A hot chocolate'],
        answer: 'A medium latte with oat milk',
        explanation: '顾客说 "a medium latte with oat milk"，即中杯拿铁加燕麦奶。',
      },
      {
        id: 'l1q2',
        type: 'choice',
        question: 'How much was the total?',
        options: ['$5.50', '$7.00', '$8.50', '$10.00'],
        answer: '$8.50',
        explanation: '服务员说 "That\'ll be $8.50"，总价为8.5美元。',
      },
      {
        id: 'l1q3',
        type: 'blank',
        question: 'The customer paid by ____.',
        answer: 'card',
        explanation: '顾客回答 "Card, please"，表示用银行卡支付。',
      },
    ],
  },
  {
    id: 'listen-2',
    title: 'Short Talk — Climate Change',
    transcript: `Climate change is one of the most pressing issues of our time. Scientists have observed that global temperatures have risen by about 1.1 degrees Celsius since the Industrial Revolution. This warming is primarily caused by human activities, especially the burning of fossil fuels which releases greenhouse gases into the atmosphere. The effects include rising sea levels, more frequent extreme weather events, and disruptions to ecosystems worldwide. Experts say that urgent action is needed to reduce carbon emissions and transition to renewable energy sources.`,
    transcriptCn: `气候变化是当今最紧迫的问题之一。科学家观察到，自工业革命以来，全球气温已上升约1.1摄氏度。这种变暖主要由人类活动引起，尤其是燃烧化石燃料，向大气中释放温室气体。其影响包括海平面上升、更频繁的极端天气事件以及全球生态系统的破坏。专家表示，需要采取紧急行动减少碳排放，向可再生能源转型。`,
    audioText: `Climate change is one of the most pressing issues of our time. Scientists have observed that global temperatures have risen by about 1.1 degrees Celsius since the Industrial Revolution. This warming is primarily caused by human activities, especially the burning of fossil fuels which releases greenhouse gases into the atmosphere.`,
    questions: [
      {
        id: 'l2q1',
        type: 'choice',
        question: 'How much have global temperatures risen since the Industrial Revolution?',
        options: ['0.5°C', '1.1°C', '2.0°C', '3.5°C'],
        answer: '1.1°C',
        explanation: '文中明确提到 "global temperatures have risen by about 1.1 degrees Celsius"。',
      },
      {
        id: 'l2q2',
        type: 'choice',
        question: 'What is the main cause of global warming according to the passage?',
        options: ['Natural disasters', 'Human activities', 'Solar radiation', 'Ocean currents'],
        answer: 'Human activities',
        explanation: '文中提到 "primarily caused by human activities, especially the burning of fossil fuels"。',
      },
      {
        id: 'l2q3',
        type: 'blank',
        question: 'Burning fossil fuels releases ____ gases into the atmosphere.',
        answer: 'greenhouse',
        explanation: '原文 "releases greenhouse gases into the atmosphere"。',
      },
    ],
  },
  {
    id: 'listen-3',
    title: 'News Report — Technology',
    transcript: `A major tech company announced yesterday that it will invest 50 billion dollars in artificial intelligence research over the next five years. The investment will focus on developing more advanced language models and building new data centers worldwide. The company's CEO stated that AI has the potential to transform every industry, from healthcare to education. However, some experts have raised concerns about the environmental impact of large-scale AI computing and the need for proper regulation.`,
    transcriptCn: `一家大型科技公司昨天宣布，将在未来五年投资500亿美元用于人工智能研究。这项投资将专注于开发更先进的语言模型和在全球建设新的数据中心。该公司CEO表示，AI有潜力改变从医疗到教育的每一个行业。然而，一些专家对大规模AI计算的环境影响以及适当监管的必要性提出了担忧。`,
    audioText: `A major tech company announced yesterday that it will invest 50 billion dollars in artificial intelligence research over the next five years. The investment will focus on developing more advanced language models and building new data centers worldwide.`,
    questions: [
      {
        id: 'l3q1',
        type: 'choice',
        question: 'How much will the company invest in AI research?',
        options: ['5 billion', '15 billion', '50 billion', '100 billion'],
        answer: '50 billion',
        explanation: '文中第一句提到 "invest 50 billion dollars"。',
      },
      {
        id: 'l3q2',
        type: 'choice',
        question: 'What concern did experts raise?',
        options: ['Job losses', 'Environmental impact', 'Privacy issues', 'Market monopoly'],
        answer: 'Environmental impact',
        explanation: '文中末尾提到 "concerns about the environmental impact of large-scale AI computing"。',
      },
    ],
  },
]
