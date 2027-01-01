function change(){
    const fields = document.getElementsByName("n");
    const values = ["Name: Kowshik", "Marks: 85", "Number: 101"];

    for (let index = 0; index < fields.length; index++) {
        fields[index].textContent = values[index];
    }
}