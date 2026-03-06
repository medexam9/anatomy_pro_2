// متغيرات عامة
let currentUser = null;
let currentExamType = null;
let selectedFolders = [];
let examQuestions = [];
let currentQuestionIndex = 0;
let examTimer = null;
let userErrors = [];
let userScores = [];

// عناصر DOM
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const loginBtn = document.getElementById('loginBtn');
const studentNameInput = document.getElementById('studentName');
const loginError = document.getElementById('loginError');
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
const pages = document.querySelectorAll('.page');
const studentNameDisplay = document.getElementById('studentNameDisplay');
const darkModeToggle = document.getElementById('darkMode');
const contactBtn = document.getElementById('contactBtn');
const contactInfo = document.getElementById('contactInfo');
const actionBtns = document.querySelectorAll('.action-btn');
const modals = document.querySelectorAll('.modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const folderSelectionModal = document.getElementById('folderSelectionModal');
const folderCheckboxes = document.getElementById('folderCheckboxes');
const confirmFoldersBtn = document.getElementById('confirmFolders');
const examSettingsModal = document.getElementById('examSettingsModal');
const questionCountInput = document.getElementById('questionCount');
const timePerSlideInput = document.getElementById('timePerSlide');
const startExamBtn = document.getElementById('startExam');
const examModal = document.getElementById('examModal');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const timeRemainingSpan = document.getElementById('timeRemaining');
const examImage = document.getElementById('examImage');
const imageViewerModal = document.getElementById('imageViewerModal');
const imageTitle = document.getElementById('imageTitle');
const viewerImage = document.getElementById('viewerImage');
const prevImageBtn = document.getElementById('prevImage');
const nextImageBtn = document.getElementById('nextImage');
const resultsModal = document.getElementById('resultsModal');
const resultsTable = document.getElementById('resultsTable');
const correctAnswersInput = document.getElementById('correctAnswers');
const calculateScoreBtn = document.getElementById('calculateScore');
const scoreResult = document.getElementById('scoreResult');
const percentageSpan = document.getElementById('percentage');
const closeResultsBtn = document.getElementById('closeResults');
const logoutModal = document.getElementById('logoutModal');
const confirmLogoutBtn = document.getElementById('confirmLogout');
const cancelLogoutBtn = document.getElementById('cancelLogout');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');
const saveAccountBtn = document.getElementById('saveAccount');
const imageSearchInput = document.getElementById('imageSearch');
const searchBtn = document.getElementById('searchBtn');
const foldersContainer = document.getElementById('foldersContainer');
const errorsContainer = document.getElementById('errorsContainer');
const avgScore = document.getElementById('avgScore');
const examCount = document.getElementById('examCount');
const errorCount = document.getElementById('errorCount');
const userExamCount = document.getElementById('userExamCount');
const userAvgScore = document.getElementById('userAvgScore');

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تحقق من وجود مستخدم مسجل دخوله بالفعل
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainApp();
    }
    
    // تحقق من تفضيل الوضع الليلي
    const darkModeEnabled = localStorage.getItem('darkMode') === 'true';
    if (darkModeEnabled) {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
    
    // تحميل بيانات المستخدم
    loadUserData();
});

// أحداث تسجيل الدخول
loginBtn.addEventListener('click', function() {
    const studentName = studentNameInput.value.trim();
    
    if (!studentName) {
        showLoginError('الرجاء إدخال اسمك');
        return;
    }
    
    // التحقق من صلاحية الطالب
    if (isStudentAuthorized(studentName)) {
        currentUser = {
            name: studentName,
            loginTime: new Date().toISOString()
        };
        
        // حفظ بيانات المستخدم
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // عرض التطبيق الرئيسي
        showMainApp();
        
        // عرض إشعار
        showNotification(`مرحباً بك يا ${studentName}`);
    } else {
        showLoginError('نعتذر منك هذا الموقع خاص لكلاب السنة الثانية بشري حمص – أدخل الاسم والنسبة بشكل صحيح للدخول');
    }
});

