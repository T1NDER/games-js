let button = document.querySelector(".dropdown__value");
let dropdownList = document.querySelector(".dropdown__list");
let dropdownItems = document.querySelectorAll(".dropdown__item");

button.addEventListener("click", function() {
    let list = document.querySelector(".dropdown__list");
    list.classList.toggle("dropdown__list_active");
});

dropdownItems.forEach(item => {
    item.addEventListener("click", function(event) {
        event.preventDefault();

        const text = this.querySelector(".dropdown__link").textContent;

        button.textContent = text;
        
        dropdownList.classList.remove("dropdown__list_active");
    });
})