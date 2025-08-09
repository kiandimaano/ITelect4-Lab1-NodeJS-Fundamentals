const { hasPassingGrade } = require('./utils.js');

const studentName = "Kian Dimaano";
const grades = [70, 73, 72, 71, 74];

const studentDetails = {
    major: "Information Technology",
    year: 4
};

// Define the function to calculate average
function calculateAverage(grades) {
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return sum / grades.length;
}

const average = calculateAverage(grades);

console.log(`Student Name: ${studentName}, 
            Major: ${studentDetails.major},
            Year: ${studentDetails.year},
            Grades: ${grades.join(", ")},
            Average: ${average}`);

if (hasPassingGrade(average)) {
    console.log("Congratulations! You have a passing average.");
} else {
    console.log("You need to improve your average grade.");
}