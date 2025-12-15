import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function GET(request) {
  try {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    let decoded;
    
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    // Get experience mode
    const [rows] = await pool.query(
      'SELECT experience_mode FROM users WHERE id = ?',
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      experienceMode: rows[0].experience_mode || 'Professional'
    }, { status: 200 });

  } catch (error) {
    console.error('Get experience mode error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    let decoded;
    
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const { experienceMode } = await request.json();

    // Validate experience mode
    if (!['Professional', 'Engaging'].includes(experienceMode)) {
      return NextResponse.json({ 
        message: 'Invalid experience mode. Must be "Professional" or "Engaging"' 
      }, { status: 400 });
    }

    // Update experience mode
    await pool.query(
      'UPDATE users SET experience_mode = ? WHERE id = ?',
      [experienceMode, decoded.id]
    );

    return NextResponse.json({
      message: 'Experience mode updated successfully',
      experienceMode
    }, { status: 200 });

  } catch (error) {
    console.error('Update experience mode error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
