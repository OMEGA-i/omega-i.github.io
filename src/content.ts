export type Lang = "en" | "zh";
type Copy = [en: string, zh: string];
export const locales: Lang[] = ["en", "zh"];
export const tr = (lang: Lang, text: Copy) => text[lang === "en" ? 0 : 1];

export const behaviorGpt = {
  eyebrow: ["Omni Embodied Generalist AI (OMEGA) Team", "OMEGA · 通用具身智能"] as Copy,
  title: ["BehaviorGPT", "BehaviorGPT"] as Copy,
  subtitle: ["Humanoid Behavior Foundation Model", "人形机器人行为基础模型"] as Copy,
  thesis: [
    "What happens when you change your mind halfway through a task? At OMEGA, we study how humanoids can revise what they say and how they move as a conversation unfolds.",
    "机器人捧着书走到一半，你突然改了主意。它能一边回应，一边改道吗？OMEGA 研究如何让人形机器人在对话中同步调整语音和全身动作。",
  ] as Copy,
  chapters: [
    {
      "index": "01",
      "time": 0,
      "label": [
        "One plan",
        "联合规划"
      ],
      "title": [
        "What should the robot say and do?",
        "机器人该怎么回答，又该怎么行动？"
      ],
      "takeaway": [
        "Omni Thinker combines first-person vision, speech and dialogue history. Its plan guides speech and whole-body motion in parallel.",
        "Omni Thinker 结合第一视角画面、语音和对话历史，制定一份计划，让语音与全身动作并行生成。"
      ]
    },
    {
      "index": "02",
      "time": 21,
      "label": [
        "Identify the book",
        "确认目标"
      ],
      "title": [
        "“The blue one?”",
        "“蓝色的那本？”"
      ],
      "takeaway": [
        "The humanoid checks which book the speaker means, then picks it up with both hands.",
        "人形机器人先用一句话确认用户指的是蓝色的书，再用双手把它拿起来。"
      ]
    },
    {
      "index": "03",
      "time": 29,
      "label": [
        "Change course",
        "途中改道"
      ],
      "title": [
        "“Leave it by the sofa instead.”",
        "“改放到沙发旁边吧。”"
      ],
      "takeaway": [
        "The book stays the same. The destination changes from the person to the side table, and the speaker adds a request to turn on the lamp.",
        "书还是那本书，目的地却从用户身边变成了沙发旁的边桌。用户还顺口加了一句，请把灯打开。"
      ]
    },
    {
      "index": "04",
      "time": 41,
      "label": [
        "Adjust the light",
        "根据反馈调灯"
      ],
      "title": [
        "“A little softer.”",
        "“再暗一点。”"
      ],
      "takeaway": [
        "The last request only makes sense in context. The humanoid adjusts the lamp and checks whether the new brightness feels right.",
        "用户没有再提灯。人形机器人根据上一轮对话理解这句话，调低亮度，再问一句“这样好些吗？”"
      ]
    }
  ],
  pillars: [
    {
      step: "01",
      title: ["Omni Thinker", "Omni Thinker"],
      subtitle: ["What changes? What stays the same?", "什么要变，什么要保留？"],
      summary: ["First-person vision, speech and dialogue history inform a shared plan for speech and action. The destination changes to the sofa, but the humanoid still needs to hold the book.", "结合第一视角画面、语音和对话历史，联合规划回应与动作。目的地改到沙发旁，手中的书仍要拿稳。"],
      link: "reports/omni-thinker/",
      linkLabel: ["Report 02 · Omni Thinker", "报告 02 · Omni Thinker"],
    },
    {
      step: "02",
      title: ["Multimodal Parallel Generators", "多模态并行生成器"],
      subtitle: ["Speech · Motion · Video", "语音 · 动作 · 视频"],
      summary: ["One unified intent drives Qwen3-TTS, SeMoCo and Cosmos 3 Edge in parallel. During training, Cosmos 3 Edge also receives camera history to predict future first-person frames.", "统一意图并行驱动 Qwen3-TTS、SeMoCo 和 Cosmos 3 Edge。训练时，Cosmos 3 Edge 还通过旁路接收第一视角观测历史，预测未来画面。"],
      link: "reports/multimodal-parallel-generators/",
      linkLabel: ["Report 03 · Parallel Generators", "报告 03 · 多模态并行生成器"],
    },
    {
      step: "03",
      title: ["Whole-body control (WBC)", "全身控制（WBC）"],
      subtitle: ["From reference to movement", "从参考动作到身体执行"],
      summary: ["BehaviorGPT provides a motion reference. The whole-body controller compares it with the humanoid’s measured posture and adjusts joint commands to track the turn while maintaining balance.", "BehaviorGPT 提供参考动作。全身控制器对比参考动作与人形机器人的实际姿态，随时调整关节指令，让身体在转向时保持平衡。"],
      link: "reports/omega-tracker/",
      linkLabel: ["Report 06 · Ω-Tracker", "报告 06 · Ω-Tracker"],
    },
    {
      step: "04",
      title: ["Closed-loop simulation", "闭环仿真"],
      subtitle: ["How did the movement change the scene?", "动作如何改变下一刻的观测？"],
      summary: ["In Ω-Playground, each step changes the simulated camera view and body state. If a turn runs wide, the measured position and heading inform the next steering command.", "在 Ω-Playground 中，每一步都会改变相机视野和机身状态。如果转弯半径偏大，系统就能根据实测位置和朝向修正下一步的转向指令。"],
      link: "reports/omega-playground/",
      linkLabel: ["Report 07 · Ω-Playground", "报告 07 · Ω-Playground"],
    },
  ],
} as const;
