document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const categoryItem = dropdown.querySelector('.category-item');
        const dropdownContent = dropdown.querySelector('.dropdown-content');

        // Проверяем, что найдены и элемент категории, и содержимое дропдауна
        if (categoryItem && dropdownContent) {
            // Обработчик клика на элемент категории
            categoryItem.addEventListener('click', function(event) {
                // Отменяем стандартное действие (например, переход по ссылке)
                event.preventDefault();

                // Закрываем все остальные открытые дропдауны
                dropdowns.forEach(otherDropdown => {
                    // Если другой дропдаун активен И это не тот, по которому кликнули
                    if (otherDropdown !== dropdown && otherDropdown.classList.contains('active')) {
                        otherDropdown.classList.remove('active');
                    }
                });

                // Переключаем класс 'active' для текущего дропдауна (открыть/закрыть)
                dropdown.classList.toggle('active');
            });
        }
    });

    // Обработчик клика вне любого дропдауна для его закрытия
    // Этот обработчик должен быть на document, чтобы ловить клики по всей странице
    document.addEventListener('click', function(event) {
        // Проходим по всем дропдаунам
        dropdowns.forEach(dropdown => {
            const categoryItem = dropdown.querySelector('.category-item');
            // Если клик был НЕ внутри дропдауна (т.е. не на categoryItem и не на dropdown-content)
            // и этот дропдаун сейчас открыт (имеет класс 'active')
            if (!dropdown.contains(event.target) && dropdown.classList.contains('active')) {
                 // Закрываем его
                dropdown.classList.remove('active');
            }
        });
    });
});const cities = [
    "Москва",
    "Санкт-Петербург",
    "Казань",
    "Самара",
    "Уфа",
    "Краснодар",
    "Новосибирск",
    "Екатеринбург",
    "Воронеж",
    "Ростов-на-Дону",
    "Пермь",
    "Омск",
    "Красноярск",
    "Челябинск",
    "Владивосток",
    "Хабаровск"
];

const cityModal = document.getElementById("cityModal");
const citySearch = document.getElementById("citySearch");
const cityList = document.getElementById("cityList");
const cityConfirm = document.getElementById("cityConfirm");
const selectedCity = document.getElementById("selectedCity");

function renderCities(filter = "") {

    cityList.innerHTML = "";

    cities
        .filter(city =>
            city.toLowerCase()
            .includes(filter.toLowerCase())
        )
        .forEach(city => {

            const item =
                document.createElement("div");

            item.className = "city-item";
            item.textContent = city;

            item.onclick = () => {

                selectedCity.textContent =
                    `Ваш город ${city}?`;

                cityConfirm.style.display =
                    "block";

                document
                    .getElementById("confirmBtn")
                    .onclick = () => {

                    localStorage.setItem(
                        "selectedCity",
                        city
                    );

                    cityModal.style.display =
                        "none";
                };
            };

            cityList.appendChild(item);
        });
}

renderCities();

citySearch.addEventListener("input", () => {
    renderCities(citySearch.value);
});

document
.getElementById("cancelBtn")
.onclick = () => {
    cityConfirm.style.display = "none";
};
document
.getElementById("yesCity")
.onclick = () => {

    document
        .getElementById("confirmModal")
        .style.display = "none";

    document
        .querySelector(".location-info")
        .innerHTML =
        `<i class="fas fa-map-marker-alt"></i> ${selectedCityName}`;
};

document
.getElementById("noCity")
.onclick = () => {

    document
        .getElementById("confirmModal")
        .style.display = "none";

    cityModal.style.display = "flex";
};

