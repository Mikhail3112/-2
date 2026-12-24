
let heights = [150, 165, 170, 155, 180, 175, 160];

const heightList = document.getElementById('heightList');
const addBtn = document.getElementById('addBtn');
const filterBtn = document.getElementById('filterBtn');


function renderList(array) {
    heightList.innerHTML = '';

    for (let i = 0; i < array.length; i++) {
        const li = document.createElement('li');
        li.textContent = array[i] + ' см';
        heightList.appendChild(li);
    }
}


addBtn.addEventListener('click', function() {
    const height = prompt('Введите рост ученика:');

    if (height === null || height.trim() === '') {
        alert('Рост не введён!');
        return;
    }

    const number = Number(height);

    if (isNaN(number) || number <= 0) {
        alert('Введите корректное число!');
        return;
    }

    heights.push(number);
    renderList(heights);
});


filterBtn.addEventListener('click', function() {
    const minHeight = prompt('Введите минимальный рост:');

    if (minHeight === null || minHeight.trim() === '') {
        renderList(heights);
        return;
    }

    const number = Number(minHeight);

    if (isNaN(number)) {
        alert('Введите корректное число!');
        return;
    }

    const filteredHeights = [];

    for (let i = 0; i < heights.length; i++) {
        if (heights[i] >= number) {
            filteredHeights.push(heights[i]);
        }
    }

    renderList(filteredHeights);
});


renderList(heights);
