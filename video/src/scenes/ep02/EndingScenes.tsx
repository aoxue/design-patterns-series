import type { FC } from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { RoughLabel } from "./RoughLabel";

/** 金句首屏与预告后的回屏使用相同排版，保留阅读停顿。 */
const FactoryQuote: FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const palette = usePalette();
  return (
    <div style={{ textAlign: "center", opacity }}>
      <div style={{ fontSize: 81, fontWeight: 700, lineHeight: 1.7 }}>支付流程写一遍，</div>
      <div style={{ fontSize: 81, fontWeight: 700, lineHeight: 1.7, color: palette.primaryBright }}>网关交给各渠道来造。</div>
    </div>
  );
};

export const FactorySummary: FC<SceneProps> = () => (
  <AbsoluteFill style={{ backgroundColor: theme.deepBg, justifyContent: "center", alignItems: "center" }}>
    <RoughLabel section={3} title="结尾 · 一句话带走" />
    <FactoryQuote />
  </AbsoluteFill>
);

export const FactoryRecap: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const steps = [
    { title: "收拢分支", detail: "重复创建集中到一处", at: atWord("收拢重复的分支") },
    { title: "子类创建", detail: "渠道子类提供网关", at: atWord("交给渠道子类") },
    { title: "登记并验证", detail: "扣款 · 退款 · 查询", at: atWord("最后登记新渠道") },
  ];
  const checkedAt = atWord("验证三个渠道");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <RoughLabel section={3} title="结尾 · 接入步骤速记" />
      <div style={{ position: "absolute", top: 255, left: 125, right: 125 }}>
        <h1 style={{ textAlign: "center", fontSize: 53, margin: "0 0 55px" }}>云闪付，怎么接进来？</h1>
        <div style={{ display: "flex", gap: 31 }}>
          {steps.map((step, index) => (
            <div key={step.title} style={{ flex: 1, border: `1px solid ${frame >= step.at ? palette.primaryBright : palette.surfaceBorder}`, borderRadius: 19, padding: "34px 30px", backgroundColor: palette.surface, opacity: 0.24 + fadeAt(step.at) * 0.76 }}>
              <div style={{ fontFamily: theme.font.mono, fontSize: 34, color: palette.primaryBright }}>0{index + 1}</div>
              <div style={{ marginTop: 31, fontSize: 39, fontWeight: 700 }}>{step.title}</div>
              <div style={{ marginTop: 25, fontSize: 25, color: theme.textMuted }}>{step.detail}</div>
            </div>
          ))}
        </div>
        <div style={{ opacity: fadeAt(checkedAt), display: "flex", justifyContent: "center", gap: 50, marginTop: 43, fontSize: 29, color: theme.ok }}>
          <span>✓ 支付宝</span><span>✓ 微信支付</span><span>✓ 云闪付</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StrategyTeaser: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, at, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const nextAt = atWord("下期");
  const discountAt = atWord("半价");
  const badgeAt = atWord("策略模式");
  const speechEnd = at(1);
  const teaserOpacity = interpolate(frame, [speechEnd, speechEnd + 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const quoteOpacity = interpolate(frame, [speechEnd + 5, speechEnd + 23], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: theme.deepBg }}>
      <RoughLabel section={3} title="结尾 · 下期预告与金句回屏" />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 26, opacity: teaserOpacity }}>
        <div style={{ color: theme.textMuted, fontSize: 28 }}>本期，替换支付网关</div>
        <div style={{ opacity: fadeAt(nextAt), color: palette.primaryBright, fontSize: 41 }}>下期，替换算价规则</div>
        <div style={{ opacity: fadeAt(discountAt), padding: "30px 62px", borderRadius: 17, border: `1px solid ${theme.warn}`, backgroundColor: alpha(theme.warn, 0.07), textAlign: "center" }}>
          <div style={{ fontSize: 56, fontWeight: 700, color: theme.warn }}>前 100 名半价</div>
          <div style={{ fontSize: 29, marginTop: 23 }}>为什么要重测所有优惠？</div>
        </div>
        <div style={{ opacity: fadeAt(badgeAt), fontSize: 33, marginTop: 12 }}>EP03 · 策略 Strategy</div>
      </div>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}><FactoryQuote opacity={quoteOpacity} /></div>
    </AbsoluteFill>
  );
};
