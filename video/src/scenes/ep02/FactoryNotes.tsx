import type { FC } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, getPalette, theme } from "../../theme";

export const FACTORY_NOTES_FRAMES = 600;

/** 独立阅读卡按阅读帧数淡入淡出，内容与分镜附录 E 一致。 */
export const FactoryNotes: FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getPalette("creational");
  const fadeFrames = Math.round(fps * 0.6);
  const opacity = interpolate(frame, [0, fadeFrames, frames - fadeFrames - 1, frames - 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boxStyle = { border: `2px solid ${palette.umlBorder}`, borderRadius: 9, backgroundColor: palette.umlBg, padding: "21px 12px", textAlign: "center" as const, fontFamily: theme.font.mono, fontSize: 22 };
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg, fontFamily: theme.font.sans }}>
      <div style={{ position: "absolute", inset: "64px 80px", padding: "45px 58px", boxSizing: "border-box", borderRadius: 24, borderTop: `8px solid ${palette.primary}`, backgroundColor: theme.text, color: palette.bg, opacity }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: palette.umlBorder, fontSize: 28, fontWeight: 700 }}>模式笔记 <span style={{ marginLeft: 18, fontFamily: theme.font.mono, fontWeight: 400 }}>02 / 23</span></div>
          <div style={{ display: "flex", gap: 15, alignItems: "center", fontSize: 26, fontWeight: 700 }}><Img src={staticFile("brand/mashanggou-logo.png")} style={{ width: 62, height: 60, objectFit: "contain" }} />码上购</div>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 23 }}>
          <span style={{ fontSize: 67, fontWeight: 800 }}>工厂方法</span>
          <span style={{ color: palette.umlBorder, fontFamily: theme.font.mono, fontSize: 36 }}>Factory Method</span>
          <span style={{ marginLeft: "auto", fontSize: 25, color: palette.umlBorder }}>创建型</span>
        </div>
        <div style={{ marginTop: 29, height: 2, backgroundColor: alpha(palette.umlBorder, 0.2) }} />
        <div style={{ display: "grid", gridTemplateColumns: "820px 1fr", gap: 50, marginTop: 39 }}>
          <div>
            <div style={{ fontSize: 25, fontWeight: 700, color: palette.umlBorder }}>核心意图</div>
            <div style={{ marginTop: 17, fontSize: 39, lineHeight: 1.7, fontWeight: 600 }}>在父类声明创建方法，<br />由子类决定创建哪个具体对象。</div>
            <div style={{ marginTop: 34, fontSize: 25, fontWeight: 700, color: palette.umlBorder }}>适用场景</div>
            <div style={{ marginTop: 17, fontSize: 30, lineHeight: 1.8 }}>01　流程已共用，网关类型随渠道变化。<br />02　新增渠道时，希望沿用已有流程。</div>
            <div style={{ marginTop: 31, backgroundColor: palette.umlBg, borderLeft: `4px solid ${palette.primary}`, padding: "18px 23px" }}>
              <div style={{ fontSize: 23, color: palette.umlBorder }}>本集案例</div>
              <div style={{ fontSize: 27, lineHeight: 1.7, marginTop: 8 }}>支付流程共用扣款、退款、查询步骤，<br />渠道子类负责创建网关。</div>
            </div>
          </div>
          <div style={{ borderLeft: `2px solid ${alpha(palette.umlBorder, 0.18)}`, paddingLeft: 36 }}>
            <div style={{ color: palette.umlBorder, fontWeight: 700, fontSize: 25, marginBottom: 29 }}>结构速记</div>
            <div style={{ position: "relative", width: 650, height: 340 }}>
              <svg viewBox="0 0 650 340" width="100%" height="340" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                <defs>
                  <marker id="factory-note-triangle" markerWidth="13" markerHeight="13" refX="12" refY="6" orient="auto">
                    <path d="M 0 0 L 12 6 L 0 12 Z" fill={theme.text} stroke={palette.umlBorder} strokeWidth="1.4" />
                  </marker>
                  <marker id="factory-note-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
                    <path d="M 0 0 L 8 5 L 0 10" fill="none" stroke={palette.umlBorder} strokeWidth="1.6" />
                  </marker>
                </defs>
                <path d="M 143 240 L 143 124" stroke={palette.umlBorder} strokeWidth="2" fill="none" markerEnd="url(#factory-note-triangle)" />
                <path d="M 507 240 L 507 124" stroke={palette.umlBorder} strokeWidth="2" fill="none" strokeDasharray="7 5" markerEnd="url(#factory-note-triangle)" />
                <path d="M 286 72 L 364 72" stroke={palette.umlBorder} strokeWidth="2" fill="none" strokeDasharray="6 4" markerEnd="url(#factory-note-arrow)" />
                <path d="M 286 281 L 364 281" stroke={palette.umlBorder} strokeWidth="2" fill="none" strokeDasharray="6 4" markerEnd="url(#factory-note-arrow)" />
                <g fill={palette.umlBorder} fontSize="19" textAnchor="middle">
                  <text x="325" y="54">使用</text>
                  <text x="325" y="264">创建</text>
                  <text x="182" y="190">继承</text>
                  <text x="548" y="190">实现</text>
                </g>
              </svg>
              <div style={{ ...boxStyle, position: "absolute", left: 0, top: 20, width: "44%", height: 104, boxSizing: "border-box" }}><div>PaymentWorkflow</div><div style={{ fontSize: 18, marginTop: 14, color: palette.umlBorder }}>createGateway()</div></div>
              <div style={{ ...boxStyle, position: "absolute", right: 0, top: 20, width: "44%", height: 104, boxSizing: "border-box", display: "grid", placeItems: "center" }}>PaymentGateway</div>
              <div style={{ ...boxStyle, position: "absolute", left: 0, top: 240, width: "44%", height: 82, boxSizing: "border-box" }}>AlipayWorkflow</div>
              <div style={{ ...boxStyle, position: "absolute", right: 0, top: 240, width: "44%", height: 82, boxSizing: "border-box" }}>AlipayGateway</div>
            </div>
            <div style={{ marginTop: 32, color: palette.umlBorder, fontSize: 25, lineHeight: 1.9 }}>父流程使用网关接口。<br />渠道子类创建具体网关。</div>
            <div style={{ fontSize: 19, marginTop: 15, color: alpha(palette.bg, 0.7) }}>省略本地模拟基类与业务方法</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
