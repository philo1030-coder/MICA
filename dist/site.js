const button = document.querySelector(".language");
const root = document.documentElement;
const chinese = "zh-Hans";

function setLanguage(language) {
  const isChinese = language === chinese;
  root.lang = isChinese ? chinese : "en";
  button.textContent = isChinese ? "EN" : "中文";
  button.setAttribute("aria-label", isChinese ? "Switch to English" : "切换为中文");
  document.querySelector("nav").setAttribute("aria-label", isChinese ? "页面导航" : "Sections");
  document.title = isChinese ? "Lumi｜MICA 团队课堂辅助机器人" : "Lumi — A classroom support robot by Team MICA";
}

button.addEventListener("click", () => {
  const language = root.lang === chinese ? "en" : chinese;
  setLanguage(language);
  try { localStorage.setItem("lumi-language", language); } catch {}
});

try {
  if (localStorage.getItem("lumi-language") === chinese) setLanguage(chinese);
} catch {}
