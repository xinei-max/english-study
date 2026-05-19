export interface Dialogue {
  id: string
  title: string
  scene: string
  lines: DialogueLine[]
}

export interface DialogueLine {
  speaker: 'A' | 'B'
  text: string
  textCn: string
}

export const DIALOGUES: Dialogue[] = [
  {
    id: 'dial-1',
    title: '餐厅点餐',
    scene: 'At a Restaurant',
    lines: [
      { speaker: 'A', text: 'Good evening! Do you have a reservation?', textCn: '晚上好！您有预订吗？' },
      { speaker: 'B', text: 'Yes, I have a reservation under the name Smith.', textCn: '是的，我用史密斯的名字预订了。' },
      { speaker: 'A', text: 'Right this way, please. Here is your table and the menu.', textCn: '请这边走。这是您的桌子和菜单。' },
      { speaker: 'B', text: 'Thank you. What do you recommend?', textCn: '谢谢。你有什么推荐的？' },
      { speaker: 'A', text: 'Our chef\'s special today is grilled salmon with vegetables. It\'s very popular.', textCn: '今天主厨推荐是烤三文鱼配蔬菜，很受欢迎。' },
      { speaker: 'B', text: 'That sounds great. I\'ll have that, and a glass of white wine, please.', textCn: '听起来不错。我要这个，再来一杯白葡萄酒。' },
      { speaker: 'A', text: 'Excellent choice. I\'ll put your order in right away.', textCn: '很好的选择。我马上为您下单。' },
    ],
  },
  {
    id: 'dial-2',
    title: '酒店入住',
    scene: 'Checking into a Hotel',
    lines: [
      { speaker: 'A', text: 'Hello, welcome to Grand Hotel. How can I help you?', textCn: '您好，欢迎来到格兰大酒店。有什么可以帮您的？' },
      { speaker: 'B', text: 'Hi, I\'d like to check in. I have a booking for three nights.', textCn: '你好，我想办理入住。我预订了三个晚上。' },
      { speaker: 'A', text: 'Certainly. May I have your name and ID please?', textCn: '好的。请给我您的姓名和身份证件。' },
      { speaker: 'B', text: 'Here you go. I booked a room with a king-size bed.', textCn: '给你。我订了一间特大床房。' },
      { speaker: 'A', text: 'Yes, I can see your reservation. Room 1208 on the 12th floor. Here is your key card. Breakfast is served from 7 to 10 a.m.', textCn: '是的，我看到了您的预订。12楼1208房间。这是您的房卡。早餐供应时间是早上7点到10点。' },
      { speaker: 'B', text: 'Thank you. Is there a fitness center in the hotel?', textCn: '谢谢。酒店有健身中心吗？' },
      { speaker: 'A', text: 'Yes, it\'s on the 3rd floor and open 24 hours. Enjoy your stay!', textCn: '有的，在三楼，24小时开放。祝您入住愉快！' },
    ],
  },
  {
    id: 'dial-3',
    title: '看病就医',
    scene: 'At the Doctor\'s Office',
    lines: [
      { speaker: 'A', text: 'Good morning, Doctor. I\'ve been feeling unwell for a few days.', textCn: '早上好，医生。我感觉不舒服好几天了。' },
      { speaker: 'B', text: 'I see. What symptoms are you experiencing?', textCn: '知道了。你有哪些症状？' },
      { speaker: 'A', text: 'I have a sore throat, a runny nose, and I\'ve been coughing a lot.', textCn: '我喉咙痛、流鼻涕，还一直咳嗽。' },
      { speaker: 'B', text: 'Let me take your temperature and check your throat. Say "Ah".', textCn: '让我量一下你的体温，检查一下喉咙。说"啊"。' },
      { speaker: 'A', text: 'Ah... Is it serious?', textCn: '啊……严重吗？' },
      { speaker: 'B', text: 'It looks like a common cold. I\'ll prescribe some medicine. Make sure you get plenty of rest and drink lots of water.', textCn: '看起来是普通感冒。我给你开点药。一定要多休息，多喝水。' },
      { speaker: 'A', text: 'Thank you, Doctor. How often should I take the medicine?', textCn: '谢谢医生。药多久吃一次？' },
      { speaker: 'B', text: 'Take it three times a day after meals. You should feel better in a few days.', textCn: '一天三次，饭后服用。几天后应该会好转。' },
    ],
  },
  {
    id: 'dial-4',
    title: '求职面试',
    scene: 'Job Interview',
    lines: [
      { speaker: 'A', text: 'Thank you for coming in today. Tell me a little about yourself.', textCn: '感谢你今天来面试。请简单介绍一下你自己。' },
      { speaker: 'B', text: 'Thank you for having me. I recently graduated with a degree in Computer Science, and I completed an internship at a tech startup where I worked on web development projects.', textCn: '谢谢您给我这个机会。我最近刚从计算机科学专业毕业，在一家科技创业公司实习，做了一些网页开发项目。' },
      { speaker: 'A', text: 'That\'s impressive. What are your greatest strengths?', textCn: '很不错。你最大的优势是什么？' },
      { speaker: 'B', text: 'I would say my problem-solving skills and my ability to work well in a team. I enjoy tackling challenging tasks and learning new technologies quickly.', textCn: '我觉得是我的问题解决能力和团队协作能力。我喜欢攻克有挑战性的任务，也能快速学习新技术。' },
      { speaker: 'A', text: 'Where do you see yourself in five years?', textCn: '你五年后想达到什么水平？' },
      { speaker: 'B', text: 'I hope to grow into a senior developer role and eventually lead a team on meaningful projects that make a real impact.', textCn: '我希望成长为高级开发工程师，最终带领团队做有意义的项目，产生真正的影响力。' },
      { speaker: 'A', text: 'Great. Do you have any questions for me about the position?', textCn: '很好。关于这个职位，你有什么问题想问我的吗？' },
      { speaker: 'B', text: 'Yes, could you tell me more about the team I would be working with and the current projects?', textCn: '有的，能多介绍一下我将要加入的团队和当前的项目吗？' },
    ],
  },
]
