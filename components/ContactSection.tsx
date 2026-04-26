'use client';

import { Row, Col, Form, Input, Button, Typography, Checkbox, message } from 'antd';

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function ContactSection() {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Form Data:', values);

    // 👉 Replace with API call
    message.success('Message sent successfully!');
    form.resetFields();
  };

  return (
    <div
      style={{
        padding: '120px 40px',
        background: 'linear-gradient(180deg, #a8d3d8, #dfe7ec)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          background: '#fff',
          borderRadius: '18px',
          padding: '60px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.1)',
        }}
      >
        <Row gutter={[50, 30]} align="middle">

          {/* LEFT SIDE FORM */}
          <Col xs={24} md={12}>
            <Text style={{ color: '#ff4d6d', fontWeight: 600 }}>
              CONTACT NOW
            </Text>

            <Title level={2} style={{ marginTop: 10 }}>
              Have Question? Write a Message
            </Title>

            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              style={{ marginTop: 20 }}
            >
              <Row gutter={15}>
                <Col span={12}>
                  <Form.Item
                    name="name"
                    rules={[{ required: true, message: 'Enter your name' }]}
                  >
                    <Input size="large" placeholder="Full Name" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="email"
                    rules={[
                      { required: true, message: 'Enter email' },
                      { type: 'email', message: 'Invalid email' }
                    ]}
                  >
                    <Input size="large" placeholder="Email Address" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="phone"
                    rules={[{ required: true, message: 'Enter phone number' }]}
                  >
                    <Input size="large" placeholder="Contact Number" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="subject"
                    rules={[{ required: true, message: 'Enter subject' }]}
                  >
                    <Input size="large" placeholder="Subject" />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    name="message"
                    rules={[{ required: true, message: 'Enter message' }]}
                  >
                    <TextArea rows={4} placeholder="Message" />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    name="terms"
                    valuePropName="checked"
                    rules={[
                      {
                        validator: (_, value) =>
                          value
                            ? Promise.resolve()
                            : Promise.reject('Accept terms & conditions'),
                      },
                    ]}
                  >
                    <Checkbox>
                      I agree to the Terms & Conditions of Business Name.
                    </Checkbox>
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item>
                    <Button
                      htmlType="submit"
                      size="large"
                      style={{
                        width: '100%',
                        height: '50px',
                        borderRadius: '30px',
                        background:
                          'linear-gradient(90deg, #ff7a7a, #ff3d9a)',
                        border: 'none',
                        color: '#fff',
                        fontWeight: 600,
                        fontSize: '16px',
                      }}
                    >
                      Submit →
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </Form>

            <Text
              style={{
                display: 'block',
                marginTop: 10,
                fontSize: '12px',
                color: '#888',
              }}
            >
              🔒 We hate spam, and we respect your privacy.
            </Text>
          </Col>

          {/* RIGHT SIDE IMAGE */}
          <Col xs={24} md={12}>
            <img
              src="https://separateweb.com/niwax--template/images/about/hellopic.png"
              alt="contact illustration"
              style={{
                width: '100%',
                maxWidth: '420px',
                display: 'block',
                margin: '0 auto',
              }}
            />
          </Col>

        </Row>
      </div>
    </div>
  );
}