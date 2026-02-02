import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "mail.hoverdots.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_APP_PASSWORD,
  },
});

export default transporter;
