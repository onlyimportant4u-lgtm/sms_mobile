import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../hooks/useAuth';
import { ParentNavigator } from './ParentNavigator';
import { TeacherNavigator } from './TeacherNavigator';
import { AdminNavigator } from './AdminNavigator';

const Tab = createBottomTabNavigator();

export const MainNavigator = () => {
  const { user } = useAuth();

  if (user?.role === 'parent') {
    return <ParentNavigator />;
  } else if (user?.role === 'teacher') {
    return <TeacherNavigator />;
  } else if (user?.role === 'admin') {
    return <AdminNavigator />;
  }

  return null;
};

