function nextSection(num) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(`section${num}`).classList.add('active');
}
