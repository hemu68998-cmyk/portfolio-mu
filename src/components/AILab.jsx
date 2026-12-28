import { useEffect, useRef, useState } from 'react'
import Channel from './Channel'
import { dushulang, film } from '../data/content'
import { assetPath } from '../lib/assetPath'
import './AILab.css'

const OLED_STATES = [
  { label: '待机', src: assetPath('/lab/xiaoman/cat-oled-v44-idle.gif'), title: '小咪', sub: '叫我“小咪小咪”' },
  { label: '倾听', src: assetPath('/lab/xiaoman/cat-oled-v44-listen.gif'), title: '我在听', sub: '您慢慢说' },
  { label: '思考', src: assetPath('/lab/xiaoman/cat-oled-v44-think.gif'), title: '我想想', sub: '请稍等一下' },
  { label: '回应', src: assetPath('/lab/xiaoman/cat-oled-v44-speak.gif'), title: '小咪在说', sub: '随时可以打断我' },
  { label: '日常', src: assetPath('/lab/xiaoman/cat-oled-daily.png'), title: '生活提醒', sub: '为您核对时间' },
  { label: '学习', src: assetPath('/lab/xiaoman/cat-oled-learn.png'), title: '一起学一学', sub: '每次只讲一步' },
  { label: '食谱', src: assetPath('/lab/xiaoman/cat-oled-recipe.png'), title: '整理食谱', sub: '记下您的好手艺' },
  { label: '故事', src: assetPath('/lab/xiaoman/cat-oled-story.png'), title: '记录回忆', sub: '慢慢讲给我听' },
  { label: '家庭', src: assetPath('/lab/xiaoman/cat-oled-family.png'), title: '和家人分享', sub: '由您决定是否发送' },
  { label: '确认', src: assetPath('/lab/xiaoman/cat-oled-confirm.png'), title: '这样改对吗？', sub: '请您确认一下' },
  { label: '已保存', src: assetPath('/lab/xiaoman/cat-oled-v44-saved.gif'), title: '已保存', sub: '收进您的作品本了' },
  { label: '已分享', src: assetPath('/lab/xiaoman/cat-oled-shared.png'), title: '已分享', sub: '家人现在能看到了' },
  { label: '已取消', src: assetPath('/lab/xiaoman/cat-oled-cancel.png'), title: '已取消', sub: '原内容为您保留' },
  { label: '连接中', src: assetPath('/lab/xiaoman/cat-oled-connect.png'), title: '正在连接', sub: '请稍候片刻' },
  { label: '已离线', src: assetPath('/lab/xiaoman/cat-oled-offline.png'), title: '网络断开', sub: '草稿已为您暂存' },
  { label: '请重试', src: assetPath('/lab/xiaoman/cat-oled-error.png'), title: '没能保存', sub: '可以再试一次' },
]

const DUSHULANG_TITLE = '《读书郎 AI 错题本》'
const DUSHULANG_NOTES = [
  '3 套角色三视图视觉锚点',
  '跨镜头人物与场景稳定一致',
  '聚焦「一拍自动收录」核心痛点',
  '完整演绎「工具→管家」产品升级',
]

