import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardScreen from '../screens/app/DashboardScreen';
import SubscriptionScreen from '../screens/app/SubscriptionScreen';

const Stack = createNativeStackNavigator();

const MainNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
      />

      <Stack.Screen
        name="Subscriptions"
        component={SubscriptionScreen}
      />
    </Stack.Navigator>
  );
};

export default MainNavigator;