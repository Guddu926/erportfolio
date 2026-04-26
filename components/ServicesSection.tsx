'use client';

import { Row, Col, Typography, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';

const { Title, Paragraph, Text } = Typography;

interface ServicesSectionProps {
  onRequestQuote?: () => void;
}

export default function ServicesSection({ onRequestQuote }: ServicesSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      key: '1',
      icon: 'https://separateweb.com/niwax--template/images/icons/branding.svg',
      title: 'Logo & Branding Service',
      description: 'Lorem Ipsum is simply dummy text of the printing.',
      link: '#',
      linkText: 'Learn More'
    },
    {
      key: '2',
      icon: 'https://separateweb.com/niwax--template/images/icons/development.svg',
      title: 'Website Design & Development',
      description: 'Lorem Ipsum is simply dummy text of the printing.',
      link: '#',
      linkText: 'Learn More'
    },
    {
      key: '3',
      icon: 'https://separateweb.com/niwax--template/images/icons/app.svg',
      title: 'Mobile App Development',
      description: 'Lorem Ipsum is simply dummy text of the printing.',
      link: '#',
      linkText: 'Learn How'
    },
    {
      key: '4',
      icon: 'https://separateweb.com/niwax--template/images/icons/marketing.svg',
      title: 'Digital Marketing Service',
      description: 'Lorem Ipsum is simply dummy text of the printing.',
      link: '#',
      linkText: 'Learn More'
    }
  ];

  return (
    <div style={{ 
      padding: '100px 80px',
      background: '#f7f9fc',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Pattern */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.03) 2px, transparent 2px)`,
          backgroundSize: '30px 30px',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div 
          style={{
            textAlign: 'center',
            marginBottom: '60px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease'
          }}
        >
          <Text style={{ 
            color: '#ff6b35', 
            fontWeight: 'bold',
            letterSpacing: '2px',
            fontSize: '14px',
            display: 'block',
            marginBottom: '16px'
          }}>
            NIWAX
          </Text>

          <Title level={2} style={{ 
            fontSize: '42px', 
            fontWeight: 'bold',
            marginBottom: '16px',
            color: '#1a1a1a',
            margin: 0
          }}>
            SERVICES WE'RE PROVIDED
          </Title>

          <Title level={3} style={{ 
            fontSize: '28px', 
            fontWeight: '600',
            marginTop: '16px',
            color: '#555'
          }}>
            Our Design & Development Services
          </Title>
        </div>

        {/* Services Grid */}
        <Row gutter={[30, 30]}>
          {services.map((service, index) => (
            <Col xs={24} sm={12} lg={6} key={service.key}>
              <div
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.6s ease ${index * 0.1}s`,
                  height: '100%'
                }}
              >
                <div
                  style={{
                    background: '#fff',
                    borderRadius: '16px',
                    padding: '40px 24px',
                    textAlign: 'center',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    border: '1px solid rgba(0,0,0,0.05)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.03)';
                  }}
                >
                  <div style={{ 
                    marginBottom: '24px',
                    height: '70px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img 
                      src={service.icon}
                      alt={service.title}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'contain'
                      }}
                    />
                  </div>

                  <Title level={4} style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    marginBottom: '16px',
                    color: '#1a1a1a'
                  }}>
                    {service.title}
                  </Title>

                  <Paragraph style={{
                    fontSize: '14px',
                    color: '#666',
                    lineHeight: '1.6',
                    marginBottom: '24px'
                  }}>
                    {service.description}
                  </Paragraph>

                  <Button
                    type="link"
                    style={{
                      color: '#ff6b35',
                      fontSize: '14px',
                      fontWeight: '500',
                      padding: '0',
                      height: 'auto'
                    }}
                  >
                    {service.linkText} <ArrowRightOutlined />
                  </Button>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Bottom CTA Section - Hire a Dedicated Developer */}
        <div id="services" className="services-section"
          style={{
            textAlign: 'center',
            marginTop: '60px',
            padding: '50px 40px',
            background: 'linear-gradient(135deg, #f5f7e9, #e8ddd6)',
            borderRadius: '20px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease 0.4s'
          }}
        >
          <Title level={4} style={{ 
            color: '#1a1a1a', 
            marginBottom: '20px', 
            fontSize: '28px',
            fontWeight: '600'
          }}>
            Hire a Dedicated Developer
          </Title>
         
          <Button
            type="default"
            size="large"
            onClick={onRequestQuote}
            style={{
              background: 'transparent',
              color: '#ff6b35',
              border: '2px solid #ff6b35',
              borderRadius: '40px',
              padding: '0 35px',
              height: '48px',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#ff6b35';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#ff6b35';
            }}
          >
            Hire Now →
          </Button>
        </div>
      </div>
    </div>
  );
}