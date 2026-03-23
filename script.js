// https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API

const items = document.querySelectorAll(".item");
const lists = document.querySelectorAll(".list");

items.forEach((item) => {
    item.addEventListener("dragstart", (e) => {
        // 運ぶ荷物に「ID」というラベルを貼るイメージ
        e.dataTransfer.setData("text/plain", item.id)
        e.dataTransfer.effectAllowed = "move";
    });
    // item.addEventListener("dragend", (e) => {
        
    // });
})

lists.forEach((list) => {
    list.addEventListener("dragenter", (e) => {
        // when you drag the item to the target zone, add drag-over to add css effect
        list.classList.add("drag-over");
    });
    list.addEventListener("dragleave", (e) => {
        list.classList.remove("drag-over"); 
    });
    list.addEventListener("dragover", (e) => {
        e.preventDefault();
    });
    list.addEventListener("drop", (e) => {
        e.preventDefault(); // ブラウザがファイルとして開くのを防ぐ
        // 貼ってあったラベル（ID）を読み取る
        const id = e.dataTransfer.getData("text/plain");
        const draggedElement = document.getElementById(id);
        list.appendChild(draggedElement);
        list.classList.remove("drag-over");
    });
})
