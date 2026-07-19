
let studentName = "Abdelrahman"; 
let grade = 90;                  
let isStudent = true;            
let address = null;              
let phone;                      

console.log(studentName);
console.log(grade);
console.log(isStudent);
console.log(address);
console.log(phone);


if (grade >= 90) {
    console.log("Excellent");
}
else if (grade >= 80) {
    console.log("Good");
}
else if (grade >= 70) {
    console.log("Average");
}
else if (grade >= 60) {
    console.log("Pass");
}
else {
    console.log("Fail");
}