const btn = document.querySelector(*.event-btn*);

btn.addEventListener("click", () => {
     gtag('event', "button_click_user");
     console.log("Кнопка клікнув на юзера")
})
