import type { FC } from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { RoughLabel } from "./RoughLabel";

/** 先呈现顾客在商城遇到的退款故障，再随问候切入系列定位。 */
export const CommerceOpening: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const paidAt = atWord("付了钱");
  const refundAt = atWord("想退款时");
  const errorAt = atWord("渠道不支持");
  const helloAt = atWord("大家好");
  const storyOut = interpolate(frame, [helloAt, helloAt + 15], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const paid = frame >= paidAt;
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <RoughLabel section={1} title="开场 · 从顾客的订单查起" />
      <div style={{ position: "absolute", left: 250, top: 230, width: 1420, opacity: storyOut, border: `1px solid ${palette.surfaceBorder}`, borderRadius: 25, overflow: "hidden", backgroundColor: palette.surface }}>
        <div style={{ padding: "27px 45px", backgroundColor: theme.codeBg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 35, fontWeight: 700 }}>码上购商城</span>
          <span style={{ fontSize: 23, color: theme.textMuted }}>{paid ? "我的订单" : "确认付款"}</span>
        </div>
        <div style={{ padding: "40px 48px", display: "grid", gridTemplateColumns: "1fr 410px", gap: 45 }}>
          <div>
            <div style={{ fontFamily: theme.font.mono, color: theme.textMuted, fontSize: 23 }}>ORDER-V0-1</div>
            <div style={{ fontSize: 32, marginTop: 25 }}>这笔订单，使用云闪付付款</div>
            <div style={{ marginTop: 32, display: "flex", gap: 20, alignItems: "center" }}>
              <span style={{ color: paid ? theme.ok : palette.primaryBright, fontSize: 48, fontWeight: 700 }}>{paid ? "✓ 已付款" : "云闪付"}</span>
              {!paid && <span style={{ color: theme.textMuted, fontSize: 22 }}>已选付款方式</span>}
            </div>
            <div style={{ marginTop: 38, opacity: fadeAt(refundAt), display: "inline-block", border: `1px solid ${palette.primaryBright}`, borderRadius: 10, padding: "13px 28px", fontSize: 28, color: palette.primaryBright }}>申请退款</div>
          </div>
          <div style={{ opacity: fadeAt(errorAt), alignSelf: "center", padding: "29px 24px", borderRadius: 17, border: `2px solid ${theme.danger}`, backgroundColor: alpha(theme.danger, 0.08) }}>
            <div style={{ fontSize: 20, color: theme.textMuted, marginBottom: 18 }}>商城退款提示</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: theme.danger }}>渠道不支持</div>
            <div style={{ fontSize: 23, color: theme.textMuted, marginTop: 22 }}>付款成功，退款被商城拒绝</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, opacity: fadeAt(helloAt) }}>
        <div style={{ color: palette.primaryBright, fontSize: 26, letterSpacing: 5 }}>EP02 · 创建型</div>
        <div style={{ fontSize: 84, fontWeight: 700 }}>码上购 · 设计模式</div>
        <div style={{ color: theme.textMuted, fontSize: 32 }}>用一家虚构商城的代码，讲清设计模式</div>
        <div style={{ marginTop: 16, color: palette.primaryBright, fontSize: 43 }}>工厂方法 Factory Method</div>
      </div>
    </AbsoluteFill>
  );
};
