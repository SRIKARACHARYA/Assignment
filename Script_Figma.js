function openBox(id) {
    // Get all boxes
    let allBoxes = document.querySelectorAll(".box");
    let allContents = document.querySelectorAll(".content");

    allBoxes.forEach((box, index) => {
        if (index + 1 === id) {
            box.classList.add("active");
            allContents[index].style.display = "block";
            document.querySelector(`#r${id}`).checked = true;

            let price = box.dataset.price;
            document.getElementById("total").innerText = parseFloat(price).toFixed(2);
        } else {
            box.classList.remove("active");
            allContents[index].style.display = "none";
        }
    });
}

// Default open middle box
openBox(2);