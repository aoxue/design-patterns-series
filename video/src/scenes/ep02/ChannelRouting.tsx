import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { CodeCard } from "../../components/CodeCard";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { RoughLabel } from "./RoughLabel";

export const ChannelRouting: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const inputAt = atWord("渠道名和订单号");
  const registerAt = atWord("启动时");
  const routeAt = atWord("入口查表");
  const factoryAt = atWord("创建方法");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <RoughLabel section={2} title="重构片段 · 先找流程，再创建网关" />
      <div style={{ position: "absolute", left: 100, right: 100, top: 210 }}>
        <h1 style={{ fontSize: 48, margin: "0 0 33px" }}>请求怎么找到渠道？</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 38 }}>
          <div style={{ border: `1px solid ${palette.surfaceBorder}`, borderRadius: 17, backgroundColor: palette.surface, padding: "28px 30px" }}>
            <div style={{ color: palette.primaryBright, fontSize: 27, fontWeight: 700 }}>① 入口路由</div>
            <div style={{ opacity: fadeAt(inputAt), marginTop: 24, fontSize: 25, color: theme.textMuted }}>渠道 alipay · 订单号</div>
            <div style={{ opacity: fadeAt(registerAt), marginTop: 25, display: "grid", gridTemplateColumns: "170px 1fr", gap: 12, fontFamily: theme.font.mono, fontSize: 25 }}>
              <span style={{ color: palette.primaryBright }}>alipay</span><span>AlipayWorkflow</span>
              <span style={{ color: theme.textMuted }}>wechat</span><span style={{ color: theme.textMuted }}>WeChatWorkflow</span>
            </div>
            <div style={{ marginTop: 28 }}>
              <CodeCard title="C5 · PaymentEntry" fontSize={23} lines={[{ segs: [{ text: "var workflow = workflows.get(channelType);", kind: "kw" }] }]} revealAt={[routeAt]} />
            </div>
            <div style={{ opacity: fadeAt(routeAt), marginTop: 25, fontSize: 28 }}>得到 <span style={{ color: palette.primaryBright }}>AlipayWorkflow</span></div>
          </div>
          <div style={{ border: `1px solid ${frame >= factoryAt ? theme.ok : palette.surfaceBorder}`, borderRadius: 17, backgroundColor: alpha(theme.ok, frame >= factoryAt ? 0.06 : 0), padding: "28px 30px" }}>
            <div style={{ color: theme.ok, fontSize: 27, fontWeight: 700 }}>② 流程中的工厂方法</div>
            <div style={{ opacity: fadeAt(routeAt), marginTop: 28, fontSize: 27 }}>执行继承来的退款流程</div>
            <div style={{ marginTop: 30 }}>
              <CodeCard title="C5 · 交给选中的流程" fontSize={23} lines={[{ segs: [{ text: "return workflowFor(channelType).refund(orderId);" }] }]} revealAt={[routeAt]} />
            </div>
            <div style={{ opacity: fadeAt(factoryAt), marginTop: 30 }}>
              <div style={{ color: palette.primaryBright, fontFamily: theme.font.mono, fontSize: 30 }}>createGateway()</div>
              <div style={{ fontSize: 30, marginTop: 23 }}>↓</div>
              <div style={{ fontSize: 28, marginTop: 15 }}>得到 <span style={{ color: theme.ok }}>AlipayGateway</span></div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 27, fontSize: 26, color: theme.textMuted, opacity: fadeAt(factoryAt) }}>查表把请求交给流程，创建方法把网关交给流程。</div>
      </div>
    </AbsoluteFill>
  );
};
