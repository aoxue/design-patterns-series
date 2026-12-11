import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { RoughLabel } from "./RoughLabel";

// 取自 PaymentEvolutionDemo 的真实控制台输出，见 target/ep02-rough-run.txt。
const incidentOutput = [
  "=== V0 分支漏改 ===",
  "云闪付 | ORDER-V0-1 | 扣款成功",
  "退款失败 | 渠道不支持：unionpay",
];

export const IncidentReplay: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const terminalAt = atWord("看终端");
  const errorAt = atWord("商城应用");
  const entriesAt = atWord("两个入口");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <RoughLabel section={1} title="开场 · 本地复现" />
      <div style={{ position: "absolute", left: 125, right: 125, top: 225 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 35 }}>
          <h1 style={{ fontSize: 48, margin: 0 }}>同一笔订单，两个结果</h1>
          <span style={{ fontSize: 23, color: theme.textMuted }}>本地模拟 · 商城应用</span>
        </div>
        <div style={{ padding: "30px 36px", backgroundColor: theme.codeBg, border: `1px solid ${palette.surfaceBorder}`, borderRadius: 17, fontFamily: theme.font.mono, fontSize: 34, lineHeight: 2.2 }}>
          <div style={{ color: theme.textMuted }}>{incidentOutput[0]}</div>
          <div style={{ color: theme.ok, opacity: fadeAt(terminalAt) }}>{incidentOutput[1]}</div>
          <div style={{ color: theme.danger, opacity: fadeAt(errorAt) }}>{incidentOutput[2]}</div>
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 22 }}>
          <div style={{ flex: 1, padding: "20px 26px", borderRadius: 12, backgroundColor: alpha(theme.danger, 0.08), border: `1px solid ${theme.danger}`, opacity: fadeAt(errorAt), fontSize: 26 }}>商城应用报错，退款请求尚未到达云闪付</div>
          <div style={{ width: 350, padding: "20px 26px", borderRadius: 12, border: `1px solid ${palette.primaryBright}`, color: palette.primaryBright, opacity: fadeAt(entriesAt), fontSize: 27 }}>对照扣款与退款入口 →</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
