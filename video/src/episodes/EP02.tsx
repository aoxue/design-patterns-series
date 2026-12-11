import type { FC } from "react";
import EP02_LINES from "../../public/episodes/EP02.json";
import type { ShotData } from "../data";
import type { SceneProps } from "../scene-kit";
import { CommerceOpening } from "../scenes/ep02/CommerceOpening";
import { IncidentReplay } from "../scenes/ep02/IncidentReplay";
import { FactoryCreation } from "../scenes/ep02/FactoryCreation";
import { ChannelRouting } from "../scenes/ep02/ChannelRouting";
import { FactorySummary, FactoryRecap, StrategyTeaser } from "../scenes/ep02/EndingScenes";
import { FactoryNotes, FACTORY_NOTES_FRAMES } from "../scenes/ep02/FactoryNotes";

export const id = "EP02";
export const title = "工厂方法 · 粗样";
export const category = "creational";
export const bgm = "bgm.mp3";

/** 先审开场、最难讲清的两镜和结尾，完整台词保留在制作副本中。 */
const roughShotIds = new Set(["0.1", "1.1", "2.4", "2.5", "6.1", "6.2", "6.3"]);
export const lines: ShotData[] = EP02_LINES.filter((line) => roughShotIds.has(line.id)).map((line) => ({
  id: line.id,
  audio: line.file,
  leadSec: line.leadSec,
  tailSec: line.tailSec,
  subtitle: line.subtitle,
}));

export const scenes: Record<string, FC<SceneProps>> = {
  "0.1": CommerceOpening,
  "1.1": IncidentReplay,
  "2.4": FactoryCreation,
  "2.5": ChannelRouting,
  "6.1": FactorySummary,
  "6.2": FactoryRecap,
  "6.3": StrategyTeaser,
};

export const notes = { component: FactoryNotes, durationInFrames: FACTORY_NOTES_FRAMES };
