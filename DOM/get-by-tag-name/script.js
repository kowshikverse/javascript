function changedata(){
    const paragraphs = document.getElementsByTagName("p");

    for (let index = 0; index < paragraphs.length; index++) {
        paragraphs[index].textContent = `Student ${index + 1} is working`;
    }
}
