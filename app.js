function attendanceCheck() {
    
    let roll1 = "101";
    let roll2 = "102";
    let roll3 = "103";
    let roll4 = "104";
    let roll5 = "105";

  
    let checkRoll = prompt("Enter roll number to mark attendance:");

   
    if(checkRoll === roll1 || checkRoll === roll2 || checkRoll === roll3 || checkRoll === roll4 || checkRoll === roll5){
        console.log("Roll Number " + checkRoll + " = Present ✅");
    } else {
        console.log("Roll Number " + checkRoll + " = Absent ❌");
    }
}


attendanceCheck();