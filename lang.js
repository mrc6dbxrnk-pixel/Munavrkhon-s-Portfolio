
function setLang(lang){
    localStorage.setItem('lang', lang);
    location.reload();
}

async function loadLang(){
    let lang = localStorage.getItem('lang') || 'ru';
    document.documentElement.lang = lang;
    const response = await fetch(`/content/pages/${lang}/page.json`);
    const data = await response.json();
    for (const key in data){ 
        const el = document.querySelector(`[data-i18n="${key}"]`);
        if(el) el.innerHTML = data[key];
    }
}

document.addEventListener("DOMContentLoaded", loadLang);
