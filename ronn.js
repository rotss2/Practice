// 1. Create the lookout (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // When it enters the screen, bring it to the center!
            entry.target.classList.add('show');
            entry.target.classList.remove('hidden-right');
        } else {
            // When it leaves the screen, push it off to the right!
            entry.target.classList.remove('show');
            entry.target.classList.add('hidden-right');
        }
    });
});

// 2. Tell the lookout exactly what to watch
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));