const AI_PROJECTS = [
  {
    tab: '个人 AI 商业项目',
    title: '打通 AI 全流程 · 数字商品商业化闭环',
    lead: '从 0 到 1 独立用 AI 打通创意设计、产品制作到上架变现的全流程，不到两周推出 20 款+ 数字商品，实现 110 万+ 小红书曝光量与 1,000+ 真实付费订单。',
    metrics: [
      ['110 万+', '不到两周 · 小红书曝光量'],
      ['1,000+', '真实付费订单'],
      ['20 款+', '不到两周上线商品'],
    ],
    slides: [
      {
        type: 'poster-trio',
        label: '真实数据与爆款实证',
        items: [
          { src: assetPath('/lab/commerce/notes-mosaic.jpg?v=20261228'), caption: 'Top 6 爆款笔记真实播放与点赞表现（内容及账号信息已脱敏打码）' },
          { src: assetPath('/lab/commerce/orders-proof.jpg?v=20261226'), caption: '平台真实成交订单后台（累计 1,063 单 · 买家与商品详情已脱敏）' },
          { src: assetPath('/lab/commerce/data-proof.jpg?v=20261228'), caption: '近 30 日平台真实后台数据（曝光 111.8 万 · 观看 10.9 万 · 首页推荐 89%）' },
          { src: assetPath('/lab/commerce/data-proof-7d.jpg'), caption: '近 7 日平台真实后台数据（曝光 71.8 万 · 环比 +703%）' },
        ],
      },
    ],
    notes: [
      ['项目内容', '独立用 AI 打通从创意设计、自动化生产交付、宣传物料渲染到「内容种草—自动发货—云端分发」的完整商业闭环，将单款数字商品的制作周期从数小时压缩至几分钟；不到两周推出 20 款+ 个性化数字商品，实现 110 万+ 小红书曝光量与 1,000+ 真实付费订单。'],
    ],
  },
  {
    tab: '小咪 AI智能音响',
    title: '小咪 AI 智能音响',
    lead: '面向 60—80 岁居家老人的适老化 AI 协作音响与双端小程序，跑通从硬件真机语音对话到代际共享的端到端 AI 产品落地。',
    ctaLabel: '体验小咪双端原型',
    ctaHref: assetPath('/demos/xiaoman/index.html'),
    slides: [
      { src: assetPath('/lab/xiaoman/speaker-desk.jpg'), label: '居家桌面实景', fit: 'cover' },
      { type: 'oled-interactive', src: assetPath('/lab/xiaoman/speaker-front-blank.jpg'), label: '硬件动效交互' },
      { src: assetPath('/lab/xiaoman/speaker-3view.jpg'), label: '工业三视图', fit: 'contain', bg: '#F3F1EB' },
    ],
    notes: [
      ['发现问题', '60—80 岁居家老人有丰富的生活经验与表达意愿，但使用通用手机 AI 时卡在三重门槛：解锁找入口链条长、难以一次组织完整指令、聊天记录无法沉淀为可核对并自主分享的作品。'],
      ['解决方案', '确立「我表达，AI 协助，我决定」的协作范式，设计「对话层—六态任务状态机—后端门控」架构；用强约束 System Prompt 实现情境式能力发现、一次一问与局部语音纠错，模型仅输出结构化意图。'],
      ['工程落地', '完成 ESP32-S3 实体触屏开发板烧录、16 态屏幕动效（V4.4，212.9 KB）与千问全链路语音（ASR / LLM / TTS）真机联调，并联动双端小程序硬性落地 8 条隐私门控与 40/40 自动化验收。'],
    ],
  },
  {
    tab: 'ReClass · 智元机器人实训',
    title: 'ReClass · 智元机器人模拟课堂',
    lead: '基于智元 X2 具身机器人的师范生模拟课堂实训系统，打通 AI 教案解析、多机课堂行为编排与时间轴证据化 AI 诊断全链路。',
    ctaLabel: '体验课堂实训原型',
    ctaHref: assetPath('/demos/reclass/ReClass.html'),
    videoSrc: assetPath('/lab/reclass/reclass-concept.mp4'),
    videoTitle: 'ReClass · 智元机器人模拟课堂 AIGC 概念宣传片',
    videoPoster: assetPath('/lab/reclass/classroom-scene.jpg'),
    slides: [
      { src: assetPath('/lab/reclass/classroom-scene.jpg'), label: '智元机器人实训课堂', fit: 'cover' },
      { src: assetPath('/lab/reclass/linkcraft-raise.jpg'), label: '灵犀 X2 动作编排实测', fit: 'cover' },
      { src: assetPath('/lab/reclass/urdf-6poses.jpg'), label: '全关节 URDF 姿态仿真', fit: 'contain', bg: '#0C1222' },
    ],
    notes: [
      ['发现问题', '师范生上岗前缺少低风险、高频次的真实课堂突发状况演练机会；传统同学扮演式微格教学难以稳定复现学生注意力波动与追问，课后也缺乏可回溯的客观教学证据。'],
      ['解决方案', '构建「教案 LLM 解析 → 情境参数生成 → FSM 课堂行为编排引擎」三段式管线，将教学环节自动映射至 30 项标准化课堂事件卡，并在课后串联录音、转写与行为日志生成片段级 AI 诊断。'],
      ['工程落地', '深度对接智元 X2 官方开发平台与 AimDK 仿真链路，沉淀 28 项智元机器人课堂学生行为素材库并完成全关节 URDF 姿态仿真，独立交付免构建交互控制台原型。'],
    ],
  },
  {
    tab: '百度网盘学习计划小程序',
    title: '百度网盘学习计划小程序',
    lead: '面向备考人群的网盘课程智能排期小程序，授权接入百度网盘目录，将零散视频与讲义按考期和每日可用时长自动拆解为每日任务。',
    ctaLabel: '体验学习计划原型',
    ctaHref: `${assetPath('/plan.html')}#create`,
    slides: [
      { src: assetPath('/journey/study-plan.jpg'), label: '核心引导与智能排期', fit: 'contain', bg: '#edf1f7' },
    ],
    notes: [
      ['发现问题', '备考资料在网盘里按文件夹零散存放，视频按分钟计、PDF 与讲义按页计，学习者很难直观估算每日合理任务量，一旦漏学也容易打乱整体考期进度。'],
      ['解决方案', '建立「每日可用时长 → 考期反向校验 → 漏学自动顺延」智能排期模型，支持顺序与交替双策略；全程通过「需求规格 → Prompt 任务拆解 → AI Coding 联调」快速跑通课程解析与考期冲突预警。'],
      ['工程落地', '支持授权绑定百度网盘读取视频、PDF、Word 与 PPT 课程资源；同时在作品集内提供免登录演示环境，可直接体验创建计划、缩短考期触发预警与每日任务动态重排。'],
    ],
  },
  {
    tab: '数字展览平台',
    title: '数字展览平台',
    lead: '为解决艺术生作品集排版与更新繁琐而打造的无限画布数字展厅，集成空间自由浏览、轻量详情弹窗与独立作品管理面板。',
    slides: [
      { src: assetPath('/lab/exhibit-canvas.jpg'), label: '无限画布预览', fit: 'cover' },
    ],
    notes: [
      ['发现问题', '艺术生制作和维护作品集非常麻烦：静态 PDF 每次增删作品都要重新排版导出，传统列表式网页又割裂了作品之间的视觉与空间关联，访客点开详情后也难以回到原浏览位置。'],
      ['解决方案', '摒弃线性列表，定义「无限画布自由探索 + 轻量详情弹窗 + 独立管理面板」三层架构；通过 AI Coding 从 0 到 1 自主实现画布坐标变换、滚轮缩放、惯性拖拽与关键词检索居中定位。'],
      ['工程落地', '把艺术生作品集频繁更新的痛点转化为独立可维护的 Web 策展工具，完整跑通从痛点洞察、提示词工程、前端交互实现到线上发布的 AI 产品全链路。'],
    ],
  },
]

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 3.25L12.5 8L4.5 12.75V3.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function AILab() {
  const [activeProject, setActiveProject] = useState(0)
  const [activeSlide, setActiveSlide] = useState(0)
  const [activeOled, setActiveOled] = useState(1)
  const [activeFilm, setActiveFilm] = useState(0)
  const [oledSwitching, setOledSwitching] = useState(false)
  const [zoomMedia, setZoomMedia] = useState(null)
  const [videoMedia, setVideoMedia] = useState(null)

  const videoDialogRef = useRef(null)
  const videoElRef = useRef(null)
  const zoomDialogRef = useRef(null)

  const project = AI_PROJECTS[activeProject]
  const slide = project.slides[activeSlide] || project.slides[0]
  const isOled = slide.type === 'oled-interactive'
  const isTrio = slide.type === 'poster-trio'
  const isInteractive = isOled || isTrio
  const oledState = OLED_STATES[activeOled]

  useEffect(() => {
    const dlg = videoDialogRef.current
    if (!dlg) return
    if (videoMedia) {
      if (!dlg.open) dlg.showModal()
      videoElRef.current?.play().catch(() => {})
    } else if (dlg.open) {
      dlg.close()
    }
  }, [videoMedia])

  useEffect(() => {
    const dlg = zoomDialogRef.current
    if (!dlg) return
    if (zoomMedia) {
      if (!dlg.open) dlg.showModal()
    } else if (dlg.open) {
      dlg.close()
    }
  }, [zoomMedia])

  const switchOled = (nextIdx) => {
    if (nextIdx === activeOled) return
    setOledSwitching(true)
    window.setTimeout(() => {
      setActiveOled(nextIdx)
      setOledSwitching(false)
    }, 110)
  }

  return (
    <>
      <section className="lab lab-showcase" id="lab">
        <div className="lab-shell lab-showcase-shell">
          <header className="lab-top">
            <div className="lab-top-left">
              <Channel id="lab" />
              <h2>AI 产品与 AI Coding</h2>
            </div>
            <nav className="lab-switcher" role="tablist" aria-label="切换 AI 产品项目">
              {AI_PROJECTS.map((item, idx) => (
                <button
                  key={item.tab}
                  type="button"
                  role="tab"
                  className="lab-tab"
                  aria-selected={idx === activeProject}
                  onClick={() => {
                    setActiveProject(idx)
                    setActiveSlide(0)
                  }}
                >
                  {item.tab}
                </button>
              ))}
            </nav>
          </header>

          <div className="lab-stage" aria-live="polite">
            <div className="lab-visual-col">
              <div
                className={`lab-frame${isInteractive ? ' is-interactive' : ''}${isOled ? ' is-oled' : ''}${slide.fit === 'contain' ? ' is-contain' : ''}`}
                style={slide.bg ? { background: slide.bg } : undefined}
                onClick={isInteractive ? undefined : () => setZoomMedia({ src: slide.src, caption: `${project.title} · ${slide.label}` })}
              >
                {isOled ? (
                  <div className="lab-oled-stage">
                    <div className="lab-speaker-box">
                      <img className="lab-speaker-shell" src={slide.src} alt="小咪正面纯黑曲面屏" />
                      <div className="lab-visor-oled">
                        <div className={`lab-visor-screen${oledSwitching ? ' switching' : ''}`}>
                          <img src={oledState.src} alt={oledState.label} />
                          <div className="lab-visor-title">{oledState.title}</div>
                          <div className="lab-visor-sub">{oledState.sub}</div>
                        </div>
                      </div>
                    </div>
                    <div className="lab-oled-panel">
                      <div className="lab-oled-panel-head">16 种真机屏幕交互状态</div>
                      <div className="lab-oled-panel-sub">ESP32-S3 实体板 V4.4 动效（共 212.9 KB）· 点击实时切换</div>
                      <div className="lab-oled-grid" role="group" aria-label="切换音箱屏幕状态">
                        {OLED_STATES.map((st, idx) => (
                          <button
                            key={st.label}
                            type="button"
                            className={`lab-oled-btn${idx === activeOled ? ' active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              switchOled(idx)
                            }}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : isTrio ? (
                  <div className="lab-poster-trio" data-count={slide.items.length}>
                    {slide.items.map((item) => (
                      <div
                        key={item.src}
                        className="lab-poster-card"
                        onClick={() => setZoomMedia({ src: item.src, caption: item.caption })}
                      >
                        <img src={item.src} alt={item.caption} loading="lazy" decoding="async" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <img src={slide.src} alt={`${project.title} - ${slide.label}`} loading="lazy" decoding="async" />
                )}
              </div>

              {project.slides.length > 1 && (
                <div className="lab-thumbs" role="group" aria-label="切换项目画面">
                  {project.slides.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      className="lab-thumb"
                      aria-pressed={idx === activeSlide}
                      onClick={() => setActiveSlide(idx)}
                    >
                      <img src={s.src} alt="" loading="lazy" />
                      <span>{s.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lab-info-col">
              <h3>{project.title}</h3>
              <p className="lab-lead">{project.lead}</p>
              {project.metrics && (
                <div className="lab-metrics-bar">
                  {project.metrics.map(([val, label]) => (
                    <div className="lab-metric-item" key={label}>
                      <strong>{val}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              )}
              {(project.ctaHref || project.videoSrc) && (
                <div className="lab-actions">
                  {project.ctaHref && (
                    <a className="lab-btn-primary" href={project.ctaHref} target="_blank" rel="noopener noreferrer">
                      <span>{project.ctaLabel}</span>
                      <ArrowIcon />
                    </a>
                  )}
                  {project.videoSrc && (
                    <button
                      type="button"
                      className="lab-btn-secondary"
                      onClick={() => setVideoMedia({ src: project.videoSrc, poster: project.videoPoster, title: project.videoTitle })}
                    >
                      <PlayIcon />
                      <span>观看 AIGC 宣传视频</span>
                    </button>
                  )}
                </div>
              )}
              <div className={`lab-case-notes${project.metrics ? ' no-border' : ''}`}>
                {project.notes.map(([label, text]) => (
                  <div className="lab-note-row" key={label}>
                    <strong>{label}</strong>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={videoDialogRef}
        className="lab-media-modal"
        aria-label="产品宣传视频"
        data-lenis-prevent=""
        onClick={(e) => { if (e.target === videoDialogRef.current) setVideoMedia(null) }}
        onClose={() => {
          videoElRef.current?.pause()
          setVideoMedia(null)
        }}
      >
        <div className="lab-modal-bar">
          <span>{videoMedia?.title || '产品宣传视频'}</span>
          <button type="button" className="lab-modal-close" onClick={() => setVideoMedia(null)} aria-label="关闭视频">
            <CloseIcon />
          </button>
        </div>
        {videoMedia && (
          <video ref={videoElRef} controls preload="none" playsInline poster={videoMedia.poster} src={videoMedia.src} />
        )}
      </dialog>

      <dialog
        ref={zoomDialogRef}
        className="lab-media-modal"
        aria-label="高清图片预览"
        data-lenis-prevent=""
        onClick={(e) => { if (e.target === zoomDialogRef.current) setZoomMedia(null) }}
        onClose={() => setZoomMedia(null)}
      >
        <div className="lab-modal-bar">
          <span>{zoomMedia?.caption || '图片预览'}</span>
          <button type="button" className="lab-modal-close" onClick={() => setZoomMedia(null)} aria-label="关闭图片">
            <CloseIcon />
          </button>
        </div>
        {zoomMedia && <img src={zoomMedia.src} alt={zoomMedia.caption} />}
      </dialog>

      <section className="lab lab-showcase" id="studio">
        <div className="lab-shell lab-showcase-shell">
          <header className="lab-top">
            <div className="lab-top-left">
              <Channel id="studio" />
              <h2>AI 影像与设计作品</h2>
            </div>
            <div className="studio-top-right">
              <nav className="lab-switcher" role="tablist" aria-label="切换 AI 影像作品">
                <button type="button" role="tab" className="lab-tab" aria-selected={activeFilm === 0} onClick={() => setActiveFilm(0)}>
                  {film.title}
                </button>
                <button type="button" role="tab" className="lab-tab" aria-selected={activeFilm === 1} onClick={() => setActiveFilm(1)}>
                  {DUSHULANG_TITLE}
                </button>
              </nav>
              <a className="studio-next-link" href="#project-orbit">进入 3D 设计展厅 ↓</a>
            </div>
          </header>

          <div className="studio-stage" aria-live="polite">
            {activeFilm === 0 ? (
              <article className="studio-item" key="snowman">
                <div className="lab-tv studio-tv">
                  <video src={film.src} poster={film.poster} controls preload="none" playsInline aria-label={`${film.title}短片`} />
                  <p className="lab-tv-label mono">{film.title} · {film.length} · {film.style}</p>
                </div>
                <div className="studio-meta">
                  <h3>{film.title}</h3>
                  <ul className="studio-points">
                    {film.notes.map((note) => <li key={note}>{note}</li>)}
                  </ul>
                  <p className="lab-pipeline">
                    <span className="label">工具链</span>
                    {film.pipeline.join(' → ')}
                  </p>
                  <div className="studio-sheets" data-cols="2">
                    {film.sheets.map((sheet) => <img key={sheet.src} src={sheet.src} alt={sheet.alt} loading="lazy" />)}
                  </div>
                </div>
              </article>
            ) : (
              <article className="studio-item" key="dushulang">
                <div className="lab-tv studio-tv">
                  <video
                    src={dushulang.video.src}
                    poster={dushulang.video.poster}
                    controls
                    preload="none"
                    playsInline
                    aria-label={`${dushulang.title}视频`}
                  />
                  <p className="lab-tv-label mono">{DUSHULANG_TITLE} · 宣传片</p>
                </div>
                <div className="studio-meta">
                  <h3>{DUSHULANG_TITLE}</h3>
                  <ul className="studio-points">
                    {DUSHULANG_NOTES.map((note) => <li key={note}>{note}</li>)}
                  </ul>
                  <p className="lab-pipeline">
                    <span className="label">工具链</span>
                    角色三视图锚点 → 可灵 AI / 即梦 → 剪映整合
                  </p>
                  <div className="studio-sheets" data-cols="3">
                    {dushulang.sheets.map((sheet) => <img key={sheet.src} src={sheet.src} alt={sheet.alt} loading="lazy" />)}
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
