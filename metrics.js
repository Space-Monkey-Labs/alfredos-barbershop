// Set only after shop approval, privacy review and GA4 property setup.
(() => {
  const id = '';
  if (!/^G-[A-Z0-9]+$/.test(id) || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const panel = document.getElementById('measurement');
  const preferences = document.getElementById('preferences');
  const key = 'alfredos-analytics-v1';
  let enabled = false;
  preferences.hidden = false;
  preferences.onclick = () => { panel.hidden = false; panel.scrollIntoView({block:'center'}); };
  function enable() {
    if (enabled) return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
    document.addEventListener('click', e => {
      const el = e.target.closest('a, .photos button');
      if (!el || !enabled) return;
      let event;
      if (el.matches('#fresh a')) event = 'offer_claim';
      else if (el.matches('a[href^="tel:"]')) event = 'tap_call';
      else if (el.matches('a[href^="https://www.google.com/maps/dir/"]')) event = 'tap_directions';
      else if (el.matches('.photos button')) event = 'view_cut';
      if (!event) return;
      const area = el.closest('section,header');
      gtag('event',event,{placement:area.id || (area.matches('header')?'header':'hero'),transport_type:'beacon'});
    });
  }
  function choose(value) {
    panel.hidden = true;
    try {localStorage.setItem(key,value);} catch {}
    if (value==='yes') enable();
    else if (enabled) {
      enabled = false;
      window['ga-disable-'+id] = true;
      for(const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if(name==='_ga' || name==='_ga_'+id.slice(2)){
          for(const domain of ['', '; Domain=alfredosbarbershop.online'])
            document.cookie=name+'=; Path=/; Max-Age=0'+domain;
        }
      }
      location.reload();
    }
  }
  document.getElementById('allow').onclick = () => choose('yes');
  document.getElementById('decline').onclick = () => choose('no');
  let choice;
  try {choice=localStorage.getItem(key);} catch {}
  if (choice==='yes') enable();
  else if (choice!=='no') panel.hidden=false;
})();

