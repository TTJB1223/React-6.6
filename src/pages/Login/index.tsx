import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '@/store/userStore';

const { Title } = Typography;

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setToken = useUserStore((state) => state.setToken);

  const onFinish = async (values: any) => {
    setLoading(true);
    // 模拟网络请求
    setTimeout(() => {
      setLoading(false);
      if (values.username === 'admin' && values.password === '123456') {
        message.success('登录成功');
        setToken('mock-jwt-token-xyz');
        navigate('/dashboard');
      } else {
        message.error('用户名或密码错误！(提示: admin / 123456)');
      }
    }, 1000);
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f2f5',
      backgroundImage: 'url(https://gw.alipayobjects.com/zos/rmsportal/TVYTbAXSpQhwvleEACea.png)',
      backgroundSize: '100% 100%',
    }}>
      <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={3}>任务管理系统</Title>
          <p style={{ color: 'gray' }}>企业级 React 最佳实践练手项目</p>
        </div>
        
        <Form
          name="login_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="用户名 (admin)" />
          </Form.Item>
          
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="密码 (123456)" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }} loading={loading}>
              登录系统
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
