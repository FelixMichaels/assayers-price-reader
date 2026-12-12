export const THEME_STORAGE_KEY = "assayers-price-theme";
export const LAST_CHAPTER_STORAGE_KEY = "assayers-price-last-chapter";

export const themeBootScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;
