// Quize

const q_text = document.getElementById("q");
const answer1 = document.getElementById("a_text");
const answer2 = document.getElementById("b_text");
const answer3 = document.getElementById("c_text");
const answer4 = document.getElementById("d_text");
const answer5 = document.getElementById("e_text");
const answer6 = document.getElementById("f_text");
const submit_button = document.getElementById("submit-button");
let q_num = 0;
let check;
let rights = 0;

let quize = [
    {
        q : "Which programming language is using for AI?",
        answer_a : "C++",
        answer_b : "Java",
        answer_c : "React",
        answer_d : "Python",
        answer_e : "C",
        answer_f : "Assembly",
        right : "d"
    }, 
    {
        q : "Which programming language is best for client in web?",
        answer_a : "Python",
        answer_b : "C++",
        answer_c : "C#",
        answer_d : "JavaScript",
        answer_e : "Golang",
        answer_f : "F#",
        right : "d"
    }
]

const checkAnswer = (id) => {
    if(id == quize[q_num].right){
        check = true;
    } else {
        check = false;
    }
}

const selectQuestion = () => {
    let q = quize[q_num];

    q_text.innerHTML = q.q;
    answer1.innerHTML = q.answer_a;
    answer2.innerHTML = q.answer_b;
    answer3.innerHTML = q.answer_c;
    answer4.innerHTML = q.answer_d;
    answer5.innerHTML = q.answer_e;
    answer6.innerHTML = q.answer_f;
}

const selectQuestionButton = () => {
    if(check == true){
        // Fix Bug:
        submit_button.click()
        
        let q = quize[q_num];
        rights++

        q_text.innerHTML = q.q;
        answer1.innerHTML = q.answer_a;
        answer2.innerHTML = q.answer_b;
        answer3.innerHTML = q.answer_c;
        answer4.innerHTML = q.answer_d;
        answer5.innerHTML = q.answer_e;
        answer6.innerHTML = q.answer_f;
        q_num = quize.length - 1;
        if(rights > quize.length + 1){
            alert("Quize Are Finished!");
            document.body.innerHTML = '';
        }
    } else {
        alert("No Right :)");
        return false;
    }
}

selectQuestion()