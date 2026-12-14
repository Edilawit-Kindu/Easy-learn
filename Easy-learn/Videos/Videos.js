
//  VIDEO INFORMATION
const videos = [

    // ========== GRADE 9 ==========

    {
        title: "Introduction to Set",
        grade: "9",
        subject: "Mathematics",
        videoId: "tyDKR4FG3Yw"
    },
    {
        title: "Linear Equations",
        grade: "9",
        subject: "Mathematics",
        videoId: "Ft2_QtXAnh8"
    },
    {
        title: "Motion In A Straight Line",
        grade: "9",
        subject: "Physics",
        videoId: "XIK8TYWzIPA"
    },
    {
        title: "Introduction to Chemistry",
        grade: "9",
        subject: "Chemistry",
        videoId: "bka20Q9TN6M"
    },
    {
        title: "Introduction to Biology",
        grade: "9",
        subject: "Biology",
        videoId: "wt5ZE5Qcr0Y"
    },
    {
        title: "Basic English Grammar",
        grade: "9",
        subject: "English",
        videoId: "vHoTJuf4aqA"
    },
    {
        title: "Geography of Ethiopia",
        grade: "9",
        subject: "Geography",
        videoId: "NwMKReC7-cc"
    },
    {
        title: "Introduction to History",
        grade: "9",
        subject: "History",
        videoId: "pcRwiifGKQ0"
    },
    {
        title: "Meaning of Economics",
        grade: "9",
        subject: "Economics",
        videoId: "9ZqkecHnFpc"
    },
    {
        title: "Atomic structures",
        grade: "9",
        subject: "Chemistry",
        videoId: "TYEYEIuTmGQ"
    },


    // GRADE 10 

    {
        title: "Quadratic Equations",
        grade: "10",
        subject: "Mathematics",
        videoId: "qeByhTF8WEw"
    },
    {
        title: "Geometry - Trigonometry",
        grade: "10",
        subject: "Mathematics",
        videoId: "PUB0TaZ7bhA"
    },
    {
        title: "Vectors",
        grade: "10",
        subject: "Physics",
        videoId: "EwSHKuSxX_8"
    },
    {
        title: "Chemical Stoichiomistry",
        grade: "10",
        subject: "Chemistry",
        videoId: "7Cfq0ilw7ps"
    },
    {
        title: "Cell division",
        grade: "10",
        subject: "Biology",
        videoId: "zNJJ_C2j4gk"
    },
    {
        title: "Conditionals",
        grade: "10",
        subject: "English",
        description: "Understand how English sentences are formed.",
        videoId: "vXp0ETWXbWo"
    },
    {
        title: "Geography of Africa",
        grade: "10",
        subject: "Geography",
        videoId: "BQtPdM1ZUMg"
    },
    {
        title: "World War I",
        grade: "10",
        subject: "History",
        videoId: "G1p6rlDCxq0"
    },
    {
        title: "Demand and Supply",
        grade: "10",
        subject: "Economics",
        description: "Discover the basics of programming.",
        videoId: "LwLh6ax0zTE"
    },
    {
        title: "Ecosystems and Biodiversity",
        grade: "10",
        subject: "Biology",
        videoId: "sKJoXdrOT70"
    },


    //GRADE 11

    {
        title: "Functions and Graphs",
        grade: "11",
        subject: "Mathematics",
        videoId: "DRnJ6w2doVg"
    },
    {
        title: "Matrices",
        grade: "11",
        subject: "Mathematics",
        videoId: "yRwQ7A6jVLk"
    },
    {
        title: "Dynamics",
        grade: "11",
        subject: "Physics",
        videoId: "ZT8NStjDUrI"
    },
    {
        title: "Atomic Structure and electronic configuration",
        grade: "11",
        subject: "Chemistry",
        videoId: "NIwcDnFjj98"
    },
    {
        title: "Human biology",
        grade: "11",
        subject: "Biology",
        videoId: "0JDCViWGn-0"
    },
    {
        title: "English Sentence Structure",
        grade: "11",
        subject: "English",
        description: "Develop clear and effective writing skills.",
        videoId: "jul2urONzOQ"
    },
    {
        title: "Population Geography",
        grade: "11",
        subject: "Geography",
        videoId: "gkke1NK28ew"
    },
    {
        title: "American Revolution",
        grade: "11",
        subject: "History",
        description: "Explore important modern historical events.",
        videoId: "Wyip07JxiT4"
    },
    {
        title: "Market Structures",
        grade: "11",
        subject: "Economics",
        videoId: "u1xIZOieOUw"
    },
    {
        title: "Genetics",
        grade: "11",
        subject: "Biology",
        videoId: "Z6O_5Noh4WM"
    },


    //GRADE 12

    {
        title: "Calculus Introduction",
        grade: "12",
        subject: "Mathematics",
        videoId: "UukVP7Mg3TU"
    },
    {
        title: "Probability and Statistics",
        grade: "12",
        subject: "Mathematics",
        videoId: "sQqniayndb4"
    },
    {
        title: "Motion in two dimension",
        grade: "12",
        subject: "Physics",
        videoId: "On5DpeGQ89I"
    },
    {
        title: "Acid-base equilibra",
        grade: "12",
        subject: "Chemistry",
        videoId: "FM2MpMbV0rw"
    },
    {
        title: "Evolution",
        grade: "12",
        subject: "Biology",
        videoId: "fI7IV3x-dGI"
    },
    {
        title: "English Reading Comprehension",
        grade: "12",
        subject: "English",
        videoId: "3nLX0CjMO-Q&t=14s"
    },
    {
        title: "Climate Change",
        grade: "12",
        subject: "Geography",
        description: "Explore economic activities around the world.",
        videoId: "G9t__9Tmwv4"
    },
    {
        title: "Colonialism",
        grade: "12",
        subject: "History",
        videoId: "Ui_imVTuCOY"
    },
    {
        title: "Macroeconomics",
        grade: "12",
        subject: "Economics",
        description: "Learn the fundamentals of JavaScript.",
        videoId: "heBErnN3ZPk"
    },
    {
        title: "Human Physiology",
        grade: "12",
        subject: "Physics",
        videoId: "nUKUzpRgdbY"
    }

];




