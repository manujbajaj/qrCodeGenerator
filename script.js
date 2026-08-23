document.addEventListener("DOMContentLoaded", () => {
    const input = document.querySelector(".input");
    const submit = document.querySelector(".button");
    const imageContainer = document.querySelector(".image");
    const image = document.querySelector(".img");
    const downloadBtn = document.getElementById("downloadBtn");

    let currentQrUrl = "";

    let updateValue = (Qrcode) => {
        image.src = Qrcode;
        currentQrUrl = Qrcode;
        imageContainer.classList.add("show");
    }

    function fetchDetails() {
        const data = input.value;
        console.log(data);
        const Qrcode = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${data}`
        updateValue(Qrcode);
    }

    downloadBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        if (!currentQrUrl) return;
        try {
            const response = await fetch(currentQrUrl);
            const blob = await response.blob();
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = "qrcode.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
        } catch (err) {
            console.error("Download failed:", err);
        }
    });

    submit.addEventListener("click", fetchDetails);
})
