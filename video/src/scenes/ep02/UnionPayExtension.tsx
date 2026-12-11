import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { CodeCard, type CodeLine } from "../../components/CodeCard";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

const gatewayAddition: CodeLine[] = [
  'final class UnionPayGateway extends SimulatedPaymentGateway {',
  '    UnionPayGateway() {',
  '        super("云闪付");',
  '    }',
  '}',
].map((text) => ({ diff: "add", segs: [{ text, kind: "ok" }] }));

const workflowAddition: CodeLine[] = [
  "final class UnionPayWorkflow extends PaymentWorkflow {",
  "    @Override",
  "    protected PaymentGateway createGateway() {",
  "        return new UnionPayGateway();",
  "    }",
  "}",
].map((text) => ({ diff: "add", segs: [{ text, kind: "ok" }] }));

const wiringAddition: CodeLine[] = [
  { segs: [{ text: 'workflows.put("wechat", new WeChatWorkflow());' }] },
  { diff: "add", segs: [{ text: 'workflows.put("unionpay", new UnionPayWorkflow());', kind: "ok" }] },
  { segs: [{ text: "return new PaymentEntry(workflows);" }] },
];

/** 三屏依次对应真实接入 diff 的两个新增类和一行装配。 */
export const UnionPayExtension: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const gatewayAt = atWord("这回接云闪付");
  const workflowAt = atWord("再加一个");
  const wiringAt = atWord("启动时登记");
  const scopeAt = atWord("指的是");
  const registrationAt = atWord("装配表这一处改动");
  const phase = frame >= wiringAt ? 2 : frame >= workflowAt ? 1 : 0;
  const cards = [
    { title: "C6 · 新增 UnionPayGateway.java", lines: gatewayAddition, at: gatewayAt },
    { title: "C6 · 新增 UnionPayWorkflow.java", lines: workflowAddition, at: workflowAt },
    { title: "C6 · PaymentWiring 的一行注册", lines: wiringAddition, at: wiringAt },
  ];
  const card = cards[phase];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={2} title="重构演示 · 接入云闪付的实际改动" />
      <div style={{ position: "absolute", left: 95, right: 95, top: 205 }}>
        <h1 style={{ margin: "0 0 37px", fontSize: 48 }}>两个新增类，一行装配注册</h1>
        <div style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              { title: "新网关", file: "UnionPayGateway", at: gatewayAt },
              { title: "渠道流程子类", file: "UnionPayWorkflow", at: workflowAt },
              { title: "启动登记", file: "PaymentWiring", at: wiringAt },
            ].map((step, index) => (
              <div key={step.file} style={{ borderRadius: 14, padding: "24px 25px", border: `1px solid ${phase === index ? theme.ok : palette.surfaceBorder}`, backgroundColor: phase === index ? alpha(theme.ok, 0.08) : palette.surface, opacity: 0.25 + 0.75 * fadeAt(step.at) }}>
                <div style={{ color: phase === index ? theme.ok : palette.primaryBright, fontSize: 29, fontWeight: 700 }}>{step.title}</div>
                <div style={{ fontFamily: theme.font.mono, fontSize: 23, color: theme.textMuted, marginTop: 16 }}>{step.file}</div>
              </div>
            ))}
          </div>
          <div>
            <CodeCard title={card.title} fontSize={25} lines={card.lines} revealAt={card.lines.map(() => card.at)} activeLine={phase === 2 && frame >= registrationAt ? 1 : -1} />
            <div style={{ marginTop: 28, color: theme.textMuted, fontSize: 26 }}>真实差异 · 8682e11 → 7910284</div>
            {phase === 0 && <div style={{ marginTop: 22, color: theme.textMuted, fontSize: 25 }}>本地模拟网关，交易状态由模拟渠道保留。</div>}
          </div>
        </div>
        <div style={{ opacity: fadeAt(scopeAt), marginTop: 32, padding: "21px 28px", borderRadius: 13, backgroundColor: alpha(palette.primary, 0.1), border: `1px solid ${palette.surfaceBorder}` }}>
          <div style={{ color: palette.primaryBright, fontSize: 29, fontWeight: 700 }}>已有支付流程与旧渠道实现继续沿用</div>
          <div style={{ marginTop: 16, color: theme.textMuted, fontSize: 26 }}>PaymentEntry · PaymentWorkflow · 支付宝 · 微信支付</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
