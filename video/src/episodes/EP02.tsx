import type { FC } from "react";
import EP02_LINES from "../../public/episodes/EP02.json";
import type { ShotData } from "../data";
import type { SceneProps } from "../scene-kit";
import { CommerceOpening } from "../scenes/ep02/CommerceOpening";
import { IncidentReplay } from "../scenes/ep02/IncidentReplay";
import { LegacyBranches } from "../scenes/ep02/LegacyBranches";
import { CreationQuestion } from "../scenes/ep02/CreationQuestion";
import { SimpleFactoryIntro, SimpleFactoryLimits } from "../scenes/ep02/SimpleFactoryScenes";
import { SharedWorkflow } from "../scenes/ep02/SharedWorkflow";
import { FactoryCreation } from "../scenes/ep02/FactoryCreation";
import { ChannelRouting } from "../scenes/ep02/ChannelRouting";
import { UnionPayExtension } from "../scenes/ep02/UnionPayExtension";
import { PaymentRegression } from "../scenes/ep02/PaymentRegression";
import { FactoryUmlRoles, FactoryUmlChannels } from "../scenes/ep02/FactoryUmlScenes";
import { FactoryFrameworkIntro, ExecutorFactoryHook, SpringFactoryHook } from "../scenes/ep02/FrameworkScenes";
import { StableChannelChoices, CreationOrSharedFlow } from "../scenes/ep02/FactoryTradeoffs";
import { FactorySummary, FactoryRecap, StrategyTeaser } from "../scenes/ep02/EndingScenes";
import { FactoryNotes, FACTORY_NOTES_FRAMES } from "../scenes/ep02/FactoryNotes";

export const id = "EP02";
export const title = "工厂方法 · 完整样片";
export const category = "creational";
export const bgm = "bgm.mp3";

/** 完整 21 镜按制作副本顺序铺入音频实测时间轴。 */
export const lines: ShotData[] = EP02_LINES.map((line) => ({
  id: line.id,
  audio: line.file,
  leadSec: line.leadSec,
  tailSec: line.tailSec,
  subtitle: line.subtitle,
}));

export const scenes: Record<string, FC<SceneProps>> = {
  "0.1": CommerceOpening,
  "1.1": IncidentReplay,
  "1.2": LegacyBranches,
  "1.3": CreationQuestion,
  "2.1": SimpleFactoryIntro,
  "2.2": SimpleFactoryLimits,
  "2.3": SharedWorkflow,
  "2.4": FactoryCreation,
  "2.5": ChannelRouting,
  "2.6": UnionPayExtension,
  "2.7": PaymentRegression,
  "3.1": FactoryUmlRoles,
  "3.2": FactoryUmlChannels,
  "4.1": FactoryFrameworkIntro,
  "4.2": ExecutorFactoryHook,
  "4.3": SpringFactoryHook,
  "5.1": StableChannelChoices,
  "5.2": CreationOrSharedFlow,
  "6.1": FactorySummary,
  "6.2": FactoryRecap,
  "6.3": StrategyTeaser,
};

export const notes = { component: FactoryNotes, durationInFrames: FACTORY_NOTES_FRAMES };
