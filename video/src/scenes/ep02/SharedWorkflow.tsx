import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { CodeCard, type CodeLine } from "../../components/CodeCard";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

const workflowDiff: CodeLine[] = [
  { diff: "del", segs: [{ text: "String pay(String channelType, String orderId) {" }] },
  { diff: "del", segs: [{ text: "    return SimpleGatewayFactory.createGateway(channelType).pay(orderId);" }] },
  { diff: "add", segs: [{ text: "final String pay(String orderId) {", kind: "ok" }] },
  { diff: "add", segs: [{ text: "    validateOrderId(orderId);", kind: "ok" }] },
  { diff: "add", segs: [{ text: "    return createGateway().pay(orderId);", kind: "ok" }] },
  { segs: [{ text: "}" }] },
  { diff: "add", segs: [{ text: "protected abstract PaymentGateway createGateway();", kind: "kw" }] },
];

export const SharedWorkflow: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const checkAt = atWord("检查订单号");
  const gatewayAt = atWord("拿到网关");
  const operationAt = atWord("交给网关处理");
  const sharedAt = atWord("退款和查询");
  const classAt = atWord("同一个抽象类");
  const declarationAt = atWord("这个方法声明");
  const childAt = atWord("留给渠道子类");
  const stages = [
    { title: "检查订单号", at: checkAt },
    { title: "拿到网关", at: gatewayAt },
    { title: "交给网关处理", at: operationAt },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={2} title="重构演示 · 父流程留下创建点" />
      <div style={{ position: "absolute", left: 105, right: 105, top: 195 }}>
        <h1 style={{ margin: "0 0 25px", fontSize: 48 }}>先共用流程，再把创建留给子类</h1>
        <div style={{ display: "flex", gap: 20 }}>
          {stages.map((stage, index) => (
            <div key={stage.title} style={{ flex: 1, padding: "22px 25px", borderRadius: 13, border: `1px solid ${frame >= stage.at ? palette.primaryBright : palette.surfaceBorder}`, backgroundColor: palette.surface, opacity: 0.25 + 0.75 * fadeAt(stage.at), fontSize: 29 }}><span style={{ color: palette.primaryBright, marginRight: 19 }}>0{index + 1}</span>{stage.title}</div>
          ))}
        </div>
        <div style={{ marginTop: 20, marginBottom: 22, color: theme.textMuted, fontSize: 26, opacity: fadeAt(sharedAt) }}>扣款、退款、查询，沿用同样的三个步骤。</div>
        <div style={{ opacity: fadeAt(classAt) }}>
          <CodeCard title="C3 · PaymentWorkflow" fontSize={25} lines={workflowDiff} revealAt={workflowDiff.map((_, index) => index === workflowDiff.length - 1 ? declarationAt : classAt)} activeLine={frame >= childAt ? 6 : -1} />
        </div>
        <div style={{ marginTop: 23, padding: "18px 26px", borderRadius: 12, borderLeft: `4px solid ${palette.primaryBright}`, backgroundColor: alpha(palette.primary, 0.1), fontSize: 28, color: palette.primaryBright, opacity: fadeAt(childAt) }}>父类声明返回 PaymentGateway，具体网关由渠道子类提供。</div>
      </div>
    </AbsoluteFill>
  );
};
