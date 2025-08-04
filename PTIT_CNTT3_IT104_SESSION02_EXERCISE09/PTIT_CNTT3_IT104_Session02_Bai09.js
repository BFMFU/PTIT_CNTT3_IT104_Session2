let students = {
    name:"Dev",
    age:20,
    listMonhoc:[
        {subject:"Math", score:9},
        {subject:"English", score:7.5},
        {subject:"Physics", score:6},
        {subject:"Literature", score:8.5}
    ]
}


function getStudentSummary(students) {
    let averageScore = students.listMonhoc.reduce((sum, subject) => sum + subject.score, 0) / students.listMonhoc.length;
    let ability = averageScore >= 8.5 ? "Học sinh giỏi" : averageScore >= 7 ? "Học sinh khá" : averageScore >= 5 ? "Học sinh trung bình" : "Học sinh yếu" ; 
    let bestSubject = students.listMonhoc.reduce((best, subject) => subject.score > best.score ? subject : best, students.listMonhoc[0]);
    let worstSubject = students.listMonhoc.reduce((worst, subject) => subject.score < worst.score ? subject : worst, students.listMonhoc[0]);
    console.log(`${students.name} is ${students.age} years old.`);
    console.log(`Average score: ${averageScore.toFixed(2)} -> ${ability}`);
    console.log(`Best subject: ${bestSubject.subject} (${bestSubject.score})`);
    console.log(`Weakest subject: ${worstSubject.subject} (${worstSubject.score})`);
}

getStudentSummary(students);