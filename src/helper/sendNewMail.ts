import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";

export const sendMailNew = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcrypt.hash(userId.toString(), 10);
    console.log(`hashedToken ${hashedToken}`);
    const expiry = Date.now() + 3600000;

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: expiry,
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: expiry,
      });
    } else {
      throw new Error("Invalid email type");
    }

    const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS,
      },
    });

    const link =
      emailType === "VERIFY"
        ? `${process.env.DOMAIN}/verifyemail?token=${hashedToken}`
        : `${process.env.DOMAIN}/resetpassword?token=${hashedToken}`;

    const mailOptions = {
      from: "your-sender@example.com",
      to: email,

      subject: emailType === "VERIFY" ? "Verify email" : "Reset your password",

      html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Email Verification</title>
      </head>

      <body style="font-family: Arial, sans-serif; padding: 20px;">

        <h2>
          ${emailType === "VERIFY" ? "Verify Your Email" : "Reset Your Password"}
        </h2>

        <p>
          Click the button below to
          ${emailType === "VERIFY" ? "verify your email" : "reset your password"}.
        </p>

        <a
          href="${link}"
          style="
            display: inline-block;
            padding: 12px 20px;
            background-color: #2563eb;
            color: white;
            text-decoration: none;
            border-radius: 5px;
          "
        >
          ${emailType === "VERIFY" ? "Verify Email" : "Reset Password"}
        </a>

        <p>Or copy this link into your browser:</p>

        <p style="word-break: break-all;">
          ${link}
        </p>

      </body>
    </html>
  `,
    };
    
    // return await transport.sendMail(mailOptions);
     await transport.sendMail(mailOptions);

  } catch (error: any) {
    throw new Error(error.message);
  }
};
