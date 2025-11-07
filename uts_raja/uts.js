document.querySelectorAll(".readMore").forEach((btn) => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        let moreText = this.nextElementSibling;
        moreText.style.display =
            moreText.style.display === "block" ? "none" : "block";
    });
});

let form = document.querySelector("#orderForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Pesanan sudah terkirim, Terima kasih");
        form.reset();
    });
}