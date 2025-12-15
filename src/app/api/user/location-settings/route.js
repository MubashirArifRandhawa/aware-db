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

    // Get location settings
    const [rows] = await pool.query(
      `SELECT 
        country,
        city,
        app_language,
        content_language,
        time_zone,
        use_24_hour,
        location_services
       FROM users 
       WHERE id = ?`,
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const settings = rows[0];

    return NextResponse.json({
      country: settings.country || 'United Kingdom',
      city: settings.city || 'London',
      appLanguage: settings.app_language || 'English',
      contentLanguage: settings.content_language || 'English',
      timeZone: settings.time_zone || 'GMT (London)',
      use24Hour: settings.use_24_hour === 1,
      locationServices: settings.location_services !== 0
    }, { status: 200 });

  } catch (error) {
    console.error('Get location settings error:', error);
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

    // Location Settings
    if (body.country !== undefined) {
      updates.push('country = ?');
      values.push(body.country);
    }
    if (body.city !== undefined) {
      updates.push('city = ?');
      values.push(body.city);
    }

    // Language Settings
    if (body.appLanguage !== undefined) {
      updates.push('app_language = ?');
      values.push(body.appLanguage);
    }
    if (body.contentLanguage !== undefined) {
      updates.push('content_language = ?');
      values.push(body.contentLanguage);
    }

    // Time & Date Settings
    if (body.timeZone !== undefined) {
      updates.push('time_zone = ?');
      values.push(body.timeZone);
    }
    if (body.use24Hour !== undefined) {
      updates.push('use_24_hour = ?');
      values.push(body.use24Hour);
    }

    // Location Services
    if (body.locationServices !== undefined) {
      updates.push('location_services = ?');
      values.push(body.locationServices);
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
      message: 'Location settings updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('Update location settings error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
