const gradePoints = {
            'A': 5,
            'B': 4,
            'C': 3,
            'D': 2,
            'E': 1,
            'F': 0
        };

        let courseCounter = 0;

        function loadFromStorage() {
            const saved = localStorage.getItem('ccodelCourses');
            if (saved) {
                const courses = JSON.parse(saved);
                courses.forEach(course => {
                    addCourse(course.title, course.units, course.grade);
                });
            }
        }

        function saveToStorage() {
            const courses = [];
            const courseRows = document.querySelectorAll('.course-row');
            
            courseRows.forEach(row => {
                const title = row.querySelector('.course-title').value;
                const units = row.querySelector('.course-units').value;
                const grade = row.querySelector('.course-grade').value;
                
                if (title && units && grade) {
                    courses.push({ title, units, grade });
                }
            });
            
            localStorage.setItem('ccodelCourses', JSON.stringify(courses));
        }

        function addCourse(title = '', units = '', grade = '') {
            const container = document.getElementById('coursesContainer');
            const noMessage = document.getElementById('noCoursesMessage');
            
            if (noMessage) {
                noMessage.remove();
            }
            
            courseCounter++;
            
            const courseRow = document.createElement('div');
            courseRow.className = 'course-row';
            courseRow.id = `course-${courseCounter}`;
            
            courseRow.innerHTML = `
                <div class="input-group">
                    <label>Course Title</label>
                    <input type="text" class="course-title" placeholder="e.g., Introduction to Computing" value="${title}" onchange="saveToStorage()">
                </div>
                <div class="input-group">
                    <label>Units</label>
                    <input type="number" class="course-units" min="1" max="10" placeholder="3" value="${units}" onchange="saveToStorage()">
                </div>
                <div class="input-group">
                    <label>Grade</label>
                    <select class="course-grade" onchange="saveToStorage()">
                        <option value="">Select</option>
                        <option value="A" ${grade === 'A' ? 'selected' : ''}>A (5.0)</option>
                        <option value="B" ${grade === 'B' ? 'selected' : ''}>B (4.0)</option>
                        <option value="C" ${grade === 'C' ? 'selected' : ''}>C (3.0)</option>
                        <option value="D" ${grade === 'D' ? 'selected' : ''}>D (2.0)</option>
                        <option value="E" ${grade === 'E' ? 'selected' : ''}>E (1.0)</option>
                        <option value="F" ${grade === 'F' ? 'selected' : ''}>F (0.0)</option>
                    </select>
                </div>
                <button class="btn btn-danger" onclick="removeCourse('course-${courseCounter}')">Remove</button>
            `;
            
            container.appendChild(courseRow);
            saveToStorage();
        }

        function removeCourse(courseId) {
            const course = document.getElementById(courseId);
            course.remove();
            
            const container = document.getElementById('coursesContainer');
            if (container.children.length === 0) {
                container.innerHTML = '<div class="no-courses-message" id="noCoursesMessage">No courses added yet. Click "Add Course" to get started!</div>';
            }
            
            saveToStorage();
        }

        function showError(message) {
            const errorDiv = document.getElementById('errorMessage');
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            
            setTimeout(() => {
                errorDiv.style.display = 'none';
            }, 4000);
        }

        function calculateGPA() {
            const courseRows = document.querySelectorAll('.course-row');
            
            if (courseRows.length === 0) {
                showError('Please add at least one course before calculating GPA.');
                return;
            }
            
            let totalUnits = 0;
            let totalGradePoints = 0;
            let hasInvalidCourse = false;
            
            courseRows.forEach(row => {
                const title = row.querySelector('.course-title').value.trim();
                const units = parseFloat(row.querySelector('.course-units').value);
                const grade = row.querySelector('.course-grade').value;
                
                if (!title || !units || !grade) {
                    hasInvalidCourse = true;
                    return;
                }
                
                if (units <= 0) {
                    hasInvalidCourse = true;
                    return;
                }
                
                const points = gradePoints[grade];
                totalUnits += units;
                totalGradePoints += (points * units);
            });
            
            if (hasInvalidCourse) {
                showError('Please fill in all course details correctly (Title, Units > 0, and Grade).');
                return;
            }
            
            if (totalUnits === 0) {
                showError('Total units cannot be zero.');
                return;
            }
            
            const gpa = totalGradePoints / totalUnits;
            
            document.getElementById('totalUnits').textContent = totalUnits.toFixed(0);
            document.getElementById('totalGradePoints').textContent = totalGradePoints.toFixed(2);
            document.getElementById('gpaValue').textContent = gpa.toFixed(2);
            
            document.getElementById('results').classList.remove('hidden');
            
            document.getElementById('results').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'nearest' 
            });
        }

        function resetAll() {
            if (confirm('Are you sure you want to clear all courses? This action cannot be undone.')) {
                const container = document.getElementById('coursesContainer');
                container.innerHTML = '<div class="no-courses-message" id="noCoursesMessage">No courses added yet. Click "Add Course" to get started!</div>';
                
                document.getElementById('results').classList.add('hidden');
                
                localStorage.removeItem('ccodelCourses');
                
                courseCounter = 0;
            }
        }

        window.onload = function() {
            loadFromStorage();
        };