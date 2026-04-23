const contenedor = document.getElementById(`galeria`);
const totalImagenes = 23; 
let i = 1; 

for( i; i <= totalImagenes/2; i++){
    const box = document.createElement(`div`); 
    box.className = `column`; 

    const img = document.createElement(`img`); 
    img.src = `../photo/${i}.jpg`;
    img.alt = `Imagen ${i}`; 

    box.appendChild(img);
    contenedor.appendChild(box);
}

for( i; i <= totalImagenes; i++){
    const box = document.createElement(`div`); 
    box.className = `column`; 

    const img = document.createElement(`img`); 
    img.src = `../photo/${i}.jpg`;
    img.alt = `Imagen ${i}`; 

    box.appendChild(img);
    contenedor.appendChild(box);
}