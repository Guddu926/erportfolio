'use client';

import { Row, Col, Typography, Input, Button, Divider } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';

const { Title, Text, Paragraph } = Typography;

interface FooterProps {
  onRequestQuote?: () => void;
}

export default function Footer({ onRequestQuote }: FooterProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleNewsletter = () => {
    if (email) {
      console.log('Newsletter email:', email);
      setEmail('');
    }
  };

  const footerLinks = [
    'Contact', "Customer's FAQ", 'Refund Policy', 'Privacy Policy', 'Terms and Conditions', 'License & Copyright'
  ];

  return (
    <footer id="contact" style={{ 
      padding: '80px 80px 40px',
      background: '#ffffff',
      position: 'relative',
      boxShadow: '0 -10px 30px rgba(0,0,0,0.05)'
    }}>
      {/* Top Gradient Border */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, #ff6b35, #ff8c42, #ff6b35)',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* NIWAX Logo with Animation */}
        <div 
          style={{ 
            marginBottom: '50px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s ease'
          }}
        >
          <Title level={2} style={{ 
            color: '#ff6b35', 
            fontSize: '36px', 
            fontWeight: 'bold',
            margin: 0,
            letterSpacing: '-0.5px'
          }}>
            NIWAX
          </Title>
        </div>

        <Row gutter={[48, 48]}>
          {/* Contact Us Column */}
          <Col xs={24} sm={12} md={6}>
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.1s'
              }}
            >
              <Title level={4} style={{ 
                color: '#1a1a1a', 
                marginBottom: '28px', 
                fontSize: '18px',
                fontWeight: '600',
                position: 'relative',
                display: 'inline-block'
              }}>
                Contact Us
                <span style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '2px',
                  background: '#ff6b35',
                  borderRadius: '2px'
                }} />
              </Title>
              
              <div style={{ marginBottom: '20px' }}>
                <Text strong style={{ 
                  color: '#ff6b35', 
                  fontSize: '13px', 
                  display: 'block', 
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  Email
                </Text>
                <Text style={{ color: '#666', fontSize: '14px', transition: 'color 0.3s' }}>
                  info@businessname.com
                </Text>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <Text strong style={{ 
                  color: '#ff6b35', 
                  fontSize: '13px', 
                  display: 'block', 
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  Phone
                </Text>
                <Text style={{ color: '#666', fontSize: '14px' }}>
                  +1 0000 000 000
                </Text>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <Text strong style={{ 
                  color: '#ff6b35', 
                  fontSize: '13px', 
                  display: 'block', 
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  Address
                </Text>
                <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
                  123 Business Centre London SW1A 1AA
                </Text>
              </div>
            </div>
          </Col>

          {/* Company Column */}
          <Col xs={24} sm={12} md={6}>
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.2s'
              }}
            >
              <Title level={4} style={{ 
                color: '#1a1a1a', 
                marginBottom: '28px', 
                fontSize: '18px',
                fontWeight: '600',
                position: 'relative',
                display: 'inline-block'
              }}>
                Company
                <span style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '2px',
                  background: '#ff6b35',
                  borderRadius: '2px'
                }} />
              </Title>
              
              {footerLinks.map((link, index) => (
                <div key={index} style={{ marginBottom: '12px' }}>
                  <Text 
                    style={{ 
                      color: '#666', 
                      fontSize: '14px', 
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#ff6b35';
                      e.currentTarget.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#666';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {link}
                  </Text>
                </div>
              ))}
            </div>
          </Col>

          {/* Latest Blogs Column */}
          <Col xs={24} sm={12} md={6}>
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.3s'
              }}
            >
              <Title level={4} style={{ 
                color: '#1a1a1a', 
                marginBottom: '28px', 
                fontSize: '18px',
                fontWeight: '600',
                position: 'relative',
                display: 'inline-block'
              }}>
                Latest Blogs
                <span style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '2px',
                  background: '#ff6b35',
                  borderRadius: '2px'
                }} />
              </Title>
              
              <div 
                style={{ 
                  marginBottom: '28px',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <Text style={{ color: '#ff6b35', fontSize: '12px', display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  April 15, 2020
                </Text>
                <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
                  We Provide you Best & Creative Consulting Service
                </Text>
              </div>
              
              <div 
                style={{ 
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <Text style={{ color: '#ff6b35', fontSize: '12px', display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  April 15, 2020
                </Text>
                <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
                  We Provide you Best & Creative Consulting Services
                </Text>
              </div>
            </div>
          </Col>

          {/* Newsletter Column */}
          <Col xs={24} sm={12} md={6}>
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.4s'
              }}
            >
              <Title level={4} style={{ 
                color: '#1a1a1a', 
                marginBottom: '28px', 
                fontSize: '18px',
                fontWeight: '600',
                position: 'relative',
                display: 'inline-block'
              }}>
                Top App Development Companies
                <span style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '2px',
                  background: '#ff6b35',
                  borderRadius: '2px'
                }} />
              </Title>
              
              <Paragraph style={{ color: '#666', fontSize: '14px', marginBottom: '24px', lineHeight: '1.6' }}>
                News letter dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
              </Paragraph>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <Input
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#ff6b35';
                    e.currentTarget.style.boxShadow = '0 0 0 2px rgba(255,107,53,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e0e0e0';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  style={{
                    background: '#f8f9fa',
                    border: '1px solid #e0e0e0',
                    borderRadius: '12px',
                    flex: 1,
                    height: '46px',
                    transition: 'all 0.3s ease'
                  }}
                />
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  onClick={handleNewsletter}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                  style={{
                    background: '#ff6b35',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '0 24px',
                    height: '46px',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                />
              </div>
            </div>
          </Col>
        </Row>

        {/* Divider */}
        <Divider style={{ margin: '50px 0 30px', background: '#f0f0f0' }} />

        {/* Copyright */}
        <div
          style={{
            textAlign: 'center',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.6s ease 0.5s'
          }}
        >
          <Text style={{ color: '#999', fontSize: '13px' }}>
            © {new Date().getFullYear()} NIWAX. All rights reserved. | Designed with ❤️ for digital excellence
          </Text>
        </div>
      </div>

      {/* Back to Top Button */}
      <Button
        shape="circle"
        icon={<ArrowRightOutlined style={{ transform: 'rotate(-90deg)' }} />}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          background: '#ff6b35',
          color: '#ffffff',
          border: 'none',
          width: '45px',
          height: '45px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(255,107,53,0.3)',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,107,53,0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(255,107,53,0.3)';
        }}
      />
    </footer>
  );
}