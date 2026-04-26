'use client';

import { useState } from 'react';
import { Button, Card, Input, message, Spin, Alert } from 'antd';

export default function TestPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const testEmail = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/test-email');
      const data = await response.json();
      setResult(data);
      if (data.success) {
        message.success('Email sent! Check your Gmail inbox');
      } else {
        message.error(data.error);
      }
    } catch (error) {
      message.error('Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  const testQuoteAPI = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test User',
          email: 'gudduprajapati586@gmail.com',
          phone: '+91 1234567890',
          age: 25,
          service: 'web',
          message: 'Test message from test page'
        })
      });
      const data = await response.json();
      setResult(data);
      if (data.success) {
        message.success('Quote submitted! Check email');
      } else {
        message.error(data.error);
      }
    } catch (error) {
      message.error('Failed to submit quote');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '800px', margin: '0 auto' }}>
      <Card title="🧪 NIWAX API Test Panel" style={{ borderRadius: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <Button 
            type="primary" 
            onClick={testEmail}
            loading={loading}
            style={{ background: '#ff6b35' }}
          >
            📧 Test Email
          </Button>
          
          <Button 
            type="default" 
            onClick={testQuoteAPI}
            loading={loading}
          >
            📝 Test Quote API
          </Button>
        </div>

        {loading && <Spin tip="Processing..." style={{ margin: '20px 0' }} />}

        {result && (
          <Alert
            message={result.success ? '✅ Success' : '❌ Failed'}
            description={
              <pre style={{ whiteSpace: 'pre-wrap', marginTop: '10px' }}>
                {JSON.stringify(result, null, 2)}
              </pre>
            }
            type={result.success ? 'success' : 'error'}
            showIcon
          />
        )}

        <div style={{ marginTop: '30px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h4>📋 Check these:</h4>
          <ul>
            <li>Gmail Inbox / Spam folder</li>
            <li>MongoDB connection</li>
            <li>Server console logs</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}