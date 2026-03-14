document.addEventListener('DOMContentLoaded', function() {
    const frames = document.querySelectorAll('.frame, .frame-img');
    const resetBtn = document.querySelector('.reset');
    const images = [
        "/static/img/banan.png",
        "/static/img/egg.png",
        "/static/img/hotdog.png"
    ];

    let isGameStarted = false;

    function shuffleImages() {
        frames.forEach(frame => {
            const randomImg = images[Math.floor(Math.random() * images.length)];
            frame.style.backgroundImage = `url('${randomImg}')`;
        });
    }

    shuffleImages();
    frames.forEach(frame => {
        frame.className = 'frame'; 
    });
    frames.forEach(frame => {
        frame.addEventListener('click', function() {
            if (isGameStarted && this.className === 'frame') {
                this.className = 'frame-img';
            }
        });
    });


    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            isGameStarted = false; 


            frames.forEach(frame => frame.className = 'frame');

            setTimeout(() => {
                shuffleImages();
                frames.forEach(frame => frame.className = 'frame-img');

                setTimeout(() => {

                    frames.forEach(frame => frame.className = 'frame');
                    isGameStarted = true;
                }, 500); 

            }, 500); 
        });
    }
});