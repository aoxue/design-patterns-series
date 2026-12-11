import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

const UmlBox: FC<{
  x: number;
  y: number;
  width: number;
  name: string;
  role: string;
  detail?: string;
  opacity?: number;
  highlighted?: boolean;
}> = ({ x, y, width, name, role, detail, opacity = 1, highlighted = false }) => {
  const palette = usePalette();
  const height = detail ? 145 : 105;
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx="12" fill={palette.umlBg} stroke={highlighted ? theme.ok : palette.primaryBright} strokeWidth={highlighted ? 4 : 2} />
      <text x={x + width / 2} y={y + 30} fill={palette.umlBorder} fontFamily={theme.font.sans} fontSize="22" textAnchor="middle">{role}</text>
      <text x={x + width / 2} y={y + 68} fill={palette.bg} fontFamily={theme.font.mono} fontSize="31" fontWeight="700" textAnchor="middle">{name}</text>
      {detail && <>
        <line x1={x} x2={x + width} y1={y + 88} y2={y + 88} stroke={alpha(palette.umlBorder, 0.3)} />
        <text x={x + width / 2} y={y + 121} fill={palette.umlBorder} fontFamily={theme.font.mono} fontSize="23" textAnchor="middle">{detail}</text>
      </>}
    </g>
  );
};

const UmlMarkers: FC<{ prefix: string }> = ({ prefix }) => {
  const palette = usePalette();
  return (
    <defs>
      <marker id={`${prefix}-inherit`} markerWidth="16" markerHeight="16" refX="14" refY="8" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 14 8 L 0 16 Z" fill={palette.bg} stroke={palette.primaryBright} strokeWidth="2" />
      </marker>
      <marker id={`${prefix}-use`} markerWidth="13" markerHeight="14" refX="11" refY="7" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 11 7 L 0 14" fill="none" stroke={palette.primaryBright} strokeWidth="2" />
      </marker>
    </defs>
  );
};

/** 先展示支付宝的一组四角色，创建箭头和使用箭头分别跟随台词出现。 */
export const FactoryUmlRoles: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const parentAt = atWord("抽象流程");
  const childAt = atWord("渠道流程子类");
  const productAt = atWord("支付网关接口");
  const concreteAt = atWord("具体网关把这些操作");
  const useAt = atWord("图上跨过去的这根箭头");
  const createAt = atWord("支付宝子类那根箭头");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={3} title="四个角色 · 流程与创建" />
      <div style={{ position: "absolute", left: 125, right: 125, top: 210 }}>
        <h1 style={{ fontSize: 48, margin: "0 0 22px" }}>谁使用网关，谁创建网关？</h1>
        <svg viewBox="0 0 1600 585" width="100%" height="620">
          <UmlMarkers prefix="roles" />
          <path d="M 310 350 L 310 205" fill="none" stroke={palette.primaryBright} strokeWidth="2.5" markerEnd="url(#roles-inherit)" opacity={fadeAt(childAt)} />
          <path d="M 1250 350 L 1250 205" fill="none" stroke={palette.primaryBright} strokeWidth="2.5" strokeDasharray="9 6" markerEnd="url(#roles-inherit)" opacity={fadeAt(concreteAt)} />
          <path d="M 540 125 L 1020 125" fill="none" stroke={palette.primaryBright} strokeWidth="3" strokeDasharray="9 6" markerEnd="url(#roles-use)" opacity={fadeAt(useAt)} />
          <path d="M 540 402 L 1020 402" fill="none" stroke={palette.primaryBright} strokeWidth="3" strokeDasharray="9 6" markerEnd="url(#roles-use)" opacity={fadeAt(createAt)} />
          <g fill={palette.primaryBright} fontFamily={theme.font.sans} fontSize="27" textAnchor="middle">
            <text x="780" y="105" opacity={fadeAt(useAt)}>父流程使用接口</text>
            <text x="780" y="382" opacity={fadeAt(createAt)}>渠道子类创建具体网关</text>
            <text x="380" y="287" opacity={fadeAt(childAt)}>继承</text>
            <text x="1320" y="287" opacity={fadeAt(concreteAt)}>实现</text>
          </g>
          <UmlBox x={80} y={60} width={460} name="PaymentWorkflow" role="抽象流程 · Creator" detail="# createGateway()" opacity={fadeAt(parentAt)} />
          <UmlBox x={80} y={350} width={460} name="AlipayWorkflow" role="渠道流程子类 · ConcreteCreator" opacity={fadeAt(childAt)} />
          <UmlBox x={1020} y={60} width={460} name="PaymentGateway" role="网关接口 · Product" detail="pay() / refund() / query()" opacity={fadeAt(productAt)} />
          <UmlBox x={1020} y={350} width={460} name="AlipayGateway" role="具体网关 · ConcreteProduct" opacity={fadeAt(concreteAt)} />
          <text x="800" y="535" textAnchor="middle" fill={theme.textMuted} fontFamily={theme.font.sans} fontSize="22">省略本地模拟基类、业务参数及其他方法</text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/** 展开三个渠道后，只追踪云闪付退款的路由、工厂方法和网关调用。 */
