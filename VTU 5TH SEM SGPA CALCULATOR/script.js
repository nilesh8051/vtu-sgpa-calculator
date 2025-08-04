document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const themeToggle = document.getElementById('theme-toggle');
    const sgpaForm = document.getElementById('sgpa-form');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultSection = document.getElementById('result-section');
    const downloadBtn = document.getElementById('download-btn');
    const marksInputs = document.querySelectorAll('.marks-input');
    const gradeDisplays = document.querySelectorAll('.grade-display');
    
    // Initialize theme from localStorage or default to light
    initTheme();
    
    // Event Listeners
    themeToggle.addEventListener('click', toggleTheme);
    calculateBtn.addEventListener('click', calculateSGPA);
    resetBtn.addEventListener('click', resetForm);
    downloadBtn.addEventListener('click', downloadPDF);
    
    // Add real-time grade display for each marks input
    marksInputs.forEach(input => {
        input.addEventListener('input', function() {
            updateGradeDisplay(this);
        });
    });
    
    /**
     * Initialize theme based on localStorage or system preference
     */
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        } else {
            // Check for system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        }
    }
    
    /**
     * Toggle between light and dark themes
     */
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
    
    /**
     * Update grade display in real-time as user enters marks
     */
    function updateGradeDisplay(input) {
        const marks = parseInt(input.value);
        const subjectCode = input.dataset.subject;
        const gradeDisplay = document.querySelector(`.grade-display[data-subject="${subjectCode}"]`);
        
        if (isNaN(marks) || marks < 0 || marks > 100) {
            gradeDisplay.textContent = '-';
            gradeDisplay.removeAttribute('data-grade');
            gradeDisplay.removeAttribute('data-grade-point');
            input.classList.add('error');
            return;
        }
        
        input.classList.remove('error');
        const { grade, gradePoint } = getGradeAndPoint(marks);
        gradeDisplay.textContent = grade;
        gradeDisplay.setAttribute('data-grade', grade);
        gradeDisplay.setAttribute('data-grade-point', gradePoint);
        
        // Add color based on grade
        gradeDisplay.style.color = getGradeColor(grade);
    }
    
    /**
     * Get color based on grade for visual feedback
     */
    function getGradeColor(grade) {
        switch(grade) {
            case 'O': return '#4CAF50';
            case 'A+': return '#8BC34A';
            case 'A': return '#CDDC39';
            case 'B+': return '#FFC107';
            case 'B': return '#FF9800';
            case 'C': return '#FF5722';
            case 'P': return '#F44336';
            case 'F': return '#D32F2F';
            default: return 'inherit';
        }
    }
    
    /**
     * Calculate SGPA and display results
     */
    function calculateSGPA() {
        const name = document.getElementById('name').value.trim();
        const usn = document.getElementById('usn').value.trim();
        
        // Validate name and USN
        if (!name || !usn) {
            alert('Please enter your name and USN');
            return;
        }
        
        // Validate all required marks are entered
        let allMarksEntered = true;
        let totalCredits = 0;
        let totalGradePoints = 0;
        const subjectResults = [];
        
        marksInputs.forEach(input => {
            if (input.disabled) return; // Skip optional subjects
            
            const marks = parseInt(input.value);
            const credits = parseInt(input.dataset.credits);
            const subjectCode = input.dataset.subject;
            
            if (isNaN(marks) || marks < 0 || marks > 100) {
                allMarksEntered = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
                const { grade, gradePoint } = getGradeAndPoint(marks);
                
                // Add to total calculations
                totalCredits += credits;
                totalGradePoints += (credits * gradePoint);
                
                // Store for result display
                subjectResults.push({
                    subjectCode,
                    marks,
                    grade,
                    gradePoint,
                    credits
                });
            }
        });
        
        if (!allMarksEntered) {
            alert('Please enter valid marks (0-100) for all subjects');
            return;
        }
        
        // Calculate SGPA
        const sgpa = totalGradePoints / totalCredits;
        
        // Display results
        displayResults(name, usn, subjectResults, sgpa.toFixed(2), totalCredits);
    }
    
    /**
     * Display calculated results in the result section
     */
    function displayResults(name, usn, subjectResults, sgpa, totalCredits) {
        // Set student info
        document.getElementById('result-name').textContent = name;
        document.getElementById('result-usn').textContent = usn;
        document.getElementById('total-credits').textContent = totalCredits;
        document.getElementById('sgpa-value').textContent = sgpa;
        
        // Populate result table
        const resultTableBody = document.getElementById('result-table-body');
        resultTableBody.innerHTML = '';
        
        subjectResults.forEach(result => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${result.subjectCode}</td>
                <td>${result.marks}</td>
                <td style="color: ${getGradeColor(result.grade)}">${result.grade}</td>
                <td>${result.gradePoint}</td>
                <td>${result.credits}</td>
            `;
            resultTableBody.appendChild(row);
        });
        
        // Show result section with animation
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    /**
     * Reset the form and hide results
     */
    function resetForm() {
        sgpaForm.reset();
        resultSection.style.display = 'none';
        
        // Reset all grade displays
        gradeDisplays.forEach(display => {
            if (display.dataset.subject !== 'BNSK459') { // Skip optional subject
                display.textContent = '-';
                display.removeAttribute('data-grade');
                display.removeAttribute('data-grade-point');
                display.style.color = 'inherit';
            }
        });
        
        // Remove any error classes
        marksInputs.forEach(input => {
            input.classList.remove('error');
        });
    }
    
    /**
     * Convert marks to grade and grade point according to VTU grading system
     */
    function getGradeAndPoint(marks) {
        if (marks >= 90 && marks <= 100) {
            return { grade: 'O', gradePoint: 10 };
        } else if (marks >= 80 && marks <= 89) {
            return { grade: 'A+', gradePoint: 9 };
        } else if (marks >= 70 && marks <= 79) {
            return { grade: 'A', gradePoint: 8 };
        } else if (marks >= 60 && marks <= 69) {
            return { grade: 'B+', gradePoint: 7 };
        } else if (marks >= 55 && marks <= 59) {
            return { grade: 'B', gradePoint: 6 };
        } else if (marks >= 50 && marks <= 54) {
            return { grade: 'C', gradePoint: 5 };
        } else if (marks >= 40 && marks <= 49) {
            return { grade: 'P', gradePoint: 4 };
        } else {
            return { grade: 'F', gradePoint: 0 };
        }
    }
    
    /**
     * Download result as PDF
     */
    function downloadPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Get student info
        const name = document.getElementById('result-name').textContent;
        const usn = document.getElementById('result-usn').textContent;
        const sgpa = document.getElementById('sgpa-value').textContent;
        
        // Set PDF properties
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.text('VTU SGPA Calculator - Result', 105, 15, { align: 'center' });
        doc.text('4th Sem Civil Engineering (2022 Scheme)', 105, 22, { align: 'center' });
        
        // Add student info
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Name: ${name}`, 20, 35);
        doc.text(`USN: ${usn}`, 20, 42);
        
        // Add subject results
        doc.setFont('helvetica', 'bold');
        doc.text('Subject Results:', 20, 55);
        
        // Table headers
        const headers = ['Subject Code', 'Marks', 'Grade', 'Grade Point', 'Credits'];
        let y = 65;
        
        // Draw table headers
        doc.setFillColor(240, 240, 240);
        doc.rect(20, y - 5, 170, 7, 'F');
        doc.setFont('helvetica', 'bold');
        doc.text(headers[0], 25, y);
        doc.text(headers[1], 65, y);
        doc.text(headers[2], 95, y);
        doc.text(headers[3], 125, y);
        doc.text(headers[4], 165, y);
        
        // Get table rows
        const rows = document.querySelectorAll('#result-table-body tr');
        y += 10;
        
        // Draw table rows
        doc.setFont('helvetica', 'normal');
        rows.forEach((row, index) => {
            const cells = row.querySelectorAll('td');
            doc.text(cells[0].textContent, 25, y);
            doc.text(cells[1].textContent, 65, y);
            doc.text(cells[2].textContent, 95, y);
            doc.text(cells[3].textContent, 125, y);
            doc.text(cells[4].textContent, 165, y);
            
            y += 8;
            
            // Add light background for alternate rows
            if (index % 2 === 0) {
                doc.setFillColor(248, 248, 248);
                doc.rect(20, y - 8, 170, 8, 'F');
            }
        });
        
        // Add SGPA result
        y += 10;
        doc.setFont('helvetica', 'bold');
        doc.text(`SGPA: ${sgpa}`, 105, y, { align: 'center' });
        
        // Add footer
        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        doc.text('Generated using VTU SGPA Calculator', 105, 275, { align: 'center' });
        doc.text('DEVELOPED BY N.M GROUP & CO', 105, 280, { align: 'center' });
        
        // Save the PDF
        doc.save(`${name}_${usn}_SGPA_Result.pdf`);
    }
});