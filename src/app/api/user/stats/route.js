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

    // Get user stats
    const [userInfo] = await pool.query(
      'SELECT created_at FROM users WHERE id = ?',
      [decoded.id]
    );

    const [postCount] = await pool.query(
      'SELECT COUNT(*) as count FROM posts WHERE user_id = ?',
      [decoded.id]
    );

    const [likeCount] = await pool.query(
      'SELECT COUNT(*) as count FROM likes WHERE user_id = ?',
      [decoded.id]
    );

    // For now, badges can be calculated based on activity
    const badges = Math.floor((postCount[0].count + likeCount[0].count) / 20);

    return NextResponse.json({
      stats: {
        posts: postCount[0].count,
        likes: likeCount[0].count,
        badges: badges
      },
      joinDate: userInfo[0]?.created_at || new Date()
    }, { status: 200 });

  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
