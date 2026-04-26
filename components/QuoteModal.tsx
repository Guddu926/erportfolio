'use client';

import { Modal, Form, Input, Select, Button, InputNumber, message } from 'antd';
import { useState } from 'react';
import axios from 'axios';

const { TextArea } = Input;
const { Option } = Select;

interface QuoteModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function QuoteModal({ visible, onClose }: QuoteModalProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const response = await axios.post('/api/quotes', values);
      
      if (response.data.success) {
        message.success(response.data.message);
        form.resetFields();
        onClose();
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'Failed to submit request. Please try again.';
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Request A Quote"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ marginTop: 24 }}
      >
        <Form.Item
          name="name"
          label="Full Name"
          rules={[
            { required: true, message: 'Please enter your name' },
            { min: 2, message: 'Name must be at least 2 characters' }
          ]}
        >
          <Input size="large" placeholder="Enter your full name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email Address"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Please enter a valid email' }
          ]}
        >
          <Input size="large" placeholder="Enter your email" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[
            { required: true, message: 'Please enter phone number' },
            { pattern: /^\+?[\d\s-]{10,}$/, message: 'Please enter a valid phone number' }
          ]}
        >
          <Input size="large" placeholder="Enter your phone number" />
        </Form.Item>

        {/* Age Field - New */}
        <Form.Item
          name="age"
          label="Age"
          rules={[
            { required: true, message: 'Please enter your age' },
            { type: 'number', min: 18, message: 'You must be at least 18 years old' },
            { type: 'number', max: 100, message: 'Age cannot exceed 100 years' }
          ]}
        >
          <InputNumber 
            size="large" 
            placeholder="Enter your age" 
            style={{ width: '100%' }}
            min={18}
            max={100}
          />
        </Form.Item>

        <Form.Item
          name="service"
          label="Service Interested In"
          rules={[{ required: true, message: 'Please select a service' }]}
        >
          <Select size="large" placeholder="Select service">
            <Option value="web">Web Development</Option>
            <Option value="design">Web Design</Option>
            <Option value="seo">SEO Optimization</Option>
            <Option value="marketing">Digital Marketing</Option>
            <Option value="branding">Logo & Branding</Option>
            <Option value="app">Mobile App Development</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="message"
          label="Message (Optional)"
        >
          <TextArea rows={4} placeholder="Tell us more about your project..." />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            size="large"
            style={{
              background: '#ff6b35',
              borderColor: '#ff6b35',
              borderRadius: '30px',
              height: '48px'
            }}
          >
            Submit Request
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}