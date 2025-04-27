import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    service:'gmail',
    auth: {
        user : process.env.EMAIL_USER,
        pass : process.env.EMAIL_PASS
    }
});

export const sendVerificationEmail = async(email, token)=>{
    const verificationURL = `https://gluck-connect.vercel.app/api/verifyEmail?token=${token}`

    const mailOptions = {
        from : process.env.SMTP_FROM_EMAIL,
        to   : email,
        subject : 'Verify your email',
        html  : `<p>Email Verification</p>
                <p>Please click on the link below to verify your email</p>
                <a href=${verificationURL}>Verify Email</a>`
    }

    await transporter.sendMail(mailOptions)
}