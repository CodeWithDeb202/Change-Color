let h1 = document.querySelector("h1");

function color() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    let alpha = (Math.floor(Math.random()*9) + 1) / 10;
    
    let randColor = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    return randColor;
}
// setInterval(()=>{
//     h1.style.color = color();
// }, 1000);



function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("Color was changed!");
        }, delay);
    })
}

async function show() {
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
    await changeColor(color(), 1000);
}

show();

// changeColor(color(), 1000)
//     .then(() => {
//         return changeColor(color(), 1000);
//     })
//     .then(() => {
//         return changeColor(color(), 1000);
//     })
//     .then(() => {
//         return changeColor(color(), 1000);
//     });
    
    



