function changeData(){
    const students = document.querySelectorAll(".first");

    students.forEach((student, index) => {
        student.textContent = `Student ${index + 1} is changed`;
    });
}