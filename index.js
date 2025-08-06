const API_URL = 'https://688aef1c2a52cabb9f4f61ae.mockapi.io/api/v1/users'
async function getUsers(){
    const res = await fetch(API_URL)
    const users = await res.json()
    console.log(users);
    showUsers(users)
    
}
getUsers()
const div = document.getElementById("users")
const addButton = document.getElementById("add")
const box = document.querySelector(".box")
const inputs = document.querySelectorAll(".indut")
const nameInput = document.getElementById("name")
const avatarInput = document.getElementById("avatar")
const add2Btn = document.getElementById("add2")
const deleteBtn = document.getElementById("delete")
add2Btn.onclick = createUser
// async function createUser(){
//     const newUser = {
//         name: inputs[0].value, // Corrected index
//         avatar: inputs[1].value // Corrected index
//     };


//     const res = await fetch(API_URL , {
//         method: "POST" ,
//         headers:{
//             "Content-Type":"application/json"
//         },
//         body:JSON.stringify(newUser)
//     } )
//     getUsers()
//     inputs[0].value = ""
//     inputs[1].value = ""
    
// }
async function createUser(){
    const newUser = {
        name: nameInput.value,
        avatar: avatarInput.value
    };

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });

        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }

        getUsers(); // Обновляем список пользователей
        inputs[0].value = ""; // Очищаем поля ввода
        inputs[1].value = "";
        box.classList.add("hidden") // Прячем форму после успешного создания
    } catch (error) {
        console.error("Ошибка при создании пользователя:", error);
        // Можно добавить отображение ошибки на странице
    }
}

async function deleteUser(id){
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!res.ok) throw new Error('Ошибка при удалении');
        console.log('Удалено'); 
        await getUsers() 
    } catch (err){
        console.log(err);
        
    }
}

addButton.onclick = function(){
    box.classList.toggle("hidden")
}
function showUsers (list){
    div.innerHTML = ""; // Очищаем div перед добавлением новых элементов
    for (const u of list) {
        const userDiv = document.createElement('div');
        userDiv.innerHTML = `
            <img class="w-[100px]" src="${u.avatar}" alt="">
            <h2>${u.name}</h2>
            <button class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded delete-button" data-user-id="${u.id}">Удалить</button>
        `;
        userDiv.classList.add("mb-4", "p-4", "border", "rounded-md"); // Пример добавления классов для стилизации
        div.appendChild(userDiv);
    }

    // Добавляем обработчики событий для кнопок "Удалить"
    const deleteButtons = document.querySelectorAll('.delete-button');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const userId = this.dataset.userId;
            deleteUser(userId);
        });
    });
}

