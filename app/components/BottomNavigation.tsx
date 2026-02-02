import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BOTTOM_NAV_HEIGHT } from '../constants';
import { BottomNavigationProps } from '../types/components';

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabPress }) => {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity
        style={[styles.navItem, activeTab === 'home' && styles.navItemActive]}
        onPress={() => onTabPress('home')}
      >
        <MaterialIcons 
          name="home" 
          size={24} 
          color={activeTab === 'home' ? '#FFD700' : '#8B4513'} 
        />
        <Text style={[styles.navText, activeTab === 'home' && styles.navTextActive]}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navItem, activeTab === 'new' && styles.navItemActive]}
        onPress={() => onTabPress('new')}
      >
        <MaterialIcons 
          name="add-circle" 
          size={24} 
          color={activeTab === 'new' ? '#FFD700' : '#8B4513'} 
        />
        <Text style={[styles.navText, activeTab === 'new' && styles.navTextActive]}>
          New Order
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navItem, activeTab === 'history' && styles.navItemActive]}
        onPress={() => onTabPress('history')}
      >
        <MaterialIcons 
          name="history" 
          size={24} 
          color={activeTab === 'history' ? '#FFD700' : '#8B4513'} 
        />
        <Text style={[styles.navText, activeTab === 'history' && styles.navTextActive]}>
          History
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navItem, activeTab === 'analytics' && styles.navItemActive]}
        onPress={() => onTabPress('analytics')}
      >
        <MaterialIcons 
          name="insights" 
          size={24} 
          color={activeTab === 'analytics' ? '#FFD700' : '#8B4513'} 
        />
        <Text style={[styles.navText, activeTab === 'analytics' && styles.navTextActive]}>
          Analytics
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: BOTTOM_NAV_HEIGHT,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  navItemActive: {
    borderTopWidth: 2,
    borderTopColor: '#FFD700',
  },
  navText: {
    fontSize: 12,
    color: '#8B4513',
    marginTop: 5,
  },
  navTextActive: {
    color: '#FFD700',
    fontWeight: 'bold',
  },
});

export default BottomNavigation;