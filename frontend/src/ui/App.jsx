import React, { useEffect, useMemo, useState } from 'react'
import Drawer from './Drawer.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

const defaultFilters = { title:'', cuisine:'', rating:'', total_time:'', calories:'' }

export default function App() {
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(15)
  const [filters, setFilters] = useState(defaultFilters)
  const [selected, setSelected] = useState(null)

  const query = useMemo(() => {
    const p = new URLSearchParams()
    p.set('page', String(page))
    p.set('limit', String(limit))
    const hasFilters = Object.values(filters).some(v => (v||'').trim() !== '')
    const endpoint = hasFilters ? '/api/recipes/search' : '/api/recipes'
    if (hasFilters) {
      for (const [k,v] of Object.entries(filters)) {
        if (v) p.set(k, v)
      }
    }
    return { url: API_BASE + endpoint + '?' + p.toString() }
  }, [page, limit, filters])

  async function fetchData() {
    const res = await fetch(query.url)
    const data = await res.json()
    setRows(data.data || [])
    setTotal(data.total || 0)
  }

  useEffect(() => { fetchData() }, [query.url])

  const maxPage = Math.max(1, Math.ceil(total / limit))

  function onFilterChange(key, value) {
    setFilters(f => ({ ...f, [key]: value }))
    setPage(1)
  }

  return (
    <div>
      <header>
        <h1>Recipes Vault</h1>
        <div className="controls">
          <label>Results per page:
            <select value={limit} onChange={e => { setLimit(parseInt(e.target.value, 10)); setPage(1); }}>
              {[15,20,30,40,50].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <button onClick={() => fetchData()}>Refresh</button>
        </div>
      </header>

      <div className="main">
        <table>
          <thead>
            <tr>
              <th className="title">Title</th>
              <th>Cuisine</th>
              <th>Rating</th>
              <th>Total Time (min)</th>
              <th>Serves</th>
            </tr>
            <tr className="filters">
              <th><input placeholder="Search title" value={filters.title} onChange={e=>onFilterChange('title', e.target.value)} /></th>
              <th><input placeholder="Cuisine" value={filters.cuisine} onChange={e=>onFilterChange('cuisine', e.target.value)} /></th>
              <th><input placeholder="e.g. >=4.5" value={filters.rating} onChange={e=>onFilterChange('rating', e.target.value)} /></th>
              <th><input placeholder="e.g. <=30" value={filters.total_time} onChange={e=>onFilterChange('total_time', e.target.value)} /></th>
              <th><input placeholder="calories e.g. <=400" value={filters.calories} onChange={e=>onFilterChange('calories', e.target.value)} /></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan="5"><em>No results. Adjust filters.</em></td></tr>
            )}
            {rows.map((r, idx) => (
              <tr key={r._id || idx} className="row" onClick={() => setSelected(r)}>
                <td className="title"><div title={r.title || ''}>{r.title || ''}</div></td>
                <td>{r.cuisine || ''}</td>
                <td><Stars rating={r.rating} /></td>
                <td>{r.total_time ?? ''}</td>
                <td>{r.serves ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pager">
          <button onClick={() => setPage(p => Math.max(1, p-1))}>Previous</button>
          <span>Page {page} of {maxPage} — Total {total}</span>
          <button onClick={() => setPage(p => Math.min(maxPage, p+1))}>Next</button>
        </div>
      </div>

      {selected && <Drawer rec={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

function Stars({ rating }) {
  const r = Number(rating || 0)
  const full = Math.floor(r + 0.001)
  return (
    <div className="stars" title={Number.isNaN(r) ? 'N/A' : r.toFixed(1)}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={'star ' + (i+1 <= full ? 'filled' : '')}>★</span>
      ))}
    </div>
  )
}
