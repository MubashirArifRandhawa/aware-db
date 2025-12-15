import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function POST(request) {
  try {
    // Get token from Authorization header
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    const { experienceType } = await request.json();

    // Validate experience type
    if (!['professional', 'engaging'].includes(experienceType)) {
      return NextResponse.json(
        { message: 'Invalid experience type' },
        { status: 400 }
      );
    }

    // Update user preferences
    await pool.query(
      'UPDATE users SET experience_type = ? WHERE id = ?',
      [experienceType, decoded.id]
    );

    return NextResponse.json(
      {
        message: 'Preferences saved successfully',
        experienceType,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Preferences error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    // Get token from Authorization header
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    // Get user preferences
    const [rows] = await pool.query(
      'SELECT experience_type FROM users WHERE id = ?',
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        experienceType: rows[0].experience_type,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get preferences error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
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

    const { customFeed } = await request.json();

    // Update user preferences
    await pool.query(
      'UPDATE users SET custom_feed = ? WHERE id = ?',
      [customFeed, decoded.id]
    );

    return NextResponse.json({
      message: 'Preferences updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('Update preferences error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
