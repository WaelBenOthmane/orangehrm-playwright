import { ENV } from '@core/ENV';

export interface InvalidLoginCase {
  id: string;
  caseName: string;
  username: string;
  password: string;
}

export const invalidLoginData: InvalidLoginCase[] = [
  {
    id: 'TC02',
    caseName: 'should reject an invalid password',
    username: ENV.getEnv('USER_NAME'),
    password: 'anyPassword',
  },
  {
    id: 'TC03',
    caseName: 'should reject an invalid username',
    username: 'anyUser',
    password: 'anyPassword',
  },
];
