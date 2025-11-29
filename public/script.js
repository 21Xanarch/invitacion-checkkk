// function enviarRespuesta(respuesta) {
//   fetch('http://localhost:3000/enviar-respuesta', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ respuesta })
//   })
//     .then(res => res.json())
//     .then(data => {
//       if (data.redirect) {
//         window.location.href = data.redirect;
//       } else {
//         document.getElementById("mensaje").innerText = "Error al procesar la respuesta ❌";
//       }
//     })
//     .catch(err => {
//       console.error(err);
//       document.getElementById("mensaje").innerText = "Error al enviar el correo ❌";
//     });
// }
function enviarRespuesta(respuesta) {
  fetch('/enviar-respuesta', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ respuesta })
  })
    .then(res => res.json())
    .then(data => window.location.href = data.redirect)
    .catch(err => console.error(err));
}
