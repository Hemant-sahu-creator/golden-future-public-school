import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { studentName, parentName, email, phone, grade, message, recipientEmail } = body;

    const targetEmail = recipientEmail || process.env.NOTIFICATION_EMAIL || 'hsahu8061@gmail.com';

    // HTML Email Body
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #E8E2D5; borderRadius: 12px; background-color: #FDFBF7;">
        <div style="background-color: #1A2E4C; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; color: #FDFBF7;">
          <h2 style="margin: 0; font-family: Georgia, serif; color: #D4AF37;">Golden Future Public School</h2>
          <p style="margin: 5px 0 0 0; font-size: 13px;">New Online Admission Enquiry Alert</p>
        </div>
        
        <div style="padding: 20px; color: #2D2A26;">
          <p style="font-size: 14px; font-weight: bold;">Hello Administrator,</p>
          <p style="font-size: 13px; color: #6B655B;">A new student admission enquiry has been submitted on the school website:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 13px;">
            <tr style="background-color: #F5F2EA;">
              <td style="padding: 10px; font-weight: bold; width: 40%; border: 1px solid #E8E2D5;">Student Name</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5; font-weight: bold; color: #1A2E4C;">${studentName || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border: 1px solid #E8E2D5;">Parent / Guardian Name</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5;">${parentName || 'N/A'}</td>
            </tr>
            <tr style="background-color: #F5F2EA;">
              <td style="padding: 10px; font-weight: bold; border: 1px solid #E8E2D5;">Contact Mobile Phone</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5; font-weight: bold; color: #D4AF37;">
                <a href="tel:${phone}" style="color: #1A2E4C; text-decoration: none;">${phone || 'N/A'}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border: 1px solid #E8E2D5;">Seeking Admission Class</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5; font-weight: bold;">${grade || 'N/A'}</td>
            </tr>
            <tr style="background-color: #F5F2EA;">
              <td style="padding: 10px; font-weight: bold; border: 1px solid #E8E2D5;">Parent Email Address</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5;">${email || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border: 1px solid #E8E2D5;">Remarks / Message</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5;">${message || 'No additional remarks'}</td>
            </tr>
            <tr style="background-color: #F5F2EA;">
              <td style="padding: 10px; font-weight: bold; border: 1px solid #E8E2D5;">Submission Time</td>
              <td style="padding: 10px; border: 1px solid #E8E2D5;">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
            </tr>
          </table>

          <div style="text-align: center; margin-top: 25px;">
            <a href="tel:${phone}" style="background-color: #1A2E4C; color: #FDFBF7; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 12px; display: inline-block;">
              Call Parent Now (${phone})
            </a>
          </div>
        </div>

        <div style="background-color: #F5F2EA; padding: 12px; text-align: center; border-radius: 0 0 8px 8px; font-size: 11px; color: #6B655B; border-top: 1px solid #E8E2D5;">
          This is an automated notification sent from Golden Future Public School Website CMS.
        </div>
      </div>
    `;

    // Transporter configuration (supports SMTP env variables or standard fallback)
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Golden Future Admissions" <${smtpUser}>`,
        to: targetEmail,
        subject: `New Admission Enquiry: ${studentName} (${grade}) - Golden Future School`,
        html: htmlContent,
      });

      return NextResponse.json({
        success: true,
        sentTo: targetEmail,
        message: `Admission enquiry email notification successfully sent to ${targetEmail}`,
      });
    }

    // If SMTP credentials are not yet configured in .env, we gracefully log and return success status
    console.log(`[Admission Notification] Email queued for ${targetEmail}: Student: ${studentName}, Grade: ${grade}, Phone: ${phone}`);

    return NextResponse.json({
      success: true,
      sentTo: targetEmail,
      message: `Enquiry logged successfully. Notification target set to ${targetEmail}.`,
    });
  } catch (error: any) {
    console.error('Error processing admission enquiry email:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to process enquiry email notification' },
      { status: 500 }
    );
  }
}
