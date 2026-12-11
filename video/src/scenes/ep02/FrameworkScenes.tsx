import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useAnchors, usePalette, type SceneProps } from "../../scene-kit";
import { alpha, theme } from "../../theme";
import { SceneLabel } from "./SceneLabel";

/** 系列固定环节保留扫描光环和双例预告，使用本期的两个真实创建点。 */
export const FactoryFrameworkIntro: FC<SceneProps> = ({ frames }) => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  const sweep = interpolate(frame, [0, frames], [0, 360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const visible = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const chips = interpolate(frame, [18, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: theme.deepBg, alignItems: "center", justifyContent: "center" }}>
      <SceneLabel section={4} title="框架里的创建扩展点" />
      {[300, 380].map((size, index) => (
        <div key={size} style={{ position: "absolute", width: size, height: size, borderRadius: "50%", border: `2px solid ${palette.surfaceBorder}`, borderTopColor: palette.primaryBright, opacity: 0.5, transform: `rotate(${sweep + index * 180}deg)` }} />
      ))}
      <div style={{ fontSize: 29, color: theme.textMuted, letterSpacing: 8, marginBottom: 30, opacity: visible }}>码上购 · 设计模式 · 固定环节</div>
      <div style={{ fontSize: 110, fontWeight: 700, letterSpacing: 14, opacity: visible, textShadow: `0 0 60px ${alpha(palette.primary, 0.4)}` }}>框架<span style={{ color: palette.primaryBright }}>影子</span></div>
      <div style={{ marginTop: 35, fontSize: 35, color: theme.textMuted, opacity: chips }}>父类的流程里，也留着子类的创建方法</div>
      <div style={{ display: "flex", gap: 28, marginTop: 68, opacity: chips }}>
        {["JDK · AbstractExecutorService", "Spring · AbstractFactoryBean"].map((name) => (
          <div key={name} style={{ fontFamily: theme.font.mono, fontSize: 25, border: `1px solid ${palette.surfaceBorder}`, borderRadius: 40, padding: "14px 27px", backgroundColor: alpha(palette.surface, 0.8) }}>{name}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const MethodStep: FC<{ title: string; method: string; detail: string; active: boolean; opacity: number }> = ({ title, method, detail, active, opacity }) => {
  const palette = usePalette();
  return (
    <div style={{ flex: 1, minWidth: 0, border: `2px solid ${active ? palette.primaryBright : palette.surfaceBorder}`, borderRadius: 16, backgroundColor: active ? alpha(palette.primary, 0.12) : palette.surface, padding: "27px 23px", opacity }}>
      <div style={{ fontSize: 25, color: palette.primaryBright, marginBottom: 28 }}>{title}</div>
      <div style={{ fontFamily: theme.font.mono, fontSize: 25, fontWeight: 700, whiteSpace: "nowrap" }}>{method}</div>
      <div style={{ marginTop: 24, fontSize: 23, lineHeight: 1.7, color: theme.textMuted }}>{detail}</div>
    </div>
  );
};

/** 方法名标签对应 JDK 17 的 submit(Runnable) 调用路径。 */
export const ExecutorFactoryHook: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const submitAt = atWord("你提交一个任务");
  const createAt = atWord("先把任务包起来");
  const executeAt = atWord("再交给执行方法");
  const returnAt = atWord("最后把包装好的任务对象还给你");
  const defaultAt = atWord("默认实现");
  const overrideAt = atWord("子类可以覆写创建方法");
  const echoAt = atWord("就像刚才的支付流程");
  const steps = [
    { title: "提交入口", method: "submit(Runnable)", detail: "收到调用方的任务", at: submitAt },
    { title: "可覆写的创建点", method: "newTaskFor(task, null)", detail: "将任务包装为 ftask", at: createAt },
    { title: "交给执行方法", method: "execute(ftask)", detail: "执行刚创建的包装对象", at: executeAt },
    { title: "返回同一个对象", method: "return ftask", detail: "调用方通过 Future 等待结束", at: returnAt },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={4} title="JDK 17 · 任务包装的创建点" />
      <div style={{ position: "absolute", left: 105, right: 105, top: 215 }}>
        <h1 style={{ fontSize: 48, margin: "0 0 19px" }}>任务提交时，谁决定包装对象？</h1>
        <div style={{ fontFamily: theme.font.mono, fontSize: 32, color: palette.primaryBright }}>AbstractExecutorService</div>
        <div style={{ display: "flex", alignItems: "stretch", gap: 19, marginTop: 48 }}>
          {steps.map((step, index) => (
            <div key={step.title} style={{ display: "contents" }}>
              {index > 0 && <div style={{ alignSelf: "center", fontSize: 34, color: palette.primaryBright, opacity: fadeAt(step.at) }}>→</div>}
              <MethodStep title={step.title} method={step.method} detail={step.detail} active={frame >= step.at} opacity={0.18 + 0.82 * fadeAt(step.at)} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 29, marginTop: 42 }}>
          <div style={{ flex: 1, padding: "23px 29px", borderRadius: 12, backgroundColor: palette.surface, border: `1px solid ${palette.surfaceBorder}`, opacity: fadeAt(defaultAt) }}>
            <div style={{ color: theme.textMuted, fontSize: 24 }}>默认创建</div>
            <div style={{ fontFamily: theme.font.mono, fontSize: 31, marginTop: 14 }}>FutureTask</div>
          </div>
          <div style={{ flex: 1, padding: "23px 29px", borderRadius: 12, backgroundColor: alpha(palette.primary, 0.1), border: `1px solid ${palette.primaryBright}`, opacity: fadeAt(overrideAt) }}>
            <div style={{ color: palette.primaryBright, fontSize: 24 }}>子类可覆写 newTaskFor()</div>
            <div style={{ fontSize: 29, marginTop: 14 }}>换成自己的任务包装</div>
          </div>
        </div>
        <div style={{ marginTop: 28, textAlign: "center", fontSize: 27, color: palette.primaryBright, opacity: fadeAt(echoAt) }}>提交主流程已经写好，创建点留给子类。</div>
      </div>
    </AbsoluteFill>
  );
};

/** singleton 工厂在初始化时创建并缓存产品，图中分开工厂本身与产品对象。 */
export const SpringFactoryHook: FC<SceneProps> = ({ leadFrames, audioFrames }) => {
  const { frame, atWord, fadeAt } = useAnchors(leadFrames, audioFrames);
  const palette = usePalette();
  const singletonAt = atWord("工厂对外提供的是同一个对象");
  const initAt = atWord("父类会在初始化时");
  const createAt = atWord("调用创建方法");
  const storeAt = atWord("保存造好的对象");
  const subclassAt = atWord("由子类实现那个方法");
  const steps = [
    { title: "父类管理初始化", method: "afterPropertiesSet()", detail: "工厂使用 singleton 配置", at: initAt },
    { title: "调用子类创建方法", method: "createInstance()", detail: "决定实际创建什么产品", at: createAt },
    { title: "保存产品对象", method: "singletonInstance", detail: "后续对外提供同一产品", at: storeAt },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <SceneLabel section={4} title="Spring · 工厂管理创建时机" />
      <div style={{ position: "absolute", left: 125, right: 125, top: 215 }}>
        <h1 style={{ fontSize: 48, margin: "0 0 19px" }}>父类管初始化，子类决定产品</h1>
        <div style={{ fontFamily: theme.font.mono, fontSize: 33, color: palette.primaryBright }}>AbstractFactoryBean</div>
        <div style={{ display: "flex", gap: 26, alignItems: "stretch", marginTop: 45 }}>
          {steps.map((step, index) => (
            <div key={step.title} style={{ display: "contents" }}>
              {index > 0 && <div style={{ alignSelf: "center", color: palette.primaryBright, fontSize: 35, opacity: fadeAt(step.at) }}>→</div>}
              <MethodStep title={step.title} method={step.method} detail={step.detail} active={frame >= step.at} opacity={0.18 + 0.82 * fadeAt(step.at)} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "center", marginTop: 42, opacity: fadeAt(singletonAt) }}>
          <div style={{ flex: 1, padding: "25px 30px", borderRadius: 13, backgroundColor: palette.surface, border: `1px solid ${palette.surfaceBorder}` }}>
            <div style={{ color: theme.textMuted, fontSize: 24 }}>工厂本身</div>
            <div style={{ fontFamily: theme.font.mono, fontSize: 29, marginTop: 17 }}>AbstractFactoryBean&lt;T&gt;</div>
          </div>
          <div style={{ textAlign: "center", color: palette.primaryBright, fontSize: 24 }}><div>创建并保存</div><div style={{ fontSize: 35, marginTop: 9 }}>→</div></div>
          <div style={{ flex: 1, padding: "25px 30px", borderRadius: 13, backgroundColor: alpha(theme.ok, 0.07), border: `1px solid ${theme.ok}`, opacity: 0.22 + 0.78 * fadeAt(storeAt) }}>
            <div style={{ color: theme.ok, fontSize: 24 }}>工厂生产的产品</div>
            <div style={{ fontSize: 29, marginTop: 17 }}>T · 业务对象</div>
          </div>
        </div>
        <div style={{ marginTop: 28, textAlign: "center", fontFamily: theme.font.mono, fontSize: 27, color: palette.primaryBright, opacity: fadeAt(subclassAt) }}>createInstance() 由子类实现</div>
      </div>
    </AbsoluteFill>
  );
};
