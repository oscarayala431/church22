"use server";

import transporter from "@/lib/nodemailer";

interface EmailProps {
  name: string;
  intention: string;
  tipointencion: string;
  message: string;
}

export const sendEmailAction = async ({
  name,
  intention,
  tipointencion,
  message,
}: EmailProps) => {
  const mailOptions = {
    from: process.env.NODEMAILER_USER,
    to: "frankayala431@gmail.com",
    subject: `Iglesia Concepcion de Maria - ${intention}`,
    html: `
            <h1>${name} - ${intention}</h1>
            <p>Tipo intencion: ${tipointencion}</p>
            <p>Mensaje: ${message}</p>
        `,
  };

  try {
    const resp = await transporter.sendMail(mailOptions);

    return {
      success: true,
      message: "Mensaje enviado con exito!",
    };
  } catch (error) {
    return {
      success: false,
      message: "Oops! Lo sentimos el mensaje no pudo ser enviado.",
    };
  }
};
