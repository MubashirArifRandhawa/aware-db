import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// GET - Fetch comments for a post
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
    const postId = searchParams.get('postId');

    if (!postId) {
      return NextResponse.json({ message: 'Post ID required' }, { status: 400 });
    }

    // Fetch comments with user information - FIXED: removed profile_pic
    const [comments] = await pool.query(
      `SELECT 
        c.id,
        c.content,
        c.created_at,
        u.id as user_id,
        u.full_name as username
       FROM comments c
       JOIN users u ON c.user_id = u.id
       WHERE c.post_id = ?
       ORDER BY c.created_at ASC`,
      [postId]
    );

    return NextResponse.json({
      comments: comments.map(comment => ({
        id: comment.id,
        commentText: comment.content,
        createdAt: comment.created_at,
        userId: comment.user_id,
        username: comment.username
      }))
    }, { status: 200 });

  } catch (error) {
    console.error('Get comments error:', error);
    return NextResponse.json({ 
      message: 'Internal server error',
      error: error.message 
    }, { status: 500 });
  }
}

// POST - Add a comment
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
    const { postId, commentText } = body;

    if (!postId || !commentText || commentText.trim().length === 0) {
      return NextResponse.json({ message: 'Invalid comment' }, { status: 400 });
    }

    // Insert comment
    const [result] = await pool.query(
      `INSERT INTO comments (post_id, user_id, content, created_at)
       VALUES (?, ?, ?, NOW())`,
      [postId, decoded.id, commentText.trim()]
    );

    // Update comments count on post
    await pool.query(
      `UPDATE posts SET comments_count = comments_count + 1 WHERE id = ?`,
      [postId]
    );

    // Get the new comment with user info - FIXED: removed profile_pic
    const [newComment] = await pool.query(
      `SELECT 
        c.id,
        c.content,
        c.created_at,
        u.id as user_id,
        u.full_name as username
       FROM comments c
       JOIN users u ON c.user_id = u.id
       WHERE c.id = ?`,
      [result.insertId]
    );

    return NextResponse.json({
      message: 'Comment added successfully',
      comment: {
        id: newComment[0].id,
        commentText: newComment[0].content,
        createdAt: newComment[0].created_at,
        userId: newComment[0].user_id,
        username: newComment[0].username
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Add comment error:', error);
    return NextResponse.json({ 
      message: 'Internal server error',
      error: error.message 
    }, { status: 500 });
  }
}