export const FactoryUmlChannels: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const expandAt = atWord("微信和云闪付");
  const focusAt = atWord("再沿一笔云闪付退款");
  const routeAt = atWord("入口先按渠道");
  const parentAt = atWord("父类走到工厂方法时");
  const createAt = atWord("请云闪付子类交出网关");
  const refundAt = atWord("最后由这个网关去退款");
  const focusing = frame >= focusAt;
  const channels = [
    { label: "支付宝", creator: "AlipayWorkflow", gateway: "AlipayGateway", y: 260 },
    { label: "微信", creator: "WeChatWorkflow", gateway: "WeChatGateway", y: 390 },
    { label: "云闪付", creator: "UnionPayWorkflow", gateway: "UnionPayGateway", y: 520 },
  ];
  const flow = [
    { title: "入口按渠道找流程", detail: "UnionPayWorkflow", at: routeAt },
    { title: "父类执行退款步骤", detail: "refund(orderId)", at: parentAt },
    { title: "子类交出网关", detail: "UnionPayGateway", at: createAt },
    { title: "网关处理退款", detail: "refund(orderId)", at: refundAt },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={3} title="三个渠道 · 跟踪一笔云闪付退款" />
      <div style={{ position: "absolute", left: 105, right: 105, top: 205 }}>
        <h1 style={{ fontSize: 47, margin: "0 0 8px" }}>三条创建路径，共用同一个网关接口</h1>
        <svg viewBox="0 0 1600 650" width="100%" height="500">
          <UmlMarkers prefix="channels" />
          <path d="M 570 117 L 990 117" stroke={palette.primaryBright} strokeWidth="3" fill="none" strokeDasharray="8 6" markerEnd="url(#channels-use)" />
          <text x="780" y="96" textAnchor="middle" fill={palette.primaryBright} fontSize="27" fontFamily={theme.font.sans}>使用网关接口</text>
          {channels.map((channel, index) => {
            const visible = index === 0 ? 1 : fadeAt(expandAt);
            const opacity = visible * (focusing && index !== 2 ? 0.25 : 1);
            const selected = index === 2 && frame >= routeAt;
            return (
              <g key={channel.label} opacity={opacity}>
                <path d={`M 130 ${channel.y + 53} L 65 ${channel.y + 53} L 65 117 L 130 117`} stroke={palette.primaryBright} strokeWidth="2" fill="none" markerEnd="url(#channels-inherit)" />
                <path d={`M 1430 ${channel.y + 53} L 1510 ${channel.y + 53} L 1510 117 L 1430 117`} stroke={palette.primaryBright} strokeWidth="2" fill="none" strokeDasharray="8 5" markerEnd="url(#channels-inherit)" />
                <path d={`M 570 ${channel.y + 53} L 990 ${channel.y + 53}`} stroke={palette.primaryBright} strokeWidth={selected && frame >= createAt ? 4 : 2} fill="none" strokeDasharray="8 6" markerEnd="url(#channels-use)" />
                <text x="780" y={channel.y + 34} textAnchor="middle" fill={palette.primaryBright} fontFamily={theme.font.sans} fontSize="27">{channel.label} · 创建</text>
                <UmlBox x={130} y={channel.y} width={440} name={channel.creator} role="渠道流程子类" highlighted={selected} />
                <UmlBox x={990} y={channel.y} width={440} name={channel.gateway} role="具体网关" highlighted={selected && frame >= createAt} />
              </g>
            );
          })}
          <UmlBox x={130} y={45} width={440} name="PaymentWorkflow" role="抽象流程" detail="# createGateway()" highlighted={frame >= parentAt} />
          <UmlBox x={990} y={45} width={440} name="PaymentGateway" role="网关接口" detail="pay() / refund() / query()" />
        </svg>
        <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
          {flow.map((step) => (
            <div key={step.title} style={{ flex: 1, border: `1px solid ${frame >= step.at ? palette.primaryBright : palette.surfaceBorder}`, borderRadius: 11, padding: "14px 18px", backgroundColor: palette.surface, opacity: 0.18 + 0.82 * fadeAt(step.at) }}>
              <div style={{ fontSize: 24, fontWeight: 700 }}>{step.title}</div>
              <div style={{ fontSize: 21, fontFamily: theme.font.mono, color: palette.primaryBright, marginTop: 8 }}>{step.detail}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 20, color: theme.textMuted, marginTop: 15 }}>类图省略本地模拟基类，入口路由作为图外调用步骤展示。</div>
      </div>
    </AbsoluteFill>
  );
};
