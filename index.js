


const initialBlobityOptions = {
    licenseKey: "opensource",
    focusableElementsOffsetX: 5,
    focusableElementsOffsetY: 5,
    focusableElements: '.social-icons',
    font: "'Montserrat','Source Sans Pro',-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif",
    fontSize: 16,
    fontWeight: 500,
    opacity: 1,
    dotColor: 'rgb(251, 255, 0)',
    size: 20,
    color: 'rgb(0, 0, 0)',
    dotSize: 15,
    magnetic: true,
    radius: 20,
    kineticMorphing:true
}  



document.addEventListener("DOMContentLoaded", function () {
    new Blobity(initialBlobityOptions);
    const circles = document.querySelectorAll(".circles li");
    const imageSources = [
        "assets/images/docker.svg",
        "assets/images/firebase.svg",
        "assets/images/js.png",
        "assets/images/postgres.png",
        "assets/images/python.png",
        "assets/images/typescript.png",
        "assets/images/vue.svg",
        "assets/images/aws.png",
        "assets/images/django.svg"
    ];

    circles.forEach(circle => {
        let imgElement = circle.querySelector("img");
        if (!imgElement) {
            imgElement = document.createElement('img');
            imgElement.setAttribute('alt', '');
            imgElement.setAttribute('loading', 'lazy');
            circle.appendChild(imgElement);
        } else {
            imgElement.setAttribute('loading', 'lazy');
            if (!imgElement.hasAttribute('alt')) imgElement.setAttribute('alt', '');
        }

        // Function to change the image randomly
        function changeImage() {
            const randomIndex = Math.floor(Math.random() * imageSources.length);
            try {
                imgElement.src = imageSources[randomIndex];
            } catch (e) {
                // fail silently if image can't be set
            }
        }

        // Update image on each animation iteration
        circle.addEventListener("animationiteration", changeImage);

        // Trigger initial image
        changeImage();
    });
});

// Guard logo animations until DOM is ready and element exists
document.addEventListener("DOMContentLoaded", function () {
    const logo = document.querySelectorAll('#logo path');
    if (logo && logo.length) {
        for (let i = 0; i < logo.length; i++) {
            try {
                const len = logo[i].getTotalLength();
                logo[i].style.strokeDasharray = len;
                logo[i].style.strokeDashoffset = len;
                logo[i].style.animation = `line-animation 2s ease forwards ${i/7 + 0.5}s`;
            } catch (e) {
                // ignore SVG measurement errors
            }
        }
    }

    const logoFill = document.querySelector('#logo');
    if (logoFill) {
        logoFill.style.animation = `fill-animation 2s ease forwards 2.5s`;
    }
});
