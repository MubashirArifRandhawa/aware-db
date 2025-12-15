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

    // Get privacy settings
    const [rows] = await pool.query(
      `SELECT 
        profile_visibility, 
        show_posts_to, 
        who_can_contact, 
        show_activity_status, 
        data_sharing 
       FROM users 
       WHERE id = ?`,
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      profileVisibility: rows[0].profile_visibility || 'Public',
      showPostsTo: rows[0].show_posts_to || 'Everyone',
      whoCanContact: rows[0].who_can_contact || 'Everyone',
      showActivityStatus: rows[0].show_activity_status !== 0,
      dataSharing: rows[0].data_sharing === 1
    }, { status: 200 });

  } catch (error) {
    console.error('Get privacy settings error:', error);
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

    const body = await request.json();
    const updates = [];
    const values = [];

    // Validate and build dynamic update query
    if (body.profileVisibility !== undefined) {
      // Validate profile visibility values
      const validVisibility = ['Public', 'Friends Only', 'Private'];
      if (!validVisibility.includes(body.profileVisibility)) {
        return NextResponse.json({ message: 'Invalid profile visibility value' }, { status: 400 });
      }
      updates.push('profile_visibility = ?');
      values.push(body.profileVisibility);
    }

    if (body.showPostsTo !== undefined) {
      // Validate show posts to values
      const validPostsTo = ['Everyone', 'Friends Only', 'Followers Only', 'Only Me'];
      if (!validPostsTo.includes(body.showPostsTo)) {
        return NextResponse.json({ message: 'Invalid show posts to value' }, { status: 400 });
      }
      updates.push('show_posts_to = ?');
      values.push(body.showPostsTo);
    }

    if (body.whoCanContact !== undefined) {
      // Validate who can contact values
      const validContact = ['Everyone', 'Friends of Friends', 'Friends Only', 'No One'];
      if (!validContact.includes(body.whoCanContact)) {
        return NextResponse.json({ message: 'Invalid who can contact value' }, { status: 400 });
      }
      updates.push('who_can_contact = ?');
      values.push(body.whoCanContact);
    }

    if (body.showActivityStatus !== undefined) {
      updates.push('show_activity_status = ?');
      values.push(body.showActivityStatus);
    }

    if (body.dataSharing !== undefined) {
      updates.push('data_sharing = ?');
      values.push(body.dataSharing);
    }

    if (updates.length === 0) {
      return NextResponse.json({ message: 'No updates provided' }, { status: 400 });
    }

    values.push(decoded.id);

    await pool.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return NextResponse.json({
      message: 'Privacy settings updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('Update privacy settings error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
