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
      console.error('JWT verification error:', error.message);
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    const { postId, reason } = await request.json();

    if (!postId || !reason) {
      return NextResponse.json(
        { message: 'Post ID and reason are required' },
        { status: 400 }
      );
    }

    // Check if user already reported this post
    const [existingReport] = await pool.query(
      'SELECT id FROM post_reports WHERE post_id = ? AND user_id = ?',
      [postId, decoded.id]
    );

    if (existingReport.length > 0) {
      return NextResponse.json(
        { message: 'You have already reported this post' },
        { status: 400 }
      );
    }

    // Insert report
    const [result] = await pool.query(
      'INSERT INTO post_reports (post_id, user_id, reason, created_at) VALUES (?, ?, ?, NOW())',
      [postId, decoded.id, reason]
    );

    console.log('Report submitted successfully:', {
      reportId: result.insertId,
      postId,
      userId: decoded.id,
      reason
    });

    return NextResponse.json(
      { 
        message: 'Report submitted successfully',
        reportId: result.insertId
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error submitting report:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
