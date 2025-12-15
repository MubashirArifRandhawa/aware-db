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

    const [rows] = await pool.query(
      `SELECT 
        acc_text_size,
        acc_high_contrast,
        acc_enhanced_focus,
        acc_increased_spacing,
        acc_screen_reader,
        acc_color_blind_mode
       FROM users 
       WHERE id = ?`,
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const settings = rows[0];

    return NextResponse.json({
      textSize: settings.acc_text_size || 'Medium',
      highContrast: settings.acc_high_contrast === 1,
      enhancedFocus: settings.acc_enhanced_focus !== 0,
      increasedSpacing: settings.acc_increased_spacing === 1,
      screenReader: settings.acc_screen_reader === 1,
      colorBlindMode: settings.acc_color_blind_mode || 'None'
    }, { status: 200 });

  } catch (error) {
    console.error('Get accessibility settings error:', error);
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

    if (body.textSize !== undefined) {
      updates.push('acc_text_size = ?');
      values.push(body.textSize);
    }
    if (body.highContrast !== undefined) {
      updates.push('acc_high_contrast = ?');
      values.push(body.highContrast);
    }
    if (body.enhancedFocus !== undefined) {
      updates.push('acc_enhanced_focus = ?');
      values.push(body.enhancedFocus);
    }
    if (body.increasedSpacing !== undefined) {
      updates.push('acc_increased_spacing = ?');
      values.push(body.increasedSpacing);
    }
    if (body.screenReader !== undefined) {
      updates.push('acc_screen_reader = ?');
      values.push(body.screenReader);
    }
    if (body.colorBlindMode !== undefined) {
      updates.push('acc_color_blind_mode = ?');
      values.push(body.colorBlindMode);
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
      message: 'Accessibility settings updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('Update accessibility settings error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
