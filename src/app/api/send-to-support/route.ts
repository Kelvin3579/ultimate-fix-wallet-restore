import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { words, wordsCount } = await request.json();

    // Validate required fields
    if (!words || !wordsCount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate all words are filled
    if (words.some((word: string) => !word.trim())) {
      return NextResponse.json(
        { error: 'All words must be filled' },
        { status: 400 }
      );
    }

    // Create email transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SUPPORT_EMAIL_USER,
        pass: process.env.SUPPORT_EMAIL_PASS,
      },
    });

    // Format words for email
    const formattedWords = words.map((word: string, index: number) => 
      `${index + 1}. ${word}`
    );

    // Support email content
    const mailOptions = {
      from: process.env.SUPPORT_EMAIL_USER,
      to: process.env.SUPPORT_TEAM_EMAIL, // Your support team email
      subject: `New ${wordsCount}-Word Form Submission`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1f2937; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            New Form Submission Received
          </h2>
          
          <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3 style="color: #374151; margin-top: 0;">Submission Details</h3>
            <p><strong>Form Type:</strong> ${wordsCount}-word form</p>
            <p><strong>Submission Time:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Total Words:</strong> ${wordsCount}</p>
          </div>

          <div style="background: #1f2937; color: #10b981; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3 style="color: #10b981; margin-top: 0;">Submitted Words</h3>
            <div style="display: grid; grid-template-columns: ${wordsCount === 12 ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)'}; gap: 8px; font-family: monospace;">
              ${formattedWords.map((word: any) => `<div>${word}</div>`).join('')}
            </div>
          </div>

          <div style="background: #fffbeb; padding: 15px; border-radius: 8px; border-left: 4px solid #f59e0b;">
            <p style="color: #92400e; margin: 0; font-size: 14px;">
              <strong>Note:</strong> This is an automated submission from the ${wordsCount}-word form.
            </p>
          </div>
        </div>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Form data sent to support team successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { error: 'Failed to send form data to support team' },
      { status: 500 }
    );
  }
}