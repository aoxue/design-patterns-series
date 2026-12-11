import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { CodeCard, type CodeLine } from "../../components/CodeCard";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { RoughLabel } from "./RoughLabel";

const alipayCode: CodeLine[] = [
  { segs: [{ text: "final class AlipayWorkflow extends PaymentWorkflow {" }] },
  { segs: [{ text: "    @Override", kind: "comment" }] },
  { segs: [{ text: "    protected PaymentGateway createGateway() {", kind: "kw" }] },
  { segs: [{ text: "        return new AlipayGateway();", kind: "ok" }] },
  { segs: [{ text: "    }" }] },
  { segs: [{ text: "}" }] },
];

/** 让父流程和子类创建在同一镜内可追踪，供跳过前文的粗样观看者理解。 */
export const FactoryCreation: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const alipayAt = atWord("支付宝的流程子类");
  const wechatAt = atWord("微信的子类");
  const refundAt = atWord("现在处理");
  const parentAt = atWord("退款步骤");
  const createAt = atWord("走到创建方法时");
  const definitionAt = atWord("这就是工厂方法");
  const nodes = [
    { title: "父类的退款流程", detail: "检查订单号", at: parentAt },
    { title: "子类的创建方法", detail: "返回支付宝网关", at: createAt },
    { title: "网关执行退款", detail: "AlipayGateway", at: definitionAt },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <RoughLabel section={2} title="重构片段 · 子类决定创建" />
      <div style={{ position: "absolute", left: 95, right: 95, top: 215 }}>
        <h1 style={{ fontSize: 46, margin: "0 0 28px" }}>流程留在父类，创建交给渠道子类</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1080px 1fr", gap: 30 }}>
          <CodeCard title="C4 · AlipayWorkflow.java" lines={alipayCode} fontSize={24} revealAt={alipayCode.map(() => alipayAt)} activeLine={frame >= createAt ? 3 : -1} />
          <div style={{ padding: "24px 26px", border: `1px solid ${palette.surfaceBorder}`, borderRadius: 14, backgroundColor: palette.surface }}>
            <div style={{ color: theme.textMuted, fontSize: 23 }}>同一个创建方法</div>
            <div style={{ fontFamily: theme.font.mono, color: palette.primaryBright, fontSize: 27, marginTop: 24 }}>AlipayWorkflow</div>
            <div style={{ fontSize: 25, marginTop: 13, color: theme.ok }}>→ 支付宝网关</div>
            <div style={{ marginTop: 32, opacity: fadeAt(wechatAt) }}>
              <div style={{ fontFamily: theme.font.mono, color: palette.primaryBright, fontSize: 27 }}>WeChatWorkflow</div>
              <div style={{ fontFamily: theme.font.mono, marginTop: 14, fontSize: 19, lineHeight: 1.8 }}>return new WeChatGateway();</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 30, opacity: fadeAt(refundAt), fontSize: 24, color: theme.textMuted }}>沿一次支付宝退款走一遍</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 19 }}>
          {nodes.map((node, index) => (
            <div key={node.title} style={{ display: "contents" }}>
              {index > 0 && <span style={{ color: palette.primaryBright, fontSize: 37, opacity: fadeAt(node.at) }}>→</span>}
              <div style={{ flex: 1, padding: "19px 25px", border: `1px solid ${frame >= node.at ? palette.primaryBright : palette.surfaceBorder}`, borderRadius: 13, backgroundColor: alpha(palette.primary, frame >= node.at ? 0.14 : 0.03), opacity: 0.25 + 0.75 * fadeAt(node.at) }}>
                <div style={{ fontSize: 28, fontWeight: 700 }}>{node.title}</div>
                <div style={{ color: theme.textMuted, fontSize: 23, marginTop: 10 }}>{node.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
