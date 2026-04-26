import { NextResponse } from 'next/server';
import { sendEmailNotification } from '@/lib/emailService';

export async function GET() {
  try {
    // Test data
    const testData = {
      name: 'Test User',
      email: 'gudduprajapati586@gmail.com',
      phone: '+1 234 567 8900',
      age: 25,
      service: 'Web Development',
      message: 'This is a test message to check if email is working properly.'
    };

    await sendEmailNotification({
      to: 'gudduprajapati586@gmail.com',
      subject: '🧪 Test Email from NIWAX',
      template: 'quote',
      data: testData
    });

    return NextResponse.json({
      success: true,
      message: 'Test email sent successfully! Check your Gmail inbox.'
    });
  } catch (error: any) {
    console.error('Test email failed:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Failed to send test email'
    }, { status: 500 });
  }
}