let images = [

    "image copy.png",
    "image.png"
];

let current = 0;

function nextImage() {

    current++;

    if (current >= images.length) {
        current = 0;
    }

    document.getElementById("myImage").src =
        images[current];
}

function previousImage() {

    current--;

    if (current < 0) {
        current = images.length - 1;
    }

    document.getElementById("myImage").src =
        images[current];
}