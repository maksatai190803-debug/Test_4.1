// задача1
const containsOnlyDigits = (str) => {
    const regExp = /^\d+$/;
    return regExp.test(str);
};

console.log(containsOnlyDigits("12345"));  // true
console.log(containsOnlyDigits("12a45"));  // false

// задача2 и 3
const count = () => {
    let i = 1;

    const printSeconds = setInterval(() => {
        console.log(i);

        if (i === 10) {
            clearInterval(printSeconds); 
        }

        i++;
    }, 1000);
};

count();

//задача4 
// const box = document.getElementById("box");

// box.addEventListener("click", () => {
//     box.classList.toggle("active");
// });

//задача5
const xhrAny = new XMLHttpRequest();
xhrAny.open("GET", "any.json");
xhrAny.send();

xhrAny.onload = () => {
    if (xhrAny.status >= 200 && xhrAny.status < 300) {
        const data = JSON.parse(xhrAny.responseText);
        console.log("Json:", data);
    } else {
        console.error("Ошибка загрузки any.json");
    }
};
