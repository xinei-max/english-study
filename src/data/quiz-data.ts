export interface QuizItem {
  id: string
  type: 'reading' | 'cloze' | 'translation'
  category: string
  title: string
  passage?: string
  passageCn?: string
  questions: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  question: string
  options?: string[]
  answer: string
  explanation: string
}

export const QUIZ_DATA: QuizItem[] = [
  // ===== 阅读理解 =====
  {
    id: 'read-1',
    type: 'reading',
    category: '阅读理解',
    title: 'The Benefits of Bilingualism',
    passage: `Being bilingual has many cognitive benefits. Research shows that people who speak two languages have better attention control and are better at multitasking. This is because the bilingual brain is constantly managing two language systems, which strengthens the brain's executive function. Additionally, studies suggest that bilingualism may delay the onset of dementia by several years. Children who grow up bilingual also tend to be more creative and have better problem-solving skills.`,
    passageCn: `掌握双语有很多认知方面的好处。研究表明，会说两种语言的人注意力控制能力更强，更擅长多任务处理。这是因为双语大脑不断管理两个语言系统，增强了大脑的执行功能。此外，研究表明双语能力可能将痴呆症的发病推迟数年。在双语环境中长大的孩子也往往更有创造力，解决问题的能力更强。`,
    questions: [
      {
        id: 'r1q1',
        question: 'According to the passage, bilingual people are better at ____.',
        options: ['Singing', 'Multitasking', 'Cooking', 'Painting'],
        answer: 'Multitasking',
        explanation: '文章第一段提到 "better at multitasking"，双语者更擅长多任务处理。',
      },
      {
        id: 'r1q2',
        question: 'What health benefit may bilingualism provide?',
        options: ['Lower blood pressure', 'Better eyesight', 'Delayed dementia', 'Stronger bones'],
        answer: 'Delayed dementia',
        explanation: '文章提到 "may delay the onset of dementia by several years"。',
      },
      {
        id: 'r1q3',
        question: 'Why does the bilingual brain have better executive function?',
        options: [
          'Because it learns faster',
          'Because it constantly manages two language systems',
          'Because it has more neurons',
          'Because it sleeps better',
        ],
        answer: 'Because it constantly manages two language systems',
        explanation: '文章第二句解释 "the bilingual brain is constantly managing two language systems"。',
      },
    ],
  },
  {
    id: 'read-2',
    type: 'reading',
    category: '阅读理解',
    title: 'The Rise of Remote Work',
    passage: `The COVID-19 pandemic fundamentally changed how people work. Before 2020, only about 5% of the workforce worked remotely. By 2022, that number had risen to over 30%. Many companies found that remote work increased productivity rather than decreasing it. Employees saved time on commuting and reported better work-life balance. However, challenges remain, including feelings of isolation and difficulty in team collaboration. As a result, many organizations are now adopting a hybrid model, combining remote work with regular in-office days.`,
    passageCn: `新冠疫情从根本上改变了人们的工作方式。2020年之前，只有约5%的劳动力远程工作。到2022年，这一数字已上升到30%以上。许多公司发现远程工作反而提高了生产力。员工节省了通勤时间，工作与生活的平衡也有所改善。然而，挑战依然存在，包括孤独感和团队协作的困难。因此，许多组织现在采用混合模式，将远程工作与定期到岗相结合。`,
    questions: [
      {
        id: 'r2q1',
        question: 'What percentage of the workforce worked remotely before 2020?',
        options: ['10%', '15%', '5%', '30%'],
        answer: '5%',
        explanation: '文章明确指出 "only about 5% of the workforce worked remotely" before 2020。',
      },
      {
        id: 'r2q2',
        question: 'What is the hybrid model mentioned in the passage?',
        options: [
          'Working only from home',
          'Working only in the office',
          'Combining remote work with in-office days',
          'Working from coffee shops',
        ],
        answer: 'Combining remote work with in-office days',
        explanation: '文章最后一句 "combining remote work with regular in-office days"。',
      },
      {
        id: 'r2q3',
        question: 'What is a challenge of remote work mentioned in the passage?',
        options: ['Higher costs', 'Feelings of isolation', 'Longer working hours', 'Less productivity'],
        answer: 'Feelings of isolation',
        explanation: '文章提到 "feelings of isolation and difficulty in team collaboration"。',
      },
    ],
  },

  // ===== 完形填空 =====
  {
    id: 'cloze-1',
    type: 'cloze',
    category: '完形填空',
    title: 'A Journey to Remember',
    passage: `Last summer, I (1)____ a trip to Japan with my family. We (2)____ in Tokyo for three days before heading to Kyoto. The food was (3)____, and the people were incredibly friendly. I will never (4)____ this wonderful experience.`,
    questions: [
      {
        id: 'c1q1',
        question: '(1) ____',
        options: ['take', 'took', 'taken', 'taking'],
        answer: 'took',
        explanation: 'Last summer 表示过去时间，需要用一般过去时 took。',
      },
      {
        id: 'c1q2',
        question: '(2) ____',
        options: ['stay', 'stays', 'stayed', 'staying'],
        answer: 'stayed',
        explanation: '与上文时态一致，过去时 "stayed in Tokyo for three days"。',
      },
      {
        id: 'c1q3',
        question: '(3) ____',
        options: ['delicious', 'deliciously', 'more delicious', 'most delicious'],
        answer: 'delicious',
        explanation: 'was 后接形容词作表语，此处用原级 delicious 描述食物。',
      },
      {
        id: 'c1q4',
        question: '(4) ____',
        options: ['forget', 'forgot', 'forgotten', 'forgetting'],
        answer: 'forget',
        explanation: 'will never 后接动词原形 forget，"永远不会忘记"。',
      },
    ],
  },
  {
    id: 'cloze-2',
    type: 'cloze',
    category: '完形填空',
    title: 'The Importance of Sleep',
    passage: `Getting enough sleep is essential (1)____ good health. Studies show that adults need (2)____ seven and nine hours of sleep per night. Lack of sleep can (3)____ to serious health problems, including heart disease and depression. To improve sleep quality, experts recommend (4)____ a regular sleep schedule and avoiding screens before bedtime.`,
    questions: [
      {
        id: 'c2q1',
        question: '(1) ____',
        options: ['for', 'to', 'with', 'at'],
        answer: 'for',
        explanation: '"essential for" 是固定搭配，"对...至关重要"。',
      },
      {
        id: 'c2q2',
        question: '(2) ____',
        options: ['among', 'between', 'from', 'during'],
        answer: 'between',
        explanation: '"between seven and nine hours" 表示在7到9小时之间。',
      },
      {
        id: 'c2q3',
        question: '(3) ____',
        options: ['lead', 'cause', 'bring', 'take'],
        answer: 'lead',
        explanation: '"lead to" 是固定搭配，意为"导致"。',
      },
      {
        id: 'c2q4',
        question: '(4) ____',
        options: ['keep', 'kept', 'keeping', 'keeps'],
        answer: 'keeping',
        explanation: 'recommend doing sth，接动名词形式。',
      },
    ],
  },

  // ===== 翻译题 =====
  {
    id: 'trans-1',
    type: 'translation',
    category: '中译英',
    title: '句子翻译练习',
    questions: [
      {
        id: 't1q1',
        question: '请将以下句子翻译成英文：\n\n随着科技的发展，人们的生活变得越来越便利。',
        answer: 'With the development of technology, people\'s lives are becoming more and more convenient.',
        explanation: '使用 "With the development of..." 句型，"越来越..." 用 "more and more..." 结构。',
      },
      {
        id: 't1q2',
        question: '请将以下句子翻译成英文：\n\n保护环境是每个人的责任。',
        answer: 'Protecting the environment is everyone\'s responsibility.',
        explanation: '动名词短语 "Protecting the environment" 作主语，谓语用单数 is。',
      },
    ],
  },
  {
    id: 'trans-2',
    type: 'translation',
    category: '英译中',
    title: '句子翻译练习',
    questions: [
      {
        id: 't2q1',
        question: '请将以下句子翻译成中文：\n\nEducation is not the filling of a pail, but the lighting of a fire.',
        answer: '教育不是注满一桶水，而是点燃一团火。',
        explanation: '此句为叶芝名言。not...but... 结构译为"不是...而是..."。pail 意为桶，lighting a fire 译为"点燃火焰"。',
      },
      {
        id: 't2q2',
        question: '请将以下句子翻译成中文：\n\nSuccess is not final, failure is not fatal: it is the courage to continue that counts.',
        answer: '成功不是终点，失败也并非末日：重要的是继续前行的勇气。',
        explanation: '此句为丘吉尔名言。final 译为"终点"，fatal 译为"致命的/末日"，counts 在此处意为"重要"。',
      },
    ],
  },
]