const gradeFilter = document.getElementById("gradeFilter");
const subjectFilter = document.getElementById("subjectFilter");
const videoContainer = document.getElementById("videoContainer");
const videoCount = document.getElementById("videoCount");
const noResults = document.getElementById("noResults");


// UPDATE SUBJECT OPTIONS


function updateSubjects() {

    const selectedGrade = gradeFilter.value;

    // Get subjects available in the selected grade.
    const availableVideos = videos.filter(video => {
        return selectedGrade === "all" ||
               video.grade === selectedGrade;
    });

    // Get unique subject names.
    const subjects = [
        ...new Set(availableVideos.map(video => video.subject))
    ].sort();

    // Reset subject dropdown.
    subjectFilter.innerHTML = '<option value="all">All Subjects</option>';

    // Add available subjects.
    subjects.forEach(subject => {

        const option = document.createElement("option");

        option.value = subject;
        option.textContent = subject;

        subjectFilter.appendChild(option);

    });

}


//  DISPLAY VIDEO CARDS


function displayVideos() {

    const selectedGrade = gradeFilter.value;
    const selectedSubject = subjectFilter.value;

    // Filter the videos.
    const filteredVideos = videos.filter(video => {

        const matchesGrade =
            selectedGrade === "all" ||
            video.grade === selectedGrade;

        const matchesSubject =
            selectedSubject === "all" ||
            video.subject === selectedSubject;

        return matchesGrade && matchesSubject;

    });

    // Clear previous videos.
    videoContainer.innerHTML = "";

    // Update video count.
    videoCount.textContent =
        `${filteredVideos.length} tutorial(s) found`;

    // Show message if no videos match.
    noResults.hidden = filteredVideos.length !== 0;

    // Create a card for each video.
    filteredVideos.forEach(video => {

        const videoURL =
            `https://www.youtube.com/watch?v=${video.videoId}`;

        const thumbnailURL =
            `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

        const card = document.createElement("article");

        card.className = "video-card";

        card.innerHTML = `
            <img
                src="${thumbnailURL}"
                alt="${video.title} thumbnail"
                class="video-thumbnail"
                loading="lazy"
            >

            <div class="video-info">

                <h3>${video.title}</h3>

                <div class="video-meta">
                    Grade ${video.grade} · ${video.subject}
                </div>


                <a
                    href="${videoURL}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="watch-btn"
                >
                    Watch Tutorial →
                </a>

            </div>
        `;

        videoContainer.appendChild(card);

    });

}


//  FILTER EVENTS

gradeFilter.addEventListener("change", () => {

    updateSubjects();
    displayVideos();

});

// When subject changes, update videos.
subjectFilter.addEventListener("change", displayVideos);
// INITIAL DISPLAY


updateSubjects();
displayVideos();
