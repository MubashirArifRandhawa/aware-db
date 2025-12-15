import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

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

    // Get posts with user info, likes count, comments count, and whether current user has liked
    const [posts] = await pool.query(`
      SELECT 
        p.id,
        p.content,
        p.category,
        p.created_at,
        u.full_name as username,
        u.email,
        COUNT(DISTINCT l.id) as likes_count,
        COUNT(DISTINCT c.id) as comments_count,
        MAX(CASE WHEN l.user_id = ? THEN 1 ELSE 0 END) as user_has_liked
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      GROUP BY p.id, p.content, p.category, p.created_at, u.full_name, u.email
      ORDER BY p.created_at DESC
    `, [decoded.id]);

    // Convert user_has_liked to boolean
    const postsWithLikes = posts.map(post => ({
      ...post,
      user_has_liked: post.user_has_liked === 1,
    }));

    return NextResponse.json(
      { posts: postsWithLikes },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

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

    const { content, category } = await request.json();

    // Validate input
    if (!content || !category) {
      return NextResponse.json(
        { message: 'Content and category are required' },
        { status: 400 }
      );
    }

    if (!['Warning', 'Story', 'Tip'].includes(category)) {
      return NextResponse.json(
        { message: 'Invalid category' },
        { status: 400 }
      );
    }

    // Insert post
    const [result] = await pool.query(
      'INSERT INTO posts (user_id, content, category) VALUES (?, ?, ?)',
      [decoded.id, content, category]
    );

    return NextResponse.json(
      {
        message: 'Post created successfully',
        postId: result.insertId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
