'use client';

import { Row, Col, Typography } from 'antd';

const { Title, Text } = Typography;

const portfolioData = [
  {
    title: 'Ecommerce Development',
    category: 'Web Application',
    img: 'https://separateweb.com/niwax--template/images/portfolio/image-d.jpg',
  },
  {
    title: 'Creative App',
    category: 'iOS, Android',
    img: 'https://separateweb.com/niwax--template/images/portfolio/image-1.jpg',
  },
  {
    title: 'Brochure Design',
    category: 'Graphic, Print',
    img: 'https://separateweb.com/niwax--template/images/portfolio/image-6.jpg',
  },
  {
    title: 'Icon Pack',
    category: 'iOS, Android',
    img: 'https://separateweb.com/niwax--template/images/portfolio/image-c.jpg',
  },
];

export default function PortfolioSection() {
  return (
    <div style={{ padding: '100px 40px', background: '#f5f6fa' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <Text style={{ color: '#ff4d4f', fontWeight: 600 }}>OUR WORK</Text>
          <Title level={2} style={{ marginTop: 10 }}>
            Our Latest Creative Work
          </Title>
        </div>

        {/* Grid */}
        <Row gutter={[30, 30]}>
          {portfolioData.map((item, index) => (
            <Col xs={24} md={12} key={index}>
              
              <div
                className="portfolio-card"
                style={{
                  position: 'relative',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '280px',
                    objectFit: 'cover',
                    transition: '0.5s'
                  }}
                />

                {/* Overlay */}
                <div
                  className="overlay"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                    opacity: 0,
                    transition: '0.4s',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '20px'
                  }}
                >
                  <div>
                    <Title level={5} style={{ color: '#fff', margin: 0 }}>
                      {item.title}
                    </Title>
                    <Text style={{ color: '#ddd' }}>
                      {item.category}
                    </Text>
                  </div>
                </div>
              </div>

            </Col>
          ))}
        </Row>
      </div>

      {/* Hover CSS */}
      <style jsx>{`
        .portfolio-card:hover img {
          transform: scale(1.08);
        }
        .portfolio-card:hover .overlay {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}