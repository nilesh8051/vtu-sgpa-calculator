# VTU SGPA Calculator - 4th Sem Civil Engineering (2022 Scheme)

## 📝 Overview

A modern, responsive web application designed to calculate Semester Grade Point Average (SGPA) for VTU Civil Engineering students in their 4th semester under the 2022 scheme. This calculator provides an intuitive interface with real-time grade display, dark/light mode toggle, and PDF export functionality.

## ✨ Features

- **Modern UI Design**: Neumorphic design with smooth animations and transitions
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes with automatic system preference detection
- **Real-time Grade Display**: See grades as you enter marks
- **Complete Subject List**: Pre-configured with all 4th semester Civil Engineering subjects
- **PDF Export**: Download your results as a professionally formatted PDF
- **Data Validation**: Input validation ensures accurate calculations
- **Local Storage**: Theme preference is saved between sessions

## 🧮 Grading System

The calculator uses the official VTU grading system:

| Marks Range | Grade | Grade Point |
|-------------|-------|-------------|
| 90 - 100    | O     | 10          |
| 80 - 89     | A+    | 9           |
| 70 - 79     | A     | 8           |
| 60 - 69     | B+    | 7           |
| 55 - 59     | B     | 6           |
| 50 - 54     | C     | 5           |
| 40 - 49     | P     | 4           |
| 0 - 39      | F     | 0           |

SGPA Formula: `SGPA = ∑ (Credit × Grade Point) / ∑ Credits`

## 📋 Subjects & Credits

| Subject Name                                        | Subject Code | Credits |
|-----------------------------------------------------|--------------|----------|
| Biology For Engineers                               | BBOK407      | 3        |
| Analysis of Structures                              | BCV401       | 3        |
| Fluid Mechanics and Hydraulics                      | BCV402       | 4        |
| Transportation Engineering                          | BCV403       | 4        |
| Building Materials Testing Lab                      | BCVL404      | 1        |
| Universal Human Values                              | BUHK408      | 1        |
| Electronic Waste Management – Issues and Challenges | BCV456C      | 1        |
| Concreting Techniques & Practices                   | BCV405C      | 3        |
| NSS                                                 | BNSK459      | 0        |

Total Credits: 20

## 🚀 Usage

1. Enter your full name and USN
2. Input your marks (0-100) for each subject
3. Click "Calculate SGPA"
4. View your detailed results
5. Download as PDF if needed

## 💻 Technologies Used

- HTML5
- CSS3 (with CSS Variables for theming)
- JavaScript (ES6+)
- jsPDF (for PDF generation)
- html2canvas (for PDF generation)
- Font Awesome (for icons)
- Google Fonts (Poppins & Roboto)

## 🛠️ Setup

1. Clone this repository or download the files
2. Open `index.html` in your web browser
3. No server or build process required!

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 📄 License

This project is open-source and available for educational purposes.

## 🙏 Acknowledgements

- VTU for the curriculum and grading system
- Font Awesome for the icons
- Google Fonts for the typography

---

Developed for Civil Engineering students to simplify SGPA calculations.