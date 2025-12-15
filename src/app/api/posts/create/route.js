import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { existsSync } from 'fs';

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

    const formData = await request.formData();
    const title = formData.get('title');
    const content = formData.get('content');
    const category = formData.get('category');
    const tags = formData.get('tags');
    const threatLevel = formData.get('threatLevel');
    const isAnonymous = formData.get('isAnonymous') === 'true';
    const screenshot = formData.get('screenshot');

    // Validate input
    if (!title || !content || !category) {
      return NextResponse.json(
        { message: 'Title, content, and category are required' },
        { status: 400 }
      );
    }

    if (!['Warning', 'Story', 'Tip'].includes(category)) {
      return NextResponse.json(
        { message: 'Invalid category' },
        { status: 400 }
      );
    }

    let screenshotUrl = null;

    // Handle file upload
    if (screenshot && screenshot.size > 0) {
      try {
        const bytes = await screenshot.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Create uploads directory if it doesn't exist
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        if (!existsSync(uploadsDir)) {
          await mkdir(uploadsDir, { recursive: true });
        }

        // Create unique filename
        const ext = screenshot.name.split('.').pop();
        const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
        const filepath = path.join(uploadsDir, filename);

        // Save file
        await writeFile(filepath, buffer);
        screenshotUrl = `/uploads/${filename}`;
      } catch (fileError) {
        console.error('File upload error:', fileError);
        return NextResponse.json(
          { message: 'Failed to upload image' },
          { status: 500 }
        );
      }
    }

    // Insert post
    try {
      const [result] = await pool.query(
        `INSERT INTO posts 
         (user_id, title, content, category, tags, threat_level, screenshot_url, is_anonymous) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          decoded.id,
          title,
          content,
          category,
          tags,
          threatLevel,
          screenshotUrl,
          isAnonymous
        ]
      );

      return NextResponse.json(
        {
          message: 'Post created successfully',
          postId: result.insertId,
        },
        { status: 201 }
      );
    } catch (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json(
        { message: 'Failed to create post in database' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json(
      { message: `Internal server error: ${error.message}` },
      { status: 500 }
    );
  }
}
