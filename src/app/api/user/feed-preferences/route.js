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

    // Get feed preferences
    const [rows] = await pool.query(
      `SELECT 
        feed_news_updates,
        feed_scam_alerts,
        feed_tips_advice,
        feed_questions,
        feed_phishing,
        feed_financial_scams,
        feed_malware,
        feed_social_engineering,
        feed_sorting
       FROM users 
       WHERE id = ?`,
      [decoded.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const prefs = rows[0];

    return NextResponse.json({
      newsUpdates: prefs.feed_news_updates !== 0,
      scamAlerts: prefs.feed_scam_alerts !== 0,
      tipsAdvice: prefs.feed_tips_advice !== 0,
      questions: prefs.feed_questions === 1,
      phishing: prefs.feed_phishing !== 0,
      financialScams: prefs.feed_financial_scams !== 0,
      malware: prefs.feed_malware !== 0,
      socialEngineering: prefs.feed_social_engineering === 1,
      feedSorting: prefs.feed_sorting || 'Most Recent'
    }, { status: 200 });

  } catch (error) {
    console.error('Get feed preferences error:', error);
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

    // Content Types
    if (body.newsUpdates !== undefined) {
      updates.push('feed_news_updates = ?');
      values.push(body.newsUpdates);
    }
    if (body.scamAlerts !== undefined) {
      updates.push('feed_scam_alerts = ?');
      values.push(body.scamAlerts);
    }
    if (body.tipsAdvice !== undefined) {
      updates.push('feed_tips_advice = ?');
      values.push(body.tipsAdvice);
    }
    if (body.questions !== undefined) {
      updates.push('feed_questions = ?');
      values.push(body.questions);
    }

    // Threat Categories
    if (body.phishing !== undefined) {
      updates.push('feed_phishing = ?');
      values.push(body.phishing);
    }
    if (body.financialScams !== undefined) {
      updates.push('feed_financial_scams = ?');
      values.push(body.financialScams);
    }
    if (body.malware !== undefined) {
      updates.push('feed_malware = ?');
      values.push(body.malware);
    }
    if (body.socialEngineering !== undefined) {
      updates.push('feed_social_engineering = ?');
      values.push(body.socialEngineering);
    }

    // Feed Sorting
    if (body.feedSorting !== undefined) {
      const validSorting = ['Most Recent', 'Most Popular', 'Most Relevant'];
      if (!validSorting.includes(body.feedSorting)) {
        return NextResponse.json({ message: 'Invalid feed sorting value' }, { status: 400 });
      }
      updates.push('feed_sorting = ?');
      values.push(body.feedSorting);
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
      message: 'Feed preferences updated successfully'
    }, { status: 200 });

  } catch (error) {
    console.error('Update feed preferences error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
