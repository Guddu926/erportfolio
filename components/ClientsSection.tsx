'use client';

import { Row, Col, Typography } from 'antd';

const { Title, Text } = Typography;

const clients = [
  'https://separateweb.com/niwax--template/images/client/clients-1.png',
  'https://separateweb.com/niwax--template/images/client/clients-2.png',
  'https://separateweb.com/niwax--template/images/client/clients-3.png',
  'https://separateweb.com/niwax--template/images/client/clients-4.png',
  'https://separateweb.com/niwax--template/images/client/clients-5.png',
];

export default function ClientsSection() {
  return (
    <div
      style={{
        padding: '130px 60px', // 🔥 increased spacing
        background: 'linear-gradient(180deg, #f3f0f6, #e6dff0)',
        textAlign: 'center'
      }}
    >
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}> {/* 🔥 wider */}

        {/* Heading */}
        <Text
          style={{
            color: '#ff4d6d',
            fontWeight: 600,
            letterSpacing: '2px',
            fontSize: '16px' // 🔥 bigger
          }}
        >
          OUR HAPPY CUSTOMERS
        </Text>

        <Title
          level={2}
          style={{
            marginTop: 12,
            marginBottom: 80,
            fontSize: '42px', // 🔥 bigger heading
            color: '#0a1f44'
          }}
        >
          Some of our Clients
        </Title>

        {/* Logos */}
        <Row gutter={[30, 30]} justify="center">
          {clients.map((logo, index) => (
            <Col key={index} xs={12} sm={8} md={4}>
              
              <div
                style={{
                  background: '#fff',
                  padding: '40px 25px', // 🔥 bigger card
                  borderRadius: '18px',
                  border: '1px solid #e5e7eb',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow =
                    '0 15px 40px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <img
                  src={logo}
                  alt="client-logo"
                  style={{
                    width: '100%',
                    height: '80px', // 🔥 bigger logo
                    objectFit: 'contain',
                    filter: 'grayscale(100%)',
                    transition: '0.4s'
                  }}
                  onMouseEnter={e =>
                    (e.currentTarget.style.filter = 'grayscale(0%)')
                  }
                  onMouseLeave={e =>
                    (e.currentTarget.style.filter = 'grayscale(100%)')
                  }
                />
              </div>

            </Col>
          ))}
        </Row>

        {/* CTA */}
        <div style={{ marginTop: 90 }}>
          <Title level={3} style={{ fontSize: '26px' }}>
            We <b>Promise.</b> We <b>Deliver.</b>
          </Title>

          <button
            style={{
              marginTop: 30,
              padding: '16px 40px', // 🔥 bigger button
              borderRadius: '40px',
              border: 'none',
              color: '#fff',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              background:
                'linear-gradient(90deg, #ff4d6d, #a855f7)',
              boxShadow: '0 10px 25px rgba(168,85,247,0.4)',
              transition: '0.3s'
            }}
            onMouseEnter={e =>
              (e.currentTarget.style.transform = 'scale(1.08)')
            }
            onMouseLeave={e =>
              (e.currentTarget.style.transform = 'scale(1)')
            }
          >
            Let’s Work Together →
          </button>
        </div>

      </div>
    </div>
  );
}