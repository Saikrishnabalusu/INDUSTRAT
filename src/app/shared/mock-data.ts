import { LoginResponse } from './models/login-response';
import { FirmNumber } from './enums/firm-number';

export const firm_one_mock_data: LoginResponse = {
  message: 'Login Successful',
  tokens: {
    access: {
      token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsImlhdCI6MTcwNjYzOTM5MSwiZXhwIjoxNzA2NjQxMTkxLCJ0eXBlIjoiYWNjZXNzIn0.5guHmLHQb991s9WQex6TLkgWUv5JyEnyEOCdCP_b-Iw',
      expires: '2024-01-30T18:59:51.408Z',
    },
    refresh: {
      token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsImlhdCI6MTcwNjYzOTM5MSwiZXhwIjoxNzA5MjMxMzkxLCJ0eXBlIjoicmVmcmVzaCJ9.bQE2BKOx88LvBbsQ1Ms4Y4f5osnvlkr81T7v9ByLP9o',
      expires: '2024-02-29T18:29:51.408Z',
    },
  },
  userDetails: {
    userId: 2,
    username: 'admin4_1_F1',
    password: 'Paris',
    firmNumber: '1',
    firmName: 'White',
    userStatus: 'active',
    role: 'student',
    orderId: 1,
    createdAt: '2024-01-05T04:38:50.099Z',
    updatedAt: '2024-01-05T04:38:50.099Z',
  },
};

export const firm_two_mock_data: LoginResponse = {
  message: 'Login Successful',
  tokens: {
    access: {
      token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImlhdCI6MTcwNjYzOTU0MywiZXhwIjoxNzA2NjQxMzQzLCJ0eXBlIjoiYWNjZXNzIn0.JtOlhDbh_H4eFrkvcWvIpqZUXa9FwON4mJG2ts7xMyo',
      expires: '2024-01-30T19:02:23.635Z',
    },
    refresh: {
      token:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImlhdCI6MTcwNjYzOTU0MywiZXhwIjoxNzA5MjMxNTQzLCJ0eXBlIjoicmVmcmVzaCJ9.sqgMJPTzTTGgmnFmXTkF1qnVY9g4GG7eWI0ooEvww8Q',
      expires: '2024-02-29T18:32:23.635Z',
    },
  },
  userDetails: {
    userId: 3,
    username: 'admin4_1_F2',
    password: 'Lyon',
    firmNumber: '2',
    firmName: 'Blue',
    userStatus: 'active',
    role: 'student',
    orderId: 1,
    createdAt: '2024-01-05T04:38:50.113Z',
    updatedAt: '2024-01-05T04:38:50.113Z',
  },
};
