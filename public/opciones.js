function enviarOpcion(opcion) {
    fetch('http://localhost:3000/enviar-respuesta', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ respuesta: opcion })
})
    .then(response => {
        if (!response.ok) throw new Error("Error");
        return response.text();
    })
    .then(() => {
        document.getElementById("mensaje").innerText =
        "✔️ ¡Opción enviada! Gracias ❤️";
    })
    .catch(err => {
        console.error(err);
        document.getElementById("mensaje").innerText = "❌ Error al enviar";
    });
}
