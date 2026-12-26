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
      "time": 13,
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
      "time": 21,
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
      "time": 33,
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
  metrics: [
    {
      value: "1,006 h",
      label: ["Ω-MotionVerse Pretraining", "Ω-MotionVerse 预训练规模"],
      detail: [
        "Causal Transformer autoregressive motion pretraining",
        "因果 Transformer 自回归动作序列预训练",
      ],
    },
    {
      value: "~910K",
      label: ["Text–motion pairs", "文本与动作配对样本"],
      detail: [
        "Text-to-motion post-training",
        "文本动作对，同步开展 Audio / Video-to-Motion 后训练",
      ],
    },
    {
      value: "0.0124",
      label: ["Ω-MotionVerse FID", "Ω-MotionVerse FID"],
      detail: ["R@1 73.25% · R@2 81.43% · MM-Dist 0.963", "R@1 73.25% · R@2 81.43% · MM-Dist 0.963"],
    },
    {
      value: "0.0327",
      label: ["HumanML3D FID", "HumanML3D FID"],
      detail: ["R@1 55.61% · R@2 74.73% · MM-Dist 2.750", "R@1 55.61% · R@2 74.73% · MM-Dist 2.750"],
    },
    {
      value: "G1 · A3",
      label: ["Cross-Embodiment & Real G1", "跨本体迁移与真机验证"],
      detail: [
        "Unified retargeting, RL tracking & G1 hardware validation",
        "动作重定向、物理跟踪抗扰与 Unitree G1 真机验证",
      ],
    },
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
      link: "reports/supermimickit/",
      linkLabel: ["Report 06 · SuperMimicKit", "报告 06 · SuperMimicKit"],
    },
    {
      step: "04",
      title: ["Closed-loop simulation", "闭环仿真"],
      subtitle: ["How did the movement change the scene?", "动作如何改变下一刻的观测？"],
      summary: ["In OMEGA-PlayGround, each step changes the simulated camera view and body state. If a turn runs wide, the measured position and heading inform the next steering command.", "在 OMEGA-PlayGround 中，每一步都会改变相机视野和机身状态。如果转弯半径偏大，系统就能根据实测位置和朝向修正下一步的转向指令。"],
      link: "blog/simulation-data/",
      linkLabel: ["Report 07 · OMEGA-PlayGround", "报告 07 · OMEGA-PlayGround"],
    },
  ],
  companionRepos: [
    {
      name: "UMR",
      role: ["Unified Motion Retargeting", "统一动作重定向"],
      description: [
        "Maps human SMPL-X motion sequences onto G1, H2 and A3 skeletons for cross-embodiment training and deployment.",
        "将人体 SMPL-X 动作序列统一重定向至 G1、H2、A3 等人形本体骨骼。",
      ],
      url: "https://github.com/OMEGA-i/UMR",
    },
    {
      name: "MotionViewer",
      role: ["Motion Visualization Utility", "动作可视化工具"],
      description: [
        "Lightweight inspection tool for comparing human and retargeted robot motion clips across datasets and checkpoints.",
        "轻量化动作审阅工具，用于比对不同数据集与模型检查点的人体及机器人动作。",
      ],
      url: "https://github.com/OMEGA-i/MotionViewer",
    },
    {
      name: "SeMoCo-Page",
      role: ["SeMoCo Paper Companion", "SeMoCo 论文主页"],
      description: [
        "Dedicated project page for SeMoCo (arXiv:2608.24334) featuring paper figures, qualitative galleries and citations.",
        "SeMoCo（arXiv:2608.24334）独立论文主页，汇总图表、定性生成结果与引用信息。",
      ],
      url: "https://omega-i.github.io/SeMoCo-Page/",
    },
  ],
} as const;

export const projects = [
  {
    id: "semoco",
    layer: "01",
    name: "SeMoCo",
    cover: "/phrases/g1/rhythm.webp",
    repo: "https://github.com/OMEGA-i/SeMoCo",
    alt: [
      "Unitree G1 replaying a text-generated dance",
      "宇树 G1 演绎由文字生成的舞步",
    ],
    topic: ["Motion backbone · 7-level RVQ & flow", "动作主干 · 7 级 RVQ 与流匹配"],
    description: [
      "BehaviorGPT's motion backbone: decouples retrieval-distilled semantics from 7-level RVQ kinematics with body-structured flow matching.",
      "BehaviorGPT 的动作生成主干：将检索蒸馏的动作语义与 7 级残差量化运动学细节解耦，采用分部位流匹配生成全身动作。",
    ],
  },
  {
    id: "joystick",
    layer: "02",
    name: "Joystick",
    cover: "/joystick/cover.webp",
    repo: "https://github.com/OMEGA-i/Joystick",
    alt: [
      "G1 striding across its generated path and command arrow",
      "G1 沿地面的生成轨迹与指令箭头斜向迈步",
    ],
    topic: ["Command interface · 25 Hz reference", "指令接口 · 25 Hz 全身参考"],
    description: [
      "Translates velocity and steering commands into embodiment-specific 25 Hz whole-body motion references for G1, A3 and SIH2300.",
      "将速度与转向指令实时转换为适配 G1、A3、SIH2300 本体的 25 Hz 全身参考动作，作为跟踪策略上层接口。",
    ],
  },
  {
    id: "supermimickit",
    layer: "03",
    name: "SuperMimicKit",
    cover: "/previews/supermimickit-front.webp",
    repo: "https://github.com/OMEGA-i/SuperMimicKit",
    alt: [
      "G1 tracking a turning reference in the showroom",
      "展厅中 G1 跟踪转身动作，叠加同帧参考姿态",
    ],
    topic: ["Whole-body control · 50 Hz RL tracking", "全身控制 · 50 Hz 物理跟踪"],
    description: [
      "Multi-embodiment RL physics tracking under gravity and contact. Inspect live WebGPU tracking accuracy and disturbance recovery.",
      "跨本体物理强化学习跟踪框架，在重力与接触约束下评估跟踪精度与抗扰能力，支持浏览器端 WebGPU 实时交互。",
    ],
  },
  {
    id: "playground",
    layer: "04",
    name: "PlayGround",
    cover: "/inspection/cover.webp",
    repo: "https://github.com/OMEGA-i/PlayGround",
    alt: [
      "Third-person view of G1 on the warehouse inspection route",
      "第三人称镜头中的 G1 仓内巡检",
    ],
    topic: ["Closed-loop sim · Data flywheel", "闭环仿真 · 导航数据飞轮"],
    description: [
      "Closed-loop warehouse patrol with pose feedback. Synchronizes ego RGB-D, proprioception and actions to post-train the Shared Action Expert.",
      "基于位姿反馈的仓库多站点巡检与返航仿真，同步采集第一视角视频、本体状态与动作，反哺共享 Action Expert 导航后训练。",
    ],
  },
] as const;

export const semoco = {
  unifiedRepo: "https://github.com/OMEGA-i/SeMoCo",
  inference: "https://github.com/OMEGA-i/SeMoCo/blob/main/docs/INFERENCE.md",
  models: "https://huggingface.co/poisonousID/SeMoCo",
  paper: "https://arxiv.org/abs/2608.24334",
};

export const noteTitle: Copy = [
  "Where does G1 lose ground on a diagonal step?",
  "斜向行走时，G1 的跟踪偏差出在哪里？",
];
