const photos = [
    {
        fallback: "gr.jpg",
        title: "Gradska kavana"
    },
    {
        fallback: "kv.jpg",
        title: "Interijer kavane"
    },
    {
        fallback: "aa.jpg",
        title: "Uređeni prostor"
    },
    {
        fallback: "ahaa.png",
        title: "Kava u staro doba"
    }
];

let current= 0;

const image= getElementById("galleryImage");

const caption = document.getElementById("caption");

const dots=document.getElementById("dots");


photos.forEach(function (photo, index) {

    const dot = document.createElement("button");

    dot.className = "dot";

    dot.setAttribute("aria-label", "Fotografija " + (index + 1));

    dot.addEventListener("click", function () {

        current = index;

        showPhoto();

    });

    dots.appendChild(dot);

});

function showPhoto() {

    image.onerror=null;

    this.src=photos[current].fallback;

};

image.src=photos[current].src;

image.alt=photos[current].title;