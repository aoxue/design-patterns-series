import type { FC } from "react";
import { usePalette } from "../../scene-kit";
import { theme } from "../../theme";

const sectionNames = ["系列引导", "痛点现场", "重构演示", "类图拆解", "框架影子", "什么时候别用", "总结预告"];

/** 章节标记和本镜提示，供完整样片沿六段结构展开。 */
export const SceneLabel: FC<{ section: number; title: string }> = ({ section, title }) => {
  const palette = usePalette();
  return (
    <div style={{ position: "absolute", top: 117, left: 76, display: "flex", gap: 14, alignItems: "center" }}>
      <span style={{ padding: "6px 13px", borderRadius: 7, backgroundColor: palette.surface, color: palette.primaryBright, fontSize: 19 }}>
        {sectionNames[section]}
      </span>
      <span style={{ fontSize: 21, color: theme.textMuted }}>{title}</span>
    </div>
  );
};
