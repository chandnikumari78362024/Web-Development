// Pehle form ko select karenge taaki submit event track ho sake
document.getElementById('calc-form').addEventListener('submit', function(e) {
    // Form submit hone par page reload hone se rokne ke liye
    e.preventDefault();

    // 1. Inputs se values nikalna aur unhe Number me convert karna
    let name = document.getElementById('name').value;
    let s1 = Number(document.getElementById('s1').value);
    let s2 = Number(document.getElementById('s2').value);
    let s3 = Number(document.getElementById('s3').value);
    let s4 = Number(document.getElementById('s4').value);
    let s5 = Number(document.getElementById('s5').value);

    // 2. Marks ka array banana
    const Marks = [s1, s2, s3, s4, s5];

    // Variables initialize karna
    let total = 0;
    let max = Marks[0];
    let min = Marks[0];

    // 3. Loop chalakar Total, Max aur Min nikalna (for...of use kiya hai)
    for (let mark of Marks) {
        total += mark; // Saare marks ka sum

        if (mark > max) {
            max = mark; // Agar koi mark current max se bada hai
        }
        if (mark < min) {
            min = mark; // Agar koi mark current min se chota hai
        }
    }

    // 4. Percentage nikalna
    let per = (total * 100) / 500;

    // 5. Grade ka Logic (else if use kiya hai)
    let grade;
    if (per >= 90) {
        grade = "A+";
    } else if (per >= 80) {
        grade = "A";
    } else if (per >= 70) {
        grade = "B+";
    } else if (per >= 60) {
        grade = "B";
    } else if (per >= 50) {
        grade = "C+";
    } else if (per >= 40) {
        grade = "C";
    } else if (per >= 33) {
        grade = "D+";
    } else {
        grade = "D";
    }

    // 6. HTML Page par data display karna
    document.getElementById('res-total').innerText = total;
    document.getElementById('res-per').innerText = per.toFixed(2); // Decimal ke baad 2 digit tak
    document.getElementById('res-grade').innerText = grade;
    document.getElementById('res-max').innerText = max;
    document.getElementById('res-min').innerText = min;
});