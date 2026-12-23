let heights = [164, 157, 160, 143, 170];

const heightList = document.getElementById("heightList");

function showHeights(array) {
    heightList.innerHTML = "";

    array.forEach(function(height) {
        const li = document.createElement("li");
        li.textContent = height + " см";
        heightList.appendChild(li);
    });
}

document.getElementById("addHeight").addEventListener("click", function() {

    let newHeight = prompt("Введите рост ученика:");

    if (newHeight === null || newHeight.trim() === "") {
        alert("Рост не введён!");
        return;
    }

    let height = Number(newHeight);

    if (!Number.isFinite(height) || height <= 0) {
        alert("Введите корректное число!");
        return;
    }

    heights.push(height);

    showHeights(heights);
});

document.getElementById("filterHeight").addEventListener("click", function() {

    let minHeight = prompt("Введите минимальный рост:");

    if (minHeight === null || minHeight.trim() === "") {
        showHeights(heights);
        return;
    }

    let min = Number(minHeight);

    if (!Number.isFinite(min)) {
        showHeights(heights);
        return;
    }

    let filteredHeights = heights.filter(function(height) {
        return height >= min;
    });

    showHeights(filteredHeights);
});

showHeights(heights);