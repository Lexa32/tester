
let text: string[] = ['Вова', 'Костя', 'Арсен', 'Кирилл', 'Камилла']
let text_k: string[] = []


// for (let i =0; i < text.length; i++ ){
//     let t = [...text[i]]
//     if (t[0] === 'К' ){
//         text_k.push(text[i])

//     }
    
// }
// console.log(text_k)

for (let i =0; i < text.length; i++ ){
    if ((text[i][0].toLowerCase() === 'к')){
        text_k.push(text[i])

    }
    
}
console.log(text_k)