import type { Lang } from "./content";

export function reports(lang: Lang) {
  const t = (en:string, zh:string) => lang === "en" ? en : zh;
  const project = (id:string) => `/${lang}/projects/${id}/`;
  const github = (name:string) => "https://github.com/OMEGA-i/" + name;
  return [
    {
      slug:"behaviorgpt", area:t("Foundations","研究基础"), title:t("Why BehaviorGPT?","为什么是 BehaviorGPT？"),
      subtitle:t("Rethinking humanoid intelligence through behavior.","从行为出发，重新理解人形智能。"),
      intro:t("Bringing someone a book calls for language, vision, balance and planning. What happens when they change their mind halfway through? We explore how a single model can coordinate these abilities as the task evolves.","取一本书需要理解语言、辨认物体、规划路径并保持平衡。用户中途改了主意怎么办？我们从这个问题出发，探讨如何用同一个模型协调这些能力。"),
      image:"/behaviorgpt/route.webp", links:[[t("Watch teaser","观看短片"),"/"+lang+"/#behaviorgpt"]]
    },
    {
      slug:"omni-thinker", area:t("Multimodal reasoning","多模态推理"), title:"Omni Thinker",
      subtitle:t("Thinking deeper, responding faster.","深入推理，及时回应。"),
      intro:t("How can a humanoid reconsider a request without making someone wait? We explore shared layers in a Looped Transformer and show how EAGLE-3 drafts tokens for Omni Thinker to verify together.","人形机器人如何在反复推敲指令的同时及时回应？我们先介绍 Looped Transformer 如何复用共享层，再说明 EAGLE-3 怎样起草多个词元，交由 Omni Thinker 并行验证。"),
      image:"/behaviorgpt/thinker.webp", links:[]
    },
    {
      slug:"multimodal-parallel-generators", area:t("Multimodal generation","多模态生成"),
      title:t("Multimodal Parallel Generators","多模态并行生成器"),
      subtitle:t("How speech, movement and the scene stay in sync.","一句回应，一个动作，同一个场景。"),
      intro:t("When a humanoid says “By the sofa,” its next step should make sense to the listener. We follow a shared plan through Qwen3-TTS and SeMoCo, then explore how Cosmos 3 Edge predicts future first-person frames from intent and recent camera observations during training.","人形机器人说出“放在沙发旁”时，下一步该往哪儿走？我们从同一份计划出发，介绍 Qwen3-TTS 与 SeMoCo 如何协调语音和动作，以及训练时 Cosmos 3 Edge 如何结合行为意图与第一视角观测历史预测未来画面。"),
      image:"/behaviorgpt/a3.webp", links:[]
    },
    {
      slug:"codec-and-generation", area:t("Motion generation","动作生成"), title:"SeMoCo",
      subtitle:t("A general-purpose motion generator.","通用动作生成模型。"),
      intro:t("A wave can greet someone or signal them to stop. SeMoCo separates the meaning of a movement from its kinematic details through semantic motion tokens and body-structured flow matching. We examine what a generator needs to preserve.","挥手既可以打招呼，也可以示意停下。SeMoCo 通过语义动作编码和分部位流匹配，将动作含义与运动学细节分开建模。我们讨论生成模型需要保留哪些信息。"),
      image:"/research/semoco-flow.svg", links:[[t("Project page","项目主页"),"https://omega-i.github.io/SeMoCo-Page/"],[t("Paper","论文"),"https://arxiv.org/abs/2608.24334"],[t("Code","代码"),github("SeMoCo")],[t("Model","模型"),"https://huggingface.co/poisonousID/SeMoCo"],[t("Demo","演示"),project("semoco")]]
    },
    {
      slug:"joystick", area:t("Controllable generation","可控生成"), title:"Joystick",
      subtitle:t("Making motion generation controllable.","让动作生成接受实时控制。"),
      intro:t("How can a generator follow a change of direction mid-stride? Joystick translates changing velocity and steering commands into continuous whole-body movement. Compare the requested path with the generated gait, then try the command in 3D.","迈步途中如何改变方向？Joystick 把不断变化的速度与转向指令转化为连续的全身动作。对比目标路径与生成的步态，再进入三维实验台体验同一条指令。"),
      image:"/joystick/studio.webp", links:[[t("Code","代码"),github("Joystick")],[t("Interactive demo","交互演示"),"/"+lang+"/reports/joystick/#demo"],[t("Standalone","独立实验台"),project("joystick")]]
    },
    {
      slug:"supermimickit", area:t("Physical intelligence","物理智能"), title:"SuperMimicKit",
      subtitle:t("A general-purpose motion tracker.","通用动作跟踪器。"),
      intro:t("Robots differ in proportions, joints and physical limits. We combine motion retargeting, physics simulation and reinforcement learning to study how humanoids can track a movement, maintain balance and respond to disturbances.","机器人的身材比例、关节配置与物理限制各不相同。我们结合动作重定向、物理仿真和强化学习，研究不同人形机器人如何跟踪动作、保持平衡并应对扰动。"),
      image:"/previews/supermimickit-front.webp", links:[[t("Code","代码"),github("SuperMimicKit")],["UMR",github("UMR")],["MotionViewer",github("MotionViewer")],[t("Interactive demo","交互演示"),project("supermimickit")]]
    },
    {
      slug:"simulation-data", area:t("Closed-loop learning","闭环学习"), title:"OMEGA-PlayGround",
      subtitle:t("Closing the loop in simulation.","在仿真中形成学习闭环。"),
      intro:t("Every action changes what the robot sees next. OMEGA-PlayGround connects perception, planning and control in simulation. We use synchronized observations and trajectories to evaluate tasks and collect experience for post-training.","每个动作都会改变机器人下一刻看到的世界。OMEGA-PlayGround 在仿真中连接感知、规划与控制，通过同步记录观测和轨迹来评估任务，并为后训练积累经验。"),
      image:"/previews/playground-front.webp", links:[[t("Code","代码"),github("PlayGround")],[t("Interactive demo","交互演示"),project("playground")],[t("Motion Studio","运动实验台"),"/"+lang+"/studio/"]]
    }
  ].map((r,i)=>({...r,number:"0"+(i+1),url:`/${lang}/${["behaviorgpt","codec-and-generation","simulation-data"].includes(r.slug)?"blog":"reports"}/${r.slug}/`}));
}
