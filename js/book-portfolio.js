(() => {
  const languageButtons = document.querySelectorAll("[data-language]");
  const translatableElements = document.querySelectorAll("[data-ko][data-en]");
  const translatableImages = document.querySelectorAll("[data-alt-ko][data-alt-en]");
  const translatableLabels = document.querySelectorAll("[data-aria-ko][data-aria-en]");

  function setLanguage(language) {
    const isKorean = language === "ko";
    document.documentElement.lang = language;
    document.title = isKorean
      ? "한송미 | 이력서 · Portfolio"
      : "Songmi Han | Resume";

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = isKorean
        ? "한송미 | 북한 출신 작가, 연사, Freedom Speakers International 대외협력 매니저"
        : "Songmi Han | Author, public speaker, and Manager of External Relations at Freedom Speakers International";
    }

    translatableElements.forEach((element) => {
      element.textContent = element.dataset[isKorean ? "ko" : "en"];
    });

    translatableImages.forEach((image) => {
      image.alt = image.dataset[isKorean ? "altKo" : "altEn"];
    });

    translatableLabels.forEach((element) => {
      element.setAttribute("aria-label", element.dataset[isKorean ? "ariaKo" : "ariaEn"]);
    });

    languageButtons.forEach((button) => {
      const isActive = button.dataset.language === language;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
})();
