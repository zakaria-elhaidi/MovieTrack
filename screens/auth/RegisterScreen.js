import React from 'react';
import { AuthForm } from './LoginScreen';

export default function RegisterScreen({ navigation }) {
  return <AuthForm isRegister onSwitch={() => navigation.goBack()} />;
}
