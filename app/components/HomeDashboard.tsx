import { Feather, FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { BOTTOM_NAV_HEIGHT } from '../constants';
import { HomeDashboardProps } from '../types/components';
import {
    formatDate,
    getChartData,
    getDailyProfit,
    getMonthlyProfit,
    getUniqueCustomers
} from '../utils';

const { width } = Dimensions.get('window');

const HomeDashboard: React.FC<HomeDashboardProps> = ({ orders }) => {
  const chartData = getChartData(orders);
  const today = new Date();
  const todayFormatted = today.toLocaleDateString('en-IN', { 
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const getGreeting = () => {
    const hour = today.getHours();
    if (hour < 12) return 'Good Morning! 🌄';
    if (hour < 18) return 'Good Afternoon! ☀️';
    return 'Good Evening! 🌙';
  };

  const getRecentOrders = () => {
    return orders.slice(0, 3); // Get last 3 orders
  };

  const getQuickStats = () => {
    const dailyProfit = getDailyProfit(orders);
    const targetProfit = 1000; // Daily target
    const progress = Math.min((dailyProfit / targetProfit) * 100, 100);

    return {
      dailyProfit,
      targetProfit,
      progress,
      todayOrders: orders.filter(order => 
        new Date(order.date).toDateString() === today.toDateString()
      ).length,
      topCustomer: orders.length > 0 
        ? orders.reduce((prev, current) => 
            (prev.total > current.total) ? prev : current
          ).customerName
        : 'No orders yet'
    };
  };

  const quickStats = getQuickStats();
  const recentOrders = getRecentOrders();

  return (
    <ScrollView 
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <LinearGradient
        colors={['#8B4513', '#D2691E', '#A0522D']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.date}>{todayFormatted}</Text>
          </View>
          <View style={styles.logoContainer}>
            <Ionicons name="leaf" size={40} color="#FFD700" />
          </View>
        </View>
        <View style={styles.brandSection}>
          <FontAwesome5 name="spa" size={45} color="#FFD700" />
          <Text style={styles.brandName}>ĀhāraAnanda</Text>
          <Text style={styles.tagline}>Traditional Spice Processing</Text>
        </View>
      </LinearGradient>

      {/* Quick Stats */}
      <View style={styles.quickStatsContainer}>
        <View style={styles.statRow}>
          <View style={[styles.statBox, styles.statBoxPrimary]}>
            <MaterialIcons name="today" size={28} color="#FFF" />
            <Text style={styles.statNumber}>₹{quickStats.dailyProfit}</Text>
            <Text style={styles.statLabel}>Today's Profit</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${quickStats.progress}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              {quickStats.progress.toFixed(0)}% of ₹{quickStats.targetProfit} target
            </Text>
          </View>

          <View style={[styles.statBox, styles.statBoxSecondary]}>
            <MaterialIcons name="receipt" size={28} color="#FFF" />
            <Text style={styles.statNumber}>{quickStats.todayOrders}</Text>
            <Text style={styles.statLabel}>Today's Orders</Text>
          </View>
        </View>

        <View style={styles.statRow}>
          <View style={[styles.statBox, styles.statBoxTertiary]}>
            <MaterialIcons name="trending-up" size={28} color="#FFF" />
            <Text style={styles.statNumber}>₹{getMonthlyProfit(orders)}</Text>
            <Text style={styles.statLabel}>Monthly Profit</Text>
          </View>

          <View style={[styles.statBox, styles.statBoxQuaternary]}>
            <Feather name="users" size={28} color="#FFF" />
            <Text style={styles.statNumber}>
              {getUniqueCustomers(orders)}
            </Text>
            <Text style={styles.statLabel}>Customers</Text>
          </View>
        </View>
      </View>

      {/* Performance Chart */}
      {chartData.length > 0 && (
        <View style={styles.chartContainer}>
          <View style={styles.chartHeader}>
            <MaterialIcons name="show-chart" size={24} color="#5D4037" />
            <Text style={styles.chartTitle}>7-Day Performance</Text>
          </View>
          <LineChart
            data={{
              labels: chartData.map(item => item[0]),
              datasets: [{
                data: chartData.map(item => item[1]),
              }],
            }}
            width={width - 40}
            height={200}
            chartConfig={{
              backgroundGradientFrom: '#FFF',
              backgroundGradientTo: '#FFF',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(139, 69, 19, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(93, 64, 55, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: "6",
                strokeWidth: "2",
                stroke: "#8B4513"
              },
              fillShadowGradient: '#8B4513',
              fillShadowGradientOpacity: 0.1,
            }}
            bezier
            style={styles.chart}
            fromZero
            withInnerLines={false}
            withOuterLines={false}
          />
        </View>
      )}

      {/* Recent Orders */}
      <View style={styles.recentOrdersContainer}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="history" size={24} color="#5D4037" />
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {recentOrders.length > 0 ? (
          recentOrders.map((order, index) => (
            <TouchableOpacity 
              key={order.id} 
              style={styles.recentOrderCard}
            >
              <LinearGradient
                colors={['  #FFF', '#FFF8F0']}
                style={styles.orderGradient}
              >
                <View style={styles.orderHeader}>
                  <View style={styles.orderNumber}>
                    <Text style={styles.orderNumberText}>#{index + 1}</Text>
                  </View>
                  <View style={styles.orderInfo}>
                    <Text style={styles.orderCustomer}>{order.customerName}</Text>
                    <Text style={styles.orderTime}>
                      {new Date(order.date).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </Text>
                  </View>
                  <Text style={styles.orderAmount}>₹{order.total}</Text>
                </View>
                <View style={styles.orderDetails}>
                  <View style={styles.detailItem}>
                    <FontAwesome5 name="weight" size={14} color="#795548" />
                    <Text style={styles.detailText}>{order.weight} Kg</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="time" size={14} color="#795548" />
                    <Text style={styles.detailText}>
                      {formatDate(order.date).split(',')[0]}
                    </Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.noOrdersContainer}>
            <MaterialIcons name="inventory" size={50} color="#E0E0E0" />
            <Text style={styles.noOrdersText}>No orders yet</Text>
            <Text style={styles.noOrdersSubtext}>Start processing spices to see orders here</Text>
          </View>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="bolt" size={24} color="#5D4037" />
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#4CAF50', '#2E7D32']}
              style={styles.actionGradient}
            >
              <MaterialIcons name="add-circle" size={28} color="#FFF" />
              <Text style={styles.actionText}>New Order</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#2196F3', '#1565C0']}
              style={styles.actionGradient}
            >
              <MaterialIcons name="insights" size={28} color="#FFF" />
              <Text style={styles.actionText}>Analytics</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#9C27B0', '#6A1B9A']}
              style={styles.actionGradient}
            >
              <MaterialIcons name="receipt" size={28} color="#FFF" />
              <Text style={styles.actionText}>Receipts</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#FF9800', '#EF6C00']}
              style={styles.actionGradient}
            >
              <MaterialIcons name="settings" size={28} color="#FFF" />
              <Text style={styles.actionText}>Settings</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Business Insight */}
      <View style={styles.insightContainer}>
        <LinearGradient
          colors={['#8B4513', '#5D4037']}
          style={styles.insightGradient}
        >
          <MaterialIcons name="lightbulb" size={30} color="#FFD700" />
          <Text style={styles.insightTitle}>Today's Insight</Text>
          <Text style={styles.insightText}>
            {quickStats.dailyProfit > 500 
              ? `Great job! You've earned ₹${quickStats.dailyProfit} today. Consider increasing your processing capacity.`
              : orders.length > 0
                ? `Keep going! You have ${quickStats.todayOrders} order${quickStats.todayOrders !== 1 ? 's' : ''} today.`
                : 'Ready to start? Create your first spice processing order!'}
          </Text>
          <View style={styles.insightFooter}>
            <Text style={styles.insightFooterText}>
              <MaterialIcons name="star" size={16} color="#FFD700" /> 
              {' '}Tip: Regular customers bring consistent business
            </Text>
          </View>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  scrollContent: {
    paddingBottom: BOTTOM_NAV_HEIGHT + 20,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  date: {
    fontSize: 14,
    color: '#FFE0B2',
    opacity: 0.9,
  },
  logoContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 10,
    borderRadius: 15,
  },
  brandSection: {
    alignItems: 'center',
  },
  brandName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 10,
    letterSpacing: 1.5,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  tagline: {
    fontSize: 14,
    color: '#FFF',
    marginTop: 5,
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  quickStatsContainer: {
    paddingHorizontal: 20,
    marginTop: -20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statBox: {
    width: width / 2 - 25,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  statBoxPrimary: {
    backgroundColor: '#4CAF50',
  },
  statBoxSecondary: {
    backgroundColor: '#2196F3',
  },
  statBoxTertiary: {
    backgroundColor: '#9C27B0',
  },
  statBoxQuaternary: {
    backgroundColor: '#FF9800',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 10,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFF',
    opacity: 0.9,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 10,
    color: '#FFF',
    marginTop: 5,
    opacity: 0.8,
  },
  chartContainer: {
    backgroundColor: '#FFF',
    margin: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5D4037',
    marginLeft: 10,
  },
  chart: {
    borderRadius: 16,
  },
  recentOrdersContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5D4037',
    flex: 1,
    marginLeft: 10,
  },
  seeAllText: {
    fontSize: 14,
    color: '#8B4513',
    fontWeight: '600',
  },
  recentOrderCard: {
    marginBottom: 12,
    borderRadius: 15,
    overflow: 'hidden',
  },
  orderGradient: {
    padding: 15,
    borderRadius: 15,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderNumber: {
    backgroundColor: '#8B4513',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orderNumberText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  orderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  orderCustomer: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5D4037',
  },
  orderTime: {
    fontSize: 12,
    color: '#8D6E63',
    marginTop: 2,
  },
  orderAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  orderDetails: {
    flexDirection: 'row',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  detailText: {
    fontSize: 12,
    color: '#795548',
    marginLeft: 6,
  },
  noOrdersContainer: {
    alignItems: 'center',
    padding: 30,
  },
  noOrdersText: {
    fontSize: 16,
    color: '#CCCCCC',
    marginTop: 10,
  },
  noOrdersSubtext: {
    fontSize: 12,
    color: '#CCCCCC',
    marginTop: 5,
    textAlign: 'center',
  },
  quickActionsContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 3,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: width / 2 - 40,
    height: 80,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  actionText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  insightContainer: {
    marginHorizontal: 20,
    marginBottom: BOTTOM_NAV_HEIGHT + 10,
    borderRadius: 20,
    overflow: 'hidden',
  },
  insightGradient: {
    padding: 25,
    alignItems: 'center',
  },
  insightTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 10,
    marginBottom: 10,
  },
  insightText: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 15,
  },
  insightFooter: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    paddingTop: 10,
    width: '100%',
  },
  insightFooterText: {
    fontSize: 12,
    color: '#FFE0B2',
    textAlign: 'center',
    opacity: 0.9,
  },
});

export default HomeDashboard;