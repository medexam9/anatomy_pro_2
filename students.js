// Students Database
const students = [
    "هيا هرموش",
    "هيثم جوهر",
    "ودود الشعبان",
    "ورد الحسن",
    "ورده برصون",
    "وسام الياس",
    "وفاء الخوري",
    "يازد الكوسا",
    "ياسمين الاتاسي"
];

// Check if student is authorized
function isStudentAuthorized(name) {
    return students.includes(name);
}

// Get all students
function getAllStudents() {
    return [...students];
}

// Search for students
function searchStudent(query) {
    return students.filter(student => 
        student.toLowerCase().includes(query.toLowerCase())
    );
}

// Validate student name
function validateStudentName(name) {
    if (!name || typeof name !== 'string') {
        return { valid: false, message: "الاسم غير صالح" };
    }
    
    if (name.trim().length < 3) {
        return { valid: false, message: "الاسم قصير جداً" };
    }
    
    if (!isStudentAuthorized(name.trim())) {
        return { valid: false, message: "الطالب غير مسجل في القائمة" };
    }
    
    return { valid: true, message: "الاسم صحيح" };
}

// Get name suggestions
function getNameSuggestions(query) {
    if (!query || typeof query !== 'string') {
        return [];
    }
    
    return searchStudent(query);
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isStudentAuthorized,
        getAllStudents,
        searchStudent,
        validateStudentName,
        getNameSuggestions
    };
}