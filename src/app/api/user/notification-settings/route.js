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

    // Get notification settings
    const [rows] = await pool.query(
      `SELECT 
        notif_critical_alerts,
        notif_new_posts,
        notif_comments_replies,
        notif_likes_reactions,
        notif_weekly_summary,
        notif_badge_achievements,
        notif_trending_threats,
        notif_enable_quiet_hours,
        notif_quiet_hours_from,
        notif_quiet_hours_to,
        notif_sound
       FROM users 
       WHERE id = ?`,
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const settings = rows[0];

    return NextResponse.json({
      criticalAlerts: settings.notif_critical_alerts !== 0,
      newPosts: settings.notif_new_posts !== 0,
      commentsReplies: settings.notif_comments_replies === 1,
      likesReactions: settings.notif_likes_reactions === 1,
      weeklySummary: settings.notif_weekly_summary !== 0,
      badgeAchievements: settings.notif_badge_achievements !== 0,
      trendingThreats: settings.notif_trending_threats === 1,
      enableQuietHours: settings.notif_enable_quiet_hours === 1,
      quietHoursFrom: settings.notif_quiet_hours_from || '10:00 PM',
      quietHoursTo: settings.notif_quiet_hours_to || '7:00 AM',
      notificationSound: settings.notif_sound || 'Default'
    }, { status: 200 });

  } catch (error) {
    console.error('Get notification settings error:', error);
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

    // Push Notifications
    if (body.criticalAlerts !== undefined) {
      updates.push('notif_critical_alerts = ?');
      values.push(body.criticalAlerts);
    }
    if (body.newPosts !== undefined) {
      updates.push('notif_new_posts = ?');
      values.push(body.newPosts);
    }
    if (body.commentsReplies !== undefined) {
      updates.push('notif_comments_replies = ?');
      values.push(body.commentsReplies);
    }
    if (body.likesReactions !== undefined) {
      updates.push('notif_likes_reactions = ?');
      values.push(body.likesReactions);
    }

    // Email Notifications
    if (body.weeklySummary !== undefined) {
      updates.push('notif_weekly_summary = ?');
      values.push(body.weeklySummary);
    }
    if (body.badgeAchievements !== undefined) {
      updates.push('notif_badge_achievements = ?');
      values.push(body.badgeAchievements);
    }
    if (body.trendingThreats !== undefined) {
      updates.push('notif_trending_threats = ?');
      values.push(body.trendingThreats);
    }

    // Quiet Hours
    if (body.enableQuietHours !== undefined) {
      updates.push('notif_enable_quiet_hours = ?');
      values.push(body.enableQuietHours);
    }
    if (body.quietHoursFrom !== undefined) {
      updates.push('notif_quiet_hours_from = ?');
      values.push(body.quietHoursFrom);
    }
    if (body.quietHoursTo !== undefined) {
      updates.push('notif_quiet_hours_to = ?');
      values.push(body.quietHoursTo);
    }

    // Notification Sound
    if (body.notificationSound !== undefined) {
      updates.push('notif_sound = ?');
      values.push(body.notificationSound);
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
      message: 'Notification settings updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('Update notification settings error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
