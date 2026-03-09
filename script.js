document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const display = document.getElementById('lotto-display');

    generateBtn.addEventListener('click', () => {
        const numbers = generateLottoNumbers();
        renderNumbers(numbers);
    });

    function generateLottoNumbers() {
        const set = new Set();
        while (set.size < 6) {
            const num = Math.floor(Math.random() * 45) + 1;
            set.add(num);
        }
        return Array.from(set).sort((a, b) => a - b);
    }

    function renderNumbers(numbers) {
        display.innerHTML = ''; // 기존 번호 삭제

        numbers.forEach((num, index) => {
            setTimeout(() => {
                const ball = document.createElement('div');
                ball.className = 'ball ' + getBallColorClass(num);
                ball.textContent = num;
                display.appendChild(ball);
            }, index * 100); // 순차적으로 나타나는 애니메이션 효과
        });
    }

    function getBallColorClass(num) {
        if (num <= 10) return 'ball-1';
        if (num <= 20) return 'ball-11';
        if (num <= 30) return 'ball-21';
        if (num <= 40) return 'ball-31';
        return 'ball-41';
    }
});