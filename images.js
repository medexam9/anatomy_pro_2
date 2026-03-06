// Images Database - الصور المحددة فقط
const images = [
     {
        id: "Img171",
        folder: "الجمجمة",
        name: "الثقبة الشوكية",
        src: "الثقبة_شوكية.png"
    },
    {
        id: "Img172",
        folder: "الجمجمة",
        name: "الثقبة فوق البكرة",
        src: "الثقبة_فوق_البكرة.png"
    },
    {
        id: "Img173",
        folder: "الجمجمة",
        name: "الجناح الصغير",
        src: "الجناح_الصغير.png"
    },
    {
        id: "Img174",
        folder: "الجمجمة",
        name: "الجناح الكبير",
        src: "الجناح_الكبير.png"
    },
    {
        id: "Img175",
        folder: "الجمجمة",
        name: "الجناح الكبير للوتدي",
        src: "الثقبة_الوجنية.png"
    }
];

// Get all folders - الحصول على جميع المجلدات
function getFolders() {
    const folders = [...new Set(images.map(img => img.folder))];
    return folders.sort();
}

// Get images by folder - الحصول على الصور حسب المجلد
function getImagesByFolder(folder) {
    return images.filter(img => img.folder === folder);
}

// Get all images - الحصول على جميع الصور
function getAllImages() {
    return [...images];
}

// Get random images - الحصول على صور عشوائية
function getRandomImages(imageArray, count) {
    const shuffled = [...imageArray].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Search for images - البحث عن الصور
function searchImage(query) {
    if (!query || typeof query !== 'string') {
        return [];
    }
    
    const lowerQuery = query.toLowerCase();
    return images.filter(img => 
        img.name.toLowerCase().includes(lowerQuery) || 
        img.folder.toLowerCase().includes(lowerQuery) ||
        img.id.toLowerCase().includes(lowerQuery)
    );
}

// Get image by ID - الحصول على الصورة حسب المعرف
function getImageById(id) {
    return images.find(img => img.id === id);
}

// Get image by name - الحصول على الصورة حسب الاسم
function getImageByName(name) {
    return images.find(img => img.name === name);
}

// Get images count - الحصول على عدد الصور
function getImagesCount() {
    return images.length;
}

// Get folders with image count - الحصول على المجلدات مع عدد الصور
function getFoldersWithCount() {
    const folders = {};
    images.forEach(img => {
        if (!folders[img.folder]) {
            folders[img.folder] = 0;
        }
        folders[img.folder]++;
    });
    return folders;
}

// Export functions for use in other scripts - تصدير الدوال للاستخدام في السكربتات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getFolders,
        getImagesByFolder,
        getAllImages,
        getRandomImages,
        searchImage,
        getImageById,
        getImageByName,
        getImagesCount,
        getFoldersWithCount
    };
}

// Console log for debugging - سجل وحدة التحكم للتتبع
console.log('Images loaded:', images.length);
console.log('Available folders:', getFolders());
console.log('Images:', images);