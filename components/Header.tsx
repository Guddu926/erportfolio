'use client';

import { Layout, Menu, Button, Row, Col, Space } from 'antd';
import { useState } from 'react';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';
import { useTheme } from '@/context/ThemeContext';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  onRequestQuote: () => void;
}

export default function Header({ onRequestQuote }: HeaderProps) {
  const [current, setCurrent] = useState('home');
  const { isDarkMode, toggleTheme } = useTheme();

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const menuItems = [
    { key: 'home', label: 'HOME+', section: 'home' },
    { key: 'about', label: 'ABOUT+', section: 'about' },
    { key: 'services', label: 'SERVICES+', section: 'services' },
    { key: 'locations', label: 'LOCATIONS+', section: 'locations' },
    { key: 'contact', label: 'CONTACT+', section: 'contact' },
  ];

  const handleMenuClick = (section: string) => {
    setCurrent(section);
    scrollToSection(section);
  };

  const headerStyle = {
    background: isDarkMode ? '#1f1f1f' : '#fff',
    padding: '0 80px',
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    borderBottom: isDarkMode ? '1px solid #303030' : '1px solid #eee',
    boxShadow: isDarkMode ? '0 2px 10px rgba(0,0,0,0.3)' : '0 2px 10px rgba(0,0,0,0.05)'
  };

  return (
    <AntHeader style={headerStyle}>
      <Row justify="space-between" align="middle" style={{ width: '100%' }}>
        {/* Logo */}
        <Col>
          <div 
            onClick={() => scrollToSection('home')}
            style={{ cursor: 'pointer' }}
          >
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: 0, color: isDarkMode ? '#fff' : '#1a1a1a' }}>
              <span style={{ color: '#ff6b35' }}>NIWAX</span>
            </h1>
          </div>
        </Col>

        {/* Menu */}
        <Col>
          <Menu
            mode="horizontal"
            selectedKeys={[current]}
            items={menuItems.map(item => ({
              key: item.key,
              label: item.label,
              onClick: () => handleMenuClick(item.section)
            }))}
            style={{ 
              borderBottom: 'none',
              background: 'transparent',
              minWidth: '500px'
            }}
            theme={isDarkMode ? 'dark' : 'light'}
          />
        </Col>

        {/* Right side buttons */}
        <Col>
          <Space size="middle">
            {/* Dark/Light Mode Toggle */}
            <div 
              onClick={toggleTheme}
              style={{ 
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '30px',
                background: isDarkMode ? '#2a2a2a' : '#f0f0f0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {isDarkMode ? (
                <MoonOutlined style={{ fontSize: '18px', color: '#ff6b35' }} />
              ) : (
                <SunOutlined style={{ fontSize: '18px', color: '#ff6b35' }} />
              )}
              <span style={{ fontSize: '12px', color: isDarkMode ? '#fff' : '#666' }}>
                {isDarkMode ? 'Dark' : 'Light'}
              </span>
            </div>

            {/* Request Button */}
            <Button 
              type="primary"
              onClick={onRequestQuote}
              style={{ 
                background: '#ff6b35',
                borderColor: '#ff6b35',
                borderRadius: '30px',
                padding: '0 28px',
                height: '44px',
                fontWeight: '500'
              }}
            >
              Request A Quote
            </Button>
          </Space>
        </Col>
      </Row>
    </AntHeader>
  );
}