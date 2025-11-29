// import express from 'express';
// import nodemailer from 'nodemailer';
// import dotenv from 'dotenv';
// import cors from 'cors';
// import path from 'path';
// import { fileURLToPath } from 'url';

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, 'public')));

// // Ruta principal para test de correo
// app.get('/test-mail', async (req, res) => {
//   const { EMAIL_USER, EMAIL_PASS, EMAIL_DESTINO } = process.env;
//   try {
//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: { user: EMAIL_USER, pass: EMAIL_PASS }
//     });
//     await transporter.sendMail({
//       from: EMAIL_USER,
//       to: EMAIL_DESTINO,
//       subject: 'Test Nodemailer',
//       text: 'Si recibís este correo, todo funciona ✅'
//     });
//     res.send('Correo enviado correctamente ✅');
//   } catch (err) {
//     console.error(err);
//     res.send('Error al enviar correo ❌');
//   }
// });


// // Ruta para enviar respuesta de invitación
// app.post('/enviar-respuesta', async (req, res) => {
//   const { respuesta } = req.body;
//   const { EMAIL_USER, EMAIL_PASS, EMAIL_DESTINO } = process.env;

//   if (!EMAIL_USER || !EMAIL_PASS || !EMAIL_DESTINO) {
//     return res.status(500).send('ERROR: Faltan variables en .env');
//   }

//   const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: { user: EMAIL_USER, pass: EMAIL_PASS }
//   });

//   try {
//     await transporter.sendMail({
//       from: EMAIL_USER,
//       to: EMAIL_DESTINO,
//       subject: '💌 Invitación respondida',
//       text: `La persona respondió: ${respuesta}`
//     });

//     // Redirige según la respuesta
//     if (respuesta.toLowerCase().includes("si")) {
//       return res.json({ redirect: "/opciones.html" });
//     }
//     return res.json({ redirect: "/gracias.html" });

//   } catch (error) {
//     console.error('Error al enviar correo:', error);
//     res.status(500).send('Error al enviar el correo ❌');
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Servidor corriendo en http://localhost:${PORT}`);
// });

import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Enviar respuesta SI/NO
app.post('/enviar-respuesta', async (req, res) => {
  const { respuesta } = req.body;
  const { EMAIL_USER, EMAIL_PASS, EMAIL_DESTINO } = process.env;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
      }
    });

    if (respuesta.toLowerCase().includes("no")) {
      await transporter.sendMail({
        from: EMAIL_USER,
        to: EMAIL_DESTINO,
        subject: "💌 Invitación respondida",
        text: "La persona respondió: NO ❌"
      });
      return res.json({ redirect: "/gracias.html" });
    }

    await transporter.sendMail({
      from: EMAIL_USER,
      to: EMAIL_DESTINO,
      subject: "💌 Invitación respondida",
      text: "La persona respondió: SÍ ❤️"
    });

    return res.json({ redirect: "/opciones.html" });

  } catch (err) {
    console.log("Error al enviar correo:", err);
    res.status(500).send("Error enviando correo");
  }
});

// Enviar elección final
app.post('/enviar-eleccion', async (req, res) => {
  const { eleccion } = req.body;
  const { EMAIL_USER, EMAIL_PASS, EMAIL_DESTINO } = process.env;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: EMAIL_USER,
      to: EMAIL_DESTINO,
      subject: "💌 Elección de salida",
      text: `La persona eligió: ${eleccion}`
    });

    return res.json({ redirect: "/gracias.html" });

  } catch (err) {
    console.log("Error al enviar elección:", err);
    res.status(500).send("Error enviando elección");
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
