import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Quote from '@/models/Quote';
import { sendEmailNotification, sendAutoReply } from '@/lib/emailService';

// POST - Create new quote request
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    const { name, email, phone, age, service, message } = body;
    
    // Validation
    if (!name || !email || !phone || !age || !service) {
      return NextResponse.json(
        { success: false, error: 'All fields are required including age' },
        { status: 400 }
      );
    }
    
    // Age validation
    if (age < 18) {
      return NextResponse.json(
        { success: false, error: 'You must be at least 18 years old to submit a request' },
        { status: 400 }
      );
    }
    
    if (age > 100) {
      return NextResponse.json(
        { success: false, error: 'Invalid age. Please enter a valid age between 18-100' },
        { status: 400 }
      );
    }
    
    // Check for duplicate (same email within last 24 hours)
    const existingQuote = await Quote.findOne({
      email,
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    });
    
    if (existingQuote) {
      return NextResponse.json(
        { success: false, error: 'You have already submitted a request. We will contact you soon.' },
        { status: 429 }
      );
    }
    
    // Create quote
    const quote = await Quote.create({
      name,
      email,
      phone,
      age,
      service,
      message: message || '',
      status: 'pending'
    });
    
    // Send email to admin
    await sendEmailNotification({
      to: process.env.ADMIN_EMAIL || 'gudduprajapati586@gmail.com',
      subject: '🔔 New Quote Request from NIWAX',
      template: 'quote',
      data: { name, email, phone, age, service, message }
    });
    
    // Send auto-reply to customer
    await sendAutoReply({ email, name });
    
    return NextResponse.json({
      success: true,
      message: 'Quote request submitted successfully! We will contact you soon.',
      data: quote
    });
    
  } catch (error: any) {
    console.error('POST Quote Error:', error);
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Internal server error. Please try again.' },
      { status: 500 }
    );
  }
}

// GET - Fetch all quotes (Admin only)
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    
    const skip = (page - 1) * limit;
    
    const filter: any = {};
    if (status && status !== 'all') {
      filter.status = status;
    }
    
    const quotes = await Quote.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Quote.countDocuments(filter);
    
    return NextResponse.json({
      success: true,
      data: quotes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
    
  } catch (error) {
    console.error('GET Quotes Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch quotes' },
      { status: 500 }
    );
  }
}