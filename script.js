// task 1
// AJAX (Asynchronous JavaScript and XML) — это методика для создания асинхронных 
// веб-приложений, позволяющая обновлять части веб-страницы без перезагрузки всей страницы.
// Это делает веб-приложения быстрее, удобнее и более интерактивными,
// потому что пользователь не теряет текущее состояние страницы при обновлении данных.

// task 2 - 6
const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");
const postsContainer = document.getElementById("posts");

const xhr = new XMLHttpRequest();

xhr.open("GET", "https://jsonplaceholder.typicode.com/posts");

xhr.onload = function () {
    if (loader) loader.style.display = "none";

    if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);

        console.log("Titles:");
        data.forEach(post => console.log(post.title));

        renderPosts(data);
    } else {
        showError("Ошибка загрузки данных!");
    }
};

xhr.onerror = function () {
    loader.style.display = "none";
    showError("Сервер не отвечает!");
};

xhr.send();


// Рендер постов
function renderPosts(posts) {
    const ul = document.createElement("ul");

    posts.forEach(post => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="post">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <small>User ID: ${post.userId}</small>
            </div>
        `;

        ul.appendChild(li);
    });

    postsContainer.appendChild(ul);
}


// Ошибка
function showError(message) {
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.color = "red";
    } else {
        console.log(message);
    }
}
