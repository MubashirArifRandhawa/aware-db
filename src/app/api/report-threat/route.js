import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function POST(request) {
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

    const body = await request.json();
    const { threatType, reason } = body;

    // Validate required fields
    if (!threatType || !reason) {
      return NextResponse.json({ 
        message: 'Threat type and reason are required' 
      }, { status: 400 });
    }

    // Validate reason
    const validReasons = [
      'False Information',
      'Misleading Content',
      'Spam',
      'Inappropriate',
      'Outdated Information',
      'Other'
    ];

    if (!validReasons.includes(reason)) {
      return NextResponse.json({ 
        message: 'Invalid reason' 
      }, { status: 400 });
    }

    // Insert threat report into database
    const [result] = await pool.query(
      `INSERT INTO threat_reports 
        (user_id, threat_type, reason, created_at) 
       VALUES (?, ?, ?, NOW())`,
      [decoded.id, threatType, reason]
    );

    // Log the report activity
    await pool.query(
      `INSERT INTO user_activities (user_id, activity_type, activity_details, created_at)
       VALUES (?, ?, ?, NOW())`,
      [
        decoded.id,
        'threat_reported',
        JSON.stringify({ threatType, reason, reportId: result.insertId })
      ]
    ).catch(err => console.error('Activity log error:', err));

    return NextResponse.json({
      message: 'Thank you for reporting. We will review this threat information.',
      reportId: result.insertId
    }, { status: 201 });

  } catch (error) {
    console.error('Report threat error:', error);
    return NextResponse.json({ 
      message: 'Internal server error',
      error: error.message 
    }, { status: 500 });
  }
}

// GET endpoint to retrieve threat reports (for admin)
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

    const { searchParams } = new URL(request.url);
    const threatType = searchParams.get('threatType');

    let query = `
      SELECT 
        tr.*,
        u.username,
        u.email
      FROM threat_reports tr
      JOIN users u ON tr.user_id = u.id
      WHERE 1=1
    `;
    
    const params = [];

    if (threatType) {
      query += ' AND tr.threat_type = ?';
      params.push(threatType);
    }

    query += ' ORDER BY tr.created_at DESC LIMIT 100';

    const [reports] = await pool.query(query, params);

    return NextResponse.json({
      reports: reports.map(report => ({
        id: report.id,
        userId: report.user_id,
        username: report.username,
        email: report.email,
        threatType: report.threat_type,
        reason: report.reason,
        status: report.status,
        createdAt: report.created_at
      }))
    }, { status: 200 });

  } catch (error) {
    console.error('Get threat reports error:', error);
    return NextResponse.json({ 
      message: 'Internal server error',
      error: error.message 
    }, { status: 500 });
  }
}
