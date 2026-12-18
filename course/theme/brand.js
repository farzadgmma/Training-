(function () {
  "use strict";

  function makeBrandHeader() {
    const page = document.getElementById("page");
    if (!page || document.querySelector(".brand-topbar")) return;

    const sidebarLinks = Array.from(document.querySelectorAll("#sidebar a[href]"));
    const homeLink = sidebarLinks.find(function (link) {
      return /خانه|صفحهٔ اصلی|آکادمی/i.test(link.textContent || "");
    });
    const homeUrl = homeLink ? homeLink.href : new URL("index.html", window.location.href).href;
    const weekUrl = new URL("week-01/index.html", homeUrl).href;
    const aboutUrl = new URL("about.html", homeUrl).href;

    const header = document.createElement("div");
    header.className = "brand-topbar";
    header.innerHTML =
      "<a class='brand-identity' href='" + homeUrl + "' aria-label='MobtakerAI Academy'>" +
        "<span class='brand-symbol'><svg viewBox='0 0 44 44' aria-hidden='true'>" +
          "<path d='M22 2.8 40 13v18L22 41.2 4 31V13z' fill='none' stroke='currentColor' stroke-width='1.8'/>" +
          "<path d='M12 29V15l10 9 10-9v14' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/>" +
        "</svg></span><span class='brand-wordmark'><strong>Mobtaker<span>AI</span></strong><small>LEARNING ACADEMY</small></span>" +
      "</a>" +
      "<nav class='brand-navigation' aria-label='ناوبری اصلی'>" +
        "<a href='" + homeUrl + "'>خانه</a>" +
        "<a href='" + weekUrl + "'>مسیر یادگیری</a>" +
        "<a href='" + aboutUrl + "'>دربارهٔ آکادمی</a>" +
        "<a class='brand-company-link' href='https://mobtakerai.ir' target='_blank' rel='noopener noreferrer'>مبتکران نیک‌افزار ↗</a>" +
      "</nav>";

    page.parentNode.insertBefore(header, page);
  }

  function makeBrandFooter() {
    const content = document.getElementById("content");
    if (!content || document.querySelector(".brand-footer")) return;

    const footer = document.createElement("footer");
    footer.className = "brand-footer";
    footer.innerHTML =
      "<div><strong>MobtakerAI</strong><span>آکادمی رایگان هوش مصنوعی</span></div>" +
      "<p>ارائه‌شده توسط شرکت مبتکران نیک‌افزار</p>" +
      "<div class='brand-footer-links'>" +
        "<a href='https://mobtakerai.ir' target='_blank' rel='noopener noreferrer'>وب‌سایت شرکت</a>" +
        "<a href='https://github.com/farzadgmma/Training-' target='_blank' rel='noopener noreferrer'>مخزن آموزشی</a>" +
      "</div>";
    content.appendChild(footer);
  }

  document.addEventListener("DOMContentLoaded", function () {
    makeBrandHeader();
    makeBrandFooter();
  });
})();