studentNameInput.addEventListener('input', function() {
    loginError.style.display = 'none';
});

// عرض التطبيق الرئيسي
function showMainApp() {
    loginPage.style.display = 'none';
    mainApp.style.display = 'block';
    studentNameDisplay.textContent = currentUser.name;
    
    // تحميل بيانات المستخدم
    loadUserData();
    
    // عرض الصفحة الرئيسية
    showPage('home');
}

// عرض رسالة خطأ في تسجيل الدخول
function showLoginError(message) {
    loginError.textContent = message;
    loginError.style.display = 'block';
}

// فتح وإغلاق القائمة الجانبية
menuToggle.addEventListener('click', function() {
    sidebar.classList.toggle('active');
    updateMenuIcon();
});

closeSidebar.addEventListener('click', function() {
    sidebar.classList.remove('active');
    updateMenuIcon();
});

// تحديث أيقونة القائمة
function updateMenuIcon() {
    const icon = menuToggle.querySelector('i');
    if (sidebar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// التنقل بين الصفحات
sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const pageName = this.getAttribute('data-page');
        
        if (pageName === 'logout') {
            showLogoutModal();
        } else {
            showPage(pageName);
            
            // تحديث الرابط النشط
            sidebarLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // إغلاق القائمة الجانبية في الشاشات الصغيرة
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                updateMenuIcon();
            }
        }
    });
});

