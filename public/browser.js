console.log('FrontEnd JS ishga tushdi');

function itemTemplate(data) {
    return `
        <li class="task-item">

            <div class="task-content">
                <span class="task-dot"></span>
                <span class="item-text">${data.reja}</span>
            </div>

            <div class="task-actions">

                <button data-id="${data._id}"
                    class="edit-me action-btn edit-btn">
                    ✎
                </button>

                <button data-id="${data._id}"
                    class="delete-me action-btn delete-btn">
                    ×
                </button>

            </div>

        </li>
    `;
}

let createField = document.getElementById('create-field');

document.getElementById('create-form').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent the default form submission behavior

    axios
        .post('create-item', { reja: createField.value })
        .then((response) => {
            document
                .getElementById('item-list')
                .insertAdjacentHTML('beforeend', itemTemplate(response.data));
            createField.value = '';
            createField.focus();
        })
        .catch((err) => {
            console.log("Iltimos, qayta urinib ko'ring.");
        });
});

document.addEventListener('click', function (event) {
    // console.log(event.target);

    // Delete button click
    if (event.target.classList.contains('delete-me')) {
        // alert('Siz delete tugmasini bosdingiz. Bu funksiya hali ishlamaydi.');
        if (confirm("Siz rostdan ham ushbu rejani o'chirmoqchimisiz?")) {
            // alert('Yes deb javob berildi');
            axios
                .post('/delete-item', { id: event.target.getAttribute('data-id') })
                .then((response) => {
                    console.log(response.data);
                    event.target.parentElement.parentElement.remove(); // remove from FrontEnd as well
                })
                .catch((err) => {
                    console.log("Iltimos, qayta urinib ko'ring.");
                });

            // .post('/delete-item', { id: event.target.getAttribute('data-id') })
            // .then((response) => {
            //     event.target.parentElement.parentElement.remove();
            // })
            // .catch((err) => {
            //     console.log("Iltimos, qayta urinib ko'ring.");
            // });
            // } else {
            //     alert('No deb javob berildi');
        }
    }

    // Edit button click
    if (event.target.classList.contains('edit-me')) {
        let userInput = prompt(
            "O'zgartirishni kiriting",
            event.target.parentElement.parentElement.querySelector('.item-text').innerHTML,
        );
        if (userInput) {
            axios
                .post('/edit-item', {
                    id: event.target.getAttribute('data-id'),
                    new_input: userInput,
                })
                .then((response) => {
                    console.log('response:', response);
                    event.target.parentElement.parentElement.querySelector('.item-text').innerHTML =
                        userInput;
                })
                .catch((err) => {
                    console.log("Iltimos, qayta urinib ko'ring.");
                });
        }
    }
});

document.getElementById('clean-all').addEventListener('click', function () {
    if (confirm("Siz rostdan ham barcha rejalarni o'chirmoqchimisiz?")) {
        axios
            .post('/delete-all', { delete_all: true })
            .then((response) => {
                alert(response.data.state);
                document.location.reload(); // Refresh the page to reflect the changes
            })
            .catch((err) => {
                console.log("Iltimos, qayta urinib ko'ring.");
            });
    }
});
