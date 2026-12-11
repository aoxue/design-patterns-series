import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { CodeCard, type CodeLine } from "../../components/CodeCard";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

const refundDiff: CodeLine[] = [
  { diff: "del", segs: [{ text: "PaymentGateway gateway = switch (channelType) {" }] },
  { diff: "del", segs: [{ text: '    case "alipay" -> new AlipayGateway();' }] },
  { diff: "del", segs: [{ text: '    case "wechat" -> new WeChatGateway();' }] },
  { diff: "del", segs: [{ text: '    default -> throw new IllegalArgumentException("渠道不支持：" + channelType);' }] },
  { diff: "del", segs: [{ text: "};" }] },
  { diff: "del", segs: [{ text: "return gateway.refund(orderId);" }] },
  { diff: "add", segs: [{ text: "return SimpleGatewayFactory.createGateway(channelType).refund(orderId);", kind: "ok" }] },
];

/** 一个退款入口的真实 diff，配下方三入口共用的创建点。 */
export const SimpleFactoryIntro: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const factoryAt = atWord("简单工厂");
  const sharedAt = atWord("退款和查询");
  const concentratedAt = atWord("工厂里的一份名单");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={2} title="重构演示 · 先收拢创建分支" />
      <div style={{ position: "absolute", left: 100, right: 100, top: 200 }}>
        <h1 style={{ margin: "0 0 29px", fontSize: 48 }}>简单工厂，把重复创建集中起来</h1>
        <CodeCard title="C2 · refund() 的改造" fontSize={25} lines={refundDiff} revealAt={refundDiff.map((_, index) => index === refundDiff.length - 1 ? factoryAt : 0)} />
        <div style={{ marginTop: 33, display: "flex", gap: 25, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 15, flex: 1 }}>
            {["扣款", "退款", "查询"].map((operation, index) => (
              <div key={operation} style={{ flex: 1, padding: "24px 15px", textAlign: "center", fontSize: 29, border: `1px solid ${palette.surfaceBorder}`, borderRadius: 12, backgroundColor: palette.surface, opacity: index === 0 ? 1 : 0.2 + 0.8 * fadeAt(sharedAt) }}>{operation}</div>
            ))}
          </div>
          <span style={{ fontSize: 47, color: palette.primaryBright }}>→</span>
          <div style={{ flex: 1, padding: "21px 28px", borderRadius: 15, border: `1px solid ${palette.primaryBright}`, backgroundColor: alpha(palette.primary, 0.1) }}>
            <div style={{ fontFamily: theme.font.mono, fontSize: 31, color: palette.primaryBright }}>SimpleGatewayFactory</div>
            <div style={{ marginTop: 14, fontSize: 26, color: theme.textMuted, opacity: fadeAt(concentratedAt) }}>一个 switch，一份渠道名单</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// PaymentEvolutionDemo 的 V1 原文，来源为 target/ep02-full-run.txt。
const simpleFactoryOutput = [
  "云闪付 | ORDER-V1-1 | 扣款成功",
  "云闪付 | ORDER-V1-1 | 退款成功",
  "云闪付 | ORDER-V1-1 | 查询结果：已退款",
];

export const SimpleFactoryLimits: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const addedAt = atWord("添一项");
  const verifiedAt = atWord("扣款退款查询");
  const nextAt = atWord("下回再接一个渠道");
  const delegateAt = atWord("自己负责创建");
  const channelLine: CodeLine[] = [{ diff: "add", segs: [{ text: 'case "unionpay" -> new LegacyUnionPayGateway();', kind: "ok" }] }];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={2} title="重构演示 · 简单工厂的改动边界" />
      <div style={{ position: "absolute", left: 100, right: 100, top: 215 }}>
        <h1 style={{ margin: "0 0 42px", fontSize: 49 }}>接云闪付，只改一份名单</h1>
        <div style={{ display: "grid", gridTemplateColumns: "920px 1fr", gap: 32 }}>
          <div>
            <CodeCard title="C2 · SimpleGatewayFactory" fontSize={26} lines={channelLine} revealAt={[addedAt]} activeLine={frame >= nextAt ? 0 : -1} />
            <div style={{ marginTop: 28, padding: "28px 31px", borderRadius: 15, border: `1px solid ${frame >= nextAt ? theme.warn : palette.surfaceBorder}`, backgroundColor: alpha(theme.warn, frame >= nextAt ? 0.08 : 0), opacity: fadeAt(nextAt) }}>
              <div style={{ color: theme.warn, fontSize: 32, fontWeight: 700 }}>下一次新增渠道</div>
              <div style={{ marginTop: 20, fontSize: 29, lineHeight: 1.7 }}>仍然要打开这个工厂，<br />向同一个 switch 添加分支。</div>
            </div>
          </div>
          <div style={{ border: `1px solid ${palette.surfaceBorder}`, borderRadius: 15, padding: "26px 28px", backgroundColor: theme.codeBg }}>
            <div style={{ color: theme.textMuted, fontSize: 24, marginBottom: 22 }}>V1 · 本地实跑</div>
            {simpleFactoryOutput.map((line) => (
              <div key={line} style={{ color: theme.ok, fontFamily: theme.font.mono, fontSize: 25, lineHeight: 2.2, whiteSpace: "pre", opacity: fadeAt(verifiedAt) }}>{line}</div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 49, padding: "25px 30px", fontSize: 39, textAlign: "center", color: palette.primaryBright, opacity: fadeAt(delegateAt) }}>接下来，让渠道子类提供自己的网关。</div>
      </div>
    </AbsoluteFill>
  );
};
