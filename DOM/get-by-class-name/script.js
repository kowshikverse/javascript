function changedata(){
    const students = document.getElementsByClassName("stu");

    for (let index = 0; index < students.length; index++) {
        students[index].textContent = `Student ${index + 1} is working`;
    }
}