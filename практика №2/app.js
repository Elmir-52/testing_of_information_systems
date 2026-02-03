'use strict';

function triangle(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) {
        console.error('Стороны/сторона меньше/равны нулю. Код: 001');
        return;
    }

    if (a + b <= c || a + c <= b || c + b <= a) {
        console.error('Сумма каких-то двух сторон меньше или равна одной стороне. Код: 002');
        return;
    }

    const p = (a + b + c) / 2;
    const square = Math.sqrt( (p * (p - a) * (p - b) * (p - c)) );
    console.log(`Площадь - ${square}`);

    if (a !== b && a !== c && c !== b) {
        console.log('Треугольник разносторонний');
        return;
    }

    if (a === b && a === c && b === c) {
        console.log('Треугольник равносторонний');
        return;
    }

    if (a === b || a === c || b === c) {
        console.log('Тругольник равнобедренный');
        return;
    }
    
}

console.log('Задание 1');
triangle(3, 3, 3);
triangle(3, 0, 3);
triangle(3, 1, 2);
triangle(5, 2, 2);
triangle(5, 3, 3);
triangle(-1, 3, 3);
triangle(5, 4, 8);

// Отступы перед следующим заданием
console.log('\n');
console.log('\n');
console.log('\n');
console.log('\n');
console.log('\n');


function triangle2(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) {
        console.error('Стороны/сторона меньше/равны нулю. Код: 001');
        return;
    }

    if (a + b <= c || a + c <= b || c + b <= a) {
        console.error('Сумма каких-то двух сторон меньше или равна одной стороне. Код: 002');
        return;
    }

    const p = (a + b + c) / 2;
    const square = Math.sqrt( (p * (p - a) * (p - b) * (p - c)) );
    console.log(`Площадь - ${square}`);

    if ( (a * a) + (b * b) == (c * c) || (a * a) + (c * c) == (b * b) || (b * b) + (c * c) == (a * a)) {
        console.log('Треугольник прямоугольный');
        return;
    }

    if ( (a * a) + (b * b) > (c * c) && (a * a) + (c * c) > (b * b) && (b * b) + (c * c) > (a * a)) {
        console.log('Треугольник остроугольный');
        return;
    }

    if ( ((a * a) + (b * b) < (c * c) && (a * a) + (c * c) > (b * b) && (b * b) + (c * c) > (a * a))
        || ((a * a) + (c * c) < (b * b) && (a * a) + (b * b) > (c * c) && (b * b) + (c * c) > (a * a))
        || ((c * c) + (b * b) < (a * a) && (a * a) + (c * c) > (b * b) && (b * b) + (a * a) > (c * c))
    ) {
        console.log('Треугольник тупоугольный');
        return;
    }
}

console.log('Задание 3');
triangle2(12, 9, 20);
triangle2(4, 3, 5);
triangle2(10, 9, 7);
triangle2(0, 10, 7);
triangle2(1, 20, 5);
triangle2(3, 3, 3);
triangle2(-1, -2, 11);