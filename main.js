const CLOUD_NAME = "detobrki3";
const PRESET = "preset_5C";

let filtroSeleccionado = "";
const imagen = document.getElementById('imagen');
const fileInput = document.getElementById('fileInput');
const btnSubir = document.getElementById('btnSubir');
const spinner = document.getElementById('spinner');
const textoBtn = document.getElementById('textoBtn');

const previsualizar = () => {
    const archivo = fileInput.files[0];
    if (archivo) {
        imagen.src = URL.createObjectURL(archivo);
        imagen.style.display = 'block';
        document.getElementById('textoGuia').style.display = 'none';
        
        ajustarDimensiones(false);
    }
}

const ajustarDimensiones = (esCircular, estiloCSS = 'none') => {
    imagen.style.filter = estiloCSS;
    imagen.style.width = "250px";
    imagen.style.height = "250px";
    imagen.style.objectFit = esCircular ? "cover" : "contain";
    imagen.style.borderRadius = esCircular ? "50%" : "8px";
}

const seleccionarFiltro = (filtro, idBtn, estiloCSS) => {
    filtroSeleccionado = filtro;
    
    ajustarDimensiones(filtro.includes('r_max'), estiloCSS);

    document.querySelectorAll('.btn-transform').forEach(b => {
        b.className = (b.id === 'btnOri') ? 'btn btn-danger btn-sm btn-transform' : 'btn btn-secondary btn-sm btn-transform';
    });
    document.getElementById(idBtn).className = 'btn btn-primary btn-sm btn-transform';
}

const subirImagen = () => {
    const foto = fileInput.files[0];
    if (!foto) return alert("Selecciona una imagen primero");

    btnSubir.disabled = true;
    spinner.classList.remove('d-none');
    textoBtn.innerText = " Subiendo...";

    const formData = new FormData();
    formData.append('file', foto);
    formData.append('upload_preset', PRESET);

    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(respuesta => {
        if (!respuesta.ok) throw new Error("Error en la subida");
        return respuesta.json();
    })
    .then(data => {
        alert("¡Imagen Subida exitosa!");
        let urlFinal = data.secure_url;
        
        if (filtroSeleccionado !== "") {
            urlFinal = data.secure_url.replace("/upload/", `/upload/${filtroSeleccionado}/`);
        }

        imagen.style.filter = "none";
        imagen.src = urlFinal;
        console.log("URL Final:", urlFinal);
    })
    .catch(error => alert("Error: " + error.message))
    .finally(() => {
        btnSubir.disabled = false;
        spinner.classList.add('d-none');
        textoBtn.innerText = "Subir a Cloudinary";
    });
}