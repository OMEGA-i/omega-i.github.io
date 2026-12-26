import type { Lang } from "./content";
export const notes = [
  {
    slug: "behaviorgpt",
    project: "BehaviorGPT",
    projectId: "semoco",
    title: [
      "Why BehaviorGPT?",
      "为什么是 BehaviorGPT？",
    ],
    summary: [
      "Behavior is the language of embodied intelligence.",
      "行为是具身智能的语言。",
    ],
    cover: "/behaviorgpt/route.webp",
  },
  {
    slug: "simulation-data",
    project: "Joystick × OmegaPlayground",
    projectId: "playground",
    title: [
      "OmegaPlayground · Closing the loop in simulation",
      "OmegaPlayground · 闭环仿真与数据采集",
    ],
    summary: [
      "Joystick turns movement intent into a whole-body reference. OmegaPlayground records what the robot sees and what its actions change as it carries out a task.",
      "Joystick 把运动意图变成全身动作参考，OmegaPlayground 让机器人带着任务进入场景，记录它沿途看见什么、做了什么，以及行动带来的结果。",
    ],
    cover: "/research/simulation-cover.webp",
  },
  {
    slug: "codec-and-generation",
    project: "SeMoCo",
    projectId: "semoco",
    title: [
      "SeMoCo",
      "SeMoCo",
    ],
    summary: [
      "Semantic motion tokens and body-structured flow matching.",
      "语义动作词元与分部位流匹配。",
    ],
    cover: "/research/semoco-flow.svg",
  },
] as const;

export type Note = (typeof notes)[number];

export const legacyNotes: Record<string, string> = {
  "inside-a-motion-packet": "codec-and-generation/#depth",
  "g1-command": "simulation-data/#reference",
  "one-rollout-three-views": "simulation-data/#turn",
  "joystick-on-webgpu": "simulation-data/#webgpu",
  "warehouse-inspection": "simulation-data/#inspection",
};

export const essayUrl = (lang: Lang, slug: string) => `/${lang}/blog/${slug}/`;
