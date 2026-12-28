const paths = {
  admin:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/>',
  language:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.2 2.7Q12 12 12 14m0 3v.1"/>',
  modules:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  video:'<rect x="2.5" y="4.4" width="19" height="15.2" rx="3.5"/><path d="M10 9v6l5-3z" fill="currentColor" stroke-width="1.35"/>',
  reading:'<path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM14 2v5h5M9 12h6M9 16h6"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1zM12 6v14"/>',
  quiz:'<rect x="8" y="2" width="8" height="4" rx="1.5"/><path d="M8 4H6a2 2 0 0 0-2 2v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8.5 14l2.2 2.3 4.8-5.3"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  more:'<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></g>',
  edit:'<path d="M14.5 5.5l4 4m-15 7L17 3q1-1 2.5.5l1 1Q22 6 21 7L7.5 20.5l-5 1z"/>',
  up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 4q0-1-2-1H5Q3 3 3 5v9q0 2 2 2"/>',
  remove:'<path d="M3 6h18M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14M9 6V3h6v3m-5 5v6m4-6v6"/>',
  undo:'<path d="M9 5 3 11l6 6M3 11h10q7 0 8 7"/>',
  close:'<path d="m6 6 12 12m0-12L6 18"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  saved:'<circle cx="12" cy="12" r="9.4"/><path d="m8 12 2.6 2.6L16 9"/>',
  bars:'<path d="M4 20v-6m8 6V4m8 16V9"/>',
  empty:'<circle cx="12" cy="12" r="8" stroke-dasharray="2.4 3.7"/>',
  info:'<circle cx="12" cy="12" r="9.25"/><path d="M12 16v-5m0-3v-.1"/>',
  download:'<path d="M5 15v5h14v-5M12 3v12M7 10l5 5 5-5"/>'
}
export const icon=(name)=>'<svg class="icon" focusable="false" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'

