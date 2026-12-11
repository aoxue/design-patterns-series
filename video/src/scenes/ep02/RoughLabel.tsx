import type { FC } from "react";
import { usePalette } from "../../scene-kit";
import { theme } from "../../theme";

/** 抽样段落标识，帮助观看者识别粗样中的跨段跳切。 */
export const RoughLabel: FC<{ section: 1 | 2 | 3; title: string }> = ({ section, title }) => {
  const palette = usePalette();
  return (
    <div style={{ position: "absolute", top: 117, left: 76, display: "flex", gap: 14, alignItems: "center" }}>
      <span style={{ padding: "6px 13px", borderRadius: 7, backgroundColor: palette.surface, color: palette.primaryBright, fontSize: 19 }}>
        {`粗样 ${section}/3`}
      </span>
      <span style={{ fontSize: 21, color: theme.textMuted }}>{title}</span>
    </div>
  );
};
