'use client';

import { Row, Col, Typography, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';

const { Title, Paragraph, Text } = Typography;

interface LocationSectionProps {
  onRequestQuote?: () => void;
}

export default function LocationSection({ onRequestQuote }: LocationSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const locations = [
    {
      key: '1',
      city: 'New York',
      addressLine1: '603 FA Forest Avenue, New York, USA',
      zip: '10021',
      image: 'https://separateweb.com/niwax--template/images/location/newyork.png'
    },
    {
      key: '2',
      city: 'Sydney',
      addressLine1: '2449 Columbia Boulevard, Sydney,',
      zip: '10021',
      image: 'https://separateweb.com/niwax--template/images/location/sydeny.png'
    },
    {
      key: '3',
      city: 'Rome',
      addressLine1: '9988 Piazzetta Scalette Rubiani 99,',
      addressLine2: 'Rome, 84090',
      image: 'https://separateweb.com/niwax--template/images/location/rome.png'
    }
  ];

  return (
    <div id="locations" className="location-section" style={{ 
      padding: '100px 80px',
      background: '#ffffff',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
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
            marginBottom: '0',
            color: '#1a1a1a',
            margin: 0
          }}>
            OUR LOCATIONS
          </Title>
        </div>

        {/* Locations Grid */}
        <Row gutter={[40, 40]} justify="center">
          {locations.map((location, index) => (
            <Col xs={24} sm={24} md={8} key={location.key}>
              <div
                style={{
                  textAlign: 'center',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.6s ease ${index * 0.1}s`
                }}
              >
                {/* Location Image */}
                <div style={{
                  width: '100%',
                  height: '200px',
                  marginBottom: '24px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: '#f5f5f5'
                }}>
                  <img 
                    src={location.image}
                    alt={location.city}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>

                {/* City Name */}
                <Title level={3} style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  marginBottom: '20px',
                  color: '#1a1a1a'
                }}>
                  {location.city}
                </Title>

                {/* Address Lines */}
                <Paragraph style={{
                  fontSize: '15px',
                  color: '#666',
                  lineHeight: '1.6',
                  marginBottom: '8px'
                }}>
                  {location.addressLine1}
                </Paragraph>

                {location.addressLine2 ? (
                  <Paragraph style={{
                    fontSize: '15px',
                    color: '#666',
                    lineHeight: '1.6',
                    marginBottom: '25px'
                  }}>
                    {location.addressLine2}
                  </Paragraph>
                ) : (
                  <Paragraph style={{
                    fontSize: '15px',
                    color: '#666',
                    lineHeight: '1.6',
                    marginBottom: '25px'
                  }}>
                    {location.zip}
                  </Paragraph>
                )}

                {/* View on Map Link */}
              <Button
  type="primary"
  style={{
    background: '#ff6b35',
    border: 'none',
    borderRadius: '40px',
    padding: '10px 32px',
    height: 'auto',
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = '#ff8255';
    e.currentTarget.style.transform = 'translateY(-3px)';
    e.currentTarget.style.boxShadow = '0 5px 15px rgba(255, 107, 53, 0.4)';
    const icon = e.currentTarget.querySelector('.anticon') as HTMLElement;
    if (icon) {
      icon.style.transform = 'translateX(5px)';
    }
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = '#ff6b35';
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    const icon = e.currentTarget.querySelector('.anticon') as HTMLElement;
    if (icon) {
      icon.style.transform = 'translateX(0)';
    }
  }}
>
  View on Map <ArrowRightOutlined style={{ transition: 'transform 0.3s ease' }} />
</Button>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}