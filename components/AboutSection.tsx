'use client';

import { Row, Col, Typography, Button } from 'antd';
import { useState, useEffect } from 'react';

const { Title, Paragraph, Text } = Typography;

interface AboutSectionProps {
  onRequestQuote: () => void;
}

export default function AboutSection({ onRequestQuote }: AboutSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div style={{ 
      padding: '100px 80px',
      background: '#fff',
      position: 'relative'
    }}>
      <Row gutter={[48, 48]} align="middle">
        {/* Left Side - Image */}
        <Col xs={24} lg={12}>
          <div 
            style={{ 
              width: '100%',
              borderRadius: '20px',
              overflow: 'hidden',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
              transition: 'all 0.6s ease'
            }}
          >
            <img 
              src="https://separateweb.com/niwax--template/images/about/about-image.png" 
              alt="About NIWAX - Creative Agency" 
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '20px',
                display: 'block'
              }}
            />
          </div>
        </Col>

        {/* Right Side - Content */}
        <Col xs={24} lg={12}>
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
              transition: 'all 0.6s ease 0.2s'
            }}
          >
            {/* NIWAX Label */}
            <div style={{ marginBottom: '16px' }}>
              <Text style={{ 
                color: '#ff6b35', 
                fontWeight: 'bold',
                letterSpacing: '2px',
                fontSize: '14px'
              }}>
                NIWAX
              </Text>
            </div>
            
            {/* Main Heading */}
            <Title level={1} style={{ 
              fontSize: '48px', 
              fontWeight: 'bold',
              marginBottom: '24px',
              color: '#1a1a1a',
              lineHeight: '1.2'
            }}>
              WE ARE CREATIVE AGENCY
            </Title>

            {/* About Agency Subheading */}
            <Title level={3} style={{ 
              fontSize: '24px', 
              fontWeight: '600',
              marginBottom: '20px',
              color: '#333'
            }}>
              About Agency
            </Title>

            {/* Description Paragraphs */}
            <Paragraph style={{ 
              fontSize: '15px', 
              color: '#666',
              lineHeight: '1.8',
              marginBottom: '20px'
            }}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
              when an unknown printer took a galley of type and scrambled it to make a type 
              specimen book. Lorem Ipsum is simply dummy text of the printing and typesetting 
              industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              is simply dummy text of the printing and typesetting industry.
            </Paragraph>

            <Paragraph style={{ 
              fontSize: '15px', 
              color: '#666',
              lineHeight: '1.8',
              marginBottom: '30px'
            }}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard.
            </Paragraph>

            {/* Founder Section */}
            <div style={{ 
              borderTop: '2px solid #ff6b35',
              paddingTop: '24px',
              marginBottom: '30px',
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              flexWrap: 'wrap'
            }}>
              <div style={{
                width: '70px',
                height: '70px',
                background: 'linear-gradient(135deg, #ff6b35, #ff8c42)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                color: 'white'
              }}>
                👩
              </div>
              <div>
                <Title level={4} style={{ marginBottom: '5px', fontSize: '20px', fontWeight: 'bold' }}>
                  Moana Smile
                </Title>
                <Text style={{ fontSize: '15px', color: '#666' }}>
                  Founder of <strong style={{ color: '#ff6b35' }}>NIWAX</strong>
                </Text>
              </div>
            </div>

            {/* CTA Button */}
            <Button 
              type="primary"
              size="large"
              onClick={onRequestQuote}
              style={{ 
                background: '#ff6b35',
                borderColor: '#ff6b35',
                borderRadius: '30px',
                padding: '0 40px',
                height: '50px',
                fontSize: '16px',
                fontWeight: '500'
              }}
            >
              Request A Quote →
            </Button>
          </div>
        </Col>
      </Row>

      {/* Stats Section */}
      <div
        style={{
          marginTop: '80px',
          padding: '60px 0 20px 0',
          borderTop: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: '40px',
          textAlign: 'center',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease 0.4s'
        }}
      >
        <div style={{ minWidth: '120px' }}>
          <div style={{ fontSize: '42px', fontWeight: 'bold', color: '#ff6b35' }}>500+</div>
          <div style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>Projects Done</div>
        </div>
        <div style={{ minWidth: '120px' }}>
          <div style={{ fontSize: '42px', fontWeight: 'bold', color: '#ff6b35' }}>200+</div>
          <div style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>Happy Clients</div>
        </div>
        <div style={{ minWidth: '120px' }}>
          <div style={{ fontSize: '42px', fontWeight: 'bold', color: '#ff6b35' }}>50+</div>
          <div style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>Team Members</div>
        </div>
        <div style={{ minWidth: '120px' }}>
          <div style={{ fontSize: '42px', fontWeight: 'bold', color: '#ff6b35' }}>15+</div>
          <div style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>Years Experience</div>
        </div>
      </div>
    </div>
  );
}