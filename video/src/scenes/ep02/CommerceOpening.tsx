import type { FC } from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { RoughLabel } from "./RoughLabel";

/** 固定大小的触点与双圈淡出，表现真实操作且不挤动 App 布局。 */
const TapIndicator: FC<{ frame: number; atFrame: number; x: number; y: number; color: string }> = ({ frame, atFrame, x, y, color }) => {
  const opacity = interpolate(frame, [atFrame, atFrame + 2, atFrame + 13, atFrame + 19], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const outerOpacity = interpolate(frame, [atFrame + 3, atFrame + 6, atFrame + 17], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x - 32, top: y - 32, width: 64, height: 64, pointerEvents: "none", zIndex: 4 }}>
      <div style={{ position: "absolute", inset: 0, border: `3px solid ${color}`, borderRadius: "50%", opacity: outerOpacity }} />
      <div style={{ position: "absolute", inset: 12, border: `3px solid ${color}`, borderRadius: "50%", backgroundColor: alpha(theme.text, 0.82), opacity }} />
      <div style={{ position: "absolute", inset: 25, borderRadius: "50%", backgroundColor: color, opacity }} />
    </div>
  );
};

/** 同一订单的付款、申请退款与商城报错均由可见触控触发，再随问候切入品牌。 */
export const CommerceOpening: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const selectTapAt = atWord("云闪付付款");
  const selectResultAt = selectTapAt + 7;
  const paymentTapAt = atWord("一位顾客");
  const paidAt = atWord("付了钱");
  const refundTapAt = atWord("想退款时");
  const refundFormAt = refundTapAt + 8;
  const submitTapAt = atWord("商城却提示");
  const processingAt = submitTapAt + 6;
  const errorAt = atWord("渠道不支持");
  const helloAt = atWord("大家好");
  const storyOut = interpolate(frame, [helloAt, helloAt + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const selected = frame >= selectResultAt;
  const paid = frame >= paidAt;
  const refundForm = frame >= refundFormAt;
  const processing = frame >= processingAt && frame < errorAt;
  const rejected = frame >= errorAt;
  const buttonColor = selected ? palette.primary : alpha(palette.primary, 0.35);
  const stepRows = [
    { number: "01", title: "选云闪付，确认付款", detail: selected ? "已选择云闪付" : "在商城收银台选择付款方式", activeAt: selectTapAt, color: palette.primaryBright },
    { number: "02", title: "同一订单，付款成功", detail: paid ? "ORDER-V0-1 · 已付款" : "等待付款结果", activeAt: paidAt, color: theme.ok },
    { number: "03", title: rejected ? "退款被商城拒绝" : "从这笔订单申请退款", detail: rejected ? "商城提示「渠道不支持」" : processing ? "退款请求正在提交" : "点击申请退款，再提交申请", activeAt: refundTapAt, color: rejected ? theme.danger : palette.primaryBright },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <RoughLabel section={1} title="开场 · 模拟购物 App 操作" />
      <div style={{ position: "absolute", inset: 0, opacity: storyOut }}>
        <div style={{ position: "absolute", left: 350, top: 183, width: 430, height: 700, borderRadius: 39, backgroundColor: theme.deepBg, border: `2px solid ${palette.surfaceBorder}`, padding: 12, boxSizing: "border-box", boxShadow: `0 16px 55px ${alpha(theme.deepBg, 0.42)}` }}>
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 28, backgroundColor: theme.text, color: palette.bg }}>
            <div style={{ height: 24, display: "grid", placeItems: "center" }}><div style={{ width: 74, height: 6, borderRadius: 4, backgroundColor: palette.bg }} /></div>
            <div style={{ height: 57, padding: "0 23px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${alpha(palette.umlBorder, 0.15)}` }}>
              <span style={{ fontSize: 30, color: palette.umlBorder }}>‹</span>
              <span style={{ fontSize: 25, fontWeight: 700 }}>码上购商城</span>
              <span style={{ fontSize: 22, color: palette.umlBorder }}>•••</span>
            </div>
            <div style={{ padding: "26px 24px" }}>
              <div style={{ fontSize: 30, fontWeight: 700 }}>{paid ? "订单详情" : "收银台"}</div>
              <div style={{ marginTop: 24, padding: "20px 18px", borderRadius: 15, border: `1px solid ${alpha(palette.umlBorder, 0.2)}`, backgroundColor: palette.umlBg }}>
                <div style={{ color: palette.umlBorder, fontSize: 20 }}>商城订单</div>
                <div style={{ fontFamily: theme.font.mono, fontSize: 25, marginTop: 13 }}>ORDER-V0-1</div>
                {paid && <div style={{ marginTop: 18, color: palette.umlBorder, fontSize: 21 }}>付款方式 · 云闪付</div>}
              </div>
              {paid ? (
                <div style={{ marginTop: 32 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                    <span style={{ width: 43, height: 43, borderRadius: "50%", backgroundColor: theme.ok, color: palette.bg, display: "grid", placeItems: "center", fontSize: 29 }}>✓</span>
                    <span style={{ fontSize: 31, fontWeight: 700 }}>付款成功</span>
                  </div>
                  <div style={{ position: "absolute", left: 24, right: 24, top: 453, height: 56, display: "grid", placeItems: "center", border: `2px solid ${palette.primary}`, borderRadius: 12, color: palette.umlBorder, fontSize: 27, fontWeight: 600 }}>申请退款</div>
                </div>
              ) : (
                <div style={{ marginTop: 33 }}>
                  <div style={{ fontSize: 21, color: palette.umlBorder, marginBottom: 17 }}>选择付款方式</div>
                  <div style={{ height: 74, display: "flex", alignItems: "center", padding: "0 19px", border: `2px solid ${selected ? palette.primary : alpha(palette.umlBorder, 0.2)}`, borderRadius: 14, backgroundColor: selected ? palette.umlBg : theme.text }}>
                    <span style={{ fontSize: 29, fontWeight: 600 }}>云闪付</span>
                    <span style={{ marginLeft: "auto", width: 28, height: 28, borderRadius: "50%", border: `2px solid ${selected ? palette.primary : alpha(palette.umlBorder, 0.35)}`, display: "grid", placeItems: "center", backgroundColor: selected ? palette.primary : "transparent", color: theme.text, fontSize: 22 }}>{selected ? "✓" : ""}</span>
                  </div>
                  <div style={{ position: "absolute", left: 24, right: 24, top: 532, height: 59, display: "grid", placeItems: "center", borderRadius: 13, backgroundColor: buttonColor, color: theme.text, fontSize: 28, fontWeight: 600 }}>{frame >= paymentTapAt + 7 ? "付款中……" : "确认付款"}</div>
                </div>
              )}
            </div>
            {refundForm && (
              <>
                <div style={{ position: "absolute", inset: 0, backgroundColor: alpha(palette.bg, 0.22) }} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250, padding: "27px 26px", boxSizing: "border-box", borderRadius: "23px 23px 0 0", backgroundColor: theme.text, opacity: fadeAt(refundFormAt, 6) }}>
                  <div style={{ fontSize: 28, fontWeight: 700 }}>申请退款</div>
                  <div style={{ marginTop: 20, color: palette.umlBorder, fontSize: 23 }}>将原路退回云闪付</div>
                  <div style={{ position: "absolute", left: 26, right: 26, bottom: 44, height: 59, borderRadius: 12, backgroundColor: palette.primary, color: theme.text, display: "flex", alignItems: "center", justifyContent: "center", gap: 11, fontSize: 27, fontWeight: 600 }}>
                    {processing && <span style={{ fontSize: 22, letterSpacing: 3, opacity: 0.6 + Math.sin(frame / 3) * 0.3 }}>•••</span>}
                    <span>{processing ? "提交中" : "提交申请"}</span>
                  </div>
                </div>
              </>
            )}
            {rejected && (
              <div style={{ position: "absolute", inset: 0, backgroundColor: alpha(palette.bg, 0.38), display: "grid", placeItems: "center", opacity: fadeAt(errorAt, 6) }}>
                <div style={{ width: 320, boxSizing: "border-box", padding: "27px 25px 0", borderRadius: 19, backgroundColor: theme.text, textAlign: "center", overflow: "hidden" }}>
                  <div style={{ color: palette.umlBorder, fontSize: 22 }}>码上购商城</div>
                  <div style={{ marginTop: 24, color: theme.danger, fontSize: 33, fontWeight: 700 }}>渠道不支持</div>
                  <div style={{ marginTop: 20, fontSize: 22, lineHeight: 1.6 }}>退款申请未能提交</div>
                  <div style={{ margin: "28px -25px 0", padding: "18px 0", borderTop: `1px solid ${alpha(palette.umlBorder, 0.2)}`, fontSize: 25, color: palette.umlBorder }}>知道了</div>
                </div>
              </div>
            )}
            {!paid && <TapIndicator frame={frame} atFrame={selectTapAt} x={330} y={388} color={palette.primary} />}
            {!paid && <TapIndicator frame={frame} atFrame={paymentTapAt} x={200} y={561} color={palette.umlBorder} />}
            {!refundForm && <TapIndicator frame={frame} atFrame={refundTapAt} x={200} y={481} color={palette.primary} />}
            <TapIndicator frame={frame} atFrame={submitTapAt} x={200} y={600} color={palette.umlBorder} />
            <div style={{ position: "absolute", bottom: 8, left: "50%", marginLeft: -53, width: 106, height: 4, backgroundColor: palette.bg, borderRadius: 3, opacity: 0.4 }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 925, top: 220, width: 660 }}>
          <div style={{ color: palette.primaryBright, fontSize: 24, letterSpacing: 3 }}>顾客视角 · 本地模拟</div>
          <h1 style={{ fontSize: 49, lineHeight: 1.5, margin: "20px 0 35px" }}>跟着这笔订单，<br />操作一次付款和退款。</h1>
          <div style={{ display: "flex", flexDirection: "column", gap: 19 }}>
            {stepRows.map((step) => {
              const active = frame >= step.activeAt;
              return (
                <div key={step.number} style={{ display: "flex", gap: 20, alignItems: "flex-start", padding: "20px 23px", border: `1px solid ${active ? alpha(step.color, 0.8) : palette.surfaceBorder}`, borderRadius: 13, backgroundColor: active ? alpha(step.color, 0.07) : palette.surface, opacity: active ? 1 : 0.48 }}>
                  <span style={{ fontFamily: theme.font.mono, color: active ? step.color : theme.textMuted, fontSize: 26 }}>{step.number}</span>
                  <div>
                    <div style={{ fontSize: 29, fontWeight: 600 }}>{step.title}</div>
                    <div style={{ marginTop: 10, color: active ? step.color : theme.textMuted, fontSize: 23 }}>{step.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, opacity: fadeAt(helloAt + 6) }}>
        <div style={{ color: palette.primaryBright, fontSize: 26, letterSpacing: 5 }}>EP02 · 创建型</div>
        <div style={{ fontSize: 84, fontWeight: 700 }}>码上购 · 设计模式</div>
        <div style={{ color: theme.textMuted, fontSize: 32 }}>用一家虚构商城的代码，讲清设计模式</div>
        <div style={{ marginTop: 16, color: palette.primaryBright, fontSize: 43 }}>工厂方法 Factory Method</div>
      </div>
    </AbsoluteFill>
  );
};
