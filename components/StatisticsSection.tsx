'use client';

import { Row, Col, Typography } from 'antd';
import { useEffect, useState, useRef } from 'react';
import {
  RocketOutlined,
  TeamOutlined,
  SmileOutlined,
  DesktopOutlined,
  ClockCircleOutlined,
  CustomerServiceOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

export default function StatisticsSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const [counts, setCounts] = useState({
    years: 0,
    team: 0,
    clients: 0,
    projects: 0,
    hours: 0,
  });

  const [visible, setVisible] = useState(false);

  // 👇 Scroll Detection (Start + Reset)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          // Reset when scroll up (optional UX)
          setVisible(false);
          setCounts({
            years: 0,
            team: 0,
            clients: 0,
            projects: 0,
            hours: 0,
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 👇 Smooth Counter with Easing
  useEffect(() => {
    if (!visible) return;

    const targets = {
      years: 15,
      team: 80,
      clients: 450,
      projects: 48,
      hours: 95,
    };

    const duration = 2000;
    const start = performance.now();

    // Ease Out (premium feel)
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (time: number) => {
      const raw = (time - start) / duration;
      const progress = Math.min(easeOut(raw), 1);

      setCounts({
        years: Math.floor(progress * targets.years),
        team: Math.floor(progress * targets.team),
        clients: Math.floor(progress * targets.clients),
        projects: Math.floor(progress * targets.projects),
        hours: Math.floor(progress * targets.hours),
      });

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [visible]);

  // 🎨 Styles
  const cardStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '18px 22px',
    borderRadius: '18px',
    backdropFilter: 'blur(12px)',
    background: 'rgba(255,255,255,0.65)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    transition: 'all 0.4s ease',
    cursor: 'pointer',
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(40px)'
  };

  const iconBox: React.CSSProperties = {
    background: '#fff',
    padding: '14px',
    borderRadius: '14px',
    fontSize: '32px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.1)'
  };

  const numberStyle = {
    margin: 0,
    fontSize: '42px',
    fontWeight: 700,
    color: '#0a1f44'
  };

  const labelStyle = {
    fontSize: '18px',
    color: '#6b7280'
  };

  return (
    <div
      ref={sectionRef}
      style={{
        padding: '100px 40px',
        background: 'linear-gradient(180deg, #9fb8c9, #dcd3dd)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* TOP ROW */}
        <Row justify="center" gutter={[80, 40]} style={{ marginBottom: 70 }}>
          
          <Col>
            <div
              style={cardStyle}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-8px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div style={iconBox}><RocketOutlined /></div>
              <div>
                <Title style={numberStyle}>{counts.years}+</Title>
                <Text style={labelStyle}>Year In Business</Text>
              </div>
            </div>
          </Col>

          <Col>
            <div
              style={cardStyle}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-8px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div style={iconBox}><TeamOutlined /></div>
              <div>
                <Title style={numberStyle}>{counts.team}+</Title>
                <Text style={labelStyle}>Team Members</Text>
              </div>
            </div>
          </Col>
        </Row>

        {/* BOTTOM ROW */}
        <Row gutter={[30, 30]}>
          
          <Col xs={24} sm={12} md={6}>
            <div style={cardStyle}>
              <div style={iconBox}><SmileOutlined /></div>
              <div>
                <Title style={numberStyle}>{counts.clients}</Title>
                <Text style={labelStyle}>Happy Clients</Text>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div style={cardStyle}>
              <div style={iconBox}><DesktopOutlined /></div>
              <div>
                <Title style={numberStyle}>{counts.projects}k</Title>
                <Text style={labelStyle}>Projects Done</Text>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div style={cardStyle}>
              <div style={iconBox}><ClockCircleOutlined /></div>
              <div>
                <Title style={numberStyle}>{counts.hours}k</Title>
                <Text style={labelStyle}>Hours Worked</Text>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div style={cardStyle}>
              <div style={iconBox}><CustomerServiceOutlined /></div>
              <div>
                <Title style={numberStyle}>24/7</Title>
                <Text style={labelStyle}>Support Available</Text>
              </div>
            </div>
          </Col>

        </Row>

      </div>
    </div>
  );
}