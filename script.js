let bookmark_name = document.getElementById("bookmark-name")
let url = document.getElementById("bookmark-url")
let bookmark_list = document.querySelector("#bookmark-list")
let app_container = document.getElementById("bookmark-list");

let add_bookmark = document.getElementById("add-bookmark")
show();


function save() {
    localStorage.setItem("data", app_container.innerHTML);
}


function show() {
    let data = localStorage.getItem("data");
    if (data) app_container.innerHTML = data;
}
add_bookmark.addEventListener("click", () => {
    if (bookmark_name.value.trim() === "" || url.value.trim() === "") {
        alert("Fill your information");
        return;
    }   

    if (!url.value.trim().startsWith("https://")) {
        alert("Verify your URL");
        return;
    }

    // Create li
    let box = document.createElement("li");
    box.innerHTML = `
        <a href="${url.value}" target="_blank">${bookmark_name.value}</a>
        <button class="remove-btn">Remove</button>
    `;

    bookmark_list.appendChild(box);

    
    const removeBtn = box.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => {
        box.remove();
        save(); 
    });

   
    save();

    
    bookmark_name.value = "";
    url.value = "";
});
