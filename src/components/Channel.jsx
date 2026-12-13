import {nav} from '../data/content'

const names = ['Welcome','About me','Journey','AI Products','Creative Studio','Contact']

export default function Channel({id}) {
  const i = nav.findIndex(entry=>entry.id===id)
  return <div className="signal">
    <span>CH 0{i+1}</span>
    <b>{names[i]}</b>
    <i aria-hidden="true" />
  </div>
}
