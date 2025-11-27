import React from 'react'
import { Link } from 'react-router-dom'
export default function Error404(){return (<div className="detail"><h2>404 — Página no encontrada</h2><p className="small">La ruta solicitada no existe.</p><Link className="btn" to="/">Volver al inicio</Link></div>)}
