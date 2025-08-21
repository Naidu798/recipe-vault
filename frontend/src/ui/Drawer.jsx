import React from 'react'

export default function Drawer({ rec, onClose }) {
  const n = rec.nutrients || {}
  const order = ['calories','carbohydrateContent','cholesterolContent','fiberContent','proteinContent','saturatedFatContent','sodiumContent','sugarContent','fatContent']

  return (
    <div className="drawer">
      <div className="drawer-header">
        <div>
          <h2>{rec.title || ''}</h2>
          <div className="cuisine">{rec.cuisine || ''}</div>
        </div>
        <button onClick={onClose}>✕</button>
      </div>
      <div className="drawer-body">
        <div className="kv"><span>Description</span><p>{rec.description || ''}</p></div>

        <details className="kv" open>
          <summary>Total Time: <span>{rec.total_time ?? 'N/A'}</span> <em>(expand)</em></summary>
          <div className="subtimes">
            <div>Cook Time: <span>{rec.cook_time ?? 'N/A'}</span></div>
            <div>Prep Time: <span>{rec.prep_time ?? 'N/A'}</span></div>
          </div>
        </details>

        <h3>Nutrition</h3>
        <table className="nutri">
          <tbody>
            {order.map(k => (k in n) ? (
              <tr key={k}><td>{k}</td><td>{n[k]}</td></tr>
            ) : null)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
