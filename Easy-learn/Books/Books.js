
const gradeSelect = document.getElementById("grade");
const subjectSelect = document.getElementById("subject");
const fieldSelect = document.getElementById("field");

const books = document.querySelectorAll(".book-card");

function filterBooks() {

    const selectedGrade = gradeSelect.value;
    const selectedSubject = subjectSelect.value;
    const selectedField = fieldSelect.value;

    books.forEach(function(book) {

        const gradeMatch =
            selectedGrade === "all" ||
            book.dataset.grade === selectedGrade;

        const subjectMatch =
            selectedSubject === "all" ||
            book.dataset.subject === selectedSubject;

        const bookFields = book.dataset.field.split(" ");

        const fieldMatch =
            selectedField === "all" ||
            bookFields.includes(selectedField);

        if (gradeMatch && subjectMatch && fieldMatch) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }

    });

}

gradeSelect.addEventListener("change", filterBooks);
subjectSelect.addEventListener("change", filterBooks);
fieldSelect.addEventListener("change", filterBooks);