// عرض صفحة محددة
function showPage(pageName) {
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(`${pageName}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // تنفيذ إجراءات خاصة بكل صفحة
    switch(pageName) {
        case 'atlas':
            loadFolders();
            break;
        case 'errors':
            loadErrors();
            break;
        case 'account':
            loadAccountInfo();
            break;
    }
}

// الوضع الليلي
darkModeToggle.addEventListener('change', function() {
    if (this.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false');
    }
});

// زر تواصل معنا
contactBtn.addEventListener('click', function() {
    contactInfo.classList.toggle('hidden');
});

// أزرار الإجراءات الرئيسية
actionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.getAttribute('data-action');
        
        switch(action) {
            case 'browse':
                showFolderSelection('browse');
                break;
            case 'classic':
                showFolderSelection('classic');
                break;
            case 'speed':
                showFolderSelection('speed');
                break;
            case 'errors':
                startErrorsExam();
                break;
        }
    });
});

// عرض نافذة اختيار المجلدات
function showFolderSelection(examType) {
    currentExamType = examType;
    selectedFolders = [];
    
    // إنشاء مربعات اختيار المجلدات
    folderCheckboxes.innerHTML = '';
    const folders = getFolders();
    
    folders.forEach(folder => {
        const folderDiv = document.createElement('div');
        folderDiv.className = 'folder-checkbox';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `folder-${folder.id}`;
        checkbox.value = folder.id;
        
        const label = document.createElement('label');
        label.htmlFor = `folder-${folder.id}`;
        label.textContent = folder.name;
        
        folderDiv.appendChild(checkbox);
        folderDiv.appendChild(label);
        folderCheckboxes.appendChild(folderDiv);
    });
    
    // عرض النافذة
    folderSelectionModal.classList.add('active');
}

// تأكيد اختيار المجلدات
confirmFoldersBtn.addEventListener('click', function() {
    const checkboxes = folderCheckboxes.querySelectorAll('input[type="checkbox"]:checked');
    
    if (checkboxes.length === 0) {
        showNotification('الرجاء اختيار مجلد واحد على الأقل', 'warning');
        return;
    }
    
    selectedFolders = Array.from(checkboxes).map(cb => cb.value);
    folderSelectionModal.classList.remove('active');
    
    if (currentExamType === 'browse') {
        showImageBrowser();
    } else if (currentExamType === 'classic') {
        showExamSettings('classic');
    } else if (currentExamType === 'speed') {
        showExamSettings('speed');
    }
});

// عرض إعدادات الامتحان
function showExamSettings(examType) {
    currentExamType = examType;
    
    // إعادة تعيين القيم
    questionCountInput.value = 10;
    timePerSlideInput.value = 15;
    
    // في امتحان السرعة، يتم تحديد الوقت 7 ثواني فقط
    if (examType === 'speed') {
        timePerSlideInput.value = 7;
        timePerSlideInput.disabled = true;
        document.getElementById('timePerSlideGroup').style.opacity = '0.5';
    } else {
        timePerSlideInput.disabled = false;
        document.getElementById('timePerSlideGroup').style.opacity = '1';
    }
    
    // عرض النافذة
    examSettingsModal.classList.add('active');
}

// بدء الامتحان
startExamBtn.addEventListener('click', function() {
    const questionCount = parseInt(questionCountInput.value);
    const timePerSlide = parseInt(timePerSlideInput.value);
    
    if (questionCount < 1 || questionCount > 50) {
        showNotification('عدد الأسئلة يجب أن يكون بين 1 و 50', 'warning');
        return;
    }
    
    if (timePerSlide < 5 || timePerSlide > 60) {
        showNotification('الوقت لكل شريحة يجب أن يكون بين 5 و 60 ثانية', 'warning');
        return;
    }
    
    examSettingsModal.classList.remove('active');
    
    // الحصول على الصور من المجلدات المحددة
    const images = [];
    selectedFolders.forEach(folderId => {
        const folderImages = getImagesByFolder(folderId);
        images.push(...folderImages);
    });
    
    // التحقق من وجود صور كافية
    if (images.length < questionCount) {
        showNotification(`لا يوجد صور كافية في المجلدات المحددة. الحد الأقصى للأسئلة هو ${images.length}`, 'warning');
        return;
    }
    
    // اختيار صور عشوائية
    examQuestions = getRandomImages(images, questionCount);
    currentQuestionIndex = 0;
    
    // بدء الامتحان
    startExam(timePerSlide);
});

// بدء الامتحان
function startExam(timePerSlide) {
    // عرض نافذة الامتحان
    examModal.classList.add('active');
    
    // تحديث معلومات الامتحان
    totalQuestionsSpan.textContent = examQuestions.length;
    currentQuestionSpan.textContent = 1;
    
    // عرض السؤال الأول
    showCurrentQuestion();
    
    // بدء المؤقت
    let timeLeft = timePerSlide;
    timeRemainingSpan.textContent = timeLeft;
    
    examTimer = setInterval(function() {
        timeLeft--;
        timeRemainingSpan.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            nextQuestion();
        }
    }, 1000);
}

// عرض السؤال الحالي
function showCurrentQuestion() {
    if (currentQuestionIndex < examQuestions.length) {
        const question = examQuestions[currentQuestionIndex];
        examImage.src = question.src;
        currentQuestionSpan.textContent = currentQuestionIndex + 1;
    } else {
        // انتهاء الامتحان
        endExam();
    }
}

// الانتقال للسؤال التالي
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < examQuestions.length) {
        showCurrentQuestion();
    } else {
        // انتهاء الامتحان
        endExam();
    }
}

// انتهاء الامتحان
function endExam() {
    clearInterval(examTimer);
    examModal.classList.remove('active');
    
    // عرض نافذة النتائج
    showResults();
}

// عرض النتائج
function showResults() {
    // إنشاء جدول النتائج
    const tbody = resultsTable.querySelector('tbody');
    tbody.innerHTML = '';
    
    examQuestions.forEach((question, index) => {
        const row = document.createElement('tr');
        
        const cellIndex = document.createElement('td');
        cellIndex.textContent = index + 1;
        
        const cellImage = document.createElement('td');
        const img = document.createElement('img');
        img.src = question.src;
        img.alt = question.name;
        img.style.width = '50px';
        img.style.height = '50px';
        img.style.objectFit = 'cover';
        cellImage.appendChild(img);
        
        const cellName = document.createElement('td');
        cellName.textContent = question.name;
        
        const cellAction = document.createElement('td');
        const addToErrorsBtn = document.createElement('button');
        addToErrorsBtn.className = 'btn-secondary';
        addToErrorsBtn.textContent = 'إضافة إلى الأخطاء';
        addToErrorsBtn.addEventListener('click', function() {
            addToErrors(question);
            this.textContent = 'تمت الإضافة';
            this.disabled = true;
        });
        cellAction.appendChild(addToErrorsBtn);
        
        row.appendChild(cellIndex);
        row.appendChild(cellImage);
        row.appendChild(cellName);
        row.appendChild(cellAction);
        
        tbody.appendChild(row);
    });
    
    // إعادة تعيين حقل الإجابات الصحيحة
    correctAnswersInput.value = '';
    correctAnswersInput.max = examQuestions.length;
    scoreResult.style.display = 'none';
    
    // عرض النافذة
    resultsModal.classList.add('active');
}

// حساب النتيجة
calculateScoreBtn.addEventListener('click', function() {
    const correctAnswers = parseInt(correctAnswersInput.value);
    
    if (isNaN(correctAnswers) || correctAnswers < 0 || correctAnswers > examQuestions.length) {
        showNotification(`الرجاء إدخال عدد صحيح بين 0 و ${examQuestions.length}`, 'warning');
        return;
    }
    
    // حساب النسبة المئوية
    const percentage = Math.round((correctAnswers / examQuestions.length) * 100);
    percentageSpan.textContent = `${percentage}%`;
    
    // حفظ النتيجة
    const score = {
        date: new Date().toISOString(),
        type: currentExamType,
        questions: examQuestions.length,
        correct: correctAnswers,
        percentage: percentage
    };
    
    userScores.push(score);
    saveUserData();
    
    // عرض النتيجة
    scoreResult.style.display = 'block';
    
    // تحديث الإحصائيات
    updateStats();
});

// إضافة إلى الأخطاء
function addToErrors(image) {
    // التحقق من وجود الصورة في الأخطاء
    const exists = userErrors.some(error => error.id === image.id);
    
    if (!exists) {
        userErrors.push({
            ...image,
            addedAt: new Date().toISOString()
        });
        saveUserData();
        updateStats();
    }
}

// عرض متصفح الصور
function showImageBrowser() {
    // الحصول على الصور من المجلدات المحددة
    const images = [];
    selectedFolders.forEach(folderId => {
        const folderImages = getImagesByFolder(folderId);
        images.push(...folderImages);
    });
    
    if (images.length === 0) {
        showNotification('لا توجد صور في المجلدات المحددة', 'warning');
        return;
    }
    
    // عرض الصورة الأولى
    currentQuestionIndex = 0;
    examQuestions = images;
    
    showCurrentImage();
    imageViewerModal.classList.add('active');
}

// عرض الصورة الحالية
function showCurrentImage() {
    if (currentQuestionIndex >= 0 && currentQuestionIndex < examQuestions.length) {
        const image = examQuestions[currentQuestionIndex];
        viewerImage.src = image.src;
        imageTitle.textContent = image.name;
        
        // تحديث أزرار التنقل
        prevImageBtn.disabled = currentQuestionIndex === 0;
        nextImageBtn.disabled = currentQuestionIndex === examQuestions.length - 1;
    }
}

// التنقل بين الصور
prevImageBtn.addEventListener('click', function() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showCurrentImage();
    }
});

nextImageBtn.addEventListener('click', function() {
    if (currentQuestionIndex < examQuestions.length - 1) {
        currentQuestionIndex++;
        showCurrentImage();
    }
});

// بدء امتحان الأخطاء
function startErrorsExam() {
    if (userErrors.length === 0) {
        showNotification('لا توجد أخطاء لمراجعتها', 'info');
        return;
    }
    
    // تعيين أسئلة الامتحان
    examQuestions = [...userErrors];
    currentQuestionIndex = 0;
    
    // بدء الامتحان بوقت 15 ثانية
    startExam(15);
}

// تحميل المجلدات
function loadFolders() {
    foldersContainer.innerHTML = '';
    
    const folders = getFolders();
    
    folders.forEach(folder => {
        const folderCard = document.createElement('div');
        folderCard.className = 'folder-card';
        
        const icon = document.createElement('i');
        icon.className = 'fas fa-folder';
        
        const title = document.createElement('h3');
        title.textContent = folder.name;
        
        const count = document.createElement('p');
        count.textContent = `${folder.count} صور`;
        
        folderCard.appendChild(icon);
        folderCard.appendChild(title);
        folderCard.appendChild(count);
        
        folderCard.addEventListener('click', function() {
            showFolderImages(folder.id);
        });
        
        foldersContainer.appendChild(folderCard);
    });
}

// عرض صور المجلد
function showFolderImages(folderId) {
    const images = getImagesByFolder(folderId);
    
    if (images.length === 0) {
        showNotification('لا توجد صور في هذا المجلد', 'info');
        return;
    }
    
    // تعيين الصور وعرض متصفح الصور
    selectedFolders = [folderId];
    examQuestions = images;
    currentQuestionIndex = 0;
    
    showCurrentImage();
    imageViewerModal.classList.add('active');
}

// تحميل الأخطاء
function loadErrors() {
    errorsContainer.innerHTML = '';
    
    if (userErrors.length === 0) {
        const noErrors = document.createElement('div');
        noErrors.className = 'no-errors';
        noErrors.textContent = 'لا توجد أخطاء مسجلة';
        errorsContainer.appendChild(noErrors);
        return;
    }
    
    userErrors.forEach(error => {
        const errorCard = document.createElement('div');
        errorCard.className = 'error-card';
        
        const img = document.createElement('img');
        img.src = error.src;
        img.alt = error.name;
        
        const content = document.createElement('div');
        content.className = 'error-card-content';
        
        const title = document.createElement('h3');
        title.textContent = error.name;
        
        const folder = document.createElement('p');
        folder.textContent = `المجلد: ${error.folder}`;
        
        content.appendChild(title);
        content.appendChild(folder);
        
        errorCard.appendChild(img);
        errorCard.appendChild(content);
        
        errorCard.addEventListener('click', function() {
            // عرض الصورة في متصفح الصور
            examQuestions = [error];
            currentQuestionIndex = 0;
            
            showCurrentImage();
            imageViewerModal.classList.add('active');
        });
        
        errorsContainer.appendChild(errorCard);
    });
}

// تحميل معلومات الحساب
function loadAccountInfo() {
    if (!currentUser) return;
    
    // ملء الحقول بالمعلومات المحفوظة
    const savedAccountInfo = JSON.parse(localStorage.getItem('accountInfo') || '{}');
    
    if (savedAccountInfo.fullName) {
        document.getElementById('fullName').value = savedAccountInfo.fullName;
    } else {
        document.getElementById('fullName').value = currentUser.name;
    }
    
    document.getElementById('fatherName').value = savedAccountInfo.fatherName || '';
    document.getElementById('studentId').value = savedAccountInfo.studentId || '';
    document.getElementById('studyYear').value = savedAccountInfo.studyYear || 'second';
    document.getElementById('university').value = savedAccountInfo.university || 'homs';
}

// حفظ معلومات الحساب
saveAccountBtn.addEventListener('click', function() {
    const accountInfo = {
        fullName: document.getElementById('fullName').value,
        fatherName: document.getElementById('fatherName').value,
        studentId: document.getElementById('studentId').value,
        studyYear: document.getElementById('studyYear').value,
        university: document.getElementById('university').value
    };
    
    localStorage.setItem('accountInfo', JSON.stringify(accountInfo));
    showNotification('تم حفظ المعلومات بنجاح');
});

// البحث عن الصور
searchBtn.addEventListener('click', function() {
    const searchTerm = imageSearchInput.value.trim();
    
    if (!searchTerm) {
        showNotification('الرجاء إدخال كلمة للبحث', 'warning');
        return;
    }
    
    const searchResults = searchImage(searchTerm);
    
    if (searchResults.length === 0) {
        showNotification('لم يتم العثور على نتائج', 'info');
        return;
    }
    
    // عرض نتائج البحث
    examQuestions = searchResults;
    currentQuestionIndex = 0;
    
    showCurrentImage();
    imageViewerModal.classList.add('active');
});

imageSearchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// إغلاق النوافذ المنبثقة
closeModalBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const modal = this.closest('.modal');
        modal.classList.remove('active');
    });
});

// إغلاق النافذة عند النقر خارجها
modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
});

// زر إغلاق النتائج
closeResultsBtn.addEventListener('click', function() {
    resultsModal.classList.remove('active');
});

// عرض نافذة تأكيد تسجيل الخروج
function showLogoutModal() {
    logoutModal.classList.add('active');
}

// تأكيد تسجيل الخروج
confirmLogoutBtn.addEventListener('click', function() {
    // مسح بيانات المستخدم
    localStorage.removeItem('currentUser');
    currentUser = null;
    
    // إعادة تعيين المتغيرات
    userErrors = [];
    userScores = [];
    
    // العودة لصفحة تسجيل الدخول
    mainApp.style.display = 'none';
    loginPage.style.display = 'flex';
    studentNameInput.value = '';
    
    // إغلاق النافذة
    logoutModal.classList.remove('active');
    
    showNotification('تم تسجيل الخروج بنجاح');
});

// إلغاء تسجيل الخروج
cancelLogoutBtn.addEventListener('click', function() {
    logoutModal.classList.remove('active');
});

// عرض الإشعارات
function showNotification(message, type = 'success') {
    notificationText.textContent = message;
    
    // تعيين اللون حسب النوع
    notification.style.backgroundColor = type === 'success' ? 'var(--success-color)' : 
                                      type === 'warning' ? 'var(--warning-color)' : 
                                      'var(--primary-color)';
    
    // عرض الإشعار
    notification.classList.add('show');
    
    // إخفاء الإشعار بعد 3 ثواني
    setTimeout(function() {
        notification.classList.remove('show');
    }, 3000);
}

// حفظ بيانات المستخدم
function saveUserData() {
    if (!currentUser) return;
    
    const userData = {
        errors: userErrors,
        scores: userScores
    };
    
    localStorage.setItem(`userData_${currentUser.name}`, JSON.stringify(userData));
}

// تحميل بيانات المستخدم
function loadUserData() {
    if (!currentUser) return;
    
    const savedUserData = localStorage.getItem(`userData_${currentUser.name}`);
    
    if (savedUserData) {
        const userData = JSON.parse(savedUserData);
        userErrors = userData.errors || [];
        userScores = userData.scores || [];
    }
    
    // تحديث الإحصائيات
    updateStats();
}

// تحديث الإحصائيات
function updateStats() {
    // حساب متوسط الدرجات
    if (userScores.length > 0) {
        const totalPercentage = userScores.reduce((sum, score) => sum + score.percentage, 0);
        const avgPercentage = Math.round(totalPercentage / userScores.length);
        
        avgScore.textContent = `${avgPercentage}%`;
        userAvgScore.textContent = `${avgPercentage}%`;
    } else {
        avgScore.textContent = '0%';
        userAvgScore.textContent = '0%';
    }
    
    // عدد الامتحانات
    examCount.textContent = userScores.length;
    userExamCount.textContent = userScores.length;
    
    // عدد الأخطاء
    errorCount.textContent = userErrors.length;
}

// دعم زر ESC لإغلاق القائمة والنوافذ
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // إغلاق القائمة الجانبية
        if (sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            updateMenuIcon();
        }
        
        // إغلاق النوافذ المنبثقة
        modals.forEach(modal => {
            if (modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }
});

// تحديث تلقائي عند تغيير حجم الشاشة
window.addEventListener('resize', function() {
    // إغلاق القائمة الجانبية في الشاشات الكبيرة
    if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        updateMenuIcon();
    }
});