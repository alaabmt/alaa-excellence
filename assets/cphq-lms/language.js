// The shared navigation reads the document language when it loads.
(() => {
  const value = new URLSearchParams(location.search).get('lang')
  const lang = value==='ar'||value==='en' ? value : (document.referrer.startsWith(location.origin+'/cphq') ? 'en' : 'ar')
  document.documentElement.lang = lang
  document.documentElement.dir = lang==='ar'?'rtl':'ltr'
})()
