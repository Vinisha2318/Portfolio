function openCertificate(imagePath) {

    const modal = document.getElementById("certificateModal");
    const preview = document.getElementById("certificatePreview");

    preview.src = imagePath;

    modal.style.display = "flex";
}


function closeCertificate() {

    const modal = document.getElementById("certificateModal");

    modal.style.display = "none";
}