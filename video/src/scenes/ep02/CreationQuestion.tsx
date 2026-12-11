import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

export const CreationQuestion: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const refundAt = atWord("补上退款");
  const queryAt = atWord("查询那边");
  const commonAt = atWord("同一件事");
  const collectAt = atWord("收成一份");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={1} title="痛点现场 · 漏改从哪里来" />
      <div style={{ position: "absolute", left: 135, right: 135, top: 235 }}>
        <h1 style={{ margin: "0 0 45px", fontSize: 51 }}>上线只试扣款，退款和查询谁来验证？</h1>
        <div style={{ display: "flex", gap: 30 }}>
          {[
            { title: "扣款", status: "✓ 已覆盖", reveal: 0, color: theme.ok },
            { title: "退款", status: "补上分支", reveal: refundAt, color: theme.warn },
            { title: "查询", status: "还得记着补", reveal: queryAt, color: theme.danger },
          ].map((item) => (
            <div key={item.title} style={{ flex: 1, padding: "36px 32px", borderRadius: 18, border: `1px solid ${frame >= item.reveal ? item.color : palette.surfaceBorder}`, backgroundColor: palette.surface, opacity: item.reveal === 0 ? 1 : 0.25 + 0.75 * fadeAt(item.reveal) }}>
              <div style={{ fontSize: 40, fontWeight: 700 }}>{item.title}</div>
              <div style={{ marginTop: 27, fontSize: 29, color: item.color }}>{item.status}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 55, opacity: fadeAt(commonAt), fontSize: 33, color: theme.textMuted }}>三处都在按渠道创建网关</div>
        <div style={{ textAlign: "center", marginTop: 32, padding: "29px 30px", borderRadius: 15, border: `1px solid ${palette.primaryBright}`, backgroundColor: alpha(palette.primary, 0.1), opacity: fadeAt(collectAt), fontSize: 42, color: palette.primaryBright, fontWeight: 700 }}>先把三份名单收成一份</div>
      </div>
    </AbsoluteFill>
  );
};
