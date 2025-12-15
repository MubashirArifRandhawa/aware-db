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

    // Get period from query params
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'This Week';

    // Calculate date range based on period
    let postDateCondition = '';
    let reportDateCondition = '';
    let threatReportDateCondition = '';
    const now = new Date();
    
    if (period === 'This Week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const dateStr = weekAgo.toISOString().split('T')[0];
      postDateCondition = `WHERE posts.created_at >= '${dateStr}'`;
      reportDateCondition = `WHERE post_reports.created_at >= '${dateStr}'`;
      threatReportDateCondition = `WHERE threat_reports.created_at >= '${dateStr}'`;
    } else if (period === 'This Month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const dateStr = monthAgo.toISOString().split('T')[0];
      postDateCondition = `WHERE posts.created_at >= '${dateStr}'`;
      reportDateCondition = `WHERE post_reports.created_at >= '${dateStr}'`;
      threatReportDateCondition = `WHERE threat_reports.created_at >= '${dateStr}'`;
    }
    // All Time = no date condition

    // Get total posts count
    const [totalResult] = await pool.query(
      `SELECT COUNT(*) as total FROM posts ${postDateCondition}`
    );
    const totalThreats = totalResult[0]?.total || 0;

    // Get total post_reports count
    const [totalReportsResult] = await pool.query(
      `SELECT COUNT(*) as total FROM post_reports ${reportDateCondition}`
    );
    const totalReports = totalReportsResult[0]?.total || 0;

    console.log('Total Threats (Posts):', totalThreats);
    console.log('Total Reports:', totalReports);

    // Extract and count tags from posts table
    let tagCounts = [];
    
    try {
      // Try MySQL 8.0+ syntax with JSON_TABLE
      const [results] = await pool.query(`
        SELECT 
          TRIM(BOTH '"' FROM tag_value) as tag_name,
          COUNT(*) as tag_count
        FROM posts
        CROSS JOIN JSON_TABLE(
          tags,
          '$[*]' COLUMNS(tag_value VARCHAR(255) PATH '$')
        ) as extracted_tags
        ${postDateCondition}
        GROUP BY tag_name
        ORDER BY tag_count DESC
        LIMIT 10
      `);
      
      tagCounts = results;
    } catch (jsonTableError) {
      // Fallback for MySQL 5.7/MariaDB or if JSON_TABLE fails
      console.log('JSON_TABLE not available, using fallback method');
      
      try {
        const queryString = postDateCondition 
          ? `SELECT tags FROM posts ${postDateCondition} AND tags IS NOT NULL`
          : `SELECT tags FROM posts WHERE tags IS NOT NULL`;
          
        const [posts] = await pool.query(queryString);
        
        const tagCountMap = {};
        
        posts.forEach(post => {
          if (post.tags) {
            let tagsArray;
            
            if (typeof post.tags === 'string') {
              try {
                tagsArray = JSON.parse(post.tags);
              } catch (e) {
                tagsArray = [];
              }
            } else {
              tagsArray = post.tags;
            }
            
            if (Array.isArray(tagsArray)) {
              tagsArray.forEach(tag => {
                const tagName = tag.replace('#', '').trim().toLowerCase();
                if (tagName) {
                  tagCountMap[tagName] = (tagCountMap[tagName] || 0) + 1;
                }
              });
            }
          }
        });
        
        tagCounts = Object.entries(tagCountMap)
          .map(([tag_name, tag_count]) => ({ tag_name, tag_count }))
          .sort((a, b) => b.tag_count - a.tag_count)
          .slice(0, 10);
          
      } catch (fallbackError) {
        console.error('Fallback tag counting failed:', fallbackError);
      }
    }

    // Get report counts per threat type from post_reports
    // We need to join posts to get their tags, then count reports
    const reportCountMap = {};
    
    try {
      const reportQuery = reportDateCondition 
        ? `SELECT posts.id, posts.tags 
           FROM post_reports 
           JOIN posts ON post_reports.post_id = posts.id 
           ${reportDateCondition}`
        : `SELECT posts.id, posts.tags 
           FROM post_reports 
           JOIN posts ON post_reports.post_id = posts.id`;
           
      const [reportedPosts] = await pool.query(reportQuery);
      
      reportedPosts.forEach(post => {
        if (post.tags) {
          let tagsArray;
          
          if (typeof post.tags === 'string') {
            try {
              tagsArray = JSON.parse(post.tags);
            } catch (e) {
              tagsArray = [];
            }
          } else {
            tagsArray = post.tags;
          }
          
          if (Array.isArray(tagsArray)) {
            tagsArray.forEach(tag => {
              const tagName = tag.replace('#', '').trim().toLowerCase();
              if (tagName) {
                reportCountMap[tagName] = (reportCountMap[tagName] || 0) + 1;
              }
            });
          }
        }
      });
      
      console.log('Report Count Map:', reportCountMap);
    } catch (error) {
      console.error('Error fetching report counts:', error);
    }

    // Also get threat_reports counts and add them
    try {
      const threatReportQuery = threatReportDateCondition 
        ? `SELECT threat_type, COUNT(*) as count FROM threat_reports ${threatReportDateCondition} GROUP BY threat_type`
        : `SELECT threat_type, COUNT(*) as count FROM threat_reports GROUP BY threat_type`;
        
      const [threatReports] = await pool.query(threatReportQuery);
      
      threatReports.forEach(report => {
        const threatName = report.threat_type.replace('#', '').trim().toLowerCase();
        if (threatName) {
          reportCountMap[threatName] = (reportCountMap[threatName] || 0) + report.count;
        }
      });
      
      console.log('Combined Report Count Map:', reportCountMap);
    } catch (error) {
      console.error('Error fetching threat reports:', error);
    }

    // Find most active threat
    const mostActive = tagCounts.length > 0 
      ? formatTagName(tagCounts[0].tag_name)
      : 'Phishing';

    // Map threat categories to their details
    const threatDetails = {
      'phishing': {
        displayName: 'Phishing Emails',
        icon: 'mail',
        color: 'red',
        description: 'Fraudulent emails designed to steal sensitive information like passwords, credit card numbers, or personal data by impersonating legitimate organizations.',
        protectionTips: [
          'Verify sender email addresses carefully',
          'Never click suspicious links or download attachments',
          'Contact companies directly through official channels'
        ]
      },
      'scam': {
        displayName: 'Fake Support Calls',
        icon: 'phone',
        color: 'orange',
        description: 'Scammers pretending to be tech support from Microsoft, Apple, or your ISP.',
        protectionTips: [
          'Hang up immediately',
          'Real companies don\'t call unsolicited',
          'Never give remote access'
        ]
      },
      'sms': {
        displayName: 'SMS Scams',
        icon: 'message',
        color: 'green',
        description: 'Text messages claiming urgent issues with your bank account, package delivery, or requesting you to click suspicious links.',
        protectionTips: [
          'Don\'t click links in texts',
          'Verify with official sources',
          'Block suspicious numbers'
        ]
      },
      'social media': {
        displayName: 'Social Media Scams',
        icon: 'smartphone',
        color: 'purple',
        description: 'Fake giveaways, impersonation accounts, investment schemes, or romance scams on social platforms.',
        protectionTips: [
          'Verify accounts before trusting',
          'Don\'t send money to strangers',
          'Report suspicious profiles'
        ]
      },
      'ransomware': {
        displayName: 'Ransomware',
        icon: 'lock',
        color: 'cyan',
        description: 'Malicious software that encrypts your files and demands payment for decryption keys.',
        protectionTips: [
          'Keep regular backups',
          'Don\'t open suspicious attachments',
          'Update security software'
        ]
      },
      'malware': {
        displayName: 'Malware',
        icon: 'alert',
        color: 'yellow',
        description: 'Malicious software designed to harm your device or steal your data.',
        protectionTips: [
          'Use antivirus software',
          'Don\'t download from untrusted sources',
          'Keep your system updated'
        ]
      },
      'identity theft': {
        displayName: 'Identity Theft',
        icon: 'user',
        color: 'pink',
        description: 'Criminals stealing your personal information to commit fraud or other crimes.',
        protectionTips: [
          'Monitor your credit reports',
          'Use strong, unique passwords',
          'Enable two-factor authentication'
        ]
      },
      'online fraud': {
        displayName: 'Online Fraud',
        icon: 'credit-card',
        color: 'indigo',
        description: 'Deceptive schemes conducted over the internet to steal money or sensitive information.',
        protectionTips: [
          'Verify website authenticity',
          'Use secure payment methods',
          'Be wary of too-good-to-be-true offers'
        ]
      },
      'spam': {
        displayName: 'Spam Messages',
        icon: 'mail',
        color: 'gray',
        description: 'Unsolicited messages sent in bulk, often containing malicious links or scams.',
        protectionTips: [
          'Don\'t respond to spam',
          'Use spam filters',
          'Mark as spam and delete'
        ]
      },
      'fake website': {
        displayName: 'Fake Websites',
        icon: 'globe',
        color: 'red',
        description: 'Counterfeit websites designed to look like legitimate ones to steal your information.',
        protectionTips: [
          'Check URL carefully',
          'Look for HTTPS and padlock icon',
          'Verify website legitimacy before entering data'
        ]
      },
      'cyberm': {
        displayName: 'Cyber Crime',
        icon: 'alert',
        color: 'red',
        description: 'Criminal activities carried out using computers and the internet.',
        protectionTips: [
          'Stay informed about cyber threats',
          'Use strong security measures',
          'Report suspicious activities'
        ]
      }
    };

    // Build threats array from actual tag data with report counts
    const threatsData = tagCounts.map((tagData, index) => {
      const tagKey = tagData.tag_name.replace('#', '').toLowerCase();
      const details = threatDetails[tagKey] || {
        displayName: formatTagName(tagData.tag_name),
        icon: 'alert',
        color: 'slate',
        description: `Reports and warnings related to ${formatTagName(tagData.tag_name)}.`,
        protectionTips: [
          'Stay informed about this threat',
          'Report suspicious activity',
          'Share your experiences to help others'
        ]
      };

      // Get report count for this threat type
      const reportCount = reportCountMap[tagKey] || 0;

      // Calculate change percentage (random for now, you can track this historically)
      const changePercent = index === 0 ? Math.floor(Math.random() * 30) + 10 
                          : Math.floor(Math.random() * 40) - 15;

      return {
        id: index + 1,
        type: details.displayName,
        reports: tagData.tag_count + reportCount, // Add post count + report count
        postCount: tagData.tag_count, // Original post count
        reportCount: reportCount, // Number of reports
        changePercent: changePercent,
        description: details.description,
        protectionTips: details.protectionTips
      };
    });

    // If no real data, provide sample data
    if (threatsData.length === 0) {
      const multiplier = period === 'This Week' ? 1 : period === 'This Month' ? 3 : 10;
      threatsData.push(
        {
          id: 1,
          type: 'Phishing Emails',
          reports: Math.floor(1247 * multiplier),
          postCount: Math.floor(1000 * multiplier),
          reportCount: Math.floor(247 * multiplier),
          changePercent: 23,
          description: 'Fraudulent emails designed to steal sensitive information like passwords, credit card numbers, or personal data by impersonating legitimate organizations.',
          protectionTips: [
            'Verify sender email addresses carefully',
            'Never click suspicious links or download attachments',
            'Contact companies directly through official channels'
          ]
        },
        {
          id: 2,
          type: 'Fake Support Calls',
          reports: Math.floor(892 * multiplier),
          postCount: Math.floor(700 * multiplier),
          reportCount: Math.floor(192 * multiplier),
          changePercent: 15,
          description: 'Scammers pretending to be tech support from Microsoft, Apple, or your ISP.',
          protectionTips: [
            'Hang up immediately',
            'Real companies don\'t call unsolicited',
            'Never give remote access'
          ]
        },
        {
          id: 3,
          type: 'SMS Scams',
          reports: Math.floor(734 * multiplier),
          postCount: Math.floor(600 * multiplier),
          reportCount: Math.floor(134 * multiplier),
          changePercent: -8,
          description: 'Text messages claiming urgent issues with your bank account, package delivery, or requesting you to click suspicious links.',
          protectionTips: [
            'Don\'t click links in texts',
            'Verify with official sources',
            'Block suspicious numbers'
          ]
        }
      );
    }

    return NextResponse.json({
      stats: {
        totalThreats: totalThreats,
        totalReports: totalReports,
        mostActive: mostActive
      },
      threats: threatsData
    }, { status: 200 });

  } catch (error) {
    console.error('Get trends error:', error);
    return NextResponse.json({ 
      message: 'Internal server error',
      error: error.message 
    }, { status: 500 });
  }
}

// Helper function to format tag names for display
function formatTagName(tag) {
  if (!tag) return 'Unknown';
  
  // Remove # if present and capitalize
  const cleanTag = tag.replace('#', '');
  
  return cleanTag
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
