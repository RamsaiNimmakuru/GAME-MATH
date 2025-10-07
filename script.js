let currentLevel = 1;
const levels = [
    { nums: [4, 6], lcm: 12, hint: 'Multiples of 4: 4,8,12... Multiples of 6: 6,12,18...' },
    { nums: [3, 8], lcm: 24, hint: 'Multiples of 3: 3,6,9,12,15,18,21,24... Multiples of 8: 8,16,24...' },
    { nums: [5, 7, 2], lcm: 70, hint: 'LCM of three: Find common multiple of all. Multiples of 5:5,10... of 7:7,14... of 2:2,4...' }
];

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answer').value);
    const level = levels[currentLevel - 1];
    const feedback = document.getElementById('feedback');
    
    if (userAnswer === level.lcm) {
        feedback.innerHTML = 'Correct! Paths connected.';
        feedback.style.color = 'green';
        document.getElementById('path1').classList.add('unlocked');
        document.getElementById('path2').classList.add('unlocked');
        document.getElementById('connection').style.width = '200px';
        document.getElementById('hint').innerHTML = level.hint;
        
        if (currentLevel === levels.length) {
            document.getElementById('win').style.display = 'block';
            document.getElementById('next').style.display = 'none';
        } else {
            document.getElementById('next').style.display = 'inline';
        }
    } else {
        feedback.innerHTML = 'Not quite! Try again. ' + level.hint;
        feedback.style.color = 'red';
    }
}

function nextLevel() {
    currentLevel++;
    document.getElementById('level').innerHTML = `Level ${currentLevel}: Find LCM of ${levels[currentLevel-1].nums.join(' and ')}`;
    document.getElementById('answer').value = '';
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('next').style.display = 'none';
    document.getElementById('connection').style.width = '0px';
    document.getElementById('path1').classList.remove('unlocked');
    document.getElementById('path2').classList.remove('unlocked');
    document.getElementById('hint').innerHTML = levels[currentLevel-1].hint;
}

function resetGame() {
    currentLevel = 1;
    document.getElementById('level').innerHTML = `Level 1: Find LCM of ${levels[0].nums.join(' and ')}`;
    document.getElementById('answer').value = '';
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('next').style.display = 'none';
    document.getElementById('win').style.display = 'none';
    document.getElementById('connection').style.width = '0px';
    document.getElementById('path1').classList.remove('unlocked');
    document.getElementById('path2').classList.remove('unlocked');
    document.getElementById('hint').innerHTML = levels[0].hint;
}