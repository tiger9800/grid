function createGrid(num_rows, num_columns) {
    const container = document.getElementById("container");
    container.replaceChildren();
    for (let i = 0; i < num_rows; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        container.appendChild(row);
        for (let j = 0; j < num_columns; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.addEventListener("mouseover", () => {
                const randomColor = Math.floor(Math.random() * 16777215).toString(16);
                cell.style.backgroundColor = `#${randomColor.padStart(6, '0')}`;
            });

            cell.addEventListener("mouseout", () => {
                cell.style.backgroundColor = "white";
            });

            row.appendChild(cell);
        }
    }
}

function changeGridSizePopup() {
    value = parseInt(prompt("How big would you like the grid"));
    if (value > 100 || value <= 0) {
        alert("The grid has to be less than 100 and greater than 0");
        return;
    }
    createGrid(value, value);
}

createGrid(16, 16);
changeGridSizePopup();