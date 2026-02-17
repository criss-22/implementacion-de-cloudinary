const CLOUD_NAME = "detobrki3";
const PRESET = "preset_5C";
let filtro = ""; 

const previsualizar = () => {
    const file = document.getElementById('fileInput').files[0];
    if (file) {
        document.getElementById('imagen').src = URL.createObjectURL(file);
        document.getElementById('imagen').style.display = 'inline-block';
    }
}

const seleccionarFiltro = (f, id, css) => {
    filtro = f;
    const img = document.getElementById('imagen');
    img.style.filter = css;
    img.style.borderRadius = (f === 'r_max') ? "50%" : "8px";

    document.querySelectorAll('.btn-transform').forEach(b => b.className = 'btn btn-secondary btn-sm btn-transform');
    document.getElementById(id).className = 'btn btn-primary btn-sm btn-transform';
}

const subirImagen = () => {
    const foto = document.getElementById('fileInput').files[0];
    if (!foto) return alert("Elige una imagen");

    const btn = document.getElementById('btnSubir');
    btn.disabled = true;
    btn.innerText = "Subiendo...";

    const formData = new FormData();
    formData.append('file', foto);
    formData.append('upload_preset', PRESET);

    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(r => r.ok ? r.json() : Promise.reject("Fallo en la red. Intente de nuevo"))
    .then(data => {
        alert("Imagen subida correctamente");
        const url = filtro ? data.secure_url.replace("/upload/", `/upload/${filtro}/`) : data.secure_url;
        
        document.getElementById('imagen').style.filter = "none";
        document.getElementById('imagen').src = url;
    })
    .catch(e => alert("Error: " + e))
    .finally(() => {
        btn.disabled = false;
        btn.innerText = "Subir a Cloudinary";
    });
}