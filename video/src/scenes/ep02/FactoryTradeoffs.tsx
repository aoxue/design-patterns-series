import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

export const StableChannelChoices: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const singleAt = atWord("系统只接一家");
  const simpleAt = atWord("两三个渠道一直稳定");
  const costAt = atWord("每增加一个流程子类");
  const takeawayAt = atWord("先省下这层");
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={5} title="先看变化与维护成本" />
      <div style={{ position: "absolute", left: 130, right: 130, top: 215 }}>
        <h1 style={{ fontSize: 52, margin: "0 0 45px" }}>渠道还会不会变？</h1>
        <div style={{ display: "flex", gap: 36 }}>
          <div style={{ flex: 1, border: `1px solid ${palette.primaryBright}`, borderRadius: 18, padding: "33px 35px", backgroundColor: palette.surface, opacity: 0.15 + 0.85 * fadeAt(singleAt) }}>
            <div style={{ color: palette.primaryBright, fontSize: 25 }}>一个固定渠道</div>
            <div style={{ fontSize: 37, fontWeight: 700, lineHeight: 1.6, marginTop: 24 }}>网关构造也很直接</div>
            <div style={{ fontSize: 26, color: theme.textMuted, lineHeight: 1.8, marginTop: 22 }}>装配时就知道要哪个对象</div>
            <div style={{ color: palette.primaryBright, fontSize: 35, marginTop: 39 }}>→ 直接构造网关</div>
          </div>
          <div style={{ flex: 1, border: `1px solid ${palette.primaryBright}`, borderRadius: 18, padding: "33px 35px", backgroundColor: palette.surface, opacity: 0.15 + 0.85 * fadeAt(simpleAt) }}>
            <div style={{ color: palette.primaryBright, fontSize: 25 }}>几个稳定渠道</div>
            <div style={{ fontSize: 37, fontWeight: 700, lineHeight: 1.6, marginTop: 24 }}>多个入口要选网关</div>
            <div style={{ fontSize: 26, color: theme.textMuted, lineHeight: 1.8, marginTop: 22 }}>把创建规则集中到同一处</div>
            <div style={{ color: palette.primaryBright, fontSize: 35, marginTop: 39 }}>→ 简单工厂即可</div>
          </div>
        </div>
        <div style={{ marginTop: 38, padding: "24px 32px", borderRadius: 13, border: `1px solid ${theme.warn}`, backgroundColor: alpha(theme.warn, 0.07), opacity: fadeAt(costAt) }}>
          <div style={{ fontSize: 30, color: theme.warn }}>多一个流程子类，就多一处要查找和维护。</div>
        </div>
        <div style={{ marginTop: 26, fontSize: 29, color: theme.textMuted, textAlign: "center", opacity: fadeAt(takeawayAt) }}>渠道名单稳定时，先省下这层。</div>
      </div>
    </AbsoluteFill>
  );
};

export const CreationOrSharedFlow: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const functionAt = atWord("只是要按渠道拿网关");
  const registerAt = atWord("把各渠道的创建函数登记起来");
  const lookupAt = atWord("调用方查到对应的函数");
  const gatewayAt = atWord("调用一下就能得到网关");
  const flowAt = atWord("像码上购这样");
  const subclassAt = atWord("把创建交给子类");
  const outputs = [
    { text: "按渠道查表", at: lookupAt },
    { text: "调用创建函数", at: lookupAt },
    { text: "拿到网关", at: gatewayAt },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={5} title="创建需求与共用流程的取舍" />
      <div style={{ position: "absolute", left: 115, right: 115, top: 215 }}>
        <h1 style={{ fontSize: 49, margin: "0 0 43px" }}>渠道之间，有没有流程可以共用？</h1>
        <div style={{ display: "flex", gap: 34 }}>
          <div style={{ flex: 1, padding: "31px 29px", border: `1px solid ${palette.surfaceBorder}`, borderRadius: 17, backgroundColor: palette.surface, opacity: 0.16 + 0.84 * fadeAt(functionAt) }}>
            <div style={{ color: palette.primaryBright, fontSize: 27 }}>只需按渠道拿网关</div>
            <div style={{ marginTop: 29, fontSize: 34, fontWeight: 700 }}>把创建函数登记起来</div>
            <div style={{ marginTop: 29, padding: "24px 25px", backgroundColor: theme.codeBg, borderRadius: 12, fontSize: 25, lineHeight: 1.9, opacity: fadeAt(registerAt) }}>
              <div>支付宝 → 创建支付宝网关</div>
              <div>微信 → 创建微信网关</div>
              <div>云闪付 → 创建云闪付网关</div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 27 }}>
              {outputs.map((output) => (
                <div key={output.text} style={{ flex: 1, padding: "17px 9px", border: `1px solid ${palette.primaryBright}`, borderRadius: 9, textAlign: "center", fontSize: 24, color: palette.primaryBright, opacity: fadeAt(output.at) }}>{output.text}</div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, padding: "31px 29px", border: `1px solid ${frame >= flowAt ? palette.primaryBright : palette.surfaceBorder}`, borderRadius: 17, backgroundColor: alpha(palette.primary, 0.09), opacity: 0.16 + 0.84 * fadeAt(flowAt) }}>
            <div style={{ color: palette.primaryBright, fontSize: 27 }}>已有共用流程，创建随渠道变化</div>
            <div style={{ marginTop: 29, fontSize: 34, fontWeight: 700 }}>让渠道子类提供网关</div>
            <div style={{ marginTop: 29, padding: "25px 26px", borderRadius: 12, backgroundColor: theme.codeBg }}>
              <div style={{ color: theme.textMuted, fontSize: 23 }}>父类的业务流程</div>
              <div style={{ marginTop: 18, fontSize: 26 }}>校验订单 → 获取网关 → 业务操作</div>
              <div style={{ marginTop: 28, padding: "18px 19px", borderRadius: 10, border: `1px solid ${palette.primaryBright}`, color: palette.primaryBright, opacity: fadeAt(subclassAt) }}>
                <div style={{ fontFamily: theme.font.mono, fontSize: 28 }}>createGateway()</div>
                <div style={{ fontSize: 23, marginTop: 13 }}>由各渠道流程子类实现</div>
              </div>
            </div>
            <div style={{ fontSize: 27, color: palette.primaryBright, marginTop: 30, opacity: fadeAt(subclassAt) }}>新增渠道，沿用父类已经写好的流程。</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