// 语法知识点
export const GRAMMAR_POINTS = [
  {
    id: 'gram-1',
    title: '时态：一般过去时 vs 现在完成时',
    content: `一般过去时表示过去某个时间发生的动作，常与 yesterday, last week, ago 等连用。
现在完成时表示过去动作对现在的影响，常与 already, yet, since, for 等连用。

例：
- I saw the movie yesterday.（一般过去时）
- I have already seen the movie.（现在完成时）`,
  },
  {
    id: 'gram-2',
    title: '定语从句：关系代词的选择',
    content: `who — 指人，作主语或宾语
whom — 指人，作宾语（正式）
which — 指物
that — 指人或物（万能）
whose — 表示所属关系

例：
- The man who lives next door is a doctor.
- The book which/that I bought yesterday is interesting.`,
  },
  {
    id: 'gram-3',
    title: '虚拟语气：与过去事实相反',
    content: `结构：If + 主语 + had done, 主语 + would have done

例：
- If I had studied harder, I would have passed the exam.
  （事实上我没好好学习，也没通过考试）

- If she had left earlier, she would have caught the train.
  （事实上她没有早点出发，错过了火车）`,
  },
  {
    id: 'gram-4',
    title: '非谓语动词：动名词 vs 不定式',
    content: `动名词 (doing)：表示习惯性/一般性动作，或作主语/宾语
不定式 (to do)：表示目的、将来，或特定一次性动作

常见接动名词的动词：enjoy, avoid, suggest, recommend, finish
常见接不定式的动词：want, decide, hope, plan, agree

例：
- I enjoy swimming.（习惯）
- I want to swim this afternoon.（特定的一次）`,
  },
]
