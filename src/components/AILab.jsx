import Channel from './Channel'
import {useRef, useState} from 'react'
import { codingWorks, dushulang, film } from '../data/content'
import './AILab.css'

const cases = [
  [
    ['用户问题','按列表浏览时，作品之间的空间关系容易丢失。点开细节后，怎样回到刚才的位置？'],
    ['产品取舍','把作品放在无限画布上，用弹窗承载细节。观众可以在原位置继续探索，管理者则从独立面板维护作品。'],
    ['实现与复盘','用 AI 辅助开发，把画布浏览、详情和管理串成已上线的产品。下一轮重点验证首次访问者能否发现拖动操作。']
  ], [
    ['用户问题','课程按文件存放，备考却按天推进。视频按分钟计，讲义按页计，很难直接估算一天的任务。'],
    ['产品取舍','先按每天可用时间分配任务，再检查能否赶上考试。保留休息日，提供顺序学习和交替学习两种安排。'],
    ['实现与复盘','用 AI 辅助开发排期和打卡流程。试着缩短备考时间，观察排期提示，再调整每天的学习量。下一步验证建议是否容易理解。']
  ]
]
export default function AILab(){
 const modal=useRef(null)
 const [open,setOpen]=useState(false)
 return <>
 <section className="lab" id="lab"><div className="lab-shell">
 <header className="lab-head"><div><Channel id="lab"/><h2>AI 产品与 AI Coding</h2></div></header>
 <div className="lab-screen lab-coding">
 {codingWorks.map((work,i)=><article key={work.title} className="lab-work" data-images={work.images.length}>
 <div className="lab-work-images">{work.images.map(img=><img loading="lazy" key={img.src} {...img}/>)}</div>
 <div><h3>{work.title}</h3><p>{work.text}</p></div>
 {i===1 && <button className="demo-launch" onClick={()=>{setOpen(true);modal.current.showModal()}}>体验学习计划 ↗</button>}
 <details className="case"><summary>查看产品案例</summary>{cases[i].map(([k,v])=><p key={k}><b>{k}</b>{v}</p>)}</details>
 </article>)}
 </div></div>
 <dialog ref={modal} className="plan" aria-label="学习计划体验版" data-lenis-prevent="" onClose={()=>setOpen(false)}>
 <div>示例课程 · 无需网盘 · 关闭后重置<button onClick={()=>modal.current.close()}>关闭 ×</button></div>
 {open && <iframe title="学习计划小程序" sandbox="allow-scripts" src="./plan.html#create"/>}
 </dialog></section>
 <section className="lab" id="studio"><div className="lab-shell">
 <header className="lab-head"><div><Channel id="studio"/><h2>AI 影像与设计作品</h2></div><a href="#project-orbit">进入 3D 设计展厅 ↓</a></header>
 <div className="lab-screen"><div className="lab-panel lab-film">
             <div className="lab-tv">
              <video src={film.src} poster={film.poster} controls preload="metadata" playsInline aria-label={`${film.title}短片`} />
              <p className="lab-tv-label mono">{film.title} · {film.length} · {film.style}</p>
            </div>

            <div className="lab-notes">
              <ul>
                {film.notes.map((note) => <li key={note}>{note}</li>)}
              </ul>
              <p className="lab-pipeline">
                <span className="label">工具链</span>
                {film.pipeline.join(' → ')}
              </p>
              <div className="lab-sheets">
                {film.sheets.map((sheet) => <img key={sheet.src} src={sheet.src} alt={sheet.alt} loading="lazy" />)}
              </div>
            </div>

            <figure className="lab-dushulang">
              <div className="lab-tv lab-dushulang-video">
                <video
                  src={dushulang.video.src}
                  poster={dushulang.video.poster}
                  controls
                  preload="metadata"
                  playsInline
                  aria-label={`${dushulang.title}视频`}
                />
                <p className="lab-tv-label mono">{dushulang.title} · AI 产品概念演示</p>
              </div>
              <div className="lab-dushulang-sheets">
                {dushulang.sheets.map((sheet) => <img key={sheet.src} src={sheet.src} alt={sheet.alt} loading="lazy" />)}
              </div>
              <figcaption>
                <b>{dushulang.title}</b>
                {dushulang.caption}
              </figcaption>
            </figure>

 </div></div></div></section></>
}
