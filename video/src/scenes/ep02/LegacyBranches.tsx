import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { CodeCard, type CodeLine } from "../../components/CodeCard";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

const paymentBranches: CodeLine[] = [
  { segs: [{ text: 'case "alipay" -> new AlipayGateway();' }] },
  { segs: [{ text: 'case "wechat" -> new WeChatGateway();' }] },
  { segs: [{ text: 'case "unionpay" -> new LegacyUnionPayGateway();', kind: "ok" }] },
];
const refundBranches: CodeLine[] = paymentBranches.slice(0, 2);
const unsupported: CodeLine[] = [
  { segs: [{ text: 'default -> throw new IllegalArgumentException("渠道不支持：" + channelType);', kind: "danger" }] },
];

/** 并排对照两份渠道名单，完整异常行另放宽卡以保持代码可读。 */
export const LegacyBranches: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const operationFrames = [atWord("扣款"), atWord("退款"), atWord("查询")];
  const gatewayAt = atWord("网关负责");
  const addedAt = atWord("多了一项");
  const refundAt = atWord("退款照着");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={1} title="痛点现场 · 三份渠道名单" />
      <div style={{ position: "absolute", left: 85, right: 85, top: 200 }}>
        <h1 style={{ margin: 0, fontSize: 48 }}>同一渠道，在三个入口各选一次</h1>
        <div style={{ display: "flex", gap: 20, marginTop: 27 }}>
          {["扣款", "退款", "查询"].map((label, index) => (
            <div key={label} style={{ flex: 1, padding: "17px 24px", borderRadius: 12, border: `1px solid ${palette.surfaceBorder}`, backgroundColor: palette.surface, opacity: 0.22 + 0.78 * fadeAt(operationFrames[index]) }}>
              <span style={{ color: palette.primaryBright, fontSize: 29, fontWeight: 700 }}>{label}</span>
              <span style={{ marginLeft: 23, color: theme.textMuted, fontSize: 23 }}>自己的渠道分支</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 27, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <CodeCard title="C1 · 扣款入口 pay()" fontSize={24} lines={paymentBranches} revealAt={[operationFrames[0], operationFrames[0], addedAt]} activeLine={frame >= addedAt ? 2 : -1} />
          <CodeCard title="C1 · 退款入口 refund()" fontSize={24} lines={refundBranches} revealAt={[operationFrames[1], operationFrames[1]]} />
        </div>
        <div style={{ marginTop: 24, padding: "15px 23px", borderRadius: 11, backgroundColor: alpha(palette.primary, 0.1), color: theme.textMuted, fontSize: 27, opacity: fadeAt(gatewayAt) }}>网关负责和对应支付渠道打交道。</div>
        <div style={{ marginTop: 24 }}>
          <CodeCard title="C1 · 退款找不到云闪付，进入默认分支" fontSize={25} lines={unsupported} revealAt={[refundAt]} />
        </div>
        <div style={{ marginTop: 24, display: "flex", justifyContent: "space-between", fontSize: 30, opacity: fadeAt(refundAt) }}>
          <span style={{ color: theme.ok }}>扣款名单有云闪付</span>
          <span style={{ color: theme.danger }}>退款名单只有支付宝和微信</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
