import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

// 以下九行直接取自 PaymentEvolutionDemo，见 target/ep02-full-run.txt。
const paymentRuns = [
  {
    channel: "支付宝",
    order: "ORDER-V2-1",
    output: [
      "支付宝 | ORDER-V2-1 | 扣款成功",
      "支付宝 | ORDER-V2-1 | 退款成功",
      "支付宝 | ORDER-V2-1 | 查询结果：已退款",
    ],
  },
  {
    channel: "微信支付",
    order: "ORDER-V2-2",
    output: [
      "微信支付 | ORDER-V2-2 | 扣款成功",
      "微信支付 | ORDER-V2-2 | 退款成功",
      "微信支付 | ORDER-V2-2 | 查询结果：已退款",
    ],
  },
  {
    channel: "云闪付",
    order: "ORDER-V2-3",
    output: [
      "云闪付 | ORDER-V2-3 | 扣款成功",
      "云闪付 | ORDER-V2-3 | 退款成功",
      "云闪付 | ORDER-V2-3 | 查询结果：已退款",
    ],
  },
];

export const PaymentRegression: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const oldChannelsAt = atWord("先看旧渠道");
  const unionpayAt = atWord("云闪付的退款");
  const queryAt = atWord("最后查这笔单");
  const conclusionAt = atWord("对照开场的故障");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={2} title="重构演示 · 三渠道回归验证" />
      <div style={{ position: "absolute", left: 120, right: 120, top: 195 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <h1 style={{ margin: 0, fontSize: 48 }}>用同一组入口，回归验证三个渠道</h1>
          <span style={{ color: theme.textMuted, fontSize: 23 }}>Maven 实跑 · 本地模拟</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {paymentRuns.map((run, index) => {
            const resultAt = index === 2 ? unionpayAt : oldChannelsAt;
            return (
              <div key={run.channel} style={{ display: "grid", gridTemplateColumns: "290px 1fr", gap: 30, padding: "21px 27px", border: `1px solid ${frame >= resultAt ? palette.primaryBright : palette.surfaceBorder}`, borderRadius: 14, backgroundColor: theme.codeBg }}>
                <div style={{ borderRight: `1px solid ${palette.surfaceBorder}`, alignSelf: "stretch", paddingTop: 10 }}>
                  <div style={{ color: palette.primaryBright, fontSize: 32, fontWeight: 700 }}>{run.channel}</div>
                  <div style={{ color: theme.textMuted, fontFamily: theme.font.mono, fontSize: 23, marginTop: 20 }}>{run.order}</div>
                </div>
                <div style={{ fontFamily: theme.font.mono, fontSize: 27, lineHeight: 1.75 }}>
                  {run.output.map((line, operation) => (
                    <div key={line} style={{ whiteSpace: "pre", color: theme.ok, opacity: fadeAt(index === 2 && operation === 2 ? queryAt : resultAt), backgroundColor: index === 2 && operation === 1 && frame >= unionpayAt ? alpha(theme.ok, 0.09) : "transparent" }}>{line}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ opacity: fadeAt(conclusionAt), marginTop: 24, fontSize: 27, color: palette.primaryBright, textAlign: "center" }}>原有渠道继续工作，云闪付退款与查询也已走通。</div>
      </div>
    </AbsoluteFill>
  );
};
