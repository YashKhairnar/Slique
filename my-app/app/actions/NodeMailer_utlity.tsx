import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    service:'gmail',
    auth: {
        user : process.env.EMAIL_USER,
        pass : process.env.EMAIL_PASS
    }
});

export const sendVerificationEmail = async(email, token)=>{
    const verificationURL = `${process.env.NEXT_PUBLIC_APP_URL}/api/verifyEmail?token=${token}`


    const mailOptions = {
        from : process.env.SMTP_FROM_EMAIL,
        to   : email,
        subject : 'Verify your email',
        html  : `<h1>Email Verification</h1>
                <p>Please click on the link below to verify your email</p>
                <a href=${verificationURL}>Verify Email</a>`
    }

    await transporter.sendMail(mailOptions)
}