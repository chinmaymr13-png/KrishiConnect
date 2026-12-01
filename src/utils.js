const read = (key, fallback) => { try { const x = localStorage.getItem('kc2_'+key); return x ? JSON.parse(x) : fallback; } catch { return fallback; } };
const write = (key, value) => localStorage.setItem('kc2_'+key, JSON.stringify(value));
const dateISO = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`; };
const plusDays = (d,n) => { const x = new Date(`${d}T12:00:00`); x.setDate(x.getDate()+n); return dateISO(x); };
const fmtDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
export { read, write, dateISO, plusDays, fmtDate };
