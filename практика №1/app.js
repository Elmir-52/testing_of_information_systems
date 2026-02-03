function squareEquation(a, b, c) {
    if (a === 0 && b === 0 && c === 0) {
        console.log('x - любое число');
        return;
    }

    if (a === 0 && b === 0) {
        console.log('Неправильное уравнение');
        return;
    }

    if (a === 0) {
        const x = -c / b;
        console.log(`Линейное уравнение: x = ${x}`);
        return;
    }

    if (c === 0) {
        const x1 = 0;
        const x2= -b / a;
        console.log(`x1 = ${x1}, x2 = ${x2}`);
        return;
    }

    const discriminant = b * b - 4 * a * c;
    const sqrtDiscriminant = Math.sqrt(discriminant);

    if (discriminant < 0) {
        console.log('Корней нет');
    } else if (discriminant === 0) {
        const x = (-b) / (2 * a);
        console.log(`Один корень: x = ${x}`);
    } else {
        const x1 = (-b + sqrtDiscriminant) / 2 * a;
        const x2 = (-b - sqrtDiscriminant) / 2 * a;
        console.log(`x1 = ${x1}, x2 = ${x2}`);
    }
}

squareEquation(1, 1, -2);
squareEquation(1, 2, 1);
squareEquation(2, 1, 2);
squareEquation(0, 0, 0);
squareEquation(0, 0, 2);
squareEquation(0, 2, 1);
squareEquation(2, 1, 